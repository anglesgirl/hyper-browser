package com.example.javbrowser.ech.catalog

import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.delay
import kotlinx.coroutines.isActive
import kotlinx.coroutines.withContext
import okhttp3.Dns
import okhttp3.HttpUrl.Companion.toHttpUrlOrNull
import okhttp3.OkHttpClient
import okhttp3.Request
import java.io.ByteArrayOutputStream
import java.io.IOException
import java.io.InputStream
import java.net.InetAddress
import java.net.Proxy
import java.net.SocketTimeoutException
import java.net.UnknownHostException
import java.util.concurrent.TimeUnit
import kotlin.coroutines.coroutineContext

/**
 * Static-search transport failure with a bounded diagnostic stage/code.
 * Messages carry the host only — never the search term, full URL or page
 * text — so they are safe to persist in diagnostics.
 */
internal class CatalogEchException(
    val diagnosticStage: String,
    val diagnosticCode: String,
    message: String,
    cause: Throwable? = null,
    /** Bounded ECH evidence for diagnostics; present even on failure. */
    val transportObservation: CatalogTransportObservation? = null
) : IOException(message, cause)

/** One failed ECH attempt, carrying its diagnostic evidence into the retry loop. */
private class EchAttemptException(
    val transportObservation: CatalogTransportObservation,
    cause: IOException
) : IOException(cause.message, cause)

/**
 * Static catalog search over OkHttp + Conscrypt ECH.
 *
 * Why not GeckoWebExecutor (the previous static transport): Gecko only
 * uses the `ech=` SvcParam a site publishes in its own HTTPS record and
 * has no shared-ECH fallback. Several catalog sites sit on Cloudflare
 * but publish no `ech=` (measured 2026-12-12: javhdporn.net, avple.tv,
 * supjav.com, jable.tv, javrate.com), so Gecko sent the real SNI in
 * plaintext and the carrier reset every static connection
 * (ERROR_NET_RESET) while the same sites could still load through the
 * rendered path. This fetcher is the proven javbrowser/Han1meViewer
 * stack instead: [EchDoh] resolves the host through the configured
 * Gateway DoH (bootstrap-pinned, never system DNS), adopts the site's
 * own `ech=` or — for Cloudflare-edge addresses without one — the live
 * shared Cloudflare ECH config, and dials the DoH addresses directly
 * with the real hostname as SNI/cert name under a REQUIRED
 * domain-encryption policy.
 *
 * Fail-closed, per the 2026-11-22 user decision: no ECH config, a dead
 * DoH endpoint, or a failed ECH handshake never falls back to a
 * plaintext-SNI request. The failure is reported as a
 * [CatalogEchException] so the search layer can still try the rendered
 * GeckoSession transport and diagnostics can tell the stages apart.
 * Requests are anonymous (no cookie jar), matching the previous
 * FETCH_FLAGS_ANONYMOUS behavior.
 */
internal class EchStaticPageFetcher : CatalogPageFetcher {

    private val client: OkHttpClient by lazy {
        val (socketFactory, trustManager) = ConscryptEch.newSslPair()
        OkHttpClient.Builder()
            .dns(EchDns)
            .sslSocketFactory(socketFactory, trustManager)
            .proxy(Proxy.NO_PROXY)
            .followRedirects(false)
            .followSslRedirects(false)
            // Walk the DoH address list on connect failure: one dead
            // pinned IP must not burn the whole attempt (jable static
            // fallback sat 19s on a single unconnectable address).
            .retryOnConnectionFailure(true)
            .connectTimeout(CONNECT_TIMEOUT_MS, TimeUnit.MILLISECONDS)
            .readTimeout(READ_TIMEOUT_MS, TimeUnit.MILLISECONDS)
            .callTimeout(CALL_TIMEOUT_MS, TimeUnit.MILLISECONDS)
            .build()
    }

    private object EchDns : Dns {
        override fun lookup(hostname: String): List<InetAddress> {
            val records = EchDoh.resolve(hostname)
            if (records.addresses.isEmpty()) {
                throw UnknownHostException("DoH 未返回 $hostname 的地址")
            }
            return records.addresses
        }
    }

