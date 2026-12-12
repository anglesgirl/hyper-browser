package com.example.javbrowser.ech.catalog

import okhttp3.HttpUrl.Companion.toHttpUrlOrNull
import org.json.JSONArray
import org.json.JSONObject
import org.jsoup.nodes.Document
import org.jsoup.nodes.Element
import org.mozilla.geckoview.WebRequestError
import java.net.URLEncoder
import java.security.MessageDigest
import java.util.LinkedHashMap
import java.util.Locale

private val catalogTextUrlPattern = Regex("""(?i)https?://[^\s<>"']+""")

/** Keeps only a few recent search reports in memory so the trusted internal page can export one. */
internal object CatalogDiagnosticStore {
    private const val MAX_REPORTS = 4
    private val reports = LinkedHashMap<String, String>()
    private val reportQueries = LinkedHashMap<String, List<String>>()

    fun save(runId: String, report: String, queries: List<String>) {
        val redactionQueries = queries.distinct().filter(String::isNotBlank)
        val safeReport = redactCatalogDiagnosticJson(JSONObject(report), redactionQueries).toString(2)
        synchronized(reports) {
            reports.remove(runId)
            reportQueries.remove(runId)
            reports[runId] = safeReport
            reportQueries[runId] = redactionQueries
            while (reports.size > MAX_REPORTS) {
                val oldest = reports.entries.iterator()
                if (!oldest.hasNext()) break
                val oldestKey = oldest.next().key
                oldest.remove()
                reportQueries.remove(oldestKey)
            }
        }
    }

    fun get(runId: String): String? = synchronized(reports) { reports[runId] }

    fun siteHost(runId: String, siteId: String): String? = synchronized(reports) {
        val report = reports[runId]?.let { JSONObject(it) } ?: return@synchronized null
        val sites = report.optJSONArray("sites") ?: return@synchronized null
        (0 until sites.length())
            .mapNotNull(sites::optJSONObject)
            .firstOrNull { it.optString("siteId") == siteId }
            ?.optString("host")
            ?.takeIf(String::isNotBlank)
    }

    fun attachCloudflareTraceProbe(runId: String, siteId: String, probe: JSONObject): Boolean = synchronized(reports) {
        val queries = reportQueries[runId].orEmpty()
        val report = reports[runId]?.let { JSONObject(it) } ?: return@synchronized false
        val sites = report.optJSONArray("sites") ?: return@synchronized false
        val site = (0 until sites.length())
            .mapNotNull(sites::optJSONObject)
            .firstOrNull { it.optString("siteId") == siteId }
            ?: return@synchronized false
        site.put("cloudflareTraceProbe", redactCatalogDiagnosticJson(probe, queries))
        reports[runId] = report.toString(2)
        true
    }

    fun attachCloudflareTraceComparison(runId: String, siteId: String, comparison: JSONObject): Boolean = synchronized(reports) {
        val queries = reportQueries[runId].orEmpty()
        val report = reports[runId]?.let { JSONObject(it) } ?: return@synchronized false
        val sites = report.optJSONArray("sites") ?: return@synchronized false
        val site = (0 until sites.length())
            .mapNotNull(sites::optJSONObject)
            .firstOrNull { it.optString("siteId") == siteId }
            ?: return@synchronized false
        val safeComparison = redactCatalogDiagnosticJson(comparison, queries)
        site.put("cloudflareTraceComparison", safeComparison)
        safeComparison.optJSONObject("geckoSession")?.let { site.put("cloudflareTraceSessionProbe", it) }
        safeComparison.optJSONObject("geckoWebExecutor")?.let { site.put("cloudflareTraceProbe", it) }
        reports[runId] = report.toString(2)
        true
    }
}

internal fun catalogCloudflareTraceProbeState(
    status: String,
    targetHost: String,
    requestSent: Boolean,
    reason: String
): JSONObject = JSONObject()
    .put("status", status)
    .put("requestSent", requestSent)
    .put("targetHost", targetHost)
    .put("requestPath", "/cdn-cgi/trace")
    .put("source", "JavBrowser GeckoWebExecutor.WebResponse for an additional anonymous HTTPS GET")
    .put("scope", "trace_request_only; does_not_describe_original_search_fetch")
    .put("reason", reason)
    .put("traceFields", JSONObject.NULL)

