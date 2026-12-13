package com.example.javbrowser.ech.catalog

import android.annotation.SuppressLint
import android.content.Context
import android.os.Build
import com.example.javbrowser.ech.BuildConfig
import com.example.javbrowser.ech.browser.BrowserProfileStore
import com.example.javbrowser.ech.gecko.GeckoRuntimeProvider
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.delay
import kotlinx.coroutines.async
import kotlinx.coroutines.awaitAll
import kotlinx.coroutines.coroutineScope
import kotlinx.coroutines.currentCoroutineContext
import kotlinx.coroutines.joinAll
import kotlinx.coroutines.isActive
import kotlinx.coroutines.suspendCancellableCoroutine
import kotlinx.coroutines.TimeoutCancellationException
import kotlinx.coroutines.sync.Semaphore
import kotlinx.coroutines.sync.withPermit
import kotlinx.coroutines.withContext
import kotlinx.coroutines.withTimeout
import kotlinx.coroutines.withTimeoutOrNull
import okhttp3.HttpUrl.Companion.toHttpUrlOrNull
import org.mozilla.geckoview.GeckoResult
import org.mozilla.geckoview.GeckoRuntime
import org.mozilla.geckoview.GeckoWebExecutor
import org.mozilla.geckoview.WebRequest
import org.mozilla.geckoview.WebRequestError
import org.mozilla.geckoview.WebResponse
import org.jsoup.Jsoup
import org.jsoup.nodes.Element
import org.json.JSONArray
import org.json.JSONObject
import java.io.ByteArrayOutputStream
import java.io.IOException
import java.io.InputStream
import java.net.URLEncoder
import java.time.Instant
import java.util.Locale
import java.util.UUID
import java.util.concurrent.ConcurrentHashMap
import kotlin.coroutines.resume
import kotlin.coroutines.resumeWithException

/** JavBrowser's original multi-site search directory and first-page parsers. */
data class CatalogSearchSite(
    val id: String,
    val name: String,
    val host: String,
    val searchUrl: (String) -> String,
    val links: String,
    val card: String,
    val detailPath: Regex,
    val activeHost: String? = null,
    val domainKey: String = host.removePrefix("www."),
    /** Prefer browser navigation where evidence shows the static transport is unsuitable. */
    val preferRenderedTransport: Boolean = false
) {
    val currentHost: String get() = activeHost ?: host
    val homeUrl: String get() = "https://$currentHost/"
    fun withCurrentHost(value: String?): CatalogSearchSite = copy(activeHost = value)

    fun searchUrlFor(query: String): String {
        val original = searchUrl(query)
        val parsed = original.toHttpUrlOrNull() ?: return original
        return parsed.newBuilder().host(currentHost).build().toString()
    }

    fun allows(url: String): Boolean {
        val parsed = url.toHttpUrlOrNull() ?: return false
        return isSafeHttpsUrl(parsed) && parsed.host in allowedHosts()
    }

    /** A new host is accepted only as a secure redirect target from this known site. */
    fun redirectAlias(url: String): String? {
        val parsed = url.toHttpUrlOrNull() ?: return null
        if (!isSafeHttpsUrl(parsed) || !isPublicDnsName(parsed.host) || parsed.host in allowedHosts()) return null
        return parsed.host
    }

    fun allowsRedirectAlias(url: String, aliasHost: String): Boolean {
        val parsed = url.toHttpUrlOrNull() ?: return false
        val normalizedAlias = aliasHost.removePrefix("www.")
        return isSafeHttpsUrl(parsed) && parsed.host in setOf(normalizedAlias, "www.$normalizedAlias")
    }

    private fun allowedHosts(): Set<String> = setOf(host, currentHost)
        .map { it.removePrefix("www.") }
        .flatMap { listOf(it, "www.$it") }
        .toSet()

    private fun isSafeHttpsUrl(url: okhttp3.HttpUrl): Boolean =
        url.scheme == "https" && url.username.isEmpty() && url.password.isEmpty() && url.port == 443

    private fun isPublicDnsName(host: String): Boolean {
        if (host.length > 253 || host.contains(':') || host.endsWith('.')) return false
        val labels = host.split('.')
        if (labels.size < 2 || labels.last().all(Char::isDigit)) return false
        if (host == "localhost" || host.endsWith(".localhost") || host.endsWith(".local") || host.endsWith(".internal")) {
            return false
        }
        if (host.split('.').all { it.toIntOrNull() != null }) return false
        return labels.all { label ->
            label.length in 1..63 && label.matches(Regex("(?i)[a-z0-9](?:[a-z0-9-]*[a-z0-9])?"))
        }
    }
}

data class CatalogSearchItem(
    val title: String,
    val url: String,
    val coverUrl: String?,
    val code: String?,
    val tags: List<String>
)

data class CatalogSiteSearchResult(
    val id: String,
    val name: String,
    val searchUrl: String,
    val status: String,
    val message: String,
    val items: List<CatalogSearchItem>,
    internal val diagnostics: JSONObject? = null
)

internal sealed interface CatalogFetchOutcome {
    data class Redirect(val url: String) : CatalogFetchOutcome
    data class Page(
        val code: Int?,
        val url: String,
        val body: String,
        val contentType: String? = null,
        val redirectCount: Int = 0,
        val redirectAlias: String? = null,
        val transportObservation: CatalogTransportObservation = CatalogTransportObservation()
    ) : CatalogFetchOutcome
    data class Rejected(val message: String, val error: Throwable? = null) : CatalogFetchOutcome
    data class Skipped(
        val message: String,
        val diagnosticStage: String? = null,
        val diagnosticCode: String? = null
    ) : CatalogFetchOutcome
    data class TimedOut(val message: String) : CatalogFetchOutcome
}

internal fun interface CatalogPageFetcher {
    suspend fun fetch(site: CatalogSearchSite, initialUrl: String): CatalogFetchOutcome
}

object UnifiedCatalogSearch {
    private fun path(value: String) = URLEncoder.encode(value, "UTF-8").replace("+", "%20")
    private fun query(value: String) = URLEncoder.encode(value, "UTF-8")

    val sites: List<CatalogSearchSite> = listOf(
        CatalogSearchSite("missav", "MissAV", "missav.ws", { "https://missav.ws/search/${path(it)}" },
            ".thumbnail a[href], .video-item a[href]", ".thumbnail, .video-item",
            Regex("/(?!(?:search|tags?|categories|category|actresses|actors|makers|genres|login|register)/)(?:[a-z0-9-]{1,16}/)?(?=[a-z0-9-]*[0-9])[a-z0-9]+(?:-[a-z0-9]+)+/?", RegexOption.IGNORE_CASE), preferRenderedTransport = true),
        CatalogSearchSite("jable", "Jable.TV", "jable.tv", { "https://jable.tv/search/${path(it)}/" },
            ".video-img-box a[href]", ".video-img-box", Regex("/videos/[^/]+/?", RegexOption.IGNORE_CASE), preferRenderedTransport = true),
        // Rendered-first: static ECH dials the CF ipv4hint and hangs
        // reading response headers (32.7s, vc952136 diagnostics);
        // rendered search returned cards. Static stays as fallback.
        CatalogSearchSite("avjoy", "AvJoy", "avjoy.me", { "https://avjoy.me/search/videos/${path(it)}" },
            ".content-row .content-info a[href]", ".content-row > .col-md-6.col-lg-4.col-xl-3", Regex("/videos?/(?:[0-9]+/)?[^/]+/?", RegexOption.IGNORE_CASE), preferRenderedTransport = true),
        CatalogSearchSite("pigav", "PigAV", "pigav.com", { "https://pigav.com/search?search=${query(it)}&searchTarget=local" },
            ".video-item a[href], .video a[href], .thumbnail a[href], a[href*='/w/'], a[href*='/video/'], a[href*='/videos/']", ".video-item, .video, .thumbnail",
            Regex("/(?:w|videos?)/[^/]+/?", RegexOption.IGNORE_CASE)),
        CatalogSearchSite("avtoday", "AVToday", "avtoday.io", { "https://avtoday.io/search?s=${query(it)}" },
            ".thumbnail a[href], .video-item a[href]", ".thumbnail, .video-item",
            Regex("/(?:[a-z0-9_-]+/)?videos?/[^/]+/?", RegexOption.IGNORE_CASE), preferRenderedTransport = true),
        CatalogSearchSite("javhd", "JavHDPorn", "www.javhdporn.net", { "https://www.javhdporn.net/?s=${query(it)}" },
            "article a[href], .video-item a[href]", "article, .video-item",
            Regex("/(?:videos?/|zh/(?:[^/]+/)?videos?/)?[^/]+/?", RegexOption.IGNORE_CASE)),
        CatalogSearchSite("7mmtv", "7MMTV", "7mmtv.sx", { "https://7mmtv.sx/zh/searchall_search/all/${path(it)}/1.html" },
            "a[href*='_content/']", ".video, .item, li, .thumbnail", Regex("/(?:[a-z]+/)?[a-z_]+_content/[0-9]+/[^/]+[.]html", RegexOption.IGNORE_CASE), preferRenderedTransport = true),
        CatalogSearchSite("avple", "Avple", "avple.tv", { "https://avple.tv/search?key=${query(it)}" },
            "a[href*='/video/']", ".video-item, .video, .card", Regex("/video/[^/]+/?", RegexOption.IGNORE_CASE)),
        CatalogSearchSite("whos", "Whos.tv", "whos.tv", { "https://whos.tv/result?search=${query(it)}" },
            "a[href*='/videos/']", "a.group.block[href^='/videos/']", Regex("/videos/[^/]+/?", RegexOption.IGNORE_CASE), preferRenderedTransport = true),
        CatalogSearchSite("javday", "JAVDAY", "javday.app", { "https://javday.app/search/wd/${path(it)}/" },
            "a.videoBox[href]", ".videoBox", Regex("/videos/[^/]+/?", RegexOption.IGNORE_CASE), preferRenderedTransport = true),
        CatalogSearchSite("supjav", "SUPJAV", "supjav.com", { "https://supjav.com/?s=${query(it)}" },
            ".post a.img[href], .post h3 a[href]", ".post", Regex("/(?:zh/|en/|ja/)?[0-9]+\\.html", RegexOption.IGNORE_CASE)),
        CatalogSearchSite("javrate", "JavRate", "www.javrate.com", { "https://www.javrate.com/search/a%E7%89%87/${path(it.lowercase(Locale.ROOT))}/?tab=movie" },
            ".mgn-item a.movie-card-link[href]", ".mgn-item", Regex("/movie/detail/[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}\\.html", RegexOption.IGNORE_CASE), preferRenderedTransport = true),
        CatalogSearchSite("rou_video", "ROU · 影片", "rou.video", { "https://rou.video/search?q=${query(it)}" },
            "main a.group[href^=/v/]", "a.group", Regex("/v/[A-Za-z0-9_-]+/?")),
        CatalogSearchSite("rou_series", "ROU · 影集", "rou.video", { "https://rou.video/search?q=${query(it)}&tab=series" },
            "main a.group[href^=/s/]", "a.group", Regex("/s/[A-Za-z0-9_-]+/?"))
    )