    override suspend fun fetch(site: CatalogSearchSite, initialUrl: String): CatalogFetchOutcome =
        withContext(Dispatchers.IO) {
            // Hard total budget for the whole static fetch — DoH
            // resolution, retries and every redirect hop included.
            // Per-call timeouts alone did not bound it: vc952248
            // static fetches ran 11.7–23.6s (sequential DoH queries
            // outside the call timeout, a fresh 10s call per
            // redirect hop), starving the rendered fallback.
            val deadlineMs = System.currentTimeMillis() + TOTAL_BUDGET_MS
            var currentUrl = initialUrl
            var redirectAlias: String? = null
            for (redirectCount in 0..MAX_REDIRECTS) {
                if (!site.allows(currentUrl) &&
                    redirectAlias?.let { site.allowsRedirectAlias(currentUrl, it) } != true
                ) {
                    return@withContext CatalogFetchOutcome.Rejected("重定向目标不属于本站已允许域名")
                }
                val host = currentUrl.toHttpUrlOrNull()?.host
                    ?: return@withContext CatalogFetchOutcome.Rejected("搜索网址无效")
                val outcome = fetchOnceWithRetry(host, currentUrl, redirectCount, redirectAlias, deadlineMs)
                when (outcome) {
                    is CatalogFetchOutcome.Redirect -> {
                        if (redirectCount == MAX_REDIRECTS) {
                            return@withContext CatalogFetchOutcome.Rejected("原站重定向次数超过安全限制")
                        }
                        val destination = outcome.url
                        val alreadyAllowed = site.allows(destination) ||
                            redirectAlias?.let { site.allowsRedirectAlias(destination, it) } == true
                        val discoveredAlias = if (alreadyAllowed) null else site.redirectAlias(destination)
                        if (!alreadyAllowed && (discoveredAlias == null || redirectAlias != null)) {
                            return@withContext CatalogFetchOutcome.Rejected(
                                "原站跳转到未允许的域名，已在请求前拦截"
                            )
                        }
                        if (discoveredAlias != null) redirectAlias = discoveredAlias
                        currentUrl = destination
                    }
                    else -> return@withContext outcome
                }
            }
            CatalogFetchOutcome.Rejected("原站重定向次数超过安全限制")
        }

    /**
     * One ECH attempt, plus exactly one retry after invalidating the
     * cached config: the first request of a process can race DoH/ECH
     * config readiness, and failing closed on that alone would mislabel
     * every site. A second failure is reported, never downgraded.
     */
    private suspend fun fetchOnceWithRetry(
        host: String,
        url: String,
        redirectCount: Int,
        redirectAlias: String?,
        deadlineMs: Long
    ): CatalogFetchOutcome {
        var lastFailure: IOException? = null
        var lastObservation: CatalogTransportObservation? = null
        for (attempt in 0..1) {
            if (remainingStaticBudgetMs(deadlineMs, System.currentTimeMillis()) < MIN_ATTEMPT_MS) {
                throw CatalogEchException(
                    diagnosticStage = "ech_handshake",
                    diagnosticCode = "ech_timeout",
                    message = "静态 ECH 请求超时（$host，总时长上限 ${TOTAL_BUDGET_MS / 1000} 秒）",
                    cause = lastFailure,
                    transportObservation = lastObservation
                )
            }
            try {
                return executeEch(host, url, redirectCount, redirectAlias, deadlineMs)
            } catch (error: CancellationException) {
                throw error
            } catch (error: CatalogEchException) {
                // No-config / DoH-dead is deterministic for this search;
                // retrying only stalls the rendered fallback.
                throw error
            } catch (error: BodyTooLargeException) {
                return CatalogFetchOutcome.Rejected("搜索页面超过安全读取大小")
            } catch (error: IOException) {
                if (!coroutineContext.isActive) throw CancellationException("cancelled")
                lastFailure = (error as? EchAttemptException)?.cause as? IOException ?: error
                lastObservation = (error as? EchAttemptException)?.transportObservation
                    ?: (error as? CatalogEchException)?.transportObservation
                // A server that accepted the connection then hung
                // (avjoy.me read-headers timeout, 32.7s over two
                // attempts) will hang again; retrying only doubles
                // the wait before rendered fallback. Retry is for
                // connect/handshake races and stale ECH config.
                if (attempt == 0 && isRetryableStaticFailure(lastFailure) &&
                    remainingStaticBudgetMs(deadlineMs, System.currentTimeMillis()) >
                    RETRY_DELAY_MS + MIN_ATTEMPT_MS
                ) {
                    EchDoh.invalidate(host)
                    delay(RETRY_DELAY_MS)
                } else {
                    break
                }
            }
        }
        val failure = lastFailure ?: IOException("ECH 请求失败")
        throw CatalogEchException(
            diagnosticStage = "ech_handshake",
            diagnosticCode = echFailureCode(failure),
            message = echFailureMessage(host, failure),
            cause = failure,
            transportObservation = lastObservation
        )
    }