internal fun catalogCloudflareTraceProbeResponse(
    targetHost: String,
    statusCode: Int,
    redirected: Boolean,
    secure: Boolean,
    serverHeader: String?,
    cfRayHeaderPresent: Boolean,
    contentType: String?,
    body: String
): JSONObject {
    fun normalizedHost(value: String?): String = value.orEmpty().trim().trimEnd('.').lowercase(Locale.ROOT)
    fun safeField(value: String?): String? = value?.trim()?.takeIf {
        it.length in 1..64 && it.matches(Regex("[A-Za-z0-9._/-]+"))
    }

    val values = body.lineSequence().mapNotNull { line ->
        val separator = line.indexOf('=')
        if (separator <= 0) null else line.substring(0, separator).trim() to line.substring(separator + 1).trim()
    }.toMap()
    val targetMatches = normalizedHost(values["h"]) == normalizedHost(targetHost)
    val contentTypeIsPlainText = contentType?.substringBefore(';')?.trim()
        ?.equals("text/plain", ignoreCase = true) == true
    val responseIsCloudflareTrace = statusCode == 200 && !redirected && secure &&
        serverHeader?.trim().equals("cloudflare", ignoreCase = true) && cfRayHeaderPresent &&
        contentTypeIsPlainText && targetMatches
    val evidence = JSONObject()
        .put("httpStatus200", statusCode == 200)
        .put("httpsSecure", secure)
        .put("serverHeaderCloudflare", serverHeader?.trim().equals("cloudflare", ignoreCase = true))
        .put("cfRayHeaderPresent", cfRayHeaderPresent)
        .put("contentTypeTextPlain", contentTypeIsPlainText)
        .put("traceHostMatchesTarget", targetMatches)
        .put("responseNotRedirected", !redirected && statusCode !in setOf(300, 301, 302, 303, 307, 308))

    if (statusCode >= 500 || (statusCode in 400..499 && statusCode !in setOf(404, 405, 410))) {
        return catalogCloudflareTraceProbeState(
            "probe_failed", targetHost, true, "目标站 trace 请求返回 HTTP $statusCode。"
        ).put("httpStatus", statusCode).put("cloudflareEvidence", evidence)
    }
    if (!responseIsCloudflareTrace) {
        return catalogCloudflareTraceProbeState(
            "not_supported", targetHost, true,
            "未能验证这是目标主机提供的 Cloudflare trace 响应；未记录 trace 字段。"
        ).put("httpStatus", statusCode).put("cloudflareEvidence", evidence)
    }

    val sni = safeField(values["sni"])
    if (sni == null) {
        return catalogCloudflareTraceProbeState(
            "not_supported", targetHost, true, "已确认 Cloudflare 响应，但 trace 未提供可读取的 sni 字段。"
        ).put("httpStatus", statusCode).put("cloudflareEvidence", evidence)
    }

    evidence.put("traceHost", values["h"])
    val traceFields = JSONObject()
        .put("h", safeField(values["h"]) ?: targetHost)
        .put("sni", sni)
        .put("http", safeField(values["http"]) ?: "unknown")
        .put("tls", safeField(values["tls"]) ?: "unknown")
        .put("colo", safeField(values["colo"]) ?: "unknown")
        .put("loc", safeField(values["loc"]) ?: "unknown")
        .put("kex", safeField(values["kex"]) ?: "unknown")
    return JSONObject()
        .put("status", "reported")
        .put("requestSent", true)
        .put("targetHost", targetHost)
        .put("requestPath", "/cdn-cgi/trace")
        .put("source", "JavBrowser GeckoWebExecutor.WebResponse for an additional anonymous HTTPS GET")
        .put("scope", "trace_request_only; does_not_describe_original_search_fetch")
        .put("httpStatus", statusCode)
        .put("cloudflareEvidence", evidence)
        .put("traceFields", traceFields)
        .put("reason", "Cloudflare trace fields apply only to this additional trace request.")
}

internal fun catalogCloudflareTraceSessionProbeState(
    status: String,
    targetHost: String,
    requestSent: Boolean?,
    reason: String
): JSONObject = JSONObject()
    .put("status", status)
    .put("requestSent", requestSent ?: JSONObject.NULL)
    .put("targetHost", targetHost)
    .put("requestPath", "/cdn-cgi/trace")
    .put("source", "private GeckoSession navigation plus allowlisted catalog content-script text snapshot")
    .put("sessionMode", "private_browsing_session")
    .put("scope", "trace_request_only; does_not_describe_original_search_fetch")
    .put("reason", reason)
    .put("httpStatus", JSONObject.NULL)
    .put("responseHeadersAvailable", false)
    .put("traceFields", JSONObject.NULL)