    private val codeRegex = Regex("(?i)(?<![A-Z0-9])(?:FC2[-_ ]*(?:PPV[-_ ]*)?\\d{5,10}|[A-Z]{2,10}[-_ ]?\\d{1,10}(?:-\\d{2,5})?)(?![A-Z0-9])")

    fun sitesJson(context: Context? = null): JSONObject = JSONObject().put("sites", JSONArray().apply {
        val aliases = context?.let(CatalogSiteDomainStore::load).orEmpty()
        sites.forEach { original ->
            val site = original.withCurrentHost(aliases[original.domainKey])
            put(JSONObject().put("id", site.id).put("name", site.name).put("homeUrl", site.homeUrl)
                .put("excludedFromUnifiedSearch", site.id in EXCLUDED_FROM_UNIFIED_SEARCH))
        }
    })

    suspend fun probeCloudflareTrace(
        runId: String,
        siteId: String,
        context: Context,
        runtime: GeckoRuntime
    ): JSONObject =
        withContext(Dispatchers.IO) {
            val site = sites.firstOrNull { it.id == siteId }
                ?: throw IllegalArgumentException("诊断记录中没有该站点。")
            val targetHost = CatalogDiagnosticStore.siteHost(runId, siteId)
                ?: throw IllegalArgumentException("诊断记录已过期，请重新搜索后再测。")
            val targetUrl = "https://$targetHost/cdn-cgi/trace"
            val savedAlias = CatalogSiteDomainStore.load(context.applicationContext)[site.domainKey]
                ?.takeIf { candidate ->
                    site.allows("https://$candidate/") || site.redirectAlias("https://$candidate/") == candidate
                }
            val siteForSearch = site.withCurrentHost(savedAlias)
            val startedNanos = System.nanoTime()
            val sessionProbe: JSONObject
            val executorProbe: JSONObject
            if (!siteForSearch.allows(targetUrl)) {
                sessionProbe = catalogCloudflareTraceSessionProbeState(
                    "not_supported", targetHost, false,
                    "目标主机不在该目录站点允许的 HTTPS 域名范围内；未发送 session 请求。"
                )
                executorProbe = catalogCloudflareTraceProbeState(
                    "not_supported", targetHost, false,
                    "目标主机不在该目录站点允许的 HTTPS 域名范围内；未发送 executor 请求。"
                )
            } else {
                val sessionRuntimeEvidence = runtimeConfigEvidence(context, runtime)
                val sessionStartedNanos = System.nanoTime()
                sessionProbe = try {
                    withTimeout(TRACE_PROBE_TIMEOUT_MS) {
                        GeckoSessionCloudflareTraceFetcher(context.applicationContext, runtime)
                            .fetch(siteForSearch, targetHost, targetUrl)
                    }
                } catch (error: TimeoutCancellationException) {
                    if (!currentCoroutineContext().isActive) throw error
                    catalogCloudflareTraceSessionProbeState(
                        "probe_failed", targetHost, null,
                        "GeckoSession trace 页面加载或读取文本超时；该超时点无法确认请求是否已发起。"
                    )
                } catch (error: CancellationException) {
                    throw error
                } catch (error: Exception) {
                    catalogCloudflareTraceSessionProbeState(
                        "probe_failed", targetHost, true, catalogFailureMessage(error)
                    )
                }.put("durationMs", ((System.nanoTime() - sessionStartedNanos) / 1_000_000).coerceAtLeast(0))
                    .put("runtimeConfigEvidence", sessionRuntimeEvidence)

                val executorRuntimeEvidence = runtimeConfigEvidence(context, runtime)
                val executorStartedNanos = System.nanoTime()
                executorProbe = try {
                    withTimeout(TRACE_PROBE_TIMEOUT_MS) {
                        fetchCloudflareTrace(targetHost, targetUrl, GeckoWebExecutor(runtime))
                    }
                } catch (error: TimeoutCancellationException) {
                    if (!currentCoroutineContext().isActive) throw error
                    catalogCloudflareTraceProbeState(
                        "probe_failed", targetHost, true,
                        "GeckoWebExecutor trace 请求超时。"
                    )
                } catch (error: CancellationException) {
                    throw error
                } catch (error: Exception) {
                    catalogCloudflareTraceProbeState(
                        "probe_failed", targetHost, true, catalogFailureMessage(error)
                    )
                }.put("durationMs", ((System.nanoTime() - executorStartedNanos) / 1_000_000).coerceAtLeast(0))
                    .put("runtimeConfigEvidence", executorRuntimeEvidence)
            }

            if (!sessionProbe.has("runtimeConfigEvidence")) {
                sessionProbe.put("runtimeConfigEvidence", runtimeConfigEvidence(context, runtime))
            }
            if (!executorProbe.has("runtimeConfigEvidence")) {
                executorProbe.put("runtimeConfigEvidence", runtimeConfigEvidence(context, runtime))
            }
            val result = catalogCloudflareTraceComparison(
                targetHost = targetHost,
                targetUrl = targetUrl,
                sessionProbe = sessionProbe,
                executorProbe = executorProbe
            )
                .put("durationMs", ((System.nanoTime() - startedNanos) / 1_000_000).coerceAtLeast(0))
                .put("completedAtEpochMs", System.currentTimeMillis())

            check(CatalogDiagnosticStore.attachCloudflareTraceComparison(runId, siteId, result)) {
                "诊断记录已过期，请重新搜索后再测。"
            }
            result
        }

    private fun runtimeConfigEvidence(context: Context, runtime: GeckoRuntime): JSONObject {
        val liveSettings = runtime.settings
        return catalogRuntimeConfigEvidence(
            resolverMode = liveSettings.getTrustedRecusiveResolverMode(),
            trustedResolverUri = liveSettings.getTrustedRecursiveResolverUri(),
            defaultResolverUri = liveSettings.getDefaultRecursiveResolverUri(),
            echRuntimeCreationConfigInput = GeckoRuntimeProvider.traceRuntimeCreationEchConfigInput(runtime),
            echCurrentGeneratedConfigFile = GeckoRuntimeProvider.traceCurrentGeneratedEchConfigFile(context),
            runtimeMatchesProviderSingleton = GeckoRuntimeProvider.isCurrentRuntime(runtime)
        )
    }

    @SuppressLint("WrongConstant")
    private suspend fun fetchCloudflareTrace(
        targetHost: String,
        targetUrl: String,
        executor: GeckoWebExecutor
    ): JSONObject = withTimeout(TRACE_PROBE_TIMEOUT_MS) {
        val request = WebRequest.Builder(targetUrl)
            .header("Accept", "text/plain")
            .cacheMode(WebRequest.CACHE_MODE_NO_STORE)
            .build()
        val geckoRequest = withContext(Dispatchers.Main.immediate) {
            executor.fetch(
                request,
                GeckoWebExecutor.FETCH_FLAGS_ANONYMOUS or
                    GeckoWebExecutor.FETCH_FLAGS_NO_REDIRECTS
            )
        }
        val response = geckoRequest.awaitResponse()
        val contentType = response.headers.entries
            .firstOrNull { it.key.equals("content-type", ignoreCase = true) }
            ?.value
        val serverHeader = response.headers.entries
            .firstOrNull { it.key.equals("server", ignoreCase = true) }
            ?.value
        val cfRayHeaderPresent = response.headers.entries.any {
            it.key.equals("cf-ray", ignoreCase = true) && it.value.isNotBlank()
        }
        if (response.statusCode in REDIRECT_CODES || response.redirected) {
            response.body?.close()
            return@withTimeout catalogCloudflareTraceProbeResponse(
                targetHost = targetHost,
                statusCode = response.statusCode,
                redirected = true,
                secure = response.isSecure,
                serverHeader = serverHeader,
                cfRayHeaderPresent = cfRayHeaderPresent,
                contentType = contentType,
                body = ""
            )
        }
        response.setReadTimeoutMillis(TRACE_READ_TIMEOUT_MS)
        val body = try {
            response.body?.use { it.readBoundedText(MAX_TRACE_BODY_BYTES) }.orEmpty()
        } catch (_: BodyTooLargeException) {
            return@withTimeout catalogCloudflareTraceProbeState(
                "probe_failed", targetHost, true, "trace 响应超过 16 KiB 安全读取上限。"
            ).put("httpStatus", response.statusCode)
        }
        catalogCloudflareTraceProbeResponse(
            targetHost = targetHost,
            statusCode = response.statusCode,
            redirected = response.redirected,
            secure = response.isSecure,
            serverHeader = serverHeader,
            cfRayHeaderPresent = cfRayHeaderPresent,
            contentType = contentType,
            body = body
        )
    }