    internal fun isRetryableStaticFailure(error: IOException?): Boolean {
        if (error !is SocketTimeoutException) return true
        // Connect timeouts are retryable (another pinned IP may
        // answer); read/header timeouts mean the peer accepted and
        // then stalled.
        return error.message?.contains("failed to connect", ignoreCase = true) == true
    }

    private fun executeEch(
        host: String,
        url: String,
        redirectCount: Int,
        redirectAlias: String?,
        deadlineMs: Long
    ): CatalogFetchOutcome {
        fun observation(
            offered: Boolean,
            accepted: Boolean,
            configBytes: Int?,
            configSource: String? = null,
            dohSource: String? = EchDoh.sourceFor(host).ifBlank { null }
        ) = CatalogTransportObservation(
            transport = TRANSPORT_NAME,
            echOffered = offered,
            echAccepted = accepted,
            // Source comes from the resolved records (public_name
            // based), never inferred from the dohSource label.
            echConfigSource = if (configBytes == null) null else configSource,
            echConfigBytes = configBytes,
            dohSource = dohSource
        )
        val records = try {
            EchDoh.resolve(host)
        } catch (error: CancellationException) {
            throw error
        } catch (error: Exception) {
            throw CatalogEchException(
                diagnosticStage = "ech_config",
                diagnosticCode = "ech_doh_failed",
                message = "静态 ECH 配置获取失败（DoH 异常），已停止明文请求",
                cause = error,
                transportObservation = observation(offered = false, accepted = false, configBytes = null)
            )
        }
        val echConfig = records.echConfigList ?: throw CatalogEchException(
            diagnosticStage = "ech_config",
            diagnosticCode = if (records.resolvedViaDoh) "ech_no_config" else "ech_doh_failed",
            message = if (records.resolvedViaDoh) {
                "静态 ECH 无可用配置（$host 未发布 ech 且不在 Cloudflare 边缘），已停止明文请求"
            } else {
                "静态 ECH 配置获取失败（DoH 未应答），已停止明文请求"
            },
            transportObservation = observation(offered = false, accepted = false, configBytes = null)
        )
        if (records.addresses.isEmpty()) {
            throw CatalogEchException(
                diagnosticStage = "ech_config",
                diagnosticCode = "ech_doh_failed",
                message = "静态 ECH 配置获取失败（DoH 未返回地址），已停止明文请求",
                transportObservation = observation(false, false, echConfig.size, records.echConfigSource, records.dohSource.ifBlank { null })
            )
        }
        val httpClient = try {
            client
        } catch (error: Exception) {
            if (error is CancellationException) throw error
            throw CatalogEchException(
                diagnosticStage = "ech_config",
                diagnosticCode = "ech_provider_unavailable",
                message = "静态 ECH 引擎不可用，已停止明文请求",
                cause = error,
                transportObservation = observation(false, false, echConfig.size, records.echConfigSource, records.dohSource.ifBlank { null })
            )
        }
        val request = Request.Builder()
            .url(url)
            .header("User-Agent", USER_AGENT)
            .header("Accept", "text/html,application/xhtml+xml")
            .header("Accept-Language", "zh-CN,zh;q=0.9,en;q=0.8")
            .build()
        // DoH resolution above already spent part of the total
        // budget; the call itself only gets what is left.
        val callBudgetMs = remainingStaticBudgetMs(deadlineMs, System.currentTimeMillis())
        if (callBudgetMs < MIN_ATTEMPT_MS) {
            throw CatalogEchException(
                diagnosticStage = "ech_handshake",
                diagnosticCode = "ech_timeout",
                message = "静态 ECH 请求超时（$host，总时长上限 ${TOTAL_BUDGET_MS / 1000} 秒）",
                transportObservation = observation(true, false, echConfig.size, records.echConfigSource, records.dohSource.ifBlank { null })
            )
        }
        val boundedClient = httpClient.newBuilder()
            .callTimeout(minOf(CALL_TIMEOUT_MS, callBudgetMs), TimeUnit.MILLISECONDS)
            .build()
        try {
        boundedClient.newCall(request).execute().use { response ->
            val location = response.header("Location")
            if (response.code in REDIRECT_CODES && !location.isNullOrBlank()) {
                val destination = url.toHttpUrlOrNull()?.resolve(location)?.toString()
                    ?: return CatalogFetchOutcome.Rejected("原站返回了无效的跳转地址")
                return CatalogFetchOutcome.Redirect(destination)
            }
            val body = response.body?.byteStream()?.use { it.readBoundedText(MAX_BODY_BYTES) }.orEmpty()
            return CatalogFetchOutcome.Page(
                code = response.code,
                url = url,
                body = body,
                contentType = response.header("Content-Type"),
                redirectCount = redirectCount,
                redirectAlias = redirectAlias,
                transportObservation = observation(
                    offered = true,
                    // REQUIRED policy + a received response means the
                    // ECH handshake was accepted; a rejected config
                    // fails the handshake closed instead.
                    accepted = true,
                    configBytes = echConfig.size,
                    configSource = records.echConfigSource,
                    dohSource = records.dohSource.ifBlank { null }
                ).copy(
                    secureConnection = response.handshake != null,
                    serverCertificateAvailable =
                        response.handshake?.peerCertificates?.isNotEmpty() == true
                )
            )
        }
        } catch (error: CancellationException) {
            throw error
        } catch (error: BodyTooLargeException) {
            throw error
        } catch (error: IOException) {
            throw EchAttemptException(
                observation(true, false, echConfig.size, records.echConfigSource, records.dohSource.ifBlank { null }),
                error
            )
        } catch (error: RuntimeException) {
            // e.g. the vc951473 trust-manager NPE: deterministic, no retry,
            // but diagnostics must still carry stage/code/ECH evidence
            // instead of a generic "failed".
            throw CatalogEchException(
                diagnosticStage = "ech_handshake",
                diagnosticCode = "ech_handshake_failed",
                message = echFailureMessage(host, error),
                cause = error,
                transportObservation = observation(
                    true, false, echConfig.size,
                    records.echConfigSource, records.dohSource.ifBlank { null }
                )
            )
        }
    }

