package com.example.javbrowser.ech.catalog

import android.content.Context
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.async
import kotlinx.coroutines.awaitAll
import kotlinx.coroutines.coroutineScope
import kotlinx.coroutines.withContext
import kotlinx.coroutines.sync.Mutex
import okhttp3.OkHttpClient
import okhttp3.Request
import okhttp3.HttpUrl.Companion.toHttpUrlOrNull
import org.json.JSONArray
import org.json.JSONObject
import org.jsoup.Jsoup
import org.jsoup.nodes.Document
import org.jsoup.nodes.Element
import java.util.Locale
import java.util.concurrent.TimeUnit

private data class SalesSource(
    val id: String,
    val title: String,
    val category: String,
    val note: String,
    val url: String
)

private sealed interface SourceFetchOutcome {
    data class Redirect(val url: String) : SourceFetchOutcome
    data class Page(val code: Int, val url: String, val body: String) : SourceFetchOutcome
    data class Rejected(val message: String) : SourceFetchOutcome
}

/** Sales-ranking sources and cache behavior migrated from JavBrowser's ranking feature. */
class SalesRankingRepository(private val context: Context) {
    private val client = OkHttpClient.Builder()
        .connectTimeout(15, TimeUnit.SECONDS)
        .readTimeout(25, TimeUnit.SECONDS)
        .callTimeout(35, TimeUnit.SECONDS)
        .followRedirects(false)
        .build()

    suspend fun load(forceRefresh: Boolean = false): JSONObject {
        LOAD_MUTEX.lock()
        return try {
            withContext(Dispatchers.IO) {
                val cached = readCache()
                val attemptTime = System.currentTimeMillis()
                val cachedHasFailures = cached?.optJSONArray("sections")?.let { cachedSections ->
                    (0 until cachedSections.length()).any { index ->
                        !cachedSections.optJSONObject(index)?.optString("error").isNullOrBlank()
                    }
                } == true
                val cacheAge = cached?.let {
                    attemptTime - it.optLong("lastAttemptAt", it.optLong("updatedAt"))
                } ?: Long.MAX_VALUE
                val cacheTtl = if (cachedHasFailures) FAILURE_RETRY_AGE else CACHE_MAX_AGE
                if (!forceRefresh && cached != null && cacheAge < cacheTtl) {
                    return@withContext cached.put("fromCache", true)
                }
                val sections = coroutineScope {
                    SOURCES.map { source -> async(Dispatchers.IO) { loadSource(source) } }.awaitAll()
                }
                val now = System.currentTimeMillis()
                val freshCount = sections.count { it.optJSONArray("items")?.length()?.let { count -> count > 0 } == true }
                val oldById = mutableMapOf<String, JSONObject>()
                cached?.optJSONArray("sections")?.let { oldSections ->
                    for (index in 0 until oldSections.length()) {
                        oldSections.optJSONObject(index)?.let { oldById[it.optString("id")] = it }
                    }
                }
                var staleCount = 0
                val mergedSections = JSONArray()
                sections.forEach { fresh ->
                    val freshItems = fresh.optJSONArray("items")?.length() ?: 0
                    if (freshItems > 0) {
                        fresh.put("updatedAt", now)
                        mergedSections.put(fresh)
                    } else {
                        val old = oldById[fresh.optString("id")]
                        if (old == null) {
                            fresh.put("updatedAt", now)
                            mergedSections.put(fresh)
                        } else {
                            val preserved = JSONObject(old.toString())
                            val cachedAt = preserved.optLong(
                                "cachedAt",
                                preserved.optLong("updatedAt", cached?.optLong("updatedAt") ?: 0L)
                            )
                            preserved.put("error", fresh.optString("error"))
                                .put("cachedAt", cachedAt)
                            mergedSections.put(preserved)
                            staleCount++
                        }
                    }
                }
                val result = JSONObject()
                    .put("sections", mergedSections)
                    .put("updatedAt", if (freshCount > 0) now else cached?.optLong("updatedAt", now) ?: now)
                    .put("lastAttemptAt", now)
                    .put("fromCache", freshCount == 0 && cached != null)
                    .put("successCount", freshCount)
                    .put("sourceCount", SOURCES.size)
                when {
                    freshCount == 0 && cached != null -> result.put(
                        "warning",
                        "这次六个来源都未取得新榜单；暂显示上次可用数据，各来源错误与缓存时间列在来源卡片中。"
                    )
                    staleCount > 0 -> result.put(
                        "warning",
                        "部分来源更新失败，仍显示其上次可用榜单；请查看带“缓存”标记的来源卡片。"
                    )
                }
                saveCache(result)
                result
            }
        } finally {
            LOAD_MUTEX.unlock()
        }
    }