internal fun catalogCloudflareTraceSessionProbeResponse(
    targetHost: String,
    finalUrl: String,
    secure: Boolean?,
    body: String
): JSONObject {
    fun normalizedHost(value: String?): String = value.orEmpty().trim().trimEnd('.').lowercase(Locale.ROOT)
    fun safeField(value: String?): String? = value?.trim()?.takeIf {
        it.length in 1..64 && it.matches(Regex("[A-Za-z0-9._/-]+"))
    }

    val parsedUrl = finalUrl.toHttpUrlOrNull()
    val finalUrlMatchesTarget = parsedUrl != null && parsedUrl.scheme == "https" &&
        parsedUrl.host == normalizedHost(targetHost) && parsedUrl.port == 443 &&
        parsedUrl.username.isEmpty() && parsedUrl.password.isEmpty() &&
        parsedUrl.encodedPath.trimEnd('/') == "/cdn-cgi/trace" && parsedUrl.query == null
    val values = body.lineSequence().mapNotNull { line ->
        val separator = line.indexOf('=')
        if (separator <= 0) null else line.substring(0, separator).trim() to line.substring(separator + 1).trim()
    }.toMap()
    val traceHostMatchesTarget = normalizedHost(values["h"]) == normalizedHost(targetHost)
    val evidence = JSONObject()
        .put("httpsSecure", secure ?: "unknown")
        .put("finalUrlMatchesTargetHostAndPath", finalUrlMatchesTarget)
        .put("traceHostMatchesTarget", traceHostMatchesTarget)
        .put("httpStatusAvailable", false)
        .put("responseHeadersAvailable", false)
        .put("cloudflareServerHeaderVerified", "unknown")
        .put("cfRayHeaderVerified", "unknown")

    if (!finalUrlMatchesTarget || secure != true || !traceHostMatchesTarget) {
        return catalogCloudflareTraceSessionProbeState(
            "not_supported", targetHost, true,
            "session 路径未同时验证 HTTPS、最终 /cdn-cgi/trace 地址和 trace 主机字段；未记录 trace 字段。"
        ).put("cloudflareEvidence", evidence)
    }

    val sni = safeField(values["sni"])
    if (sni == null) {
        return catalogCloudflareTraceSessionProbeState(
            "not_supported", targetHost, true,
            "session 已读取目标主机的 HTTPS trace 页面文本，但未提供可读取的 sni 字段。"
        ).put("cloudflareEvidence", evidence)
    }

    val traceFields = JSONObject()
        .put("h", safeField(values["h"]) ?: targetHost)
        .put("sni", sni)
        .put("http", safeField(values["http"]) ?: "unknown")
        .put("tls", safeField(values["tls"]) ?: "unknown")
        .put("colo", safeField(values["colo"]) ?: "unknown")
        .put("loc", safeField(values["loc"]) ?: "unknown")
        .put("kex", safeField(values["kex"]) ?: "unknown")
    return JSONObject()
        .put("status", "reported_partial")
        .put("requestSent", true)
        .put("targetHost", targetHost)
        .put("requestPath", "/cdn-cgi/trace")
        .put("source", "private GeckoSession navigation plus allowlisted catalog content-script text snapshot")
        .put("sessionMode", "private_browsing_session")
        .put("scope", "trace_request_only; does_not_describe_original_search_fetch")
        .put("httpStatus", JSONObject.NULL)
        .put("responseHeadersAvailable", false)
        .put("cloudflareEvidence", evidence)
        .put("traceFields", traceFields)
        .put("reason", "已读取同域名 trace 页面文本并核对 HTTPS、最终地址及 h 字段；GeckoSession 不提供此响应的 HTTP 状态码和响应头，Cloudflare 响应身份无法按 executor 路径完整验证。")
}

internal fun catalogRuntimeConfigEvidence(
    resolverMode: Int,
    trustedResolverUri: String?,
    defaultResolverUri: String?,
    echRuntimeCreationConfigInput: JSONObject?,
    echCurrentGeneratedConfigFile: JSONObject?,
    runtimeMatchesProviderSingleton: Boolean
): JSONObject {
    fun modeName(value: Int): String = when (value) {
        0 -> "TRR_MODE_OFF"
        2 -> "TRR_MODE_FIRST"
        3 -> "TRR_MODE_ONLY"
        5 -> "TRR_MODE_DISABLED"
        else -> "unknown"
    }
    fun safeResolverUri(value: String?): String {
        val parsed = value?.toHttpUrlOrNull() ?: return if (value.isNullOrBlank()) "unset" else "configured_unparseable"
        return parsed.newBuilder()
            .username("")
            .password("")
            .encodedPath("/")
            .query(null)
            .fragment(null)
            .build()
            .toString()
    }

    val runtimeCreation = echRuntimeCreationConfigInput?.let { JSONObject(it.toString()) } ?: JSONObject.NULL
    val currentConfig = echCurrentGeneratedConfigFile?.let { JSONObject(it.toString()) } ?: JSONObject.NULL
    val creationPrefs = (runtimeCreation as? JSONObject)?.optJSONObject("preferences")
    val currentPrefs = (currentConfig as? JSONObject)?.optJSONObject("preferences")
    val echPreferenceKeys = listOf(
        "network.dns.native_https_query",
        "network.dns.echconfig.enabled",
        "network.dns.http3_echconfig.enabled",
        "network.dns.force_waiting_https_rr",
        "network.dns.echconfig.fallback_to_origin_when_all_failed",
        "security.tls.ech.grease_http3",
        "security.tls.ech.grease_probability"
    )
    val creationMatchesCurrentFile = if (creationPrefs == null || currentPrefs == null) {
        JSONObject.NULL
    } else {
        echPreferenceKeys.all { key -> creationPrefs.opt(key) == currentPrefs.opt(key) }
    }

    return JSONObject()
        .put("runtimeMatchesProviderSingleton", runtimeMatchesProviderSingleton)
        .put("runtimeSettingsLiveReadback", JSONObject()
            .put("trustedRecursiveResolverModeValue", resolverMode)
            .put("trustedRecursiveResolverModeName", modeName(resolverMode))
            .put("trustedRecursiveResolverUriSanitized", safeResolverUri(trustedResolverUri))
            .put("defaultRecursiveResolverUriSanitized", safeResolverUri(defaultResolverUri)))
        .put("ech", JSONObject()
            .put("runtimeCreationConfigInput", runtimeCreation)
            .put("currentGeneratedConfigFile", currentConfig)
            .put("runtimeCreationInputMatchesCurrentFile", creationMatchesCurrentFile)
            .put("nativeRuntimePreferenceReadback", "unavailable_in_GeckoView_151")
            .put("negotiatedEchOutcome", "unknown")
            .put("interpretation", "ECH values are the app configuration passed at runtime creation and the current generated config-file snapshot; neither is native Gecko preference readback or proof that this request negotiated ECH."))
}