    private fun InputStream.readBoundedText(maxBytes: Long): String {
        val output = ByteArrayOutputStream()
        val buffer = ByteArray(8 * 1024)
        var total = 0L
        while (true) {
            val remaining = maxBytes - total + 1
            val requested = minOf(buffer.size.toLong(), remaining).toInt()
            val count = read(buffer, 0, requested)
            if (count < 0) break
            total += count
            if (total > maxBytes) throw BodyTooLargeException()
            output.write(buffer, 0, count)
        }
        return output.toByteArray().toString(Charsets.UTF_8)
    }

    private class BodyTooLargeException : IOException()

    companion object {
        const val TRANSPORT_NAME = "conscrypt_ech"
        private const val MAX_BODY_BYTES = 2L * 1024 * 1024
        private const val MAX_REDIRECTS = 5
        private const val CONNECT_TIMEOUT_MS = 4_000L
        private const val READ_TIMEOUT_MS = 8_000L
        private const val CALL_TIMEOUT_MS = 10_000L
        /** Whole static fetch (DoH + retries + redirects) hard cap. */
        internal const val TOTAL_BUDGET_MS = 10_000L
        private const val MIN_ATTEMPT_MS = 1_500L
        private const val RETRY_DELAY_MS = 700L

        internal fun remainingStaticBudgetMs(deadlineMs: Long, nowMs: Long): Long =
            (deadlineMs - nowMs).coerceAtLeast(0L)
        private const val USER_AGENT =
            "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36"
        private val REDIRECT_CODES = setOf(300, 301, 302, 303, 307, 308)

        internal fun echFailureCode(error: Throwable): String = when {
            error is SocketTimeoutException -> "ech_timeout"
            error.message?.contains("reset", ignoreCase = true) == true -> "ech_network_reset"
            else -> "ech_handshake_failed"
        }

        internal fun echFailureMessage(host: String, error: Throwable): String = when (echFailureCode(error)) {
            "ech_timeout" -> "静态 ECH 请求超时（$host）"
            "ech_network_reset" -> "静态 ECH 连接被重置（$host）"
            else -> "静态 ECH 握手失败（$host，${error.javaClass.simpleName}）"
        }
    }
}