    private fun loadSource(source: SalesSource): JSONObject = try {
        val (period, items) = when (source.id) {
            "proclivity" -> parseProclivity(source)
            "neoero" -> parseNeoero(source)
            "mgs" -> parseMgs(source)
            "nobunaga" -> parseNobunaga(source)
            "tokyo" -> parseTokyo(source)
            "kaitori" -> parseKaitori(source)
            else -> error("Unknown ranking source")
        }
        sectionJson(source, period, items, "")
    } catch (error: Exception) {
        sectionJson(source, "等待下次更新", emptyList(), error.message?.take(120) ?: error.javaClass.simpleName)
    }

    private fun sourceAllows(source: SalesSource, url: String): Boolean {
        val parsed = url.toHttpUrlOrNull() ?: return false
        val configuredHost = source.url.toHttpUrlOrNull()?.host ?: return false
        val baseHost = configuredHost.removePrefix("www.")
        return parsed.scheme == "https" && parsed.username.isEmpty() && parsed.password.isEmpty() &&
            (parsed.host == baseHost || parsed.host == "www.$baseHost") && parsed.port == 443
    }

    private fun get(source: SalesSource, url: String = source.url, cookie: String = ""): Document {
        var currentUrl = url
        for (redirectCount in 0..MAX_REDIRECTS) {
            if (!sourceAllows(source, currentUrl)) error("來源連結不在允許的 HTTPS 網域內")
            val builder = Request.Builder().url(currentUrl)
                .header("User-Agent", USER_AGENT)
                .header("Accept", "text/html,application/xhtml+xml")
                .header("Accept-Language", "ja,en;q=0.8,zh-CN;q=0.7")
            if (cookie.isNotBlank()) builder.header("Cookie", cookie)
            val outcome = client.newCall(builder.build()).execute().use { response ->
                val location = response.header("Location")
                if (response.code in REDIRECT_CODES && !location.isNullOrBlank()) {
                    val destination = response.request.url.resolve(location)?.toString()
                        ?: return@use SourceFetchOutcome.Rejected("來源回傳無效的跳轉地址")
                    if (!sourceAllows(source, destination)) {
                        SourceFetchOutcome.Rejected("來源跳轉到未允許的域名，已在請求前攔截")
                    } else {
                        SourceFetchOutcome.Redirect(destination)
                    }
                } else {
                    val body = response.body?.source()
                    if (body != null) {
                        body.request(MAX_BODY_BYTES + 1)
                        if (body.buffer.size > MAX_BODY_BYTES) {
                            return@use SourceFetchOutcome.Rejected("來源頁面超過安全讀取大小")
                        }
                    }
                    val html = body?.readByteArray()?.toString(Charsets.UTF_8).orEmpty()
                    SourceFetchOutcome.Page(response.code, response.request.url.toString(), html)
                }
            }
            when (outcome) {
                is SourceFetchOutcome.Redirect -> {
                    if (redirectCount == MAX_REDIRECTS) error("來源重定向次數超過安全限制")
                    currentUrl = outcome.url
                }
                is SourceFetchOutcome.Rejected -> error(outcome.message)
                is SourceFetchOutcome.Page -> {
                    if (outcome.code !in 200..299) error("HTTP ${outcome.code}")
                    if (outcome.body.isBlank()) error("來源回傳空頁面")
                    return Jsoup.parse(outcome.body, outcome.url)
                }
            }
        }
        error("來源重定向次數超過安全限制")
    }

