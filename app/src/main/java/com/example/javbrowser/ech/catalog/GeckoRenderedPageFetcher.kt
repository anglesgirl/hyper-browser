package com.example.javbrowser.ech.catalog

import android.content.Context
import android.os.Handler
import android.os.Looper
import android.os.SystemClock
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.launch
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.TimeoutCancellationException
import kotlinx.coroutines.currentCoroutineContext
import kotlinx.coroutines.isActive
import kotlinx.coroutines.suspendCancellableCoroutine
import kotlinx.coroutines.sync.Semaphore
import kotlinx.coroutines.withContext
import kotlinx.coroutines.withTimeout
import kotlinx.coroutines.withTimeoutOrNull
import org.json.JSONObject
import org.mozilla.geckoview.AllowOrDeny
import org.mozilla.geckoview.GeckoResult
import org.mozilla.geckoview.GeckoRuntime
import org.mozilla.geckoview.GeckoSession
import org.mozilla.geckoview.GeckoSessionSettings
import org.mozilla.geckoview.WebRequestError
import com.example.javbrowser.ech.gecko.HyperBridge
import java.util.concurrent.atomic.AtomicBoolean
import kotlin.coroutines.resume

/**
 * Rendered-search transport and dynamic-search fallback. It uses a private
 * GeckoSession on the exact runtime used by GeckoWebExecutor, so ECH/DoH policy
 * remains in Gecko and there is no alternate WebView/OkHttp route. (Upstream
 * JavBrowser shares WebView cookies; this fork keeps the private-session
 * boundary, CI-enforced, so verification pages stay user-action.)
 *
 * DOM access is requested explicitly over the app's GeckoView WebExtension
 * bridge; the source-scoped content script never sends page content on its own.
 */
