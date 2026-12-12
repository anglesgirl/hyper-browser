package com.example.javbrowser.ech.catalog

import android.content.Context
import android.os.Handler
import android.os.Looper
import android.os.SystemClock
import com.example.javbrowser.ech.gecko.HyperBridge
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.suspendCancellableCoroutine
import kotlinx.coroutines.withContext
import org.json.JSONObject
import org.mozilla.geckoview.AllowOrDeny
import org.mozilla.geckoview.GeckoResult
import org.mozilla.geckoview.GeckoRuntime
import org.mozilla.geckoview.GeckoSession
import org.mozilla.geckoview.GeckoSessionSettings
import org.mozilla.geckoview.WebRequestError
import okhttp3.HttpUrl.Companion.toHttpUrlOrNull
import java.util.concurrent.atomic.AtomicBoolean
import kotlin.coroutines.resume

/**
 * Manual, one-shot trace-page navigation in an ordinary (non-private) GeckoSession.
 * The bundled catalog content script returns only bounded text, and is already limited
 * to this app's exact HTTPS catalog-host allowlist.
 */
internal class GeckoSessionCloudflareTraceFetcher(
    private val context: Context,
    private val runtime: GeckoRuntime
) {
    suspend fun fetch(
        site: CatalogSearchSite,
        targetHost: String,
        targetUrl: String
    ): JSONObject {
        if (!site.allows(targetUrl)) {
            return catalogCloudflareTraceSessionProbeState(
                "not_supported", targetHost, false,
                "目标主机不在该目录站点允许的 HTTPS 域名范围内；未发送 session 请求。"
            )
        }
        if (!HyperBridge.isCatalogRendererHostAllowed(targetUrl)) {
            return catalogCloudflareTraceSessionProbeState(
                "not_supported", targetHost, false,
                "目标主机不在内置目录扩展的精确 HTTPS 权限清单中；为避免扩大脚本权限，未发送 session 请求。"
            )
        }

        val startedAt = SystemClock.elapsedRealtime()
        val result = withContext(Dispatchers.Main.immediate) {
            fetchOnMain(site, targetHost, targetUrl)
        }
        return result.put("durationMs", (SystemClock.elapsedRealtime() - startedAt).coerceAtLeast(0))
    }

    private suspend fun fetchOnMain(
        site: CatalogSearchSite,
        targetHost: String,
        targetUrl: String
    ): JSONObject = suspendCancellableCoroutine { continuation ->
        val mainHandler = Handler(Looper.getMainLooper())
        val finished = AtomicBoolean(false)
        val requestStarted = AtomicBoolean(false)
        val snapshotStarted = AtomicBoolean(false)
        var secureConnection: Boolean? = null
        var currentAllowedUrl: String? = null
        val session = GeckoSession(
            GeckoSessionSettings.Builder()
                .usePrivateMode(false)
                .allowJavascript(true)
                .build()
        )

        fun closeSession() {
            runCatching { session.close() }
        }

        fun finish(result: JSONObject) {
            if (!finished.compareAndSet(false, true)) return
            mainHandler.post {
                mainHandler.removeCallbacksAndMessages(null)
                HyperBridge.unregister(session)
                closeSession()
                if (continuation.isActive) continuation.resume(result)
            }
        }

        fun fail(reason: String) {
            finish(
                catalogCloudflareTraceSessionProbeState(
                    "probe_failed", targetHost, requestStarted.get(), reason
                ).apply {
                    currentAllowedUrl?.let { put("finalUrl", redactTraceTargetUrl(it)) }
                    secureConnection?.let { put("httpsSecure", it) }
                }
            )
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

        fun readTraceText(deadline: Long) {
            if (finished.get() || !snapshotStarted.compareAndSet(false, true)) return
            if (!HyperBridge.isCatalogSessionPortReady(session)) {
                snapshotStarted.set(false)
                if (SystemClock.uptimeMillis() >= deadline) {
                    fail("页面已加载，但内置目录扩展未能建立受限的原生消息通道。")
                } else {
                    mainHandler.postDelayed({ readTraceText(deadline) }, SESSION_PORT_RETRY_MS)
                }
                return
            }

            HyperBridge.sendCatalogSessionCommand(session, "catalog.trace.read")
                .accept(
                    { response ->
                        val payload = response?.optJSONObject("data")
                        if (payload == null) {
                            fail("GeckoSession 页面没有返回 trace 文本。")
                            return@accept
                        }
                        val finalUrl = payload.optString("url").takeIf(String::isNotBlank)
                        val body = payload.optString("text")
                        when {
                            finalUrl == null || !site.allows(finalUrl) -> fail(
                                "session 最终页面不属于该目录站点允许的 HTTPS 域名；已丢弃页面文本。"
                            )
                            payload.optBoolean("truncated") || body.length > MAX_TRACE_TEXT_CHARS -> fail(
                                "session trace 文本超过 16 KiB 安全读取上限。"
                            )
                            currentAllowedUrl != null && !sameTraceEndpoint(currentAllowedUrl!!, finalUrl) -> fail(
                                "session 页面地址在加载后发生变化；已丢弃页面文本。"
                            )
                            else -> finish(
                                catalogCloudflareTraceSessionProbeResponse(
                                    targetHost = targetHost,
                                    finalUrl = finalUrl,
                                    secure = secureConnection,
                                    body = body
                                ).apply {
                                    put("sessionMode", "regular_non_private_shared_profile")
                                    put("contentReadMethod", "allowlisted catalog WebExtension content script")
                                    put("httpStatus", JSONObject.NULL)
                                    put("responseHeadersAvailable", false)
                                    put("finalUrl", redactTraceTargetUrl(finalUrl))
                                }
                            )
                        }
                    },
                    { error ->
                        fail("读取 GeckoSession trace 文本失败：${catalogFailureMessage(error ?: IllegalStateException("catalog.trace.read failed"))}")
                    }
                )
        }

        try {
            session.navigationDelegate = object : GeckoSession.NavigationDelegate {
                override fun onLoadRequest(
                    session: GeckoSession,
                    request: GeckoSession.NavigationDelegate.LoadRequest
                ): GeckoResult<AllowOrDeny>? {
                    if (site.allows(request.uri)) return null
                    fail("session 导航目标不属于该目录站点允许的 HTTPS 域名；已拒绝导航。")
                    return GeckoResult.fromValue(AllowOrDeny.DENY)
                }

                override fun onLocationChange(
                    session: GeckoSession,
                    url: String?,
                    perms: MutableList<GeckoSession.PermissionDelegate.ContentPermission>,
                    hasUserGesture: Boolean
                ) {
                    val location = url.orEmpty()
                    if (location == "about:blank") return
                    if (!site.allows(location)) {
                        fail("session 最终导航不属于该目录站点允许的 HTTPS 域名；已关闭 session。")
                    } else {
                        currentAllowedUrl = location
                    }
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
                    fail("GeckoSession trace 页面加载失败：${catalogFailureMessage(error)}")
                    return null
                }
            }
            session.progressDelegate = object : GeckoSession.ProgressDelegate {
                override fun onSecurityChange(
                    session: GeckoSession,
                    securityInfo: GeckoSession.ProgressDelegate.SecurityInformation
                ) {
                    secureConnection = securityInfo.isSecure
                }

                override fun onPageStop(session: GeckoSession, success: Boolean) {
                    if (!success) {
                        fail("GeckoSession trace 页面加载未成功。")
                        return
                    }
                    mainHandler.postDelayed(
                        { readTraceText(SystemClock.uptimeMillis() + SESSION_PORT_WAIT_MS) },
                        DOM_SETTLE_DELAY_MS
                    )
                }
            }

            HyperBridge.register(
                session,
                { _ -> GeckoResult.fromValue(JSONObject().put("ok", true).toString()) },
                useAsFallback = false,
                useCatalogBridge = true
            )
            HyperBridge.ensureCatalogInstalled(
                context.applicationContext,
                onReady = {
                    if (!finished.get()) {
                        try {
                            session.open(runtime)
                            session.loadUri(targetUrl)
                            requestStarted.set(true)
                        } catch (error: Exception) {
                            fail("启动 GeckoSession trace 请求失败：${catalogFailureMessage(error)}")
                        }
                    }
                },
                onFailure = { error ->
                    fail("内置目录扩展初始化失败：${catalogFailureMessage(error)}")
                }
            )
        } catch (error: Exception) {
            fail("启动 GeckoSession trace 请求失败：${catalogFailureMessage(error)}")
        }
    }

    private companion object {
        const val MAX_TRACE_TEXT_CHARS = 16 * 1024
        const val SESSION_PORT_WAIT_MS = 5_000L
        const val SESSION_PORT_RETRY_MS = 100L
        const val DOM_SETTLE_DELAY_MS = 150L
    }
}

private fun sameTraceEndpoint(first: String, second: String): Boolean {
    val left = first.toHttpUrlOrNull() ?: return false
    val right = second.toHttpUrlOrNull() ?: return false
    return left.scheme == "https" && right.scheme == "https" &&
        left.host == right.host && left.port == right.port &&
        left.encodedPath.trimEnd('/') == right.encodedPath.trimEnd('/') &&
        left.encodedPath.trimEnd('/') == "/cdn-cgi/trace" &&
        left.query == right.query
}

private fun redactTraceTargetUrl(value: String): String {
    val url = value.toHttpUrlOrNull() ?: return "[invalid-url]"
    return url.newBuilder()
        .username("")
        .password("")
        .query(null)
        .fragment(null)
        .build()
        .toString()
}