    private fun parseProclivity(source: SalesSource): Pair<String, List<JSONObject>> {
        val doc = get(source)
        val period = doc.selectFirst("p:matches(\\d{4}年\\d{1,2}月度ランキング)")?.text()
            ?.let { Regex("(\\d{4}年\\d{1,2}月度)").find(it)?.value } ?: "最新月榜"
        val items = doc.select("table.ranking-table tbody tr").mapNotNull { row ->
            val cells = row.select("td")
            val rank = cells.getOrNull(0)?.text()?.toIntOrNull() ?: return@mapNotNull null
            val actress = cells.getOrNull(1)?.text()?.trim().orEmpty()
            item(rank, actress, actress = actress,
                detail = "上月變化：${cells.getOrNull(2)?.text().orEmpty()}　歷史最高：${cells.getOrNull(3)?.text().orEmpty()}",
                link = cells.getOrNull(1)?.selectFirst("a")?.absUrl("href").orEmpty())
        }.take(100)
        require(items.isNotEmpty()) { "找不到榜單欄位，來源可能已改版" }
        return period to items
    }

    private fun parseNeoero(source: SalesSource): Pair<String, List<JSONObject>> {
        val home = get(source)
        val link = home.select("a[href]").firstOrNull {
            it.text().contains("セクシービデオランキング") && it.attr("href").contains("/article/")
        }?.absUrl("href") ?: error("找不到最新作品榜連結")
        val doc = get(source, link)
        val heading = doc.selectFirst("h1")?.text().orEmpty()
        val period = Regex("\\d{4}年\\d{1,2}月").find(heading)?.value ?: "最新月榜"
        val items = doc.select("li.video-item").mapIndexedNotNull { index, row ->
            val title = row.selectFirst(".title-text")?.text()?.trim().orEmpty()
            if (title.isBlank()) return@mapIndexedNotNull null
            val rank = Regex("\\d+").find(row.selectFirst(".ranking-badge")?.text().orEmpty())?.value?.toIntOrNull() ?: index + 1
            val actress = row.selectFirst(".info .name")?.text()?.replace("出演：", "")?.trim().orEmpty()
            val product = row.select("a[href]").firstOrNull { it.absUrl("href").contains("mgstage.com") || it.absUrl("href").contains("dmm.co.jp") }
            val code = extractCode(row.select("a[href], iframe[src]").joinToString(" ") {
                it.absUrl(if (it.hasAttr("href")) "href" else "src")
            })
            item(rank, title, actress, code, image = row.selectFirst(".thumbnail img")?.absUrl("src").orEmpty(),
                link = product?.absUrl("href").takeUnless { it.isNullOrBlank() } ?: link)
        }.take(20)
        require(items.isNotEmpty()) { "找不到作品列，來源可能已改版" }
        return (period + if (heading.contains("暫定")) "（暫定）" else "") to items
    }

    private fun parseMgs(source: SalesSource): Pair<String, List<JSONObject>> {
        val archive = get(source)
        val link = archive.select("a[href]").firstOrNull { it.text().contains("MGS動画 月間ランキング") }
            ?.absUrl("href") ?: error("找不到最新 MGS 月榜")
        val doc = get(source, link)
        val heading = doc.selectFirst("h1")?.text().orEmpty()
        val period = Regex("\\d{4}年\\d{2}月").find(heading)?.value ?: "最新月榜"
        val items = doc.select("table.product-data-table tbody tr").mapNotNull { row ->
            val cells = row.select("td")
            if (cells.size < 4) return@mapNotNull null
            val rank = Regex("(\\d+)位").find(cells[1].text())?.groupValues?.get(1)?.toIntOrNull() ?: return@mapNotNull null
            val anchor = cells[1].selectFirst("a[href]")
            item(rank, anchor?.text()?.trim().orEmpty(), actress = cells[2].text(), code = cells[3].text(),
                maker = cells.getOrNull(4)?.text().orEmpty(), detail = cells.getOrNull(6)?.text().orEmpty(),
                image = cells[0].selectFirst("img")?.absUrl("src").orEmpty(), link = anchor?.absUrl("href").orEmpty())
        }.take(50)
        require(items.isNotEmpty()) { "找不到 MGS 作品列" }
        return period to items
    }