internal fun catalogCloudflareTraceComparison(
    targetHost: String,
    targetUrl: String,
    sessionProbe: JSONObject,
    executorProbe: JSONObject
): JSONObject {
    val sessionResult = JSONObject(sessionProbe.toString())
    val executorResult = JSONObject(executorProbe.toString())
    val bothRequestsStarted = sessionResult.optBoolean("requestSent") && executorResult.optBoolean("requestSent")
    return JSONObject()
        .put("schemaVersion", 1)
        .put("status", if (bothRequestsStarted) "complete" else "partial")
        .put("targetHost", targetHost)
        .put("targetUrl", targetUrl)
        .put("sameTargetUrl", true)
        .put("requestOrder", JSONArray().put("geckoSession").put("geckoWebExecutor"))
        .put("echInterpretation", "Each trace describes only its own /cdn-cgi/trace request; neither is direct evidence of ECH negotiation for the original catalog search request.")
        .put("geckoSession", sessionResult)
        .put("geckoWebExecutor", executorResult)
}

internal fun catalogBuildMetadata(
    applicationId: String,
    versionName: String?,
    versionCode: Long,
    gitCommitSha: String?,
    githubActionsRunId: String?
): JSONObject = JSONObject()
    .put("applicationId", applicationId)
    .put("versionName", versionName?.takeIf(String::isNotBlank) ?: "unknown")
    .put("versionCode", versionCode)
    .put("gitCommitSha", gitCommitSha?.takeIf(String::isNotBlank) ?: "unknown")
    .put("githubActionsRunId", githubActionsRunId?.takeIf(String::isNotBlank) ?: "unknown")

internal data class CatalogTransportObservation(
    val secureConnection: Boolean? = null,
    val serverCertificateAvailable: Boolean? = null,
    /** Transport that produced the response, e.g. "conscrypt_ech". */
    val transport: String? = null,
    val echOffered: Boolean? = null,
    val echAccepted: Boolean? = null,
    /** "own" (site HTTPS record) or "shared" (cloudflare-ech.com). */
    val echConfigSource: String? = null,
    val echConfigBytes: Int? = null,
    /** Bounded DoH source label ("doh" / "doh+共享"); never a URL. */
    val dohSource: String? = null
)

internal fun catalogTransportDiagnostics(
    phase: String,
    responseReceived: Boolean,
    observation: CatalogTransportObservation? = null,
    redirectCount: Int = 0
): JSONObject {
    val isConscryptEch = observation?.transport == EchStaticPageFetcher.TRANSPORT_NAME
    val source = when {
        isConscryptEch -> "OkHttp + Conscrypt ECH static fetch"
        phase == "static" || phase == "static_fallback" -> "GeckoWebExecutor.WebResponse"
        phase == "rendered" || phase == "rendered_retry" -> "GeckoSession navigation callbacks"
        else -> "unknown"
    }
    val limitation = when {
        isConscryptEch ->
            "Static fetch ran under a REQUIRED ECH policy with a config from DoH; " +
                "a received response means the ECH handshake was accepted, a rejected " +
                "config fails closed instead of downgrading to plaintext SNI."
        phase == "static" || phase == "static_fallback" ->
            "GeckoView 151 WebResponse exposes isSecure and certificate, but not the negotiated HTTP protocol, TLS version/cipher suite, or ECH handshake outcome."
        phase == "rendered" || phase == "rendered_retry" ->
            "GeckoView 151 GeckoSession navigation callbacks do not expose the negotiated HTTP protocol, TLS version/cipher suite, or ECH handshake outcome."
        else -> "No per-request transport negotiation metadata is exposed for this fetch phase."
    }
    return JSONObject()
        .put("metadataSource", source)
        .put("responseReceived", responseReceived)
        .put("metadataScope", when {
            !responseReceived -> "no_response"
            redirectCount > 0 -> "final_response_only"
            else -> "response"
        })
        .put("httpProtocol", "unknown")
        .put("tlsVersion", "unknown")
        .put("tlsCipherSuite", "unknown")
        .put("transport", observation?.transport ?: "unknown")
        .put("echStatus", when {
            observation?.echAccepted == true -> "accepted"
            observation?.echOffered == true -> "offered"
            else -> "unknown"
        })
        .put("ech", JSONObject()
            .put("clientHelloEchOffered", observation?.echOffered ?: "unknown")
            .put("accepted", observation?.echAccepted ?: "unknown")
            .put("rejected", if (observation?.echAccepted == true) false else "unknown")
            .put("configSource", observation?.echConfigSource ?: "unknown")
            .put("configBytes", observation?.echConfigBytes ?: "unknown")
            .put("dohSource", observation?.dohSource ?: "unknown")
            .put("unavailableReason", limitation))
        .put("secureConnection", observation?.secureConnection ?: "unknown")
        .put("serverCertificateAvailable", observation?.serverCertificateAvailable ?: "unknown")
        .put("unavailableReason", limitation)
}