    suspend fun search(
        rawQuery: String,
        context: Context,
        runtime: GeckoRuntime,
        progressToken: String = ""
    ): JSONObject {
        val executor = GeckoWebExecutor(runtime)
        val renderedPageFetcher = GeckoRenderedPageFetcher(context.applicationContext, runtime)
        val settings = BrowserProfileStore.loadBrowserSettings(context.applicationContext)
        // Static search runs on the Conscrypt ECH stack whenever DoH/ECH
        // is enabled: GeckoWebExecutor only uses a site's own published
        // ech= and has no shared-ECH fallback, so Cloudflare sites
        // without ech= went out with plaintext SNI and were reset by
        // the carrier. With DoH explicitly disabled by the user, keep
        // the previous Gecko executor transport.
        EchDoh.configure(if (settings.dohEnabled) settings.dohProviderUrl else null)
        val staticPageFetcher: CatalogPageFetcher = if (settings.dohEnabled) {
            EchStaticPageFetcher()
        } else {
            CatalogPageFetcher { site, url -> fetchSitePage(site, url, executor) }
        }
        return search(
            rawQuery,
            staticPageFetcher,
            renderedPageFetcher,
            diagnosticEnvironment(context.applicationContext),
            diagnosticBuildMetadata(context.applicationContext),
            domainOverrides = CatalogSiteDomainStore.load(context.applicationContext),
            onDomainAliasVerified = { site, host ->
                CatalogSiteDomainStore.remember(context.applicationContext, site, host)
            },
            progressToken = progressToken
        )
    }

    internal suspend fun search(
        rawQuery: String,
        pageFetcher: CatalogPageFetcher,
        renderedPageFetcher: CatalogPageFetcher? = null,
        diagnosticEnvironment: JSONObject = JSONObject(),
        buildMetadata: JSONObject = JSONObject(),
        domainOverrides: Map<String, String> = emptyMap(),
        onDomainAliasVerified: (CatalogSearchSite, String) -> Unit = { _, _ -> },
        searchDeadlineMs: Long = SEARCH_DEADLINE_MS,
        progressToken: String = "",
        onSiteResult: (CatalogSiteSearchResult) -> Unit = {},
        siteTimeoutMs: Long = SITE_TIMEOUT_MS
    ): JSONObject {
        val startedAt = System.currentTimeMillis()
        val startedNanos = System.nanoTime()
        return withContext(Dispatchers.IO) {
            val input = rawQuery.trim().take(160)
            require(input.isNotBlank()) { "请输入关键词或番号" }
            val detectedCode = codeRegex.find(input)?.value?.let(::normalizeCode)
            val term = detectedCode ?: input
            var deadlineExpired = false
            // User decision 2026-12-13: AVToday (verification wall) and
            // Whos.tv (content-bridge) are excluded from unified search
            // only; site definitions stay for direct browsing/search.
            val participatingSites = sites.filter { it.id !in EXCLUDED_FROM_UNIFIED_SEARCH }
            CatalogSearchProgress.begin(progressToken, participatingSites)
            val siteStages = ConcurrentHashMap<String, String>()
            val results = try {
            coroutineScope {
                val activeSites = participatingSites.map { site ->
                    val alias = domainOverrides[site.domainKey]?.takeIf { candidate ->
                        site.allows("https://$candidate/") || site.redirectAlias("https://$candidate/") == candidate
                    }
                    site.withCurrentHost(alias)
                }
                val completed = ConcurrentHashMap<String, CatalogSiteSearchResult>()
                val traces = ConcurrentHashMap<String, CatalogSiteDiagnosticTrace>()
                val semaphore = Semaphore(MAX_CONCURRENT_SITE_SEARCHES)
                val jobs = activeSites.map { site ->
                    async(Dispatchers.IO) {
                        siteStages[site.id] = "queued"
                        val result = try {
                            semaphore.withPermit {
                                // Per-site budget: one hung site must not
                                // eat the whole 45s deadline in silence;
                                // the stage tracker says where it stuck.
                                val trace = CatalogSiteDiagnosticTrace(
                                    site, term, site.searchUrlFor(term)
                                )
                                traces[site.id] = trace
                                withTimeoutOrNull(siteTimeoutMs) {
                                    searchSite(
                                        site,
                                        term,
                                        detectedCode,
                                        pageFetcher,
                                        renderedPageFetcher,
                                        onDomainAliasVerified,
                                        onStage = { stage -> siteStages[site.id] = stage },
                                        trace = trace
                                    )
                                } ?: siteTimeoutResult(
                                    site, term, siteStages[site.id], siteTimeoutMs, trace
                                )
                            }
                        } catch (error: CancellationException) {
                            throw error
                        } catch (error: Exception) {
                            CatalogSiteSearchResult(
                                site.id,
                                site.name,
                                site.searchUrlFor(term),
                                "failed",
                                catalogFailureMessage(error),
                                emptyList()
                            )
                        }
                        completed[site.id] = result
                        CatalogSearchProgress.record(progressToken, result)
                        runCatching { onSiteResult(result) }
                    }
                }
                val completedNormally = withTimeoutOrNull(searchDeadlineMs) {
                    jobs.awaitAll()
                    true
                } ?: false
                if (!completedNormally) {
                    deadlineExpired = true
                    jobs.filterNot { it.isCompleted }.forEach { it.cancel() }
                    jobs.joinAll()
                }
                activeSites.map { site ->
                    completed[site.id]
                        ?: timedOutSiteResult(
                            site, term, searchDeadlineMs, siteStages[site.id], traces[site.id]
                        )
                }
            }
            } finally {
                CatalogSearchProgress.finish(progressToken)
            }
            val mode = if (detectedCode == null) "keyword" else "code"
            val runId = UUID.randomUUID().toString()
            val statusSummary = JSONObject().apply {
                listOf("results", "empty", "action", "unknown", "failed").forEach { status ->
                    put(status, results.count { it.status == status })
                }
            }
            val diagnosticReport = JSONObject()
                .put("schemaVersion", 3)
                .put("runId", runId)
                .put("startedAtEpochMs", startedAt)
                .put("startedAtUtc", Instant.ofEpochMilli(startedAt).toString())
                .put("elapsedMs", ((System.nanoTime() - startedNanos) / 1_000_000).coerceAtLeast(0))
                .put("search", JSONObject()
                    // Diagnostic exports may be shared; never persist user-entered search terms.
                    .put("query", "{query}")
                    .put("normalizedQuery", "{query}")
                    .put("mode", mode))
                .put("build", buildMetadata)
                .put("runtime", diagnosticEnvironment)
                .put("searchDeadlineMs", searchDeadlineMs)
                .put("siteConcurrencyLimit", MAX_CONCURRENT_SITE_SEARCHES)
                .put("deadlineExpired", deadlineExpired)
                .put("progressDelivery", CatalogSearchProgress.deliveryJson(progressToken))
                .put("statusSummary", statusSummary)
                .put("excludedSites", JSONArray().apply {
                    sites.filter { it.id in EXCLUDED_FROM_UNIFIED_SEARCH }.forEach { site ->
                        put(JSONObject()
                            .put("siteId", site.id)
                            .put("siteName", site.name)
                            .put("reason", "excluded_from_unified_search_by_user_decision"))
                    }
                })
                .put("sites", JSONArray().apply {
                    results.forEach { result -> put(result.diagnostics ?: JSONObject()) }
                })
            CatalogDiagnosticStore.save(runId, diagnosticReport.toString(2), listOf(input, term))
            JSONObject()
                .put("query", input)
                .put("normalizedQuery", term)
                .put("mode", mode)
                .put("diagnosticRunId", runId)
                .put("timedOutSites", if (deadlineExpired) results.count { it.message.startsWith(SEARCH_DEADLINE_MESSAGE) } else 0)
                .put("results", JSONArray().apply { results.forEach { put(it.toJson()) } })
        }
    }

    private fun timedOutSiteResult(
        site: CatalogSearchSite,
        term: String,
        searchDeadlineMs: Long,
        stage: String? = null,
        existingTrace: CatalogSiteDiagnosticTrace? = null
    ): CatalogSiteSearchResult {
        val url = site.searchUrlFor(term)
        val trace = existingTrace ?: CatalogSiteDiagnosticTrace(site, term, url)
        trace.recordFetch(
            phase = "search",
            outcome = "deadline",
            durationMs = searchDeadlineMs,
            requestedUrl = url,
            message = SEARCH_DEADLINE_MESSAGE,
            diagnosticStage = stage ?: "unknown",
            diagnosticCode = "search_deadline"
        )
        return CatalogSiteSearchResult(
            site.id,
            site.name,
            url,
            "unknown",
            SEARCH_DEADLINE_MESSAGE,
            emptyList(),
            trace.finish("unknown")
        )
    }

    private fun siteTimeoutResult(
        site: CatalogSearchSite,
        term: String,
        stage: String?,
        siteTimeoutMs: Long = SITE_TIMEOUT_MS,
        existingTrace: CatalogSiteDiagnosticTrace? = null
    ): CatalogSiteSearchResult {
        val url = site.searchUrlFor(term)
        // Reuse the in-flight trace: fetches/parses recorded before the
        // timeout (e.g. avjoy static page, then rendered hang) are the
        // evidence needed to tell why the site died; discarding them
        // left only "deadline, rendered stage" (vc952068).
        val trace = existingTrace ?: CatalogSiteDiagnosticTrace(site, term, url)
        val message = "本站搜索超过 ${siteTimeoutMs / 1000} 秒上限" +
            (stage?.let { "（卡在 $it 阶段）" } ?: "") + "，已停止本站并保留其他站点结果"
        trace.recordFetch(
            phase = "search",
            outcome = "deadline",
            durationMs = siteTimeoutMs,
            requestedUrl = url,
            message = message,
            diagnosticStage = stage ?: "unknown",
            diagnosticCode = "site_timeout"
        )
        return CatalogSiteSearchResult(
            site.id, site.name, url, "unknown", message, emptyList(), trace.finish("unknown")
        )
    }

    private fun diagnosticEnvironment(context: Context): JSONObject {
        val settings = BrowserProfileStore.loadBrowserSettings(context.applicationContext)
        val versionName = runCatching {
            context.packageManager.getPackageInfo(context.packageName, 0).versionName
        }.getOrNull().orEmpty()
        return JSONObject()
            .put("applicationId", context.packageName)
            .put("versionName", versionName)
            .put("androidSdk", Build.VERSION.SDK_INT)
            .put("androidRelease", Build.VERSION.RELEASE)
            .put("geckoViewVersion", "151.0.20260525130955")
            .put(
                "staticTransport",
                if (settings.dohEnabled) {
                    "OkHttp + Conscrypt ECH (own ech= or shared Cloudflare ECH via configured DoH; fail-closed, no plaintext SNI fallback)"
                } else {
                    "GeckoWebExecutor on the shared GeckoRuntime (DoH/ECH disabled in settings)"
                }
            )
            .put("renderedTransport", "private GeckoSession on the same GeckoRuntime")
            .put("anonymousStaticRequests", true)
            .put("dohEnabled", settings.dohEnabled)
            .put("echPreferenceEnabled", settings.echEnabled)
            .put(
                "echPreferenceMeaning",
                "per-fetch transport.ech fields record the ECH config source actually used; " +
                    "this flag alone is only the configured preference"
            )
            .put("httpsOnlyEnabled", settings.httpsOnlyEnabled)
            .put("echFallbackToOriginWhenAllFailed", !settings.echEnabled)
    }

