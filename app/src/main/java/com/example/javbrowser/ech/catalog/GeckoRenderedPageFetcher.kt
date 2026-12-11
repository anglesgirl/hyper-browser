package com.example.javbrowser.ech.catalog

import android.os.Handler
import android.os.Looper
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.TimeoutCancellationException
import kotlinx.coroutines.currentCoroutineContext
import kotlinx.coroutines.isActive
import kotlinx.coroutines.suspendCancellableCoroutine
import kotlinx.coroutines.sync.Semaphore
import kotlinx.coroutines.sync.withPermit
import kotlinx.coroutines.withContext
import kotlinx.coroutines.withTimeout
import org.json.JSONObject
import org.mozilla.geckoview.AllowOrDeny
import org.mozilla.geckoview.GeckoResult
import org.mozilla.geckoview.GeckoRuntime
import org.mozilla.geckoview.GeckoSession
import org.mozilla.geckoview.GeckoSessionSettings
import org.mozilla.geckoview.WebRequestError
import java.util.concurrent.atomic.AtomicBoolean
import java.util.concurrent.atomic.AtomicInteger
import kotlin.coroutines.resume

/**
 * Dynamic-search fallback. It uses a private GeckoSession on the exact runtime
 * used by GeckoWebExecutor, so ECH/DoH policy remains in Gecko and there is no
 * alternate WebView/OkHttp route if Gecko setup or an ECH request fails.
 */
internal class GeckoRenderedPageFetcher(
    private val runtime: GeckoRuntime
) : CatalogPageFetcher {
    private val renderedAttempts = AtomicInteger()

    override suspend fun fetch(
        site: CatalogSearchSite,
        initialUrl: String
    ): CatalogFetchOutcome = renderSlots.withPermit {
        if (!site.allows(initialUrl)) {
            return@withPermit CatalogFetchOutcome.Rejected("动态渲染网址不在本站允许域名内")
        }
        if (renderedAttempts.incrementAndGet() > MAX_RENDERED_FALLBACKS) {
            return@withPermit CatalogFetchOutcome.Skipped("已达到动态渲染回退次数上限")
        }
        try {
            withTimeout(RENDER_TIMEOUT_MS) {
                withContext(Dispatchers.Main.immediate) {
                    fetchOnMain(site, initialUrl)
                }
            }
        } catch (error: TimeoutCancellationException) {
            if (!currentCoroutineContext().isActive) throw error
            CatalogFetchOutcome.Rejected("Gecko 动态渲染超时（${RENDER_TIMEOUT_MS / 1000} 秒）")
        } catch (error: CancellationException) {
            throw error
        } catch (error: Exception) {
            CatalogFetchOutcome.Rejected(catalogFailureMessage(error))
        }
    }

    private suspend fun fetchOnMain(
        site: CatalogSearchSite,
        initialUrl: String
    ): CatalogFetchOutcome = suspendCancellableCoroutine { continuation ->
        val mainHandler = Handler(Looper.getMainLooper())
        val finished = AtomicBoolean(false)
        val session = GeckoSession(
            GeckoSessionSettings.Builder()
                .usePrivateMode(true)
                .allowJavascript(true)
                .build()
        )

        fun closeSession() {
            runCatching { session.close() }
        }

        fun finish(outcome: CatalogFetchOutcome) {
            if (!finished.compareAndSet(false, true)) return
            mainHandler.removeCallbacksAndMessages(null)
            closeSession()
            if (continuation.isActive) continuation.resume(outcome)
        }

        continuation.invokeOnCancellation {
            if (finished.compareAndSet(false, true)) {
                mainHandler.removeCallbacksAndMessages(null)
                if (Looper.myLooper() == Looper.getMainLooper()) {
                    closeSession()
                } else {
                    mainHandler.post(::closeSession)
                }
            }
        }

        try {
            session.navigationDelegate = object : GeckoSession.NavigationDelegate {
                override fun onLoadRequest(
                    session: GeckoSession,
                    request: GeckoSession.NavigationDelegate.LoadRequest
                ): GeckoResult<AllowOrDeny>? =
                    if (site.allows(request.uri)) null else GeckoResult.fromValue(AllowOrDeny.DENY)

                override fun onNewSession(
                    session: GeckoSession,
                    uri: String
                ): GeckoResult<GeckoSession>? = null

                override fun onLoadError(
                    session: GeckoSession,
                    uri: String?,
                    error: WebRequestError
                ): GeckoResult<String>? {
                    finish(CatalogFetchOutcome.Rejected(catalogFailureMessage(error)))
                    return null
                }
            }
            session.progressDelegate = object : GeckoSession.ProgressDelegate {
                override fun onPageStop(session: GeckoSession, success: Boolean) {
                    if (!success) {
                        finish(CatalogFetchOutcome.Rejected("Gecko 动态渲染未能完成页面加载"))
                        return
                    }
                    mainHandler.postDelayed({
                        if (!finished.get()) {
                            val script = "JSON.stringify({url:location.href,html:document.documentElement?document.documentElement.outerHTML.slice(0,$MAX_RENDERED_HTML_CHARS):''})"
                            session.evaluateJS(script).accept(
                                { value ->
                                    val jsonText = value as? String
                                    val payload = jsonText?.let { runCatching { JSONObject(it) }.getOrNull() }
                                    if (payload == null) {
                                        finish(CatalogFetchOutcome.Rejected("Gecko 动态渲染未返回可读取的页面内容"))
                                        return@accept
                                    }
                                    val finalUrl = payload.optString("url", initialUrl)
                                    val html = payload.optString("html")
                                    when {
                                        !site.allows(finalUrl) -> finish(
                                            CatalogFetchOutcome.Rejected("动态渲染最终地址不属于本站允许域名")
                                        )
                                        html.isBlank() -> finish(
                                            CatalogFetchOutcome.Rejected("Gecko 动态渲染页面内容为空")
                                        )
                                        html.length >= MAX_RENDERED_HTML_CHARS ||
                                            html.toByteArray(Charsets.UTF_8).size > MAX_RENDERED_BODY_BYTES -> finish(
                                            CatalogFetchOutcome.Rejected("动态渲染页面超过安全读取大小")
                                        )
                                        else -> finish(CatalogFetchOutcome.Page(null, finalUrl, html))
                                    }
                                },
                                { error ->
                                    finish(
                                        CatalogFetchOutcome.Rejected(
                                            catalogFailureMessage(error ?: IllegalStateException("Gecko DOM extraction failed"))
                                        )
                                    )
                                }
                            )
                        }
                    }, DOM_SETTLE_DELAY_MS)
                }
            }
            session.open(runtime)
            session.loadUri(initialUrl)
        } catch (error: Exception) {
            finish(CatalogFetchOutcome.Rejected(catalogFailureMessage(error)))
        }
    }

    private companion object {
        const val MAX_CONCURRENT_RENDERERS = 2
        const val MAX_RENDERED_FALLBACKS = 3
        const val MAX_RENDERED_HTML_CHARS = 2_000_000
        const val MAX_RENDERED_BODY_BYTES = 2 * 1024 * 1024
        const val RENDER_TIMEOUT_MS = 12_000L
        const val DOM_SETTLE_DELAY_MS = 1_000L
        val renderSlots = Semaphore(MAX_CONCURRENT_RENDERERS)
    }
}