internal class CatalogSiteDiagnosticTrace(
    private val site: CatalogSearchSite,
    private val query: String,
    private val searchUrl: String
) {
    private val fetches = JSONArray()
    private val parses = JSONArray()
    private val diagnosticCodes = mutableListOf<String>()
    private val diagnosticStages = mutableListOf<String>()
    private val parseOutcomes = mutableListOf<String>()
    private var sawNetworkReset = false
    private var sawNetworkFailure = false
    private var sawDeadline = false

    fun recordFetch(
        phase: String,
        outcome: String,
        durationMs: Long,
        requestedUrl: String,
        finalUrl: String? = null,
        statusCode: Int? = null,
        body: String? = null,
        contentType: String? = null,
        redirectCount: Int = 0,
        message: String? = null,
        error: Throwable? = null,
        transportObservation: CatalogTransportObservation? = null,
        diagnosticStage: String? = null,
        diagnosticCode: String? = null
    ) {
        val event = JSONObject()
            .put("phase", phase)
            .put("outcome", outcome)
            .put("durationMs", durationMs.coerceAtLeast(0))
            .put("requestedUrl", redactCatalogUrl(requestedUrl, query))
            .put("transport", catalogTransportDiagnostics(
                phase = phase,
                responseReceived = outcome == "page" || outcome == "redirect",
                observation = transportObservation,
                redirectCount = redirectCount
            ))
        diagnosticStage?.let { event.put("diagnosticStage", it); diagnosticStages += it }
        diagnosticCode?.let { event.put("diagnosticCode", it); diagnosticCodes += it }
        if (outcome == "deadline") sawDeadline = true
        error?.let { failure ->
            val chain = generateSequence(failure as Throwable?) { it.cause?.takeUnless { c -> c === it } }
            chain.filterIsInstance<WebRequestError>().firstOrNull()?.let { geckoError ->
                if (geckoError.category == WebRequestError.ERROR_CATEGORY_NETWORK) {
                    sawNetworkFailure = true
                    if (geckoError.code == WebRequestError.ERROR_NET_RESET) sawNetworkReset = true
                }
            }
        }
        finalUrl?.let { event.put("finalUrl", redactCatalogUrl(it, query)) }
        statusCode?.let { event.put("httpStatus", it) }
        contentType?.let { event.put("contentType", it.take(120)) }
        if (redirectCount > 0) event.put("redirectCount", redirectCount)
        body?.let {
            event.put("bodyBytes", it.toByteArray(Charsets.UTF_8).size)
            event.put("bodySha256", catalogBodySha256(it))
        }
        message?.let { event.put("message", redactCatalogText(it, query).take(320)) }
        error?.let { event.put("error", catalogErrorDetails(it, query)) }
        fetches.put(event)
    }

    fun recordParse(details: JSONObject) {
        parses.put(details)
        details.optString("outcome").takeIf(String::isNotBlank)?.let { parseOutcomes += it }
    }

    /**
     * One bounded class per site so verification, bridge, network and parser
     * outcomes are never conflated. Derived only from recorded stage/outcome
     * codes; contains no page text, search term or URL.
     */
    private fun failureClass(status: String): String = when {
        status == "results" -> "results"
        status == "empty" -> "explicitly_empty"
        "verification_required" in parseOutcomes -> "verification_required"
        "login_required" in parseOutcomes -> "login_required"
        diagnosticStages.any { it == "content_bridge" || it == "extension_initialization" } ||
            diagnosticCodes.any { it.startsWith("catalog_") } -> "content_bridge"
        sawDeadline -> "deadline"
        sawNetworkReset -> "network_reset"
        parseOutcomes.any { it == "http_rate_limited" || it == "http_error" } -> "http_error"
        sawNetworkFailure -> "network_failure"
        parseOutcomes.any { it == "unrecognized" } -> "unrecognized_structure"
        "ech_no_config" in diagnosticCodes -> "ech_no_config"
        "ech_doh_failed" in diagnosticCodes -> "ech_doh_failed"
        diagnosticCodes.any { it.startsWith("ech_") } -> "ech_failed"
        status == "action" -> "action_required"
        status == "failed" -> "failed"
        else -> "unknown"
    }

    fun finish(status: String, effectiveHost: String = site.currentHost): JSONObject = JSONObject()
        .put("siteId", site.id)
        .put("siteName", site.name)
        .put("host", effectiveHost)
        .put("searchUrl", redactCatalogUrl(searchUrl, query))
        .put("finalStatus", status)
        .put("failureClass", failureClass(status))
        .put("cloudflareTraceProbe", catalogCloudflareTraceProbeState(
            "not_tested", effectiveHost, false,
            "用户尚未启动此站点的单独 Cloudflare trace 测试；搜索过程中不会自动请求。"
        ))
        .put("cloudflareTraceSessionProbe", catalogCloudflareTraceSessionProbeState(
            "not_tested", effectiveHost, false,
            "用户尚未启动此站点的 GeckoSession trace 测试；搜索过程中不会自动请求。"
        ))
        .put("fetches", fetches)
        .put("parses", parses)
}