internal class GeckoRenderedPageFetcher(
    private val context: Context,
    private val runtime: GeckoRuntime
) : CatalogPageFetcher {
    override suspend fun fetch(
        site: CatalogSearchSite,
        initialUrl: String
    ): CatalogFetchOutcome {
        // Queue wait used to be unbounded (outside the render timeout):
        // slow renders held both slots and late sites starved into the
        // 45s search deadline with no diagnostic stage (avjoy/whos on
        // vc951555). Bound the wait; the caller then tries static.
        val acquired = withTimeoutOrNull(RENDER_QUEUE_TIMEOUT_MS) {
            renderSlots.acquire()
            true
        } == true
        if (!acquired) return CatalogFetchOutcome.Skipped(
            "动态渲染排队超过 ${RENDER_QUEUE_TIMEOUT_MS / 1000} 秒，已改走静态页面",
            diagnosticStage = "render_queue",
            diagnosticCode = "render_queue_timeout"
        )
        try {
            val first = fetchWithSlot(site, initialUrl)
            // Content-script port never connected (vc952248:
            // avjoy/javhd/supjav rendered fallback all died here
            // while other sites connected): one fresh-session retry
            // — a challenge/interstitial document or a lost connect
            // race must not discard the whole rendered path. The
            // slot is held across the retry so concurrency stays
            // bounded.
            return if (shouldRetryBridge(first)) fetchWithSlot(site, initialUrl) else first
        } finally {
            renderSlots.release()
        }
    }

    private suspend fun fetchWithSlot(
        site: CatalogSearchSite,
        initialUrl: String
    ): CatalogFetchOutcome {
        if (!site.allows(initialUrl)) {
            return CatalogFetchOutcome.Rejected("动态渲染网址不在本站允许域名内")
        }
        if (!HyperBridge.isCatalogRendererHostAllowed(initialUrl)) {
            return CatalogFetchOutcome.Skipped(
                "新域名不在动态渲染扩展的精确权限清单中；为避免向未获准主机注入脚本，已跳过动态渲染",
                diagnosticStage = "host_allowlist",
                diagnosticCode = "renderer_host_not_allowed"
            )
        }
        return try {
            withTimeout(RENDER_TIMEOUT_MS) {
                withContext(Dispatchers.Main.immediate) {
                    fetchOnMain(site, initialUrl)
                }
            }
        } catch (error: TimeoutCancellationException) {
            if (!currentCoroutineContext().isActive) throw error
            CatalogFetchOutcome.Rejected("Gecko 动态渲染超时（${RENDER_TIMEOUT_MS / 1000} 秒）", error)
        } catch (error: CancellationException) {
            throw error
        } catch (error: Exception) {
            CatalogFetchOutcome.Rejected(catalogFailureMessage(error), error)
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
            mainHandler.post {
                mainHandler.removeCallbacksAndMessages(null)
                HyperBridge.unregister(session)
                closeSession()
                if (continuation.isActive) continuation.resume(outcome)
            }
        }

        continuation.invokeOnCancellation {
            if (finished.compareAndSet(false, true)) {
                mainHandler.post {
                    mainHandler.removeCallbacksAndMessages(null)
                    HyperBridge.unregister(session)
                    closeSession()
                }
            }
        }

        var previousSignature: String? = null
        var previousHtmlHash: String? = null
        var identicalPolls = 0
        // Host only, for diagnostics: a port timeout on a document
        // that redirected outside the catalog allowlist (challenge
        // interstitial) looks identical to a lost connect race
        // without it.
        var lastLocationHost: String? = null

        fun requestSnapshotWhenPortReady(deadline: Long) {
            if (finished.get()) return
            if (!HyperBridge.isCatalogSessionPortReady(session)) {
                if (SystemClock.uptimeMillis() >= deadline - SNAPSHOT_WAIT_MS) {
                    finish(CatalogFetchOutcome.Skipped(
                        "页面已加载，但等待 ${SESSION_PORT_WAIT_MS / 1000} 秒后仍未建立目录内容脚本原生消息通道" +
                            (lastLocationHost?.let { "（最终页面 $it）" } ?: ""),
                        diagnosticStage = "content_bridge",
                        diagnosticCode = "catalog_port_timeout"
                    ))
                } else {
                    mainHandler.postDelayed(
                        { requestSnapshotWhenPortReady(deadline) },
                        SESSION_PORT_RETRY_MS
                    )
                }
                return
            }

            HyperBridge.sendCatalogSessionCommand(session, "catalog.rendered.read")
                .accept(
                    { response ->
                        val payload = response?.optJSONObject("data")
                        if (payload == null) {
                            finish(CatalogFetchOutcome.Skipped(
                                "Gecko 渲染内容脚本未返回可读取的页面内容",
                                diagnosticStage = "content_bridge",
                                diagnosticCode = "catalog_snapshot_read_failed"
                            ))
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
                            payload.optBoolean("truncated") || html.length >= MAX_RENDERED_HTML_CHARS -> finish(
                                CatalogFetchOutcome.Rejected("动态渲染页面超过安全读取大小")
                            )
                            html.toByteArray(Charsets.UTF_8).size > MAX_RENDERED_BODY_BYTES -> finish(
                                CatalogFetchOutcome.Rejected("动态渲染页面超过安全读取大小")
                            )
                            else -> {
                                // JS-rendered cards can arrive after page-stop;
                                // wait for a stable ready signature instead of
                                // one snapshot. But re-parsing the full HTML
                                // with Jsoup on every poll (x3 sessions) was
                                // a jank source, and a DOM that has not
                                // changed for ~5s is not about to grow cards:
                                // skip the parse while the content-script
                                // hash is unchanged, compute signatures off
                                // the main thread, and finish early on a
                                // settled DOM (jable/javday shells burned
                                // the full 12s snapshot wait, vc952068).
                                val htmlHash = payload.optString("htmlHash")
                                    .takeIf { it.isNotBlank() }
                                    ?.let { "$it:${payload.optInt("htmlLength")}" }
                                val unchanged = htmlHash != null && htmlHash == previousHtmlHash
                                if (unchanged) {
                                    identicalPolls += 1
                                } else {
                                    identicalPolls = 0
                                    previousHtmlHash = htmlHash
                                }
                                fun decide(signature: String?) {
                                    if (finished.get()) return
                                    val stable = signature != null &&
                                        signature == previousSignature
                                    previousSignature = signature
                                    if (snapshotShouldFinish(
                                            signature = signature,
                                            stableSignature = stable,
                                            identicalPolls = identicalPolls,
                                            deadlineReached =
                                                SystemClock.uptimeMillis() >= deadline
                                        )
                                    ) {
                                        finish(CatalogFetchOutcome.Page(null, finalUrl, html))
                                    } else {
                                        mainHandler.postDelayed(
                                            { requestSnapshotWhenPortReady(deadline) },
                                            SNAPSHOT_POLL_MS
                                        )
                                    }
                                }
                                if (unchanged) {
                                    decide(previousSignature)
                                } else {
                                    CoroutineScope(Dispatchers.Default).launch {
                                        val signature = UnifiedCatalogSearch
                                            .catalogSnapshotSignature(site, html, finalUrl)
                                        mainHandler.post { decide(signature) }
                                    }
                                }
                            }
                        }
                    },
                    { error ->
                        finish(
                            CatalogFetchOutcome.Skipped(
                                "页面加载后目录消息通道未能读取快照：${catalogFailureMessage(error ?: IllegalStateException("Gecko DOM extraction failed"))}",
                                diagnosticStage = "content_bridge",
                                diagnosticCode = "catalog_snapshot_read_failed"
                            )
                        )
                    }
                )
        }

        try {
            session.navigationDelegate = object : GeckoSession.NavigationDelegate {
                override fun onLoadRequest(
                    session: GeckoSession,
                    request: GeckoSession.NavigationDelegate.LoadRequest
                ): GeckoResult<AllowOrDeny>? =
                    if (site.allows(request.uri)) null else GeckoResult.fromValue(AllowOrDeny.DENY)

                override fun onLocationChange(
                    session: GeckoSession,
                    url: String?,
                    perms: MutableList<GeckoSession.PermissionDelegate.ContentPermission>,
                    hasUserGesture: Boolean
                ) {
                    val host = url?.let { android.net.Uri.parse(it).host }?.lowercase()
                    if (!host.isNullOrBlank()) lastLocationHost = host
                }

                override fun onNewSession(
                    session: GeckoSession,
                    uri: String
                ): GeckoResult<GeckoSession>? = null

                override fun onLoadError(
                    session: GeckoSession,
                    uri: String?,
                    error: WebRequestError
                ): GeckoResult<String>? {
                    finish(CatalogFetchOutcome.Rejected(catalogFailureMessage(error), error))
                    return null
                }
            }
            session.progressDelegate = object : GeckoSession.ProgressDelegate {
                override fun onPageStop(session: GeckoSession, success: Boolean) {
                    if (!success) {
                        finish(CatalogFetchOutcome.Rejected("Gecko 动态渲染未能完成页面加载"))
                        return
                    }
                    mainHandler.postDelayed(
                        {
                            if (!finished.get()) {
                                requestSnapshotWhenPortReady(
                                    SystemClock.uptimeMillis() + SESSION_PORT_WAIT_MS + SNAPSHOT_WAIT_MS
                                )
                            }
                        },
                        DOM_SETTLE_DELAY_MS
                    )
                }
            }

            // Register before loading: the GeckoView extension can then attach its
            // native message delegate before the source-scoped content script runs.
            HyperBridge.register(
                session,
                { _ -> GeckoResult.fromValue(JSONObject().put("ok", true).toString()) },
                useAsFallback = false,
                useCatalogBridge = true
            )
            HyperBridge.ensureCatalogInstalled(
                context,
                onReady = {
                    if (!finished.get()) {
                        try {
                            session.open(runtime)
                            session.loadUri(initialUrl)
                        } catch (error: Exception) {
                            finish(CatalogFetchOutcome.Rejected(catalogFailureMessage(error), error))
                        }
                    }
                },
                onFailure = { error ->
                    finish(
                        CatalogFetchOutcome.Skipped(
                            "Catalog renderer extension initialization failed: ${catalogFailureMessage(error)}",
                            diagnosticStage = "extension_initialization",
                            diagnosticCode = "catalog_extension_initialization_failed"
                        )
                    )
                }
            )
        } catch (error: Exception) {
            finish(CatalogFetchOutcome.Rejected(catalogFailureMessage(error), error))
        }
    }

    internal companion object {
        /**
         * Finish snapshot polling when the page is blocked, the ready
         * signature is stable, the DOM has been byte-identical for
         * [STABLE_IDENTICAL_POLLS] polls (~5s: settled shell, cards are
         * not coming), or the snapshot deadline is reached.
         */
        /** Only a never-connected content-script port earns a fresh-session retry. */
        internal fun shouldRetryBridge(outcome: CatalogFetchOutcome): Boolean =
            outcome is CatalogFetchOutcome.Skipped &&
                outcome.diagnosticCode == "catalog_port_timeout"

        internal fun snapshotShouldFinish(
            signature: String?,
            stableSignature: Boolean,
            identicalPolls: Int,
            deadlineReached: Boolean
        ): Boolean =
            signature == "blocked" || stableSignature || deadlineReached ||
                identicalPolls >= STABLE_IDENTICAL_POLLS

        const val STABLE_IDENTICAL_POLLS = 6
        const val MAX_CONCURRENT_RENDERERS = 3
        const val MAX_RENDERED_HTML_CHARS = 2_000_000
        const val MAX_RENDERED_BODY_BYTES = 2 * 1024 * 1024
        const val RENDER_TIMEOUT_MS = 32_000L
        const val RENDER_QUEUE_TIMEOUT_MS = 15_000L
        const val DOM_SETTLE_DELAY_MS = 1_000L
        const val SESSION_PORT_WAIT_MS = 8_000L
        const val SNAPSHOT_WAIT_MS = 12_000L
        const val SNAPSHOT_POLL_MS = 800L
        const val SESSION_PORT_RETRY_MS = 100L
        val renderSlots = Semaphore(MAX_CONCURRENT_RENDERERS)
    }
}