    private fun parseNobunaga(source: SalesSource): Pair<String, List<JSONObject>> {
        val archive = get(source)
        val link = archive.select("a[href]").firstOrNull { it.text().contains("信長書店グループDVDランキング") }
            ?.absUrl("href") ?: error("找不到最新信長書店月榜")
        val doc = get(source, link)
        val heading = doc.selectFirst("h1")?.text().orEmpty()
        val period = Regex("\\d{1,2}月発表").find(heading)?.value ?: "最新月榜"
        val items = mutableListOf<JSONObject>()
        doc.select(".entrybody h1, .entrybody h2, article h1").forEach { marker ->
            val rank = Regex("第[ 　]*([0-9０-９]+)位").find(marker.text())?.groupValues?.get(1)?.let(::asciiDigits)?.toIntOrNull() ?: return@forEach
            var cursor: Element? = marker.nextElementSibling()
            var title = ""
            var image = ""
            var info = ""
            repeat(6) {
                val current = cursor ?: return@repeat
                if (title.isBlank() && current.tagName() in listOf("h1", "h2", "h3")) title = current.text()
                if (image.isBlank()) image = current.selectFirst("img")?.absUrl("src").orEmpty()
                if (current.tagName() == "p") info += " ${current.text()}"
                cursor = current.nextElementSibling()
            }
            if (title.isNotBlank()) {
                val maker = Regex("メーカー[：:]\\s*([^　 ]+)").find(info)?.groupValues?.get(1).orEmpty()
                val code = Regex("品番[：:]\\s*([A-Za-z0-9-]+)").find(info)?.groupValues?.get(1).orEmpty()
                items += item(rank, title, code = code, maker = maker, image = image, link = link)
            }
        }
        require(items.isNotEmpty()) { "找不到信長書店名次" }
        return period to items.distinctBy { it.optInt("rank") }.sortedBy { it.optInt("rank") }
    }

    private fun parseTokyo(source: SalesSource): Pair<String, List<JSONObject>> {
        val doc = get(source, cookie = "AUTH_TYOKYOSYOTEN_LEPTON=1")
        val items = doc.select("#sec1 .rows .list").mapIndexedNotNull { index, row ->
            val title = row.selectFirst(".body .title")?.text()?.trim().orEmpty()
            if (title.isBlank()) return@mapIndexedNotNull null
            val fields = mutableMapOf<String, String>()
            row.select(".body .info dl").forEach { dl -> fields[dl.selectFirst("dt")?.text().orEmpty()] = dl.selectFirst("dd")?.text().orEmpty() }
            val rank = Regex("\\d+").find(row.selectFirst(".ranking")?.text().orEmpty())?.value?.toIntOrNull() ?: index + 1
            val imageUrl = row.selectFirst(".img > img")?.absUrl("src").orEmpty()
            item(rank, title, actress = fields["出演者"].orEmpty(), code = extractCode(imageUrl),
                maker = fields["メーカー"].orEmpty(), detail = fields["発売日"].orEmpty(), image = imageUrl, link = source.url)
        }.take(20)
        require(items.isNotEmpty()) { "年齡確認未通過或榜單結構已改版" }
        return "最新月榜" to items
    }

    private fun parseKaitori(source: SalesSource): Pair<String, List<JSONObject>> {
        val doc = get(source)
        val items = doc.select("#list tbody tr").mapNotNull { row ->
            val rank = row.select("td.rank img[alt]").mapNotNull { Regex("(\\d+)位").find(it.attr("alt"))?.groupValues?.get(1)?.toIntOrNull() }.firstOrNull()
                ?: return@mapNotNull null
            val cover = row.selectFirst("td.photo img[src*=week_ranking]") ?: return@mapNotNull null
            val rawTitle = cover.attr("alt").replace(Regex("width=.*$"), "").trim()
            val link = row.selectFirst("td.txt h3 a[href]")?.absUrl("href").orEmpty()
            val detail = row.selectFirst("td.txt")?.ownText()?.replace(Regex("\\s+"), " ")?.trim().orEmpty()
            item(rank, rawTitle.ifBlank { "第 ${rank} 名作品" }, code = extractCode(link), detail = detail,
                image = cover.absUrl("src"), link = link)
        }.distinctBy { it.optInt("rank") }.sortedBy { it.optInt("rank") }.take(10)
        require(items.isNotEmpty()) { "找不到店頭排行榜" }
        return "目前公開榜（來源未標期間）" to items
    }