internal fun redactCatalogUrl(url: String, query: String): String =
    redactCatalogUrl(url, listOf(query))

internal fun redactCatalogUrl(url: String, queries: List<String>): String {
    val parsed = url.toHttpUrlOrNull() ?: return "[invalid-url]"
    var safePath = parsed.encodedPath
    queries.flatMap(::encodedQueryVariants)
        .distinct()
        .sortedByDescending(String::length)
        .forEach { value -> safePath = safePath.replace(value, "{query}", ignoreCase = true) }
    return parsed.newBuilder()
        .username("")
        .password("")
        .encodedPath(safePath)
        .query(null)
        .fragment(null)
        .build()
        .toString()
}

internal fun redactCatalogText(value: String, query: String): String {
    val redactedQuery = encodedQueryVariants(query)
        .distinct()
        .sortedByDescending(String::length)
        .fold(value) { text, term -> text.replace(term, "{query}", ignoreCase = true) }
    return catalogTextUrlPattern.replace(redactedQuery) { match ->
        val rawUrl = match.value
        val suffix = rawUrl.takeLastWhile { it in ".,;:!?)]}" }
        val url = rawUrl.dropLast(suffix.length)
        redactCatalogUrl(url, query) + suffix
    }
}

internal fun catalogBodySha256(body: String): String = MessageDigest
    .getInstance("SHA-256")
    .digest(body.toByteArray(Charsets.UTF_8))
    .joinToString("") { "%02x".format(Locale.ROOT, it) }

internal fun catalogErrorDetails(error: Throwable, query: String): JSONObject {
    val chain = generateSequence(error as Throwable?) { cause ->
        cause.cause?.takeUnless { it === cause }
    }.take(8).toList()
    val geckoError = chain.filterIsInstance<WebRequestError>().firstOrNull()
    val safeSummary = geckoError?.let(::catalogFailureMessage) ?: error.javaClass.simpleName
    val details = JSONObject()
        .put("type", error.javaClass.name)
        .put("causeTypes", JSONArray().apply { chain.forEach { put(it.javaClass.name) } })
        .put("summary", redactCatalogText(safeSummary, query).take(240))
        // Bounded stack evidence: deepest cause, class+method only
        // (no messages, URLs or page text) so a device NPE can be
        // located from diagnostics alone. vc951539 carried only the
        // exception class, which cost a full round-trip.
        .put("stackTop", JSONArray().apply {
            chain.lastOrNull()?.stackTrace?.take(6)?.forEach { frame ->
                put("${frame.className}.${frame.methodName}")
            }
        })
    if (geckoError != null) {
        val category = when (geckoError.category) {
            WebRequestError.ERROR_CATEGORY_NETWORK -> "network"
            WebRequestError.ERROR_CATEGORY_SECURITY -> "security"
            WebRequestError.ERROR_CATEGORY_CONTENT -> "content"
            WebRequestError.ERROR_CATEGORY_URI -> "uri"
            WebRequestError.ERROR_CATEGORY_PROXY -> "proxy"
            WebRequestError.ERROR_CATEGORY_SAFEBROWSING -> "safebrowsing"
            else -> "unknown"
        }
        details
            .put("geckoErrorCode", geckoError.code)
            .put("geckoErrorCodeHex", "0x${geckoError.code.toString(16)}")
            .put("geckoErrorCategory", geckoError.category)
            .put("geckoErrorCategoryName", category)
    }
    return details
}