    private fun diagnosticBuildMetadata(context: Context): JSONObject {
        val packageInfo = runCatching {
            context.packageManager.getPackageInfo(context.packageName, 0)
        }.getOrNull()
        val versionCode = packageInfo?.let {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) it.longVersionCode else it.versionCode.toLong()
        } ?: 0L
        return catalogBuildMetadata(
            applicationId = context.packageName,
            versionName = packageInfo?.versionName,
            versionCode = versionCode,
            gitCommitSha = BuildConfig.GIT_COMMIT_SHA,
            githubActionsRunId = BuildConfig.GITHUB_ACTIONS_RUN_ID
        )
    }

    private suspend fun searchSite(
        site: CatalogSearchSite,
        term: String,
        exactCode: String?,
        pageFetcher: CatalogPageFetcher,
        renderedPageFetcher: CatalogPageFetcher?,
        onDomainAliasVerified: (CatalogSearchSite, String) -> Unit,
        onStage: (String) -> Unit = {},
        trace: CatalogSiteDiagnosticTrace =
            CatalogSiteDiagnosticTrace(site, term, site.searchUrlFor(term))
    ): CatalogSiteSearchResult {
        val url = site.searchUrlFor(term)
        var verifiedDomainAlias: String? = null
        fun result(status: String, message: String, items: List<CatalogSearchItem> = emptyList()) =
            CatalogSiteSearchResult(site.id, site.name, url, status, message, items, trace.finish(status))
        fun finalize(value: CatalogSiteSearchResult): CatalogSiteSearchResult {
            verifiedDomainAlias?.let { alias ->
                runCatching { onDomainAliasVerified(site, alias) }
            }
            val updatedSearchUrl = verifiedDomainAlias
                ?.let { site.withCurrentHost(it).searchUrlFor(term) }
                ?: value.searchUrl
            return value.copy(
                searchUrl = updatedSearchUrl,
                diagnostics = trace.finish(value.status, verifiedDomainAlias ?: site.currentHost)
            )
        }
        if (!site.allows(url)) return result("failed", "搜尋網址不在本站允許網域內")
        val preferRenderedTransport = site.preferRenderedTransport &&
            site.currentHost == site.host &&
            renderedPageFetcher != null
        var staticNetworkFailure: String? = null
        val staticFetchStartedAt = System.nanoTime()
        onStage(if (preferRenderedTransport) "rendered" else "static")
        val fetched = if (preferRenderedTransport) {
            val skipped = CatalogFetchOutcome.Skipped("此站点优先使用 GeckoSession 浏览器请求路径")
            trace.recordFetch(
                phase = "static",
                outcome = skipped.diagnosticName(),
                durationMs = 0,
                requestedUrl = url,
                message = skipped.diagnosticMessage()
            )
            null
        } else try {
            pageFetcher.fetch(site, url).also { outcome ->
                trace.recordFetch(
                    phase = "static",
                    outcome = outcome.diagnosticName(),
                    durationMs = (System.nanoTime() - staticFetchStartedAt) / 1_000_000,
                    requestedUrl = url,
                    finalUrl = (outcome as? CatalogFetchOutcome.Page)?.url,
                    statusCode = (outcome as? CatalogFetchOutcome.Page)?.code,
                    body = (outcome as? CatalogFetchOutcome.Page)?.body,
                    contentType = (outcome as? CatalogFetchOutcome.Page)?.contentType,
                    redirectCount = (outcome as? CatalogFetchOutcome.Page)?.redirectCount ?: 0,
                    message = outcome.diagnosticMessage(),
                    error = (outcome as? CatalogFetchOutcome.Rejected)?.error,
                    transportObservation = (outcome as? CatalogFetchOutcome.Page)?.transportObservation,
                    diagnosticStage = (outcome as? CatalogFetchOutcome.Skipped)?.diagnosticStage,
                    diagnosticCode = (outcome as? CatalogFetchOutcome.Skipped)?.diagnosticCode
                )
            }
        } catch (error: CancellationException) {
            throw error
        } catch (error: Exception) {
            trace.recordFetch(
                phase = "static",
                outcome = "error",
                durationMs = (System.nanoTime() - staticFetchStartedAt) / 1_000_000,
                requestedUrl = url,
                message = catalogFailureMessage(error),
                error = error,
                transportObservation = (error as? CatalogEchException)?.transportObservation,
                diagnosticStage = (error as? CatalogEchException)?.diagnosticStage,
                diagnosticCode = (error as? CatalogEchException)?.diagnosticCode
            )
            if (isCatalogNetworkFailure(error)) {
                staticNetworkFailure = catalogFailureMessage(error)
                null
            } else {
                return result("failed", catalogFailureMessage(error))
            }
        }
        when (fetched) {
            null,
            is CatalogFetchOutcome.Page -> Unit
            is CatalogFetchOutcome.Rejected -> return result("failed", fetched.message)
            is CatalogFetchOutcome.TimedOut -> staticNetworkFailure = fetched.message
            is CatalogFetchOutcome.Skipped -> return result("unknown", fetched.message)
            is CatalogFetchOutcome.Redirect -> return result("failed", "原站重定向未能安全完成")
        }

        fun recordParse(
            phase: String,
            page: CatalogFetchOutcome.Page,
            outcome: String,
            startedAtNanos: Long,
            selectorMatchCount: Int = 0,
            candidateCardCount: Int = 0,
            validDetailLinkCount: Int = 0,
            recognizedCardCount: Int = 0,
            emptyMarkerCount: Int = 0,
            challengeDetected: Boolean = false,
            loginDetected: Boolean = false,
            parserErrorType: String? = null,
            itemFieldCounts: JSONObject? = null,
            pageStructure: JSONObject? = null,
            coverEvidence: JSONObject? = null,
            noResultsEvidence: JSONObject? = null
        ) {
            trace.recordParse(JSONObject()
                .put("phase", phase)
                .put("outcome", outcome)
                .put("elapsedMs", ((System.nanoTime() - startedAtNanos) / 1_000_000).coerceAtLeast(0))
                .put("httpStatus", page.code ?: JSONObject.NULL)
                .put("responseUrl", redactCatalogUrl(page.url, term))
                .put("contentType", page.contentType ?: JSONObject.NULL)
                .put("bodyBytes", page.body.toByteArray(Charsets.UTF_8).size)
                .put("bodySha256", catalogBodySha256(page.body))
                .put("resultLinkSelector", site.links)
                .put("cardSelector", site.card)
                .put("selectorMatchCount", selectorMatchCount)
                .put("candidateCardCount", candidateCardCount)
                .put("validDetailLinkCount", validDetailLinkCount)
                .put("recognizedCardCount", recognizedCardCount)
                .put("explicitEmptyMarkerCount", emptyMarkerCount)
                .put("challengeDetected", challengeDetected)
                .put("loginDetected", loginDetected)
                .apply {
                    parserErrorType?.let { put("parserErrorType", it) }
                    itemFieldCounts?.let { put("itemFieldCounts", it) }
                    pageStructure?.let { put("pageStructure", it) }
                    coverEvidence?.let { put("coverEvidence", it) }
                    noResultsEvidence?.let { put("noResultsEvidence", it) }
                })
        }

        fun parsePage(page: CatalogFetchOutcome.Page, phase: String): CatalogSiteSearchResult {
            val parseStartedAt = System.nanoTime()
            val candidateAlias = page.redirectAlias?.takeIf { alias ->
                site.redirectAlias("https://$alias/") == alias
            }
            val pageSite = candidateAlias?.let(site::withCurrentHost) ?: site
            if (!pageSite.allows(page.url) && candidateAlias?.let { site.allowsRedirectAlias(page.url, it) } != true) {
                recordParse(phase, page, "blocked_final_url", parseStartedAt)
                return result("failed", "${phase}页面最终地址不属于本站允许域名")
            }
            if (page.code == 429) {
                recordParse(phase, page, "http_rate_limited", parseStartedAt)
                return result("failed", "${phase}页面被网站暂时限制（HTTP 429），请稍后重试")
            }
            if (page.code != null && page.code !in 200..299) {
                recordParse(phase, page, "http_error", parseStartedAt)
                return result("failed", "${phase}页面暂时无法读取（HTTP ${page.code}）")
            }
            val document = try {
                Jsoup.parse(page.body, page.url)
            } catch (error: Exception) {
                recordParse(phase, page, "parse_error", parseStartedAt, parserErrorType = error.javaClass.name)
                return result("unknown", "${phase}页面解析失败（${error.javaClass.simpleName}: ${error.message.orEmpty().take(120)}）；尚不能判断无结果")
            }
            val visibleText = document.body().text()
            // Positive evidence only (upstream SearchPageClassifier): challenge DOM
            // markers or verification wording; a login redirect path is login evidence.
            val challengeDetected = document.select(CHALLENGE_SELECTORS).isNotEmpty() ||
                CHALLENGE.containsMatchIn(document.title() + " " + visibleText)
            val loginPathDetected = page.url.toHttpUrlOrNull()?.encodedPath?.let {
                Regex("/(?:login|signin|auth)(?:/|$)", RegexOption.IGNORE_CASE).containsMatchIn(it)
            } == true
            val loginDetected = loginPathDetected ||
                LOGIN.containsMatchIn(document.title() + " " + visibleText.take(1200))
            if (candidateAlias != null && !site.allows("https://$candidateAlias/")) {
                val identity = listOf(
                    document.title(),
                    document.selectFirst("meta[property=og:site_name]")?.attr("content").orEmpty(),
                    document.selectFirst("meta[name=application-name]")?.attr("content").orEmpty()
                ).joinToString(" ").lowercase(Locale.ROOT)
                if (matchesKnownSiteIdentity(site.id, identity)) {
                    verifiedDomainAlias = candidateAlias
                } else if (!challengeDetected && !loginDetected) {
                    recordParse(phase, page, "redirect_identity_unverified", parseStartedAt)
                    return result("failed", "${phase}页面跳转到了新域名，但页面身份未确认；该域名未保存")
                }
            }
            val anchors = document.select(site.links)
            val candidateCardCount = document.select(site.card).size
            val validDetailLinkCount = anchors.count { anchor ->
                val target = anchor.absUrl("href")
                pageSite.allows(target) && site.detailPath.matches(target.toHttpUrlOrNull()?.encodedPath.orEmpty())
            }
            fun emptyMarkerEligible(element: Element): Boolean =
                element.closest("nav, header, footer") == null && element.closest(site.card) == null
            val emptyMarkerCount = document.select(
                ".no-results, .no-result, .search-empty, .search-no-results, .search-results-empty, #no-results, [data-search-empty=true]"
            ).count { emptyMarkerEligible(it) && it.text().length < 500 && EMPTY.matches(it.text().trim()) } +
                document.select("main h1, main h2, [role=main] h1, [role=main] h2, .search-results h1, .search-results h2")
                    .count { emptyMarkerEligible(it) && it.text().length < 200 && EMPTY.matches(it.text().trim()) }
            var validLinksWithoutTitle = 0
            var exactCodeFilteredItems = 0
            var anchorsRejectedChrome = 0
            val items = anchors.mapNotNull { anchor ->
                itemFrom(
                    pageSite,
                    anchor,
                    exactCode,
                    onMissingTitle = { validLinksWithoutTitle += 1 },
                    onExactCodeMismatch = { exactCodeFilteredItems += 1 },
                    onChromeRejected = { anchorsRejectedChrome += 1 }
                )
            }.distinctBy { it.url }.take(MAX_ITEMS)
            val itemFieldCounts = JSONObject()
                .put("recognizedItems", items.size)
                .put("itemsWithTitle", items.count { it.title.isNotBlank() })
                .put("itemsWithoutTitle", items.count { it.title.isBlank() })
                .put("validLinksWithoutTitle", validLinksWithoutTitle)
                .put("itemsWithCover", items.count { !it.coverUrl.isNullOrBlank() })
                .put("itemsWithoutCover", items.count { it.coverUrl.isNullOrBlank() })
                .put("itemsWithCode", items.count { !it.code.isNullOrBlank() })
                .put("itemsWithoutCode", items.count { it.code.isNullOrBlank() })
                .put("itemsWithTags", items.count { it.tags.isNotEmpty() })
                .put("itemsWithoutTags", items.count { it.tags.isEmpty() })
                .put("exactCodeFilteredItems", exactCodeFilteredItems)
                .put("anchorsRejectedChrome", anchorsRejectedChrome)
            // Whole-page anchor evidence, not just the result selector: a
            // site that does not support Chinese search answers a Chinese
            // query with a full page (nav + tag cloud / empty list) that
            // simply contains no detail links. That is "no results", not a
            // parser/structure failure, and must not be reported as one.
            // A JS shell (few elements, almost no same-site anchors) and a
            // real structure change (card containers or detail links are
            // present but the selector no longer matches) stay unrecognized.
            val allowedAnchorPaths = document.select("a[href]").mapNotNull { anchor ->
                val target = anchor.absUrl("href")
                target.toHttpUrlOrNull()?.encodedPath?.takeIf { pageSite.allows(target) }
            }
            val detailAnchorCount = allowedAnchorPaths.count { site.detailPath.matches(it) }
            val tagAnchorCount = allowedAnchorPaths.count {
                it.contains("/tags/", ignoreCase = true) || it.contains("/tag/", ignoreCase = true)
            }
            val elementCount = document.allElements.size
            val noResultsPage = candidateCardCount == 0 &&
                validDetailLinkCount == 0 &&
                detailAnchorCount == 0 &&
                allowedAnchorPaths.size >= NO_RESULTS_MIN_ANCHORS &&
                elementCount >= NO_RESULTS_MIN_ELEMENTS
            val noResultsEvidence = JSONObject()
                .put("elementCount", elementCount)
                .put("allowlistedAnchorCount", allowedAnchorPaths.size)
                .put("detailAnchorCount", detailAnchorCount)
                .put("tagAnchorCount", tagAnchorCount)
                .put("candidateCardCount", candidateCardCount)
            // Verification/login/empty wording elsewhere on the page must not
            // discard real result cards (upstream classifier passes hasCards).
            // Only a page with no titled detail cards can be action/empty.
            val titledCardCount = items.size + exactCodeFilteredItems
            val parseOutcome = when {
                items.isNotEmpty() -> "results"
                titledCardCount == 0 && challengeDetected -> "verification_required"
                titledCardCount == 0 && loginDetected -> "login_required"
                titledCardCount == 0 && emptyMarkerCount > 0 -> "explicitly_empty"
                titledCardCount == 0 && noResultsPage -> "no_results"
                else -> "unrecognized"
            }
            recordParse(
                phase,
                page,
                parseOutcome,
                parseStartedAt,
                selectorMatchCount = anchors.size,
                candidateCardCount = candidateCardCount,
                validDetailLinkCount = validDetailLinkCount,
                recognizedCardCount = items.size,
                emptyMarkerCount = emptyMarkerCount,
                challengeDetected = challengeDetected,
                loginDetected = loginDetected,
                itemFieldCounts = itemFieldCounts,
                // Keep the structure evidence for no_results too, so the
                // empty verdict stays auditable from diagnostics alone.
                pageStructure = if (parseOutcome == "unrecognized" || parseOutcome == "no_results") {
                    catalogPageStructureSummary(site, pageSite, document)
                } else null,
                noResultsEvidence = if (parseOutcome == "no_results" || parseOutcome == "unrecognized") {
                    noResultsEvidence
                } else null,
                // Missing covers with recognized cards (AvJoy 0/16 on
                // vc951473) need node-shape evidence, not guesses.
                coverEvidence = if (items.any { it.coverUrl.isNullOrBlank() }) {
                    catalogCoverEvidenceSummary(site, document)
                } else null
            )
            return when (parseOutcome) {
                "results" -> result("results", "${phase}页面识别到 ${items.size} 条首屏结果", items)
                "verification_required" ->
                    result("action", "${phase}页面要求验证；请打开原站完成验证，不能将其误报为无结果")
                "login_required" -> result("action", "${phase}页面要求登录，尚未取得结果")
                "explicitly_empty", "no_results" ->
                    result("empty", "无结果（该站可能不支持中文，换英文或番号试试）")
                else -> result("unknown", "${phase}页面未识别到结果卡片；不能据此判定无结果")
            }
        }

        val staticPage = fetched as? CatalogFetchOutcome.Page
        val staticResult = staticPage?.let { parsePage(it, "静态") }
        val recoverableHttpStatus = staticPage?.code
            ?.takeIf(::isRecoverableCatalogHttpStatus)
            ?.takeIf { staticResult?.status == "failed" }
        val shouldUseRenderedFallback = staticNetworkFailure != null ||
            staticResult == null ||
            staticResult.status == "unknown" ||
            recoverableHttpStatus != null
        if (!shouldUseRenderedFallback || renderedPageFetcher == null) {
            return finalize(staticResult ?: result("failed", staticNetworkFailure ?: "静态搜索请求失败"))
        }
        val fallbackReason = staticNetworkFailure?.let { "静态搜索请求失败（$it）" }
            ?: recoverableHttpStatus?.let { "静态搜索请求返回 HTTP $it" }
            ?: if (preferRenderedTransport) null else "静态页面未识别结果卡片"
        fun withFallbackReason(message: String): String =
            fallbackReason?.let { "$it；$message" } ?: message

        val renderSite = verifiedDomainAlias?.let(site::withCurrentHost) ?: site
        val renderUrl = renderSite.searchUrlFor(term)
        suspend fun fetchRenderedAttempt(phase: String): CatalogFetchOutcome {
            val attemptStartedAt = System.nanoTime()
            val outcome = try {
                renderedPageFetcher.fetch(renderSite, renderUrl)
            } catch (error: CancellationException) {
                throw error
            } catch (error: Exception) {
                trace.recordFetch(
                    phase = phase,
                    outcome = "error",
                    durationMs = (System.nanoTime() - attemptStartedAt) / 1_000_000,
                    requestedUrl = renderUrl,
                    message = catalogFailureMessage(error),
                    error = error
                )
                return CatalogFetchOutcome.Rejected(catalogFailureMessage(error), error)
            }
            trace.recordFetch(
                phase = phase,
                outcome = outcome.diagnosticName(),
                durationMs = (System.nanoTime() - attemptStartedAt) / 1_000_000,
                requestedUrl = renderUrl,
                finalUrl = (outcome as? CatalogFetchOutcome.Page)?.url,
                statusCode = (outcome as? CatalogFetchOutcome.Page)?.code,
                body = (outcome as? CatalogFetchOutcome.Page)?.body,
                contentType = (outcome as? CatalogFetchOutcome.Page)?.contentType,
                redirectCount = (outcome as? CatalogFetchOutcome.Page)?.redirectCount ?: 0,
                message = outcome.diagnosticMessage(),
                error = (outcome as? CatalogFetchOutcome.Rejected)?.error,
                transportObservation = (outcome as? CatalogFetchOutcome.Page)?.transportObservation,
                diagnosticStage = (outcome as? CatalogFetchOutcome.Skipped)?.diagnosticStage,
                diagnosticCode = (outcome as? CatalogFetchOutcome.Skipped)?.diagnosticCode
            )
            return outcome
        }
        onStage("rendered")
        var rendered = fetchRenderedAttempt("rendered")
        if (site.id == "jable" && isGeckoNetworkReset((rendered as? CatalogFetchOutcome.Rejected)?.error)) {
            delay(JABLE_RESET_RETRY_DELAY_MS)
            rendered = fetchRenderedAttempt("rendered_retry")
        }
        val finalResult = when (rendered) {
            is CatalogFetchOutcome.Rejected -> result(
                "failed",
                withFallbackReason("Gecko 动态渲染失败：${rendered.message}")
            )
            is CatalogFetchOutcome.TimedOut -> result(
                "failed",
                withFallbackReason("Gecko 动态渲染超时：${rendered.message}")
            )
            is CatalogFetchOutcome.Skipped -> result(
                "unknown",
                withFallbackReason("${rendered.message}，因此尚不能判断无结果")
            )
            is CatalogFetchOutcome.Redirect -> result(
                "failed",
                withFallbackReason("Gecko 动态渲染返回了未完成的重定向")
            )
            is CatalogFetchOutcome.Page -> {
                val renderedResult = parsePage(rendered, "动态渲染")
                when (renderedResult.status) {
                    "unknown" -> result(
                        "unknown",
                        when {
                            staticNetworkFailure != null ->
                                withFallbackReason("动态渲染页面未识别到结果卡片，不能据此判定无结果")
                            preferRenderedTransport ->
                                "Gecko 动态渲染页面未识别到结果卡片；不能据此判定无结果"
                            else ->
                                "静态与动态渲染页面均未识别到结果卡片；页面结构可能已变化，不能据此判定无结果"
                        }
                    )
                    "failed" -> result(
                        "failed",
                        withFallbackReason("Gecko 动态渲染后仍无法读取：${renderedResult.message}")
                    )
                    else -> if (staticNetworkFailure != null) {
                        renderedResult.copy(message = withFallbackReason(renderedResult.message))
                    } else {
                        renderedResult
                    }
                }
            }
        }
        if (preferRenderedTransport && finalResult.status in setOf("unknown", "failed")) {
            // Upstream tries the static page first and rendering as fallback;
            // a bridge/transport failure must not discard a parseable static
            // page (7MMTV/AvJoy search HTML carries the cards server-side).
            onStage("static_fallback")
            val fallbackStartedAt = System.nanoTime()
            val staticOutcome = try {
                pageFetcher.fetch(site, url)
            } catch (error: CancellationException) {
                throw error
            } catch (error: Exception) {
                trace.recordFetch(
                    phase = "static_fallback",
                    outcome = "error",
                    durationMs = (System.nanoTime() - fallbackStartedAt) / 1_000_000,
                    requestedUrl = url,
                    message = catalogFailureMessage(error),
                    error = error,
                    transportObservation = (error as? CatalogEchException)?.transportObservation,
                    diagnosticStage = (error as? CatalogEchException)?.diagnosticStage,
                    diagnosticCode = (error as? CatalogEchException)?.diagnosticCode
                )
                null
            }
            if (staticOutcome != null) {
                trace.recordFetch(
                    phase = "static_fallback",
                    outcome = staticOutcome.diagnosticName(),
                    durationMs = (System.nanoTime() - fallbackStartedAt) / 1_000_000,
                    requestedUrl = url,
                    finalUrl = (staticOutcome as? CatalogFetchOutcome.Page)?.url,
                    statusCode = (staticOutcome as? CatalogFetchOutcome.Page)?.code,
                    body = (staticOutcome as? CatalogFetchOutcome.Page)?.body,
                    contentType = (staticOutcome as? CatalogFetchOutcome.Page)?.contentType,
                    redirectCount = (staticOutcome as? CatalogFetchOutcome.Page)?.redirectCount ?: 0,
                    message = staticOutcome.diagnosticMessage(),
                    error = (staticOutcome as? CatalogFetchOutcome.Rejected)?.error,
                    transportObservation = (staticOutcome as? CatalogFetchOutcome.Page)?.transportObservation,
                    diagnosticStage = (staticOutcome as? CatalogFetchOutcome.Skipped)?.diagnosticStage,
                    diagnosticCode = (staticOutcome as? CatalogFetchOutcome.Skipped)?.diagnosticCode
                )
                val staticFallbackResult = (staticOutcome as? CatalogFetchOutcome.Page)
                    ?.let { parsePage(it, "静态回退") }
                if (staticFallbackResult != null &&
                    staticFallbackResult.status in setOf("results", "empty", "action")
                ) {
                    return finalize(staticFallbackResult.copy(
                        message = "动态渲染未取得结果（${finalResult.message}）；已改用静态页面：${staticFallbackResult.message}"
                    ))
                }
            }
            // Keep the original rendered classification (bridge failure stays
            // unknown, network failure stays failed) rather than relabeling it
            // as a parser failure.
        }
        return finalize(finalResult)
    }

    // GeckoView documents FETCH_* values as combinable flags; Android lint treats this IntDef as an enum.
    @SuppressLint("WrongConstant")
    private suspend fun fetchSitePage(
        site: CatalogSearchSite,
        initialUrl: String,
        executor: GeckoWebExecutor
    ): CatalogFetchOutcome {
        var currentUrl = initialUrl
        var redirectAlias: String? = null
        for (redirectCount in 0..MAX_REDIRECTS) {
            if (!site.allows(currentUrl) && redirectAlias?.let { site.allowsRedirectAlias(currentUrl, it) } != true) {
                return CatalogFetchOutcome.Rejected("重定向目标不属于本站已允许域名")
            }
            val request = WebRequest.Builder(currentUrl)
                .header("User-Agent", USER_AGENT)
                .header("Accept", "text/html,application/xhtml+xml")
                .header("Accept-Language", "zh-CN,zh;q=0.9,en;q=0.8")
                .cacheMode(WebRequest.CACHE_MODE_NO_STORE)
                .build()
            val response = try {
                withTimeout(REQUEST_TIMEOUT_MS) {
                // GeckoWebExecutor needs an Android Looper when the request is started.
                // Search fan-out runs on Dispatchers.IO, so create the Gecko request on main
                // before awaiting its asynchronous response back on the caller dispatcher.
                val geckoRequest = withContext(Dispatchers.Main.immediate) {
                    executor.fetch(
                        request,
                        GeckoWebExecutor.FETCH_FLAGS_ANONYMOUS or
                            GeckoWebExecutor.FETCH_FLAGS_NO_REDIRECTS
                    )
                }
                geckoRequest.awaitResponse()
                }
            } catch (error: TimeoutCancellationException) {
                if (!currentCoroutineContext().isActive) throw error
                return CatalogFetchOutcome.TimedOut("Gecko 搜索请求超时（${REQUEST_TIMEOUT_MS / 1000} 秒）")
            }
            val location = response.headers.entries
                .firstOrNull { it.key.equals("location", ignoreCase = true) }
                ?.value
            val outcome = if (response.statusCode in REDIRECT_CODES && !location.isNullOrBlank()) {
                response.body?.close()
                val destination = currentUrl.toHttpUrlOrNull()?.resolve(location)?.toString()
                    ?: return CatalogFetchOutcome.Rejected("原站返回了无效的跳转地址")
                val alreadyAllowed = site.allows(destination) ||
                    redirectAlias?.let { site.allowsRedirectAlias(destination, it) } == true
                val discoveredAlias = if (alreadyAllowed) null else site.redirectAlias(destination)
                if (!alreadyAllowed && (discoveredAlias == null || redirectAlias != null)) {
                    CatalogFetchOutcome.Rejected("原站跳转到未允许的域名，已在请求前拦截")
                } else {
                    if (discoveredAlias != null) redirectAlias = discoveredAlias
                    CatalogFetchOutcome.Redirect(destination)
                }
            } else {
                response.setReadTimeoutMillis(READ_TIMEOUT_MS)
                val body = try {
                    response.body?.use { it.readBoundedText(MAX_BODY_BYTES) }.orEmpty()
                } catch (_: BodyTooLargeException) {
                    return CatalogFetchOutcome.Rejected("搜索页面超过安全读取大小")
                }
                val contentType = response.headers.entries
                    .firstOrNull { it.key.equals("content-type", ignoreCase = true) }
                    ?.value
                CatalogFetchOutcome.Page(
                    response.statusCode,
                    currentUrl,
                    body,
                    contentType = contentType,
                    redirectCount = redirectCount,
                    redirectAlias = redirectAlias,
                    transportObservation = CatalogTransportObservation(
                        secureConnection = response.isSecure,
                        serverCertificateAvailable = response.certificate != null
                    )
                )
            }
            when (outcome) {
                is CatalogFetchOutcome.Redirect -> {
                    if (redirectCount == MAX_REDIRECTS) {
                        return CatalogFetchOutcome.Rejected("原站重定向次数超过安全限制")
                    }
                    currentUrl = outcome.url
                }
                is CatalogFetchOutcome.Page,
                is CatalogFetchOutcome.Rejected,
                is CatalogFetchOutcome.TimedOut,
                is CatalogFetchOutcome.Skipped -> return outcome
            }
        }
        return CatalogFetchOutcome.Rejected("原站重定向次数超过安全限制")
    }

    private fun itemFrom(
        site: CatalogSearchSite,
        anchor: Element,
        exactCode: String?,
        onMissingTitle: () -> Unit,
        onExactCodeMismatch: () -> Unit,
        onChromeRejected: () -> Unit = {}
    ): CatalogSearchItem? {
        if (!UnifiedCatalogSearch.run { site.allows(anchor.absUrl("href")) }) return null
        val url = anchor.absUrl("href").substringBefore('#')
        val path = url.toHttpUrlOrNull()?.encodedPath ?: return null
        if (!site.detailPath.matches(path)) return null
        if (isChromeAnchor(anchor)) {
            onChromeRejected()
            return null
        }
        val card = anchor.closest(site.card) ?: nearestResultCard(site, anchor, url) ?: anchor
        // Section headers ("大家都在搜" etc.) are never a video title; skip them
        // and fall through to img alt / link text (upstream SearchHtmlParser).
        val title = sequenceOf(
            anchor.attr("title"),
            anchor.attr("aria-label"),
            card.select(".title, .video-title, .video-name, .content-title, h2, h3, h4")
                .firstOrNull { it.text().isNotBlank() && !isSectionHeader(it.text()) }?.text().orEmpty(),
            anchor.selectFirst("img[alt]")?.attr("alt").orEmpty(),
            card.selectFirst("img[alt]")?.attr("alt").orEmpty(),
            anchor.text()
        ).map { it.trim() }
            .firstOrNull { it.isNotBlank() && !isSectionHeader(it) }.orEmpty()
        if (title.isBlank()) {
            onMissingTitle()
            return null
        }
        val titleCode = extractCode(title)
        // Keyword results often carry the code only in the detail slug; upstream
        // extracted from title + href. Strict slug form (>=3 digits, bounded)
        // keeps generic slugs ("avjoy-2") and UUID fragments from becoming codes.
        val slugCode = extractSlugCode(path)
        val rouCode = if (site.id == "rou_video" || site.id == "rou_series") {
            extractCode(card.select("span.truncate").text())
        } else null
        var code = rouCode ?: titleCode ?: slugCode
        if (exactCode != null) {
            val exactEvidence = listOfNotNull(code, extractCode(url))
                .any { comparableCode(it) == comparableCode(exactCode) }
            if (!exactEvidence) {
                onExactCodeMismatch()
                return null
            }
            code = exactCode
        }
        val imageUrl = coverUrlFrom(card) ?: coverUrlFromSiblingCard(site, anchor, path)
        // Variant badges live in the card, not necessarily in the title.
        val badgeText = card.select(".badge, .tag, .label, .chip, [class*=badge]")
            .joinToString(" ") { it.text() }
        val evidence = "$title $url $badgeText"
        val tags = buildList {
            if (evidence.contains("中文字幕") || evidence.contains("中文")) add("中文字幕")
            if (evidence.contains("uncensored", true) || evidence.contains("無碼")) add("無碼")
            if (Regex("(?i)(?<![a-z0-9])4k(?![a-z0-9])").containsMatchIn(evidence)) add("4K")
        }
        return CatalogSearchItem(title.take(240), url, imageUrl, code, tags)
    }

    /**
     * Rendered-DOM readiness signature (upstream SearchDomReadiness): a page is
     * ready when titled detail cards (or an explicit empty/challenge state) are
     * present; the caller waits for two identical consecutive signatures so
     * JS-rendered cards (JAVDAY shell, Whos/7MMTV) are not snapshotted early.
     * In-memory only; never written to diagnostics.
     */
    internal fun catalogSnapshotSignature(site: CatalogSearchSite, html: String, url: String): String? {
        val document = runCatching { Jsoup.parse(html, url) }.getOrNull() ?: return null
        val titledPaths = document.select(site.links).mapNotNull { anchor ->
            // PigAV vc951539: 16 titled /videos/:slug anchors sat in
            // page chrome; counting them made the snapshot "ready"
            // before real cards rendered, then itemFrom rejected
            // every one. Readiness must use the same chrome rule.
            if (isChromeAnchor(anchor)) return@mapNotNull null
            val target = anchor.absUrl("href").substringBefore('#')
            val path = target.toHttpUrlOrNull()?.encodedPath ?: return@mapNotNull null
            if (!site.allows(target) || !site.detailPath.matches(path)) return@mapNotNull null
            val card = anchor.closest(site.card)
            val hasTitle = anchor.attr("title").isNotBlank() || anchor.text().isNotBlank() ||
                anchor.selectFirst("img[alt]")?.attr("alt").orEmpty().isNotBlank() ||
                card?.selectFirst(".title, .video-title, .video-name, .content-title, h2, h3, h4")
                    ?.text().orEmpty().isNotBlank()
            path.takeIf { hasTitle }
        }.distinct().sorted()
        if (titledPaths.isNotEmpty()) return "cards:" + titledPaths.take(MAX_ITEMS).joinToString("|")
        val visibleText = document.body().text()
        if (document.select(CHALLENGE_SELECTORS).isNotEmpty() ||
            CHALLENGE.containsMatchIn(document.title() + " " + visibleText)
        ) return "blocked"
        val empty = document.select(
            ".no-results, .no-result, .search-empty, .search-no-results, .search-results-empty, #no-results, main h1, main h2"
        ).any { it.text().length < 500 && EMPTY.matches(it.text().trim()) }
        return if (empty) "empty" else null
    }

    private fun isSectionHeader(text: String): Boolean = text.trim() in SECTION_HEADERS

    private fun extractCode(value: String): String? =
        codeRegex.find(value)?.value?.let(::normalizeCode)

    private fun comparableCode(value: String): String =
        value.uppercase(Locale.ROOT).replace(Regex("[^A-Z0-9]"), "")

    private fun extractSlugCode(path: String): String? {
        val match = SLUG_CODE.find(path) ?: return null
        val prefix = match.groupValues[2].ifBlank { match.groupValues[1] }.uppercase(Locale.ROOT)
        if (prefix in SLUG_CODE_STOP_WORDS) return null
        return normalizeCode(match.value.trim('/', '-', '_', '.'))
    }

    /**
     * AvJoy vc951539: 16 cards each carry an https <img>, yet cover
     * count was 0 — the title anchor (.content-info a) is not inside
     * the card element that holds the cover, so closest(card) misses
     * and the anchor itself becomes the "card". When the resolved
     * card has no cover, walk ancestors and take the cover from a
     * sibling card element that links to the same detail path.
     */
    private fun coverUrlFromSiblingCard(
        site: CatalogSearchSite,
        anchor: Element,
        detailPath: String
    ): String? {
        for (ancestor in anchor.parents().take(MAX_CARD_ANCESTOR_DEPTH)) {
            for (candidate in ancestor.select(site.card)) {
                val linksSameDetail = candidate.select("a[href]").any { link ->
                    link.absUrl("href").substringBefore('#')
                        .toHttpUrlOrNull()?.encodedPath == detailPath
                }
                if (linksSameDetail) coverUrlFrom(candidate)?.let { return it }
            }
        }
        return null
    }

    private fun isChromeAnchor(anchor: Element): Boolean =
        anchor.parents().any {
            it.tagName() in setOf("nav", "header", "footer") || it.hasClass("advertisement")
        }

    private fun coverUrlFrom(card: Element): String? {
        // First <img> may be a placeholder/avatar; scan all card images and
        // lazy-load attributes (incl. srcset) before giving up.
        for (img in card.select("img")) {
            for (attr in listOf("data-src", "data-lazy-src", "data-original", "src")) {
                val value = img.absUrl(attr)
                // Upstream accepts any http(s) cover URL; rejecting plain
                // http here dropped every cover on cards whose CDN still
                // emits http:// image URLs.
                if (value.toHttpUrlOrNull() != null) return value
            }
            for (attr in listOf("data-srcset", "srcset")) {
                val first = img.attr(attr).substringBefore(',').trim().substringBefore(' ')
                if (first.isNotBlank()) {
                    val value = img.absUrl("src").let { base ->
                        runCatching { java.net.URI(base.ifBlank { img.baseUri() }).resolve(first).toString() }
                            .getOrNull().orEmpty()
                    }
                    if (value.toHttpUrlOrNull() != null) return value
                }
            }
        }
        for (video in card.select("video[poster]")) {
            val value = video.absUrl("poster")
            if (value.toHttpUrlOrNull() != null) return value
        }
        for (source in card.select("picture source[srcset], source[srcset]")) {
            val first = source.attr("srcset").substringBefore(',').trim().substringBefore(' ')
            if (first.isNotBlank()) {
                val value = runCatching {
                    java.net.URI(source.baseUri()).resolve(first).toString()
                }.getOrNull().orEmpty()
                if (value.toHttpUrlOrNull() != null) return value
            }
        }
        // Some sites paint the poster as a div background-image (JAVDAY
        // .videoBox-cover upstream); cover-like classes first, this card only.
        val candidates = listOf(card) + card.select("[style]")
        val ordered = candidates.sortedBy { element ->
            val cls = element.className().lowercase(Locale.ROOT)
            if (cls.contains("cover") || cls.contains("thumb") || cls.contains("poster") ||
                cls.contains("image") || cls.contains("preview")) 0 else 1
        }
        for (element in ordered) {
            val raw = BACKGROUND_IMAGE_URL.find(element.attr("style"))?.groupValues?.get(1) ?: continue
            val resolved = runCatching { java.net.URI(element.baseUri()).resolve(raw).toString() }
                .getOrNull() ?: continue
            if (resolved.toHttpUrlOrNull() != null) return resolved
        }
        return null
    }

    private fun nearestResultCard(site: CatalogSearchSite, anchor: Element, detailUrl: String): Element? {
        val detailPath = detailUrl.toHttpUrlOrNull()?.encodedPath ?: return null
        return anchor.parents().take(MAX_CARD_ANCESTOR_DEPTH).firstOrNull { candidate ->
            if (candidate.selectFirst("img") == null) return@firstOrNull false
            val detailPaths = candidate.select(site.links)
                .mapNotNull { link ->
                    val target = link.absUrl("href").substringBefore('#').toHttpUrlOrNull() ?: return@mapNotNull null
                    target.encodedPath.takeIf {
                        site.allows(target.toString()) && site.detailPath.matches(it)
                    }
                }
                .distinct()
            val hasTitleEvidence = candidate.selectFirst(".title, .video-title, .video-name, .content-title, h2, h3, h4") != null ||
                candidate.select(site.links).any { link ->
                    val target = link.absUrl("href").substringBefore('#').toHttpUrlOrNull() ?: return@any false
                    target.encodedPath == detailPath && (
                        link.attr("title").isNotBlank() ||
                            link.text().isNotBlank() ||
                            link.selectFirst("img")?.attr("alt").orEmpty().isNotBlank()
                        )
                }
            detailPaths.size == 1 && detailPaths.single() == detailPath && hasTitleEvidence
        }
    }

    private fun normalizeCode(value: String): String {
        val compact = value.trim().uppercase(Locale.ROOT).replace('_', '-').replace(Regex("\\s+"), "-")
        if (compact.startsWith("FC2")) {
            val digits = Regex("\\d{5,10}").find(compact)?.value.orEmpty()
            return "FC2-PPV-$digits"
        }
        // "SSIS123" and "SSIS-123" are the same code; canonical form carries
        // the hyphen (upstream SearchQueryNormalizer.extractCode).
        val hyphenated = compact.replace(Regex("(?<=[A-Z])(?=\\d)"), "-")
        return hyphenated.replace(Regex("-+"), "-")
    }

    private fun matchesKnownSiteIdentity(siteId: String, evidence: String): Boolean {
        val markers = when (siteId) {
            "missav" -> listOf("missav")
            "jable" -> listOf("jable")
            "avjoy" -> listOf("avjoy")
            "pigav" -> listOf("pigav")
            "avtoday" -> listOf("avtoday")
            "javhd" -> listOf("javhdporn", "javhd")
            "7mmtv" -> listOf("7mmtv")
            "avple" -> listOf("avple")
            "whos" -> listOf("whos.tv", "whos")
            "javday" -> listOf("javday")
            "supjav" -> listOf("supjav")
            "javrate" -> listOf("javrate")
            "rou_video", "rou_series" -> listOf("rou.video", "rou video")
            else -> emptyList()
        }
        return markers.any { evidence.contains(it, ignoreCase = true) }
    }

    internal fun CatalogSiteSearchResult.toJson() = JSONObject()
        .put("id", id).put("name", name).put("searchUrl", searchUrl)
        .put("status", status).put("message", message)
        .put("items", JSONArray().apply {
            items.forEach { item -> put(JSONObject()
                .put("title", item.title).put("url", item.url)
                .put("coverUrl", item.coverUrl ?: JSONObject.NULL)
                .put("code", item.code ?: JSONObject.NULL)
                .put("tags", JSONArray(item.tags))) }
        })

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

    // Static ECH sites finish in seconds; rendered sites queue on the
    // render-slot semaphore inside their site permit, so a low site
    // cap starved late sites into the deadline (avjoy/whos, vc951555).
    internal const val MAX_CONCURRENT_SITE_SEARCHES = 8
    internal const val SITE_TIMEOUT_MS = 40_000L
    internal val EXCLUDED_FROM_UNIFIED_SEARCH = setOf("avtoday", "whos")
    internal const val SEARCH_DEADLINE_MS = 45_000L
    private const val SEARCH_DEADLINE_MESSAGE = "综合搜索达到 45 秒上限，已取消本站未完成请求并返回其他已完成站点结果"
    private const val MAX_BODY_BYTES = 2L * 1024 * 1024
    private const val MAX_REDIRECTS = 5
    private const val MAX_ITEMS = 30
    // A full server-rendered page (nav/tag cloud/empty list) vs a JS shell:
    // device evidence avple tag cloud = 184 elements / 41 same-site anchors,
    // pigav static shell = 79 / 0, javrate rendered shell = 22 / 0.
    private const val NO_RESULTS_MIN_ELEMENTS = 80
    private const val NO_RESULTS_MIN_ANCHORS = 10
    private const val MAX_CARD_ANCESTOR_DEPTH = 6
    private const val REQUEST_TIMEOUT_MS = 14_000L
    private const val JABLE_RESET_RETRY_DELAY_MS = 250L
    private const val READ_TIMEOUT_MS = 12_000L
    private const val TRACE_PROBE_TIMEOUT_MS = 8_000L
    private const val TRACE_READ_TIMEOUT_MS = 5_000L
    private const val MAX_TRACE_BODY_BYTES = 16 * 1024L
    private const val USER_AGENT = "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36"
    private const val CHALLENGE_SELECTORS =
        "#challenge-form, #cf-challenge-running, #cf-please-wait, .cf-browser-verification, #challenge-stage, #challenge-running"
    private val CHALLENGE = Regex("just a moment|checking your browser|verify (?:that )?you are human|verifying you are human|performing security verification|access denied|已被封鎖|驗證您是人類|验证您是真人|確認您是真人|正在驗證|正在验证|檢查您的瀏覽器|检查您的浏览器", RegexOption.IGNORE_CASE)
    private val LOGIN = Regex("sign in to continue|login to continue|請先登入|请先登录|需要登入", RegexOption.IGNORE_CASE)
    private val EMPTY = Regex("^(?:(?:sorry|抱歉|很抱歉)[,，!！:：.。]?\\s*)?(?:no (?:matching )?(?:search )?(?:results?|videos?|items?)(?: (?:were )?found)?|nothing (?:was )?found|沒有(?:找到)?(?:任何|符合條件的|符合的|相關的|相關)?(?:搜尋|搜索)?(?:結果|影片|項目)|查無(?:搜尋|搜索)?(?:結果|資料)|找不到(?:任何|符合條件的|符合的|相關)?(?:結果|影片|資料)|未找到(?:任何|相關的|相关的|相關|相关)?(?:搜尋|搜索)?(?:結果|结果|影片|视频)|検索結果(?:が|は)?(?:ありません|見つかりません)|該当する(?:動画|結果)(?:が|は)?ありません)(?:[.!。！:：,，\\s-].*)?$", RegexOption.IGNORE_CASE)
    private val SLUG_CODE = Regex(
        "(?i)(?:^|[/_-])(FC2[-_]?(?:PPV[-_]?)?\\d{5,10}|([A-Z]{2,10})[-_]?\\d{3,10}(?:[-_]\\d{2,5})?)(?=$|[/_.-])"
    )
    private val SLUG_CODE_STOP_WORDS = setOf(
        "VIDEO", "VIDEOS", "WATCH", "DETAIL", "MOVIE", "MOVIES", "SEARCH", "CATEGORY",
        "TAG", "TAGS", "PAGE", "POST", "PLAY", "CONTENT", "RESULT", "RESULTS"
    )
    private val BACKGROUND_IMAGE_URL = Regex("background-image\\s*:\\s*url\\(['\"]?([^)'\"]+)")
    private val SECTION_HEADERS = setOf(
        "大家都在搜", "热门搜索", "热门推荐", "正在热播", "最新上架", "最新视频",
        "排行榜", "猜你喜欢", "相关推荐", "更多视频", "全部视频", "热门视频",
        "精选推荐", "编辑推荐", "今日热门", "本周热门", "最新发布",
        "Trending", "Trending Now", "Popular", "Recommended", "Latest Videos"
    )
    private val REDIRECT_CODES = setOf(300, 301, 302, 303, 307, 308)
}