    private fun item(
        rank: Int?, title: String, actress: String = "", code: String = "", maker: String = "",
        detail: String = "", image: String = "", link: String = ""
    ) = JSONObject().apply {
        put("rank", rank ?: JSONObject.NULL)
        put("title", title)
        put("actress", actress)
        put("code", code)
        put("maker", maker)
        put("detail", detail)
        put("imageUrl", image.takeIf { it.startsWith("https://") } ?: "")
        put("linkUrl", link.takeIf { it.startsWith("http://") || it.startsWith("https://") } ?: "")
    }

    private fun sectionJson(source: SalesSource, period: String, items: List<JSONObject>, error: String) = JSONObject()
        .put("id", source.id).put("title", source.title).put("category", source.category)
        .put("period", period).put("note", source.note).put("sourceUrl", source.url)
        .put("error", error).put("items", JSONArray().apply { items.forEach(::put) })

    private fun extractCode(value: String): String {
        val raw = Regex("(?:cid=|product_detail/)([A-Za-z0-9_-]+)", RegexOption.IGNORE_CASE).find(value)?.groupValues?.get(1)
            ?: Regex("/([A-Za-z]{2,10})[-_]?([0-9]{3,5})(?:ps)?\\.", RegexOption.IGNORE_CASE)
                .find(value)?.let { "${it.groupValues[1]}-${it.groupValues[2]}" }
            ?: return ""
        val cleaned = raw.removePrefix("1").removeSuffix("ps").removeSuffix("PS")
        val parts = Regex("([A-Za-z]+)[-_]?(\\d{3,5})").find(cleaned) ?: return cleaned.uppercase(Locale.ROOT)
        return "${parts.groupValues[1].uppercase(Locale.ROOT)}-${parts.groupValues[2]}"
    }

    private fun asciiDigits(value: String) = value.map { c ->
        if (c in '０'..'９') ('0'.code + c.code - '０'.code).toChar() else c
    }.joinToString("")

    private fun readCache(): JSONObject? = runCatching {
        val raw = context.getSharedPreferences(PREFS, Context.MODE_PRIVATE).getString(KEY_DATA, null) ?: return null
        JSONObject(raw).takeIf { it.optJSONArray("sections") != null }
    }.getOrNull()

    private fun saveCache(data: JSONObject) {
        context.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit().putString(KEY_DATA, data.toString()).apply()
    }

    companion object {
        private val LOAD_MUTEX = Mutex()
        const val CACHE_MAX_AGE = 24L * 60 * 60 * 1000
        private const val FAILURE_RETRY_AGE = 10L * 60 * 1000
        private const val MAX_BODY_BYTES = 4L * 1024 * 1024
        private const val MAX_REDIRECTS = 5
        private val REDIRECT_CODES = setOf(300, 301, 302, 303, 307, 308)
        private const val PREFS = "javbrowser_sales_ranking_cache"
        private const val KEY_DATA = "data"
        private const val USER_AGENT = "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/124 Mobile Safari/537.36"
        private val SOURCES = listOf(
            SalesSource("proclivity", "Proclivity-DB｜FANZA 女優月榜", "ONLINE", "FANZA 官方月間女優排名的歷史保存；不是公開的精確銷售套數。", "https://proclivity-db.com/"),
            SalesSource("neoero", "neoero｜FANZA 作品趨勢", "ONLINE", "依 FANZA 每日名次進行的獨自集計，適合觀察當月熱門作品。", "https://neoero.net/"),
            SalesSource("mgs", "MGS｜作品月榜", "ONLINE", "MGS 海外可能限制存取；使用會連回 MGS 商品頁的公開月榜整理。", "https://shiroutowiki.work/ranking/"),
            SalesSource("nobunaga", "信長書店｜關西實體 DVD 月榜", "PHYSICAL", "關西大型實體通路。官方文章有時只以文字公開 Top 20 中的部分名次。", "https://www.e-nobunaga.com/blog/dvd/"),
            SalesSource("tokyo", "東京書店｜廣島實體 DVD 月榜", "PHYSICAL", "廣島地方實體通路的每月店頭銷售實績。", "https://tyokyosyoten-lepton.com/adult_dvd_ranking/"),
            SalesSource("kaitori", "買取りまっくす｜店頭銷售榜", "PHYSICAL", "關西／西日本各分店的公開店頭排行；來源未標示精確統計期間。", "https://www.kaitorimax.com/ranking/ranking.html")
        )
    }
}
