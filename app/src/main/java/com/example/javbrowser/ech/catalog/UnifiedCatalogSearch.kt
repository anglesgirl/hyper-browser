package com.example.javbrowser.ech.catalog

import android.annotation.SuppressLint
import android.content.Context
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.async
import kotlinx.coroutines.awaitAll
import kotlinx.coroutines.coroutineScope
import kotlinx.coroutines.currentCoroutineContext
import kotlinx.coroutines.isActive
import kotlinx.coroutines.suspendCancellableCoroutine
import kotlinx.coroutines.TimeoutCancellationException
import kotlinx.coroutines.withContext
import kotlinx.coroutines.withTimeout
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
import java.util.Locale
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
    val detailPath: Regex
) {
    val homeUrl: String get() = "https://$host/"
    fun allows(url: String): Boolean {
        val parsed = url.toHttpUrlOrNull() ?: return false
        val baseHost = host.removePrefix("www.")
        return parsed.scheme == "https" && parsed.username.isEmpty() && parsed.password.isEmpty() &&
            (parsed.host == baseHost || parsed.host == "www.$baseHost") && parsed.port == 443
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
    val items: List<CatalogSearchItem>
)

internal sealed interface CatalogFetchOutcome {
    data class Redirect(val url: String) : CatalogFetchOutcome
    data class Page(val code: Int?, val url: String, val body: String) : CatalogFetchOutcome
    data class Rejected(val message: String) : CatalogFetchOutcome
    data class Skipped(val message: String) : CatalogFetchOutcome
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
            Regex("/(?!(?:search|tags?|categories|category|actresses|actors|makers|genres|login|register)/)(?:[a-z0-9-]{1,16}/)?(?=[a-z0-9-]*[0-9])[a-z0-9]+(?:-[a-z0-9]+)+/?", RegexOption.IGNORE_CASE)),
        CatalogSearchSite("jable", "Jable.TV", "jable.tv", { "https://jable.tv/search/${path(it)}/" },
            ".video-img-box a[href]", ".video-img-box", Regex("/videos/[^/]+/?", RegexOption.IGNORE_CASE)),
        CatalogSearchSite("avjoy", "AvJoy", "avjoy.me", { "https://avjoy.me/search/videos/${path(it)}" },
            ".content-row .content-info a[href]", ".content-row", Regex("/videos?/(?:[0-9]+/)?[^/]+/?", RegexOption.IGNORE_CASE)),
        CatalogSearchSite("pigav", "PigAV", "pigav.com", { "https://pigav.com/search?search=${query(it)}&searchTarget=local" },
            ".video-item a[href], .video a[href], .thumbnail a[href], a[href*='/w/'], a[href*='/video/'], a[href*='/videos/']", ".video-item, .video, .thumbnail",
            Regex("/(?:w|videos?)/[^/]+/?", RegexOption.IGNORE_CASE)),
        CatalogSearchSite("avtoday", "AVToday", "avtoday.io", { "https://avtoday.io/search?s=${query(it)}" },
            ".thumbnail a[href], .video-item a[href]", ".thumbnail, .video-item",
            Regex("/(?:[a-z0-9_-]+/)?videos?/[^/]+/?", RegexOption.IGNORE_CASE)),
        CatalogSearchSite("javhd", "JavHDPorn", "www.javhdporn.net", { "https://www.javhdporn.net/?s=${query(it)}" },
            "article a[href], .video-item a[href]", "article, .video-item",
            Regex("/(?:videos?/|zh/(?:[^/]+/)?videos?/)?[^/]+/?", RegexOption.IGNORE_CASE)),
        CatalogSearchSite("7mmtv", "7MMTV", "7mmtv.sx", { "https://7mmtv.sx/zh/searchall_search/all/${path(it)}/1.html" },
            "a[href*='_content/']", ".video, .item, li, .thumbnail", Regex("/(?:[a-z]+/)?[a-z_]+_content/[0-9]+/[^/]+[.]html", RegexOption.IGNORE_CASE)),
        CatalogSearchSite("avple", "Avple", "avple.tv", { "https://avple.tv/search?key=${query(it)}" },
            "a[href*='/video/']", ".video-item, .video, .card", Regex("/video/[^/]+/?", RegexOption.IGNORE_CASE)),
        CatalogSearchSite("whos", "Whos.tv", "whos.tv", { "https://whos.tv/result?search=${query(it)}" },
            "a[href*='/videos/']", ".video-item, .video, .card", Regex("/videos/[^/]+/?", RegexOption.IGNORE_CASE)),
        CatalogSearchSite("javday", "JAVDAY", "javday.app", { "https://javday.app/search/wd/${path(it)}/" },
            "a.videoBox[href]", ".videoBox", Regex("/videos/[^/]+/?", RegexOption.IGNORE_CASE)),
        CatalogSearchSite("supjav", "SUPJAV", "supjav.com", { "https://supjav.com/?s=${query(it)}" },
            ".post a.img[href], .post h3 a[href]", ".post", Regex("/(?:zh/|en/|ja/)?[0-9]+\\.html", RegexOption.IGNORE_CASE)),
        CatalogSearchSite("javrate", "JavRate", "www.javrate.com", { "https://www.javrate.com/search/a%E7%89%87/${path(it.lowercase(Locale.ROOT))}/?tab=movie" },
            ".mgn-item a.movie-card-link[href]", ".mgn-item", Regex("/movie/detail/[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}\\.html", RegexOption.IGNORE_CASE)),
        CatalogSearchSite("rou_video", "ROU · 影片", "rou.video", { "https://rou.video/search?q=${query(it)}" },
            "main a.group[href^=/v/]", "a.group", Regex("/v/[A-Za-z0-9_-]+/?")),
        CatalogSearchSite("rou_series", "ROU · 影集", "rou.video", { "https://rou.video/search?q=${query(it)}&tab=series" },
            "main a.group[href^=/s/]", "a.group", Regex("/s/[A-Za-z0-9_-]+/?"))
    )

    private val codeRegex = Regex("(?i)(?<![A-Z0-9])(?:FC2[-_ ]*(?:PPV[-_ ]*)?\\d{5,10}|[A-Z]{2,10}[-_ ]?\\d{1,10}(?:-\\d{2,5})?)(?![A-Z0-9])")

    fun sitesJson(): JSONObject = JSONObject().put("sites", JSONArray().apply {
        sites.forEach { site -> put(JSONObject().put("id", site.id).put("name", site.name).put("homeUrl", site.homeUrl)) }
    })

    suspend fun search(rawQuery: String, context: Context, runtime: GeckoRuntime): JSONObject {
        val executor = GeckoWebExecutor(runtime)
        val renderedPageFetcher = GeckoRenderedPageFetcher(context.applicationContext, runtime)
        return search(
            rawQuery,
            CatalogPageFetcher { site, url -> fetchSitePage(site, url, executor) },
            renderedPageFetcher
        )
    }

    internal suspend fun search(
        rawQuery: String,
        pageFetcher: CatalogPageFetcher,
        renderedPageFetcher: CatalogPageFetcher? = null
    ): JSONObject =
        withContext(Dispatchers.IO) {
            val input = rawQuery.trim().take(160)
            require(input.isNotBlank()) { "请输入关键词或番号" }
            val detectedCode = codeRegex.find(input)?.value?.let(::normalizeCode)
            val term = detectedCode ?: input
            val results = coroutineScope {
                sites.map { site ->
                    async(Dispatchers.IO) {
                        searchSite(site, term, detectedCode, pageFetcher, renderedPageFetcher)
                    }
                }.awaitAll()
            }
            JSONObject().put("query", input).put("normalizedQuery", term)
                .put("mode", if (detectedCode == null) "keyword" else "code")
                .put("results", JSONArray().apply { results.forEach { put(it.toJson()) } })
        }

    private suspend fun searchSite(
        site: CatalogSearchSite,
        term: String,
        exactCode: String?,
        pageFetcher: CatalogPageFetcher,
        renderedPageFetcher: CatalogPageFetcher?
    ): CatalogSiteSearchResult {
        val url = site.searchUrl(term)
        fun result(status: String, message: String, items: List<CatalogSearchItem> = emptyList()) =
            CatalogSiteSearchResult(site.id, site.name, url, status, message, items)
        if (!site.allows(url)) return result("failed", "搜尋網址不在本站允許網域內")
        var staticNetworkFailure: String? = null
        val fetched = try {
            pageFetcher.fetch(site, url)
        } catch (error: CancellationException) {
            throw error
        } catch (error: Exception) {
            if (isGeckoNetworkFailure(error)) {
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
            is CatalogFetchOutcome.Skipped -> return result("unknown", fetched.message)
            is CatalogFetchOutcome.Redirect -> return result("failed", "原站重定向未能安全完成")
        }

        fun parsePage(page: CatalogFetchOutcome.Page, phase: String): CatalogSiteSearchResult {
            if (!site.allows(page.url)) return result("failed", "${phase}页面最终地址不属于本站允许域名")
            if (page.code == 429) return result("failed", "${phase}页面被网站暂时限制（HTTP 429），请稍后重试")
            if (page.code != null && page.code !in 200..299) {
                return result("failed", "${phase}页面暂时无法读取（HTTP ${page.code}）")
            }
            val document = try {
                Jsoup.parse(page.body, page.url)
            } catch (error: Exception) {
                return result("unknown", "${phase}页面解析失败（${error.javaClass.simpleName}: ${error.message.orEmpty().take(120)}）；尚不能判断无结果")
            }
            val visibleText = document.body().text()
            if (CHALLENGE.containsMatchIn(document.title() + " " + visibleText)) {
                return result("action", "${phase}页面要求验证；请打开原站完成验证，不能将其误报为无结果")
            }
            if (LOGIN.containsMatchIn(document.title() + " " + visibleText.take(1200))) {
                return result("action", "${phase}页面要求登录，尚未取得结果")
            }
            val explicitEmpty = document.select(".no-results, .no-result, .search-empty, .search-no-results, [data-search-empty=true]")
                .any { it.text().length < 500 && EMPTY.matches(it.text().trim()) } ||
                document.select("main h1, main h2, .search-results h1, .search-results h2")
                    .any { it.text().length < 200 && EMPTY.matches(it.text().trim()) }
            if (explicitEmpty) return result("empty", "${phase}页面明确显示没有搜索结果")
            val items = document.select(site.links).mapNotNull { anchor ->
                itemFrom(site, anchor, exactCode)
            }.distinctBy { it.url }.take(MAX_ITEMS)
            return when {
                items.isNotEmpty() -> result("results", "${phase}页面识别到 ${items.size} 条首屏结果", items)
                else -> result("unknown", "${phase}页面未识别到结果卡片；不能据此判定无结果")
            }
        }

        val staticResult = (fetched as? CatalogFetchOutcome.Page)?.let { parsePage(it, "静态") }
        if ((staticResult != null && staticResult.status != "unknown") || renderedPageFetcher == null) {
            return staticResult ?: result("failed", staticNetworkFailure ?: "静态搜索请求失败")
        }
        val fallbackReason = staticNetworkFailure?.let { "静态搜索请求失败（$it）" }
            ?: "静态页面未识别结果卡片"

        val rendered = try {
            renderedPageFetcher.fetch(site, url)
        } catch (error: CancellationException) {
            throw error
        } catch (error: Exception) {
            return result("failed", "$fallbackReason；Gecko 动态渲染失败：${catalogFailureMessage(error)}")
        }
        return when (rendered) {
            is CatalogFetchOutcome.Rejected -> result(
                "failed",
                "$fallbackReason；Gecko 动态渲染失败：${rendered.message}"
            )
            is CatalogFetchOutcome.Skipped -> result(
                "unknown",
                "$fallbackReason；${rendered.message}，因此尚不能判断无结果"
            )
            is CatalogFetchOutcome.Redirect -> result(
                "failed",
                "$fallbackReason；Gecko 动态渲染返回了未完成的重定向"
            )
            is CatalogFetchOutcome.Page -> {
                val renderedResult = parsePage(rendered, "动态渲染")
                when (renderedResult.status) {
                    "unknown" -> result(
                        "unknown",
                        if (staticNetworkFailure != null) {
                            "$fallbackReason；动态渲染页面未识别到结果卡片，不能据此判定无结果"
                        } else {
                            "静态与动态渲染页面均未识别到结果卡片；页面结构可能已变化，不能据此判定无结果"
                        }
                    )
                    "failed" -> result(
                        "failed",
                        "$fallbackReason；Gecko 动态渲染后仍无法读取：${renderedResult.message}"
                    )
                    else -> if (staticNetworkFailure != null) {
                        renderedResult.copy(message = "$fallbackReason；${renderedResult.message}")
                    } else {
                        renderedResult
                    }
                }
            }
        }
    }

    // GeckoView documents FETCH_* values as combinable flags; Android lint treats this IntDef as an enum.
    @SuppressLint("WrongConstant")
    private suspend fun fetchSitePage(
        site: CatalogSearchSite,
        initialUrl: String,
        executor: GeckoWebExecutor
    ): CatalogFetchOutcome {
        var currentUrl = initialUrl
        for (redirectCount in 0..MAX_REDIRECTS) {
            if (!site.allows(currentUrl)) {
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
                return CatalogFetchOutcome.Rejected("Gecko 搜索请求超时（${REQUEST_TIMEOUT_MS / 1000} 秒）")
            }
            val location = response.headers.entries
                .firstOrNull { it.key.equals("location", ignoreCase = true) }
                ?.value
            val outcome = if (response.statusCode in REDIRECT_CODES && !location.isNullOrBlank()) {
                response.body?.close()
                val destination = currentUrl.toHttpUrlOrNull()?.resolve(location)?.toString()
                    ?: return CatalogFetchOutcome.Rejected("原站返回了无效的跳转地址")
                if (!site.allows(destination)) {
                    CatalogFetchOutcome.Rejected("原站跳转到未允许的域名，已在请求前拦截")
                } else {
                    CatalogFetchOutcome.Redirect(destination)
                }
            } else {
                response.setReadTimeoutMillis(READ_TIMEOUT_MS)
                val body = try {
                    response.body?.use { it.readBoundedText(MAX_BODY_BYTES) }.orEmpty()
                } catch (_: BodyTooLargeException) {
                    return CatalogFetchOutcome.Rejected("搜索页面超过安全读取大小")
                }
                CatalogFetchOutcome.Page(response.statusCode, currentUrl, body)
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
                is CatalogFetchOutcome.Skipped -> return outcome
            }
        }
        return CatalogFetchOutcome.Rejected("原站重定向次数超过安全限制")
    }

    private fun itemFrom(site: CatalogSearchSite, anchor: Element, exactCode: String?): CatalogSearchItem? {
        if (!UnifiedCatalogSearch.run { site.allows(anchor.absUrl("href")) }) return null
        val url = anchor.absUrl("href").substringBefore('#')
        val path = url.toHttpUrlOrNull()?.encodedPath ?: return null
        if (!site.detailPath.matches(path)) return null
        if (anchor.parents().any { it.tagName() in setOf("nav", "header", "footer") || it.hasClass("advertisement") }) return null
        val card = anchor.closest(site.card) ?: anchor
        val image = card.selectFirst("img")
        val title = sequenceOf(
            anchor.attr("title"),
            card.selectFirst(".title, .video-title, .video-name, .content-title, h2, h3, h4")?.text().orEmpty(),
            image?.attr("alt").orEmpty(),
            anchor.text()
        ).firstOrNull { it.isNotBlank() }?.trim().orEmpty()
        if (title.isBlank()) return null
        val code = codeRegex.find(title + " " + url)?.value?.let(::normalizeCode)
        if (exactCode != null && code != exactCode) return null
        val imageUrl = image?.let { img ->
            listOf("data-src", "data-original", "src").map { img.absUrl(it) }
                .firstOrNull { value -> value.toHttpUrlOrNull()?.scheme == "https" }
        }
        val evidence = "$title $url"
        val tags = buildList {
            if (evidence.contains("中文字幕") || evidence.contains("中文")) add("中文字幕")
            if (evidence.contains("uncensored", true) || evidence.contains("無碼")) add("無碼")
            if (Regex("(?i)(?<![a-z0-9])4k(?![a-z0-9])").containsMatchIn(evidence)) add("4K")
        }
        return CatalogSearchItem(title.take(240), url, imageUrl, code, tags)
    }

    private fun normalizeCode(value: String): String {
        val compact = value.trim().uppercase(Locale.ROOT).replace('_', '-').replace(Regex("\\s+"), "-")
        return if (compact.startsWith("FC2")) {
            val digits = Regex("\\d{5,10}").find(compact)?.value.orEmpty()
            "FC2-PPV-$digits"
        } else {
            compact.replace(Regex("-+"), "-")
        }
    }

    private fun CatalogSiteSearchResult.toJson() = JSONObject()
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

    private const val MAX_BODY_BYTES = 2L * 1024 * 1024
    private const val MAX_REDIRECTS = 5
    private const val MAX_ITEMS = 30
    private const val REQUEST_TIMEOUT_MS = 14_000L
    private const val READ_TIMEOUT_MS = 12_000L
    private const val USER_AGENT = "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36"
    private val CHALLENGE = Regex("just a moment|checking your browser|verify (?:that )?you are human|access denied|已被封鎖|驗證您是人類|確認您是真人", RegexOption.IGNORE_CASE)
    private val LOGIN = Regex("sign in to continue|login to continue|請先登入|请先登录|需要登入", RegexOption.IGNORE_CASE)
    private val EMPTY = Regex("^(?:no (?:matching )?(?:search )?results?(?: found)?|nothing found|沒有(?:找到)?(?:符合)?(?:搜尋|搜索)?結果|未找到相關結果|該当する結果はありません)[.!。！]*$", RegexOption.IGNORE_CASE)
    private val REDIRECT_CODES = setOf(300, 301, 302, 303, 307, 308)
}

private class BodyTooLargeException : IOException()

private fun isGeckoNetworkFailure(error: Throwable): Boolean {
    var cause = error
    while (true) {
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