private fun CatalogFetchOutcome.diagnosticName(): String = when (this) {
    is CatalogFetchOutcome.Page -> "page"
    is CatalogFetchOutcome.Redirect -> "redirect"
    is CatalogFetchOutcome.Rejected -> "rejected"
    is CatalogFetchOutcome.TimedOut -> "timeout"
    is CatalogFetchOutcome.Skipped -> "skipped"
}

private fun CatalogFetchOutcome.diagnosticMessage(): String? = when (this) {
    is CatalogFetchOutcome.Page -> null
    is CatalogFetchOutcome.Redirect -> "Redirect returned; not followed by this fetch stage."
    is CatalogFetchOutcome.Rejected -> message
    is CatalogFetchOutcome.TimedOut -> message
    is CatalogFetchOutcome.Skipped -> message
}

private class BodyTooLargeException : IOException()

private fun isRecoverableCatalogHttpStatus(status: Int): Boolean =
    status == 403 || status == 408 || status == 425 || status in 500..599

private fun isGeckoNetworkReset(error: Throwable?): Boolean {
    var cause = error ?: return false
    while (true) {
        if (cause is WebRequestError) {
            return cause.category == WebRequestError.ERROR_CATEGORY_NETWORK &&
                cause.code == WebRequestError.ERROR_NET_RESET
        }
        val next = cause.cause ?: break
        if (next === cause) break
        cause = next
    }
    return false
}