private const val CATALOG_STRUCTURE_SCAN_LIMIT = 20_000
private data class CatalogStructureTraversalFrame(val element: Element, var nextChildIndex: Int = 0)
private val catalogStructureTags = listOf(
    "a", "article", "div", "figure", "form", "iframe", "img", "li", "main", "section", "span", "ul", "video"
)
private val catalogCardClassTokens = listOf(
    "video-item", "video", "thumbnail", "video-img-box", "content-row", "content-info", "videoBox",
    "mgn-item", "movie-card-link", "post", "group", "item", "card", "video-card", "result",
    "results", "search-result", "search-results", "search-empty", "no-results", "no-result", "video-list"
)
private val catalogCardClassTokenSet = catalogCardClassTokens.toSet()
private val catalogGenericResultPaths = listOf(
    Regex("""/(?:w|video|videos|v|s|movie|movies)/[^/?#]+/?$""", RegexOption.IGNORE_CASE),
    Regex("""/[a-z0-9_-]+_content/[0-9]+/[^/?#]+\.html/?$""", RegexOption.IGNORE_CASE),
    Regex("""/(?:zh/|en/|ja/)?[0-9]+\.html/?$""", RegexOption.IGNORE_CASE),
    Regex("""/movie/detail/[a-f0-9-]+\.html/?$""", RegexOption.IGNORE_CASE)
)

/** Emits only bounded counts from fixed tag/class allowlists; never page text or attribute values. */
internal fun catalogPageStructureSummary(
    site: CatalogSearchSite,
    pageSite: CatalogSearchSite,
    document: Document
): JSONObject {
    val scanned = ArrayList<Element>(CATALOG_STRUCTURE_SCAN_LIMIT)
    val traversal = java.util.ArrayDeque<CatalogStructureTraversalFrame>()
    scanned.add(document)
    traversal.addLast(CatalogStructureTraversalFrame(document))
    var hasMoreElements = false
    while (traversal.isNotEmpty()) {
        val frame = traversal.peekLast()
        if (frame.nextChildIndex >= frame.element.childrenSize()) {
            traversal.removeLast()
            continue
        }
        if (scanned.size >= CATALOG_STRUCTURE_SCAN_LIMIT) {
            hasMoreElements = true
            break
        }
        val child = frame.element.child(frame.nextChildIndex++)
        scanned.add(child)
        traversal.addLast(CatalogStructureTraversalFrame(child))
    }
    fun count(value: Int) = value.coerceAtMost(CATALOG_STRUCTURE_SCAN_LIMIT)

    val anchors = scanned.filter { it.normalName() == "a" && it.hasAttr("href") }
    fun allowlistedPath(anchor: Element): String? {
        val target = anchor.absUrl("href")
        val parsed = target.toHttpUrlOrNull()?.takeIf { pageSite.allows(target) } ?: return null
        return parsed.encodedPath
    }
    val allowedAnchorPaths = anchors.mapNotNull { anchor -> allowlistedPath(anchor)?.let { anchor to it } }
    val siteDetailAnchors = allowedAnchorPaths.filter { (_, path) -> site.detailPath.matches(path) }
    val resultLikeAnchors = allowedAnchorPaths.filter { (_, path) ->
        site.detailPath.matches(path) || catalogGenericResultPaths.any { it.matches(path) }
    }.map { it.first }
    val resultLikeAnchorSet = resultLikeAnchors.toSet()
    val resultLikeCardAncestors = resultLikeAnchors.flatMap { anchor ->
        anchor.parents().filter { parent -> parent.classNames().any(catalogCardClassTokenSet::contains) }
    }.toSet()
    val routeWordAllowlist = setOf(
        "video", "videos", "watch", "en", "zh", "ja", "post", "w", "v", "s", "play",
        "detail", "search", "category", "movie", "movies", "tag", "tags"
    )
    fun routeShape(path: String): String = "/" + path.split('/').filter(String::isNotBlank)
        .map { segment ->
            when {
                segment.lowercase(Locale.ROOT) in routeWordAllowlist -> segment.lowercase(Locale.ROOT)
                segment.all(Char::isDigit) -> ":id"
                segment.contains("_content") -> ":content"
                else -> ":slug"
            }
        }.joinToString("/")
    val routeShapes = allowedAnchorPaths
        .map { (_, path) -> routeShape(path) }
        .groupingBy { it }.eachCount().entries
        .sortedByDescending { it.value }.take(6)
    val images = scanned.filter { it.normalName() == "img" }
    val resultLikeImageCount = images.count { image ->
        image.parents().any { parent -> parent in resultLikeAnchorSet || parent in resultLikeCardAncestors }
    }

    return JSONObject()
        .put("summaryVersion", 1)
        .put("elementsScanned", scanned.size)
        .put("scanCapped", hasMoreElements)
        .put("tagCounts", JSONArray().apply {
            catalogStructureTags.forEach { tag ->
                put(JSONObject().put("tag", tag).put("count", count(scanned.count { it.normalName() == tag })))
            }
        })
        .put("cardLikeContainerCount", count(scanned.count {
            it.classNames().any(catalogCardClassTokenSet::contains)
        }))
        .put("classTokenCounts", JSONArray().apply {
            catalogCardClassTokens.forEach { token ->
                put(JSONObject().put("token", token).put("count", count(scanned.count { token in it.classNames() })))
            }
        })
        .put("anchors", JSONObject()
            .put("withHref", count(anchors.size))
            .put("allowlistedHttps", count(allowedAnchorPaths.size))
            .put("siteDetailPathMatches", count(siteDetailAnchors.size))
            .put("resultLikePathMatches", count(resultLikeAnchors.size)))
        .put("routeShapes", JSONArray().apply {
            routeShapes.forEach { (shape, shapeCount) ->
                put(JSONObject().put("shape", shape).put("count", count(shapeCount)))
            }
        })
        .put("images", JSONObject()
            .put("total", count(images.size))
            .put("withSourceAttribute", count(images.count {
                it.hasAttr("src") || it.hasAttr("data-src") || it.hasAttr("data-original") || it.hasAttr("data-lazy-src")
            }))
            .put("insideResultLikeRegion", count(resultLikeImageCount)))
}