private fun isCatalogNetworkFailure(error: Throwable): Boolean {
    var cause = error
    while (true) {
        if (cause is CatalogEchException) return true
        if (cause is WebRequestError && cause.category == WebRequestError.ERROR_CATEGORY_NETWORK) {
            return true
        }
        val next = cause.cause ?: break
        if (next === cause) break
        cause = next
    }
    return false
}

private suspend fun GeckoResult<WebResponse>.awaitResponse(): WebResponse =
    suspendCancellableCoroutine { continuation ->
        continuation.invokeOnCancellation {
            runCatching { this@awaitResponse.cancel() }
        }
        accept(
            { response ->
                if (continuation.isActive) {
                    continuation.resume(response ?: error("GeckoView returned no response."))
                } else {
                    runCatching { response?.body?.close() }
                }
            },
            { error ->
                if (continuation.isActive) {
                    continuation.resumeWithException(
                        error ?: IllegalStateException("GeckoView request failed.")
                    )
                }
            }
        )
    }

internal fun catalogFailureMessage(error: Throwable): String {
    if (error is CatalogEchException) return error.message ?: "静态 ECH 请求失败"
    var cause = error
    while (true) {
        if (cause is WebRequestError) {
            val category = when (cause.category) {
                WebRequestError.ERROR_CATEGORY_NETWORK -> "network"
                WebRequestError.ERROR_CATEGORY_SECURITY -> "security"
                WebRequestError.ERROR_CATEGORY_CONTENT -> "content"
                WebRequestError.ERROR_CATEGORY_URI -> "uri"
                WebRequestError.ERROR_CATEGORY_PROXY -> "proxy"
                WebRequestError.ERROR_CATEGORY_SAFEBROWSING -> "safebrowsing"
                else -> "unknown"
            }
            val summary = when (cause.code) {
                WebRequestError.ERROR_NET_RESET -> "连接被重置"
                WebRequestError.ERROR_NET_INTERRUPT -> "网络请求中断"
                WebRequestError.ERROR_NET_TIMEOUT -> "网络请求超时"
                WebRequestError.ERROR_UNKNOWN_HOST -> "无法解析站点域名"
                WebRequestError.ERROR_CONNECTION_REFUSED -> "站点拒绝连接"
                WebRequestError.ERROR_SECURITY_SSL,
                WebRequestError.ERROR_SECURITY_BAD_CERT -> "TLS 安全连接验证失败"
                else -> "Gecko 网络请求失败"
            }
            return "$summary（Gecko error=0x${cause.code.toString(16)}，category=0x${cause.category.toString(16)}/$category）"
        }
        val next = cause.cause ?: break
        if (next === cause) break
        cause = next
    }
    return when (error) {
        is java.net.UnknownHostException -> "无法解析站点域名（${error.javaClass.simpleName}）"
        is javax.net.ssl.SSLException -> "TLS 安全连接失败（${error.javaClass.simpleName}）"
        is java.net.SocketTimeoutException -> "站点响应超时（${error.javaClass.simpleName}）"
        is IOException -> "网络读取失败（${error.javaClass.simpleName}${error.message?.takeIf { it.isNotBlank() }?.let { ": ${it.take(120)}"}.orEmpty()}）"
        else -> "请求失败（${error.javaClass.simpleName}${error.message?.takeIf { it.isNotBlank() }?.let { ": ${it.take(120)}"}.orEmpty()}）"
    }
}