/**
 * Bounded cover-node evidence for recognized cards missing covers:
 * counts only, from fixed tag/attribute/scheme allowlists. Never stores
 * attribute values, URLs or page text, so the next device diagnostic can
 * show whether covers live in img attrs, video posters, picture sources,
 * inline backgrounds, or nowhere in the snapshot at all.
 */
internal fun catalogCoverEvidenceSummary(
    site: CatalogSearchSite,
    document: org.jsoup.nodes.Document
): JSONObject {
    val cards = document.select(site.card).take(30)
    val images = cards.flatMap { it.select("img") }
    val resultAnchors = document.select(site.links)
    val anchorsInsideCard = resultAnchors.count { it.closest(site.card) != null }
    val attrs = listOf(
        "src", "data-src", "data-lazy-src", "data-original", "srcset", "data-srcset", "alt"
    )
    fun schemeOf(value: String): String = when {
        value.isBlank() -> "empty"
        value.startsWith("https://", true) -> "https"
        value.startsWith("http://", true) -> "http"
        value.startsWith("//") -> "protocol_relative"
        value.startsWith("data:", true) -> "data"
        value.startsWith("blob:", true) -> "blob"
        else -> "relative"
    }
    val schemes = listOf("https", "http", "protocol_relative", "relative", "data", "blob", "empty")
    val sourceValues = images.flatMap { img ->
        listOf("src", "data-src", "data-lazy-src", "data-original")
            .filter { img.hasAttr(it) }.map { img.attr(it) }
    }
    return JSONObject()
        .put("summaryVersion", 1)
        .put("cardsScanned", cards.size)
        .put("resultAnchors", resultAnchors.size)
        .put("anchorsInsideCard", anchorsInsideCard)
        .put("anchorsOutsideCard", resultAnchors.size - anchorsInsideCard)
        .put("cardsWithImg", cards.count { it.selectFirst("img") != null })
        .put("imgCount", images.size)
        .put("imgAttrCounts", JSONArray().apply {
            attrs.forEach { attr ->
                put(JSONObject().put("attr", attr).put("count", images.count { it.hasAttr(attr) }))
            }
        })
        .put("imgSourceSchemeCounts", JSONArray().apply {
            schemes.forEach { scheme ->
                put(JSONObject().put("scheme", scheme)
                    .put("count", sourceValues.count { schemeOf(it) == scheme }))
            }
        })
        .put("videoPosterCount", cards.sumOf { it.select("video[poster]").size })
        .put("pictureCount", cards.sumOf { it.select("picture").size })
        .put("sourceSrcsetCount", cards.sumOf { it.select("source[srcset]").size })
        .put("inlineBackgroundCount", cards.sumOf { card ->
            (listOf(card) + card.select("[style]"))
                .count { it.attr("style").contains("background", ignoreCase = true) }
        })
}

/** Recursively sanitizes every diagnostic string value, including fields added in later schema revisions. */
internal fun redactCatalogDiagnosticJson(value: JSONObject, query: String): JSONObject =
    redactCatalogDiagnosticJson(value, listOf(query))

internal fun redactCatalogDiagnosticJson(value: JSONObject, queries: List<String>): JSONObject =
    redactCatalogDiagnosticValue(value, queries) as JSONObject

private fun redactCatalogDiagnosticValue(value: Any?, queries: List<String>): Any? = when (value) {
    is JSONObject -> JSONObject().apply {
        // Keys are app-defined schema names; all user/page-derived strings are values and are scrubbed here.
        val keys = value.keys()
        while (keys.hasNext()) {
            val key = keys.next()
            put(key, redactCatalogDiagnosticValue(value.opt(key), queries))
        }
    }
    is JSONArray -> JSONArray().apply {
        for (index in 0 until value.length()) put(redactCatalogDiagnosticValue(value.opt(index), queries))
    }
    is String -> queries.fold(value) { text, query -> redactCatalogText(text, query) }
    else -> value
}

private fun encodedQueryVariants(query: String): List<String> {
    if (query.isBlank()) return emptyList()
    val formEncoded = URLEncoder.encode(query, "UTF-8")
    return listOf(query, formEncoded, formEncoded.replace("+", "%20"))
}
