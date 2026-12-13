package com.example.javbrowser.ech.catalog

import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.delay
import kotlinx.coroutines.runBlocking
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test
import org.mozilla.geckoview.WebRequestError
import java.util.Collections
import java.util.concurrent.atomic.AtomicInteger
import java.util.concurrent.atomic.AtomicReference

class UnifiedCatalogSearchTest {
    @Test
    fun siteAllowlistRequiresExactHttpsHost() {
        val site = UnifiedCatalogSearch.sites.first { it.id == "jable" }

        assertTrue(site.allows("https://jable.tv/search/test/"))
        assertTrue(site.allows("https://www.jable.tv/videos/example"))
        assertFalse(site.allows("http://jable.tv/search/test/"))
        assertFalse(site.allows("https://jable.tv.attacker.example/search/test/"))
        assertFalse(site.allows("https://cdn.jable.tv/search/test/"))
        assertFalse(site.allows("https://attacker.example/search/test/"))
    }

    @Test
    fun redirectAliasRequiresHttpsPublicDnsAndIsNotAllowedBeforeRedirect() {
        val site = UnifiedCatalogSearch.sites.first { it.id == "jable" }

        assertEquals("jable-new.example", site.redirectAlias("https://jable-new.example/search"))
        assertNull(site.redirectAlias("http://jable-new.example/search"))
        assertNull(site.redirectAlias("https://127.0.0.1/search"))
        assertNull(site.redirectAlias("https://jable.local/search"))
        assertFalse(site.allows("https://jable-new.example/search"))
        assertTrue(site.allowsRedirectAlias("https://www.jable-new.example/search", "jable-new.example"))
        assertFalse(site.allowsRedirectAlias("http://jable-new.example/search", "jable-new.example"))
        val rotated = site.withCurrentHost("jable-new.example")
        assertTrue(rotated.allows("https://jable-new.example/search"))
        assertEquals("https://jable-new.example/search/jk/", rotated.searchUrlFor("jk"))
    }

    @Test
    fun rouSearchUsesTheCurrentSiteHostAndKeepsAliasesOutsideItsAllowlist() {
        val video = UnifiedCatalogSearch.sites.first { it.id == "rou_video" }
        val series = UnifiedCatalogSearch.sites.first { it.id == "rou_series" }

        assertEquals("rou.video", video.host)
        assertEquals("https://rou.video/search?q=jk", video.searchUrl("jk"))
        assertEquals("https://rou.video/search?q=jk&tab=series", series.searchUrl("jk"))
        assertTrue(video.allows("https://rou.video/search?q=jk"))
        assertFalse(video.allows("https://rouvb2.xyz/search?q=jk"))
    }

    @Test
    fun pigAvSearchUsesTheSiteSearchParametersWithTheRealQuery() {
        val pigAv = UnifiedCatalogSearch.sites.first { it.id == "pigav" }

        assertEquals(
            "https://pigav.com/search?search=%E7%BE%8E%E5%B0%91&searchTarget=local",
            pigAv.searchUrl("美少")
        )
    }

    @Test
    fun realKeywordIsInsertedIntoEverySiteRouteAndOnlyRedactedInDiagnostics() {
        val keyword = "双马尾"
        UnifiedCatalogSearch.sites.forEach { site ->
            val url = site.searchUrlFor(keyword)
            assertFalse("${site.id} retained the redaction placeholder", url.contains("%7Bquery%7D"))
            assertFalse("${site.id} retained a literal template", url.contains("{query}"))
            assertTrue("${site.id} omitted the encoded query", url.contains("%E5%8F%8C%E9%A9%AC%E5%B0%BE"))
        }

        val jableUrl = UnifiedCatalogSearch.sites.first { it.id == "jable" }.searchUrlFor(keyword)
        assertEquals(
            "https://jable.tv/search/%7Bquery%7D/",
            redactCatalogUrl(jableUrl, keyword)
        )
    }

    @Test
    fun avjoyAndAvpleExtractPerItemCardFieldsAndReportFieldCounts() = runBlocking {
        val response = UnifiedCatalogSearch.search(
            "catalog sample",
            CatalogPageFetcher { site, url ->
                val body = when (site.id) {
                    "avjoy" -> """
                        <div class="row content-row">
                          <div class="col-md-6 col-lg-4 col-xl-3">
                            <div class="thumb-overlay"><img class="img-responsive" src="/covers/avjoy-1.jpg"></div>
                            <div class="content-info"><a href="/video/avjoy-1"><span class="content-title">FC2-PPV-12345 中文字幕 4K</span></a></div>
                          </div>
                          <div class="col-md-6 col-lg-4 col-xl-3">
                            <div class="thumb-overlay"><img class="img-responsive" src="/covers/avjoy-2.jpg"></div>
                            <div class="content-info"><a href="/video/avjoy-2"><span class="content-title">AvJoy plain clip</span></a></div>
                          </div>
                        </div>
                    """.trimIndent()
                    "whos" -> """
                        <main>
                          <a class="group block" href="/videos/whos-1"><img src="/covers/whos-1.jpg"><span class="title">FC2 PPV 12345 中文字幕 4K</span></a>
                          <a class="group block" href="/videos/whos-plain"><img src="/covers/whos-plain.jpg"><span class="title">Whos plain clip</span></a>
                        </main>
                    """.trimIndent()
                    "avple" -> """
                        <main>
                          <div class="result-shell">
                            <div class="media"><a href="/video/avple-1"><img src="/covers/avple-1.jpg"></a></div>
                            <div class="copy"><a href="/video/avple-1"><span class="title">FC2 PPV 12345 中文字幕 4K</span></a></div>
                          </div>
                          <div class="result-shell">
                            <div class="media"><a href="/video/avple-2"><img src="/covers/avple-2.jpg"></a></div>
                            <div class="copy"><a href="/video/avple-2"><span class="title">Avple plain clip</span></a></div>
                          </div>
                        </main>
                    """.trimIndent()
                    else -> "<div class='no-results'>No results found</div>"
                }
                CatalogFetchOutcome.Page(200, url, body, contentType = "text/html; charset=utf-8")
            }
        )

        fun resultFor(id: String) = (0 until response.getJSONArray("results").length())
            .map { response.getJSONArray("results").getJSONObject(it) }
            .first { it.getString("id") == id }

        for (siteId in listOf("avjoy", "avple")) {
            val siteResult = resultFor(siteId)
            assertEquals(siteId, "results", siteResult.getString("status"))
            assertEquals(siteId, 2, siteResult.getJSONArray("items").length())
            val first = siteResult.getJSONArray("items").getJSONObject(0)
            assertTrue(siteId, first.getString("title").contains("FC2"))
            assertTrue(siteId, first.getString("coverUrl").contains("/covers/"))
            assertEquals(siteId, "FC2-PPV-12345", first.getString("code"))
            assertTrue(siteId, first.getJSONArray("tags").length() >= 2)
            val second = siteResult.getJSONArray("items").getJSONObject(1)
            assertTrue(siteId, second.getString("title").contains("plain clip"))
            assertTrue(siteId, second.getString("coverUrl").contains("/covers/"))
            assertNull(siteId, second.opt("code").takeUnless { it == org.json.JSONObject.NULL })
            assertEquals(siteId, 0, second.getJSONArray("tags").length())
        }

        val report = org.json.JSONObject(CatalogDiagnosticStore.get(response.getString("diagnosticRunId"))!!)
        val sites = report.getJSONArray("sites")
        val avple = (0 until sites.length()).map { sites.getJSONObject(it) }.first { it.getString("siteId") == "avple" }
        val fields = avple.getJSONArray("parses").getJSONObject(0).getJSONObject("itemFieldCounts")
        assertEquals(2, fields.getInt("recognizedItems"))
        assertEquals(2, fields.getInt("itemsWithTitle"))
        assertEquals(2, fields.getInt("itemsWithCover"))
        assertEquals(1, fields.getInt("itemsWithCode"))
        assertEquals(1, fields.getInt("itemsWithTags"))
    }

    @Test
    fun avjoyCoverRecoveredWhenTitleAnchorSitsOutsideCoverCard() = runBlocking {
        // vc951539 shape: cards carry https <img src> + alt, titles are
        // recognized, cover count was 0/16 — the .content-info title
        // anchor is not inside the cover card element.
        val response = UnifiedCatalogSearch.search(
            "catalog sample",
            CatalogPageFetcher { site, url ->
                val body = if (site.id == "avjoy") """
                    <div class="row content-row">
                      <div class="col-md-6 col-lg-4 col-xl-3">
                        <a href="/video/avjoy-1"><img src="https://cdn.example/covers/avjoy-1.jpg" alt="FC2-PPV-12345"></a>
                      </div>
                      <div class="content-info"><a href="/video/avjoy-1"><span class="content-title">FC2-PPV-12345 中文字幕</span></a></div>
                      <div class="col-md-6 col-lg-4 col-xl-3">
                        <a href="/video/avjoy-2"><img src="https://cdn.example/covers/avjoy-2.jpg" alt="plain"></a>
                      </div>
                      <div class="content-info"><a href="/video/avjoy-2"><span class="content-title">AvJoy plain clip</span></a></div>
                    </div>
                """.trimIndent() else "<div class='no-results'>No results found</div>"
                CatalogFetchOutcome.Page(200, url, body, contentType = "text/html; charset=utf-8")
            }
        )
        val avjoy = (0 until response.getJSONArray("results").length())
            .map { response.getJSONArray("results").getJSONObject(it) }
            .first { it.getString("id") == "avjoy" }
        assertEquals("results", avjoy.getString("status"))
        assertEquals(2, avjoy.getJSONArray("items").length())
        assertTrue(avjoy.getJSONArray("items").getJSONObject(0)
            .getString("coverUrl").contains("/covers/avjoy-1.jpg"))
        assertTrue(avjoy.getJSONArray("items").getJSONObject(1)
            .getString("coverUrl").contains("/covers/avjoy-2.jpg"))
    }

    @Test
    fun chromeDetailAnchorsDoNotMakeSnapshotReady() {
        // PigAV vc951539: titled /videos/:slug anchors in page chrome
        // made the rendered snapshot look ready before real cards
        // existed; parse then rejected every anchor.
        val site = UnifiedCatalogSearch.sites.first { it.id == "pigav" }
        val html = """
            <html><body>
              <footer><ul>
                <li><a href="/videos/example-1">Example One</a></li>
                <li><a href="/videos/example-2">Example Two</a></li>
              </ul></footer>
            </body></html>
        """.trimIndent()
        assertNull(UnifiedCatalogSearch.catalogSnapshotSignature(site, html, "https://pigav.com/search"))
    }

    @Test
    fun exactCodeSearchCanUseMatchingDetailSlugWithoutTreatingGenericSlugAsCode() = runBlocking {
        val response = UnifiedCatalogSearch.search(
            "FC2 PPV 12345",
            CatalogPageFetcher { site, url ->
                val body = if (site.id == "avple") {
                    "<div class='video-item'><a href='/video/fc2-ppv-12345'><span class='title'>Plain clip</span></a></div>"
                } else {
                    "<div class='no-results'>No results found</div>"
                }
                CatalogFetchOutcome.Page(200, url, body, contentType = "text/html; charset=utf-8")
            }
        )

        val avple = (0 until response.getJSONArray("results").length())
            .map { response.getJSONArray("results").getJSONObject(it) }
            .first { it.getString("id") == "avple" }
        assertEquals("results", avple.getString("status"))
        assertEquals("FC2-PPV-12345", avple.getJSONArray("items").getJSONObject(0).getString("code"))
    }

    @Test
    fun searchDelegatesEverySiteThroughTheInjectedFetcher() = runBlocking {
        val fetchedSites = Collections.synchronizedSet(mutableSetOf<String>())
        val traceRequests = AtomicInteger(0)
        val response = UnifiedCatalogSearch.search(
            "FC2 PPV 12345",
            CatalogPageFetcher { site, url ->
                assertTrue(site.allows(url))
                assertTrue(url.startsWith("https://"))
                if (url.contains("/cdn-cgi/trace")) {
                    traceRequests.incrementAndGet()
                }
                fetchedSites += site.id
                CatalogFetchOutcome.Page(200, url, "<html><body></body></html>")
            }
        )

        val participating = UnifiedCatalogSearch.sites
            .filter { it.id !in UnifiedCatalogSearch.EXCLUDED_FROM_UNIFIED_SEARCH }
        assertEquals(participating.size, fetchedSites.size)
        assertEquals(0, traceRequests.get())
        assertEquals(participating.size, response.getJSONArray("results").length())
        assertEquals("FC2-PPV-12345", response.getString("normalizedQuery"))
        assertEquals("code", response.getString("mode"))
    }

    @Test
    fun searchNeverExceedsConcurrentSiteFetchLimit() = runBlocking {
        val active = AtomicInteger(0)
        val maximum = AtomicInteger(0)
        UnifiedCatalogSearch.search(
            "jk",
            CatalogPageFetcher { _, url ->
                val now = active.incrementAndGet()
                maximum.updateAndGet { previous -> maxOf(previous, now) }
                try {
                    delay(80)
                    CatalogFetchOutcome.Page(200, url, "<div class='no-results'>No results found</div>")
                } finally {
                    active.decrementAndGet()
                }
            }
        )

        assertEquals(UnifiedCatalogSearch.MAX_CONCURRENT_SITE_SEARCHES, maximum.get())
    }

    @Test
    fun batchDeadlineCancelsPendingSitesAndReturnsCompletedResults() = runBlocking {
        val cancelled = AtomicInteger(0)
        val response = UnifiedCatalogSearch.search(
            "jk",
            CatalogPageFetcher { site, url ->
                if (site.id == "jable") {
                    CatalogFetchOutcome.Page(200, url, "<div class='no-results'>No results found</div>")
                } else {
                    try {
                        delay(1_500)
                        CatalogFetchOutcome.Page(200, url, "<html><body></body></html>")
                    } catch (error: CancellationException) {
                        cancelled.incrementAndGet()
                        throw error
                    }
                }
            },
            searchDeadlineMs = 250
        )

        val results = response.getJSONArray("results")
        val jable = (0 until results.length())
            .map { results.getJSONObject(it) }
            .first { it.getString("id") == "jable" }
        val participating = UnifiedCatalogSearch.sites
            .filter { it.id !in UnifiedCatalogSearch.EXCLUDED_FROM_UNIFIED_SEARCH }
        assertEquals(participating.size, results.length())
        assertEquals("empty", jable.getString("status"))
        assertEquals(participating.size - 1, response.getInt("timedOutSites"))
        assertTrue(cancelled.get() > 0)
        val timedOut = (0 until results.length())
            .map { results.getJSONObject(it) }
            .filter { it.getString("message").contains("45 秒上限") }
        assertEquals(participating.size - 1, timedOut.size)

        val report = org.json.JSONObject(CatalogDiagnosticStore.get(response.getString("diagnosticRunId"))!!)
        assertTrue(report.getBoolean("deadlineExpired"))
        assertEquals(250L, report.getLong("searchDeadlineMs"))
    }

    @Test
    fun httpsRedirectAliasIsSavedOnlyAfterSiteIdentityMatches() = runBlocking {
        val verified = AtomicReference<String?>(null)
        val response = UnifiedCatalogSearch.search(
            "jk",
            CatalogPageFetcher { site, url ->
                if (site.id == "jable") {
                    CatalogFetchOutcome.Page(
                        200,
                        "https://jable-new.example/search/jk/",
                        "<html><head><title>Jable.TV</title></head><body><div class='video-img-box'><a href='/videos/jk-example'>JK result</a></div></body></html>",
                        redirectAlias = "jable-new.example"
                    )
                } else {
                    CatalogFetchOutcome.Page(200, url, "<div class='no-results'>No results found</div>")
                }
            },
            onDomainAliasVerified = { site, host -> if (site.id == "jable") verified.set(host) }
        )
        val results = response.getJSONArray("results")
        val jable = (0 until results.length())
            .map { results.getJSONObject(it) }
            .first { it.getString("id") == "jable" }

        assertEquals("jable-new.example", verified.get())
        assertEquals("https://jable-new.example/search/jk/", jable.getString("searchUrl"))
        assertEquals("results", jable.getString("status"))
        assertEquals("https://jable-new.example/videos/jk-example", jable.getJSONArray("items").getJSONObject(0).getString("url"))

        val unverified = UnifiedCatalogSearch.search(
            "jk",
            CatalogPageFetcher { site, url ->
                if (site.id == "jable") {
                    CatalogFetchOutcome.Page(
                        200,
                        "https://unrelated.example/search/jk/",
                        "<html><head><title>Unrelated site</title></head><body><main>Jable results</main></body></html>",
                        redirectAlias = "unrelated.example"
                    )
                } else {
                    CatalogFetchOutcome.Page(200, url, "<div class='no-results'>No results found</div>")
                }
            }
        )
        val unrelated = (0 until unverified.getJSONArray("results").length())
            .map { unverified.getJSONArray("results").getJSONObject(it) }
            .first { it.getString("id") == "jable" }
        assertEquals("failed", unrelated.getString("status"))
        assertTrue(unrelated.getString("message").contains("身份未确认"))
    }

    @Test
    fun everySiteWithAnUnrecognizedStaticPageGetsARenderedFallbackAttempt() = runBlocking {
        val renderedSites = Collections.synchronizedSet(mutableSetOf<String>())
        UnifiedCatalogSearch.search(
            "jk",
            CatalogPageFetcher { _, url ->
                CatalogFetchOutcome.Page(200, url, "<html><body><main>shell</main></body></html>")
            },
            CatalogPageFetcher { site, _ ->
                renderedSites += site.id
                CatalogFetchOutcome.Rejected("rendered test failure")
            }
        )

        assertEquals(
            UnifiedCatalogSearch.sites.map { it.id }.toSet() -
                UnifiedCatalogSearch.EXCLUDED_FROM_UNIFIED_SEARCH,
            renderedSites
        )
    }

    @Test
    fun blankQueryIsRejectedBeforeAnyNetworkRequest() {
        var fetchCount = 0
        val error = runCatching {
            runBlocking {
                UnifiedCatalogSearch.search(
                    "   ",
                    CatalogPageFetcher { site, url ->
                        fetchCount += 1
                        CatalogFetchOutcome.Page(200, url, "<html></html>")
                    }
                )
            }
        }.exceptionOrNull()

        assertTrue(error is IllegalArgumentException)
        assertEquals(0, fetchCount)
    }

    @Test
    fun unrecognizedStaticPageUsesTheRenderedGeckoFallback() = runBlocking {
        val avple = UnifiedCatalogSearch.sites.first { it.id == "avple" }
        var avpleFallbackCount = 0
        val response = UnifiedCatalogSearch.search(
            "FC2 PPV 12345",
            CatalogPageFetcher { site, url ->
                CatalogFetchOutcome.Page(200, url, "<html><body><main>shell</main></body></html>")
            },
            CatalogPageFetcher { site, url ->
                if (site.id == avple.id) {
                    avpleFallbackCount += 1
                    CatalogFetchOutcome.Page(
                        null,
                        url,
                        "<div class='video-item'><a href='/video/fc2-ppv-12345'><span class='title'>FC2 PPV 12345</span></a></div>"
                    )
                } else {
                    CatalogFetchOutcome.Rejected("not rendered in this test")
                }
            }
        )

        val avpleResult = (0 until response.getJSONArray("results").length())
            .map { response.getJSONArray("results").getJSONObject(it) }
            .first { it.getString("id") == "avple" }
        assertEquals("results", avpleResult.getString("status"))
        assertEquals(1, avpleResult.getJSONArray("items").length())
        assertEquals(1, avpleFallbackCount)
    }

    @Test
    fun recoverableStaticHttpErrorsFallBackAnd7mmTvStartsOnRenderedTransport() = runBlocking {
        val staticSites = Collections.synchronizedSet(mutableSetOf<String>())
        val renderedSites = Collections.synchronizedSet(mutableSetOf<String>())
        val response = UnifiedCatalogSearch.search(
            "jk",
            CatalogPageFetcher { site, url ->
                staticSites += site.id
                when (site.id) {
                    "avple" -> CatalogFetchOutcome.Page(403, url, "<html><body>Forbidden</body></html>")
                    "supjav" -> CatalogFetchOutcome.Page(503, url, "<html><body>Unavailable</body></html>")
                    "7mmtv" -> CatalogFetchOutcome.Page(403, url, "<html><body>Forbidden</body></html>")
                    else -> CatalogFetchOutcome.Page(200, url, "<div class='no-results'>No results found</div>")
                }
            },
            CatalogPageFetcher { site, url ->
                renderedSites += site.id
                when (site.id) {
                    "avple" -> CatalogFetchOutcome.Page(
                        null,
                        url,
                        "<div class='video-item'><a href='/video/jk-result'><span class='title'>Avple result</span></a></div>"
                    )
                    "supjav" -> CatalogFetchOutcome.Page(
                        null,
                        url,
                        "<article class='post'><h3><a href='/12345.html'>SUPJAV result</a></h3></article>"
                    )
                    "7mmtv" -> CatalogFetchOutcome.Page(
                        null,
                        url,
                        "<html><title>Just a moment...</title><body>Just a moment...</body></html>"
                    )
                    else -> CatalogFetchOutcome.Rejected("unexpected rendered fallback")
                }
            }
        )

        fun resultFor(id: String) = (0 until response.getJSONArray("results").length())
            .map { response.getJSONArray("results").getJSONObject(it) }
            .first { it.getString("id") == id }

        assertEquals("results", resultFor("avple").getString("status"))
        assertEquals("results", resultFor("supjav").getString("status"))
        assertEquals("action", resultFor("7mmtv").getString("status"))
        assertFalse("7mmtv" in staticSites)
        assertTrue("7mmtv" in renderedSites)

        val report = org.json.JSONObject(CatalogDiagnosticStore.get(response.getString("diagnosticRunId"))!!)
        fun siteDiagnostics(id: String) = (0 until report.getJSONArray("sites").length())
            .map { report.getJSONArray("sites").getJSONObject(it) }
            .first { it.getString("siteId") == id }
        val avpleParses = siteDiagnostics("avple").getJSONArray("parses")
        assertEquals("http_error", avpleParses.getJSONObject(0).getString("outcome"))
        assertEquals(403, avpleParses.getJSONObject(0).getInt("httpStatus"))
        assertEquals("results", avpleParses.getJSONObject(1).getString("outcome"))
        val supjavParses = siteDiagnostics("supjav").getJSONArray("parses")
        assertEquals("http_error", supjavParses.getJSONObject(0).getString("outcome"))
        assertEquals(503, supjavParses.getJSONObject(0).getInt("httpStatus"))
        assertEquals("results", supjavParses.getJSONObject(1).getString("outcome"))
        val sevenMmDiagnostics = siteDiagnostics("7mmtv")
        val sevenMmFetches = sevenMmDiagnostics.getJSONArray("fetches")
        assertEquals(2, sevenMmFetches.length())
        assertEquals("static", sevenMmFetches.getJSONObject(0).getString("phase"))
        assertEquals("skipped", sevenMmFetches.getJSONObject(0).getString("outcome"))
        assertEquals("rendered", sevenMmFetches.getJSONObject(1).getString("phase"))
        val sevenMmParses = sevenMmDiagnostics.getJSONArray("parses")
        assertEquals("verification_required", sevenMmParses.getJSONObject(0).getString("outcome"))
    }

    @Test
    fun rateLimitedAndNotFoundStaticResponsesDoNotUseRenderedFallback() = runBlocking {
        val unexpectedRenderedSites = Collections.synchronizedSet(mutableSetOf<String>())
        val response = UnifiedCatalogSearch.search(
            "jk",
            CatalogPageFetcher { site, url ->
                when (site.id) {
                    "pigav" -> CatalogFetchOutcome.Page(429, url, "<html>Too many requests</html>")
                    "rou_video" -> CatalogFetchOutcome.Page(404, url, "<html>Not found</html>")
                    else -> CatalogFetchOutcome.Page(200, url, "<div class='no-results'>No results found</div>")
                }
            },
            CatalogPageFetcher { site, _ ->
                if (site.id in setOf("pigav", "rou_video")) unexpectedRenderedSites += site.id
                CatalogFetchOutcome.Rejected("unexpected rendered fallback")
            }
        )

        val results = response.getJSONArray("results")
        val pigAv = (0 until results.length()).map { results.getJSONObject(it) }.first { it.getString("id") == "pigav" }
        val rouVideo = (0 until results.length()).map { results.getJSONObject(it) }.first { it.getString("id") == "rou_video" }
        assertEquals("failed", pigAv.getString("status"))
        assertTrue(pigAv.getString("message").contains("HTTP 429"))
        assertEquals("failed", rouVideo.getString("status"))
        assertTrue(rouVideo.getString("message").contains("HTTP 404"))
        assertTrue(unexpectedRenderedSites.isEmpty())
    }

    @Test
    fun jableGeckoSessionResetRetriesTheSameAllowedUrlOnce() = runBlocking {
        val reset = WebRequestError(
            WebRequestError.ERROR_NET_RESET,
            WebRequestError.ERROR_CATEGORY_NETWORK
        )
        val jableAttempts = AtomicInteger(0)
        val missavAttempts = AtomicInteger(0)
        val jableUrls = Collections.synchronizedList(mutableListOf<String>())
        val response = UnifiedCatalogSearch.search(
            "jk",
            CatalogPageFetcher { _, url ->
                CatalogFetchOutcome.Page(200, url, "<div class='no-results'>No results found</div>")
            },
            CatalogPageFetcher { site, url ->
                when (site.id) {
                    "jable" -> {
                        jableUrls += url
                        if (jableAttempts.incrementAndGet() == 1) {
                            CatalogFetchOutcome.Rejected("transient session reset", reset)
                        } else {
                            CatalogFetchOutcome.Page(
                                null,
                                url,
                                "<div class='video-img-box'><a href='/videos/jk-result'>Jable result</a></div>"
                            )
                        }
                    }
                    "missav" -> {
                        missavAttempts.incrementAndGet()
                        CatalogFetchOutcome.Rejected("do not retry other sites", reset)
                    }
                    else -> CatalogFetchOutcome.Rejected("not rendered in this test")
                }
            }
        )

        val results = response.getJSONArray("results")
        val jable = (0 until results.length()).map { results.getJSONObject(it) }.first { it.getString("id") == "jable" }
        assertEquals("results", jable.getString("status"))
        assertEquals(1, jable.getJSONArray("items").length())
        assertEquals(2, jableAttempts.get())
        assertEquals(jableUrls[0], jableUrls[1])
        assertEquals(1, missavAttempts.get())

        val report = org.json.JSONObject(CatalogDiagnosticStore.get(response.getString("diagnosticRunId"))!!)
        val jableDiagnostics = (0 until report.getJSONArray("sites").length())
            .map { report.getJSONArray("sites").getJSONObject(it) }
            .first { it.getString("siteId") == "jable" }
        val fetches = jableDiagnostics.getJSONArray("fetches")
        assertEquals("rendered", fetches.getJSONObject(1).getString("phase"))
        assertEquals("rendered_retry", fetches.getJSONObject(2).getString("phase"))
    }

    @Test
    fun skippedRenderedFallbackRemainsUnknownRatherThanFailureOrEmpty() = runBlocking {
        val response = UnifiedCatalogSearch.search(
            "FC2 PPV 12345",
            CatalogPageFetcher { _, url ->
                CatalogFetchOutcome.Page(200, url, "<html><body><main>shell</main></body></html>")
            },
            CatalogPageFetcher { _, _ ->
                CatalogFetchOutcome.Skipped("已达到动态渲染回退次数上限")
            }
        )

        val results = response.getJSONArray("results")
        for (index in 0 until results.length()) {
            val result = results.getJSONObject(index)
            assertEquals("unknown", result.getString("status"))
            assertTrue(result.getString("message").contains("尚不能判断无结果"))
            assertFalse(result.getString("message").contains("动态渲染失败"))
        }
    }

    @Test
    fun geckoConnectionResetRemainsAVisibleNetworkFailureWithoutRenderedFallback() = runBlocking {
        val reset = WebRequestError(
            WebRequestError.ERROR_NET_RESET,
            WebRequestError.ERROR_CATEGORY_NETWORK
        )
        val response = UnifiedCatalogSearch.search(
            "FC2 PPV 12345",
            CatalogPageFetcher { _, _ -> throw reset }
        )

        val statuses = response.getJSONArray("results")
        for (index in 0 until statuses.length()) {
            val result = statuses.getJSONObject(index)
            assertEquals("failed", result.getString("status"))
            assertTrue(result.getString("message").contains("连接被重置"))
            assertTrue(result.getString("message").contains("0x93"))
            assertTrue(result.getString("message").contains("0x3/network"))
        }
    }

    @Test
    fun geckoNetworkResetUsesRenderedFallbackForThatSite() = runBlocking {
        val reset = WebRequestError(
            WebRequestError.ERROR_NET_RESET,
            WebRequestError.ERROR_CATEGORY_NETWORK
        )
        var rendered = 0
        val response = UnifiedCatalogSearch.search(
            "jk",
            CatalogPageFetcher { site, url ->
                if (site.id == "rou_video") throw reset
                CatalogFetchOutcome.Page(200, url, "<div class='no-results'>No results found</div>")
            },
            CatalogPageFetcher { site, url ->
                if (site.id == "rou_video") {
                    rendered += 1
                    CatalogFetchOutcome.Page(
                        null,
                        url,
                        "<main><a class='group' href='/v/jk-example'><span class='title'>JK result</span></a></main>"
                    )
                } else {
                    CatalogFetchOutcome.Rejected("unexpected rendered fallback")
                }
            }
        )

        val results = response.getJSONArray("results")
        val rouVideoResult = (0 until results.length())
            .map { results.getJSONObject(it) }
            .first { it.getString("id") == "rou_video" }
        assertEquals(1, rendered)
        assertEquals("results", rouVideoResult.getString("status"))
        assertTrue(rouVideoResult.getString("message").contains("静态搜索请求失败"))
        assertEquals(1, rouVideoResult.getJSONArray("items").length())
    }

    @Test
    fun evidenceBackedSitesPreferGeckoSessionAndExcludedSitesSkipUnifiedSearch() = runBlocking {
        val staticSites = Collections.synchronizedSet(mutableSetOf<String>())
        val renderedSites = Collections.synchronizedSet(mutableSetOf<String>())
        // avjoy is rendered-first again: static ECH hangs reading
        // headers via the CF hint (vc952136). avtoday/whos are
        // excluded from unified search by user decision and must not
        // be fetched at all.
        val expectedRenderedFirstSites = setOf(
            "missav", "jable", "avjoy", "javday", "javrate", "7mmtv"
        )
        val response = UnifiedCatalogSearch.search(
            "jk",
            CatalogPageFetcher { site, url ->
                assertTrue(site.allows(url))
                staticSites += site.id
                if (site.id == "7mmtv") {
                    CatalogFetchOutcome.Page(
                        200,
                        url,
                        "<div class='video'><a href='/zh/av_content/123/jk-result.html'>7MMTV result</a></div>"
                    )
                } else {
                    CatalogFetchOutcome.Page(200, url, "<div class='no-results'>No results found</div>")
                }
            },
            CatalogPageFetcher { site, url ->
                assertTrue(site.allows(url))
                renderedSites += site.id
                if (site.id == "7mmtv") {
                    CatalogFetchOutcome.Page(
                        null,
                        url,
                        "<div class='video'><a href='/zh/av_content/123/jk-rendered.html'>7MMTV rendered result</a></div>"
                    )
                } else {
                    CatalogFetchOutcome.Page(null, url, "<div class='no-results'>No results found</div>")
                }
            }
        )

        assertEquals(expectedRenderedFirstSites, renderedSites)
        val participatingIds = UnifiedCatalogSearch.sites.map { it.id }.toSet() -
            UnifiedCatalogSearch.EXCLUDED_FROM_UNIFIED_SEARCH
        assertEquals(participatingIds - expectedRenderedFirstSites, staticSites)
        val results = response.getJSONArray("results")
        val sevenMm = (0 until results.length())
            .map { results.getJSONObject(it) }
            .first { it.getString("id") == "7mmtv" }
        assertEquals("results", sevenMm.getString("status"))
        assertEquals(1, sevenMm.getJSONArray("items").length())
        val resultIds = (0 until results.length()).map { results.getJSONObject(it).getString("id") }
        assertTrue("avtoday" !in resultIds && "whos" !in resultIds)

        val report = org.json.JSONObject(CatalogDiagnosticStore.get(response.getString("diagnosticRunId"))!!)
        val sites = report.getJSONArray("sites")
        val sevenMmDiagnostics = (0 until sites.length())
            .map { sites.getJSONObject(it) }
            .first { it.getString("siteId") == "7mmtv" }
        val sevenMmFetches = sevenMmDiagnostics.getJSONArray("fetches")
        assertEquals(2, sevenMmFetches.length())
        assertEquals("static", sevenMmFetches.getJSONObject(0).getString("phase"))
        assertEquals("skipped", sevenMmFetches.getJSONObject(0).getString("outcome"))
        assertEquals("rendered", sevenMmFetches.getJSONObject(1).getString("phase"))
        val excluded = report.getJSONArray("excludedSites")
        val excludedIds = (0 until excluded.length()).map { excluded.getJSONObject(it).getString("siteId") }
        assertEquals(setOf("avtoday", "whos"), excludedIds.toSet())
        val missavDiagnostics = (0 until sites.length())
            .map { sites.getJSONObject(it) }
            .first { it.getString("siteId") == "missav" }
        val missavFetches = missavDiagnostics.getJSONArray("fetches")
        assertEquals("skipped", missavFetches.getJSONObject(0).getString("outcome"))
        assertEquals("rendered", missavFetches.getJSONObject(1).getString("phase"))
    }

    @Test
    fun verifiedAliasDoesNotUseRendererBeforeItsExactHostIsAllowlisted() = runBlocking {
        val staticJable = AtomicInteger(0)
        val renderedJable = AtomicInteger(0)
        UnifiedCatalogSearch.search(
            "jk",
            CatalogPageFetcher { site, url ->
                if (site.id == "jable") staticJable.incrementAndGet()
                CatalogFetchOutcome.Page(200, url, "<div class='no-results'>No results found</div>")
            },
            CatalogPageFetcher { site, _ ->
                if (site.id == "jable") renderedJable.incrementAndGet()
                CatalogFetchOutcome.Skipped("unapproved extension host")
            },
            domainOverrides = mapOf("jable.tv" to "jable-new.example")
        )

        assertEquals(1, staticJable.get())
        assertEquals(0, renderedJable.get())
    }

    @Test
    fun staticRequestTimeoutUsesRenderedFallbackAndRemainsExplicit() = runBlocking {
        var renderedPigAv = 0
        val response = UnifiedCatalogSearch.search(
            "jk",
            CatalogPageFetcher { site, url ->
                if (site.id == "pigav") {
                    CatalogFetchOutcome.TimedOut("Gecko 搜索请求超时（14 秒）")
                } else {
                    CatalogFetchOutcome.Page(200, url, "<div class='no-results'>No results found</div>")
                }
            },
            CatalogPageFetcher { site, url ->
                if (site.id == "pigav") {
                    renderedPigAv += 1
                    CatalogFetchOutcome.Page(null, url, "<a href='/videos/jk-result'>PigAV result</a>")
                } else {
                    CatalogFetchOutcome.Rejected("unexpected rendered fallback")
                }
            }
        )

        val results = response.getJSONArray("results")
        val pigAv = (0 until results.length())
            .map { results.getJSONObject(it) }
            .first { it.getString("id") == "pigav" }
        assertEquals(1, renderedPigAv)
        assertEquals("results", pigAv.getString("status"))
        assertTrue(pigAv.getString("message").contains("超时"))
        assertFalse(pigAv.getString("message").contains("没有搜索结果"))
    }

    @Test
    fun dynamicFallbackResetKeepsTheStaticParserAndTransportFailuresDistinct() = runBlocking {
        val response = UnifiedCatalogSearch.search(
            "FC2 PPV 12345",
            CatalogPageFetcher { _, url ->
                CatalogFetchOutcome.Page(200, url, "<html><body><main>shell</main></body></html>")
            },
            CatalogPageFetcher { _, _ ->
                CatalogFetchOutcome.Rejected("连接被重置（Gecko error=0x93，category=0x3/network）")
            }
        )

        val results = response.getJSONArray("results")
        val pigAv = (0 until results.length())
            .map { results.getJSONObject(it) }
            .first { it.getString("id") == "pigav" }
        assertEquals("failed", pigAv.getString("status"))
        assertTrue(pigAv.getString("message").contains("静态页面未识别结果卡片"))
        assertTrue(pigAv.getString("message").contains("0x93"))
        assertFalse(pigAv.getString("message").contains("没有搜索结果"))
    }

    @Test
    fun explicitEmptyPageDoesNotTriggerRenderedFallback() = runBlocking {
        val renderedSites = Collections.synchronizedSet(mutableSetOf<String>())
        val response = UnifiedCatalogSearch.search(
            "FC2 PPV 12345",
            CatalogPageFetcher { _, url ->
                CatalogFetchOutcome.Page(200, url, "<div class='no-results'>No results found</div>")
            },
            CatalogPageFetcher { site, url ->
                renderedSites += site.id
                CatalogFetchOutcome.Page(null, url, "<html></html>")
            }
        )

        val results = response.getJSONArray("results")
        val pigAv = (0 until results.length())
            .map { results.getJSONObject(it) }
            .first { it.getString("id") == "pigav" }
        assertEquals("empty", pigAv.getString("status"))
        assertFalse("pigav" in renderedSites)
    }

    @Test
    fun contentBridgeTimeoutStaysUnknownAndRecordsStageWithoutParseRecord() = runBlocking {
        val query = "bridge private query"
        val response = UnifiedCatalogSearch.search(
            query,
            CatalogPageFetcher { site, url ->
                if (site.id == "avjoy") {
                    CatalogFetchOutcome.Page(200, url, "<html><body><main>shell</main></body></html>")
                } else {
                    CatalogFetchOutcome.Page(200, url, "<div class='no-results'>No results found</div>")
                }
            },
            CatalogPageFetcher { site, url ->
                if (site.id == "avjoy") {
                    CatalogFetchOutcome.Skipped(
                        "页面已加载，但内容脚本端口超时",
                        diagnosticStage = "content_bridge",
                        diagnosticCode = "catalog_port_timeout"
                    )
                } else {
                    CatalogFetchOutcome.Page(null, url, "<div class='no-results'>No results found</div>")
                }
            }
        )

        val avjoyResult = (0 until response.getJSONArray("results").length())
            .map { response.getJSONArray("results").getJSONObject(it) }
            .first { it.getString("id") == "avjoy" }
        assertEquals("unknown", avjoyResult.getString("status"))

        val reportText = CatalogDiagnosticStore.get(response.getString("diagnosticRunId"))!!
        assertFalse(reportText.contains(query))
        val report = org.json.JSONObject(reportText)
        val avjoyDiagnostics = (0 until report.getJSONArray("sites").length())
            .map { report.getJSONArray("sites").getJSONObject(it) }
            .first { it.getString("siteId") == "avjoy" }
        val renderedFetch = (0 until avjoyDiagnostics.getJSONArray("fetches").length())
            .map { avjoyDiagnostics.getJSONArray("fetches").getJSONObject(it) }
            .first { it.getString("phase") == "rendered" }

        assertEquals("skipped", renderedFetch.getString("outcome"))
        assertEquals("content_bridge", renderedFetch.getString("diagnosticStage"))
        assertEquals("catalog_port_timeout", renderedFetch.getString("diagnosticCode"))
        // AvJoy is rendered-first: bridge failure, then static
        // fallback shell; stays unknown, never a parser verdict.
        val phases = (0 until avjoyDiagnostics.getJSONArray("fetches").length())
            .map { avjoyDiagnostics.getJSONArray("fetches").getJSONObject(it).getString("phase") }
        assertEquals(listOf("static", "rendered", "static_fallback"), phases)
    }

    @Test
    fun keywordResultsExtractSlugCodeCoverVariantsAndBadgeTags() = runBlocking {
        fun bodyFor(siteId: String): String = when (siteId) {
                    // Code only in slug; cover only in srcset; badge carries tags.
                    "avple" -> """
                        <div class="video-item">
                          <a href="/video/ssis-123-example"><img srcset="/covers/ssis-123.jpg 1x, /covers/big.jpg 2x"></a>
                          <span class="title">Plain title</span><span class="badge">中文字幕</span>
                        </div>
                        <div class="video-item">
                          <a href="/video/generic-2"><img src="data:image/gif;base64,R0lGOD"></a>
                          <span class="title">Generic clip</span>
                        </div>
                    """.trimIndent()
                    // JAVDAY-style background-image poster, no <img> at all.
                    "javday" -> """
                        <a class="videoBox" href="/videos/ipx-456-example">
                          <div class="videoBox-cover" style="background-image:url('/covers/ipx-456.jpg')"></div>
                          <span class="title">Background poster clip</span>
                        </a>
                    """.trimIndent()
                    // UUID detail path must not become a code.
                    "javrate" -> """
                        <div class="mgn-item"><a class="movie-card-link"
                          href="/movie/detail/ab12cd34-5678-90ab-cdef-1234567890ab.html">
                          <img src="/covers/uuid.jpg"><span class="title">Uuid clip</span></a></div>
                    """.trimIndent()
            else -> "<div class='no-results'>No results found</div>"
        }
        val response = UnifiedCatalogSearch.search(
            "catalog sample",
            CatalogPageFetcher { site, url ->
                CatalogFetchOutcome.Page(200, url, bodyFor(site.id), contentType = "text/html; charset=utf-8")
            },
            CatalogPageFetcher { site, url ->
                CatalogFetchOutcome.Page(200, url, bodyFor(site.id), contentType = "text/html; charset=utf-8")
            }
        )
        fun resultFor(id: String) = (0 until response.getJSONArray("results").length())
            .map { response.getJSONArray("results").getJSONObject(it) }
            .first { it.getString("id") == id }

        val avpleItems = resultFor("avple").getJSONArray("items")
        assertEquals(2, avpleItems.length())
        assertEquals("SSIS-123", avpleItems.getJSONObject(0).getString("code"))
        assertTrue(avpleItems.getJSONObject(0).getString("coverUrl").contains("/covers/ssis-123.jpg"))
        assertTrue(avpleItems.getJSONObject(0).getJSONArray("tags").toString().contains("中文字幕"))
        assertTrue(avpleItems.getJSONObject(1).isNull("code"))

        val javdayItem = resultFor("javday").getJSONArray("items").getJSONObject(0)
        assertEquals("IPX-456", javdayItem.getString("code"))
        assertTrue(javdayItem.getString("coverUrl").contains("/covers/ipx-456.jpg"))

        val javrateItem = resultFor("javrate").getJSONArray("items").getJSONObject(0)
        assertTrue(javrateItem.isNull("code"))
    }

    @Test
    fun exactCodeSearchMatchesHyphenVariantsInTitleAndSlug() = runBlocking {
        val response = UnifiedCatalogSearch.search(
            "SSIS123",
            CatalogPageFetcher { site, url ->
                val body = when (site.id) {
                    "avple" -> """
                        <div class="video-item"><a href="/video/ssis123"><span class="title">Plain clip</span></a></div>
                        <div class="video-item"><a href="/video/other"><span class="title">SSIS-123 titled clip</span></a></div>
                        <div class="video-item"><a href="/video/ssis-124"><span class="title">Wrong code clip</span></a></div>
                    """.trimIndent()
                    else -> "<div class='no-results'>No results found</div>"
                }
                CatalogFetchOutcome.Page(200, url, body, contentType = "text/html; charset=utf-8")
            }
        )
        assertEquals("SSIS-123", response.getString("normalizedQuery"))
        val avple = (0 until response.getJSONArray("results").length())
            .map { response.getJSONArray("results").getJSONObject(it) }
            .first { it.getString("id") == "avple" }
        assertEquals("results", avple.getString("status"))
        assertEquals(2, avple.getJSONArray("items").length())
        for (index in 0 until avple.getJSONArray("items").length()) {
            assertEquals("SSIS-123", avple.getJSONArray("items").getJSONObject(index).getString("code"))
        }
    }

    @Test
    fun challengeWordingDoesNotDiscardRealCardsAndSectionHeaderIsNotTitle() = runBlocking {
        val response = UnifiedCatalogSearch.search(
            "catalog sample",
            CatalogPageFetcher { site, url ->
                val body = when (site.id) {
                    "pigav" -> """
                        <main><h2>大家都在搜</h2>
                        <div class="video-item"><a href="/videos/ssis-123">
                          <img src="/covers/a.jpg" alt="Real card title"></a></div>
                        <p>verify you are human</p></main>
                    """.trimIndent()
                    else -> "<div class='no-results'>No results found</div>"
                }
                CatalogFetchOutcome.Page(200, url, body, contentType = "text/html; charset=utf-8")
            }
        )
        val pigAv = (0 until response.getJSONArray("results").length())
            .map { response.getJSONArray("results").getJSONObject(it) }
            .first { it.getString("id") == "pigav" }
        assertEquals("results", pigAv.getString("status"))
        assertEquals("Real card title", pigAv.getJSONArray("items").getJSONObject(0).getString("title"))

        val report = org.json.JSONObject(CatalogDiagnosticStore.get(response.getString("diagnosticRunId"))!!)
        val pigAvDiagnostics = (0 until report.getJSONArray("sites").length())
            .map { report.getJSONArray("sites").getJSONObject(it) }
            .first { it.getString("siteId") == "pigav" }
        assertEquals("results", pigAvDiagnostics.getString("failureClass"))
    }

    @Test
    fun bridgeFailureFallsBackToParseableStaticPage() = runBlocking {
        // 7MMTV actual server-side card structure (verified 2026-12-12):
        // .col-item > .video > figure > a>img.lazyload[data-src], h3.video-title.
        val response = UnifiedCatalogSearch.search(
            "SSIS-123",
            CatalogPageFetcher { site, url ->
                val body = if (site.id == "7mmtv") {
                    """
                    <div class="row content"><div class="col-6 col-md-4 col-lg-3 col-item">
                      <div class="video"><figure class="video-preview">
                        <a href="/zh/av_content/123/ssis-123.html">
                          <img class="lazyload" data-src="https://cdn.example/covers/ssis-123.jpg" alt="SSIS-123 clip">
                        </a></figure>
                        <h3 class="video-title"><a href="/zh/av_content/123/ssis-123.html">SSIS-123 clip</a></h3>
                      </div></div></div>
                    """.trimIndent()
                } else {
                    "<div class='no-results'>No results found</div>"
                }
                CatalogFetchOutcome.Page(200, url, body, contentType = "text/html; charset=utf-8")
            },
            CatalogPageFetcher { site, url ->
                if (site.id == "7mmtv") {
                    CatalogFetchOutcome.Skipped(
                        "内容脚本通道未建立",
                        diagnosticStage = "content_bridge",
                        diagnosticCode = "catalog_port_timeout"
                    )
                } else {
                    CatalogFetchOutcome.Page(200, url, "<div class='no-results'>No results found</div>")
                }
            }
        )
        val sevenMm = (0 until response.getJSONArray("results").length())
            .map { response.getJSONArray("results").getJSONObject(it) }
            .first { it.getString("id") == "7mmtv" }
        assertEquals("results", sevenMm.getString("status"))
        assertEquals(1, sevenMm.getJSONArray("items").length())
        assertEquals("SSIS-123", sevenMm.getJSONArray("items").getJSONObject(0).getString("code"))
        assertTrue(sevenMm.getJSONArray("items").getJSONObject(0).getString("coverUrl")
            .contains("/covers/ssis-123.jpg"))
    }

    @Test
    fun snapshotSignatureWaitsForTitledCardsAndFlagsChallenge() {
        val javday = UnifiedCatalogSearch.sites.first { it.id == "javday" }
        val shell = "<html><body><div id='app' class='video-wrapper'></div></body></html>"
        assertNull(UnifiedCatalogSearch.catalogSnapshotSignature(
            javday, shell, "https://javday.app/search/wd/sample/"))
        val ready = """
            <a class="videoBox" href="/videos/ssis-123"><span class="title">Clip</span></a>
        """.trimIndent()
        val signature = UnifiedCatalogSearch.catalogSnapshotSignature(
            javday, ready, "https://javday.app/search/wd/sample/")
        assertTrue(signature!!.startsWith("cards:"))
        assertEquals(signature, UnifiedCatalogSearch.catalogSnapshotSignature(
            javday, ready, "https://javday.app/search/wd/sample/"))
        assertEquals("blocked", UnifiedCatalogSearch.catalogSnapshotSignature(
            javday, "<html><title>Just a moment...</title><body>Checking your browser</body></html>",
            "https://javday.app/search/wd/sample/"))
    }

    @Test
    fun siteResultsStreamIncrementallyAndProgressSnapshotTracksPending() = runBlocking {
        val streamed = Collections.synchronizedList(mutableListOf<String>())
        val token = "test-progress-token"
        val response = UnifiedCatalogSearch.search(
            "jk",
            CatalogPageFetcher { site, url ->
                if (site.id == "javhd") delay(300)
                CatalogFetchOutcome.Page(200, url, "<div class='no-results'>No results found</div>")
            },
            progressToken = token,
            onSiteResult = { result ->
                streamed += result.id
                if (result.id == "pigav") {
                    // Fast sites must be visible before the slow one lands.
                    val snapshot = CatalogSearchProgress.snapshot(token)
                    assertTrue(snapshot.getBoolean("found"))
                    assertTrue(snapshot.getInt("completedCount") >= 1)
                    assertEquals(12, snapshot.getInt("totalCount"))
                    val pendingIds = (0 until snapshot.getJSONArray("pending").length())
                        .map { snapshot.getJSONArray("pending").getJSONObject(it).getString("id") }
                    assertTrue("avtoday" !in pendingIds && "whos" !in pendingIds)
                }
            }
        )
        assertEquals(12, streamed.size)
        assertEquals(12, response.getJSONArray("results").length())
        val done = CatalogSearchProgress.snapshot(token)
        assertTrue(done.getBoolean("done"))
        assertEquals(12, done.getInt("completedCount"))
        assertEquals(0, done.getJSONArray("pending").length())
        // Final order stays fixed site order regardless of completion order.
        val resultIds = (0 until response.getJSONArray("results").length())
            .map { response.getJSONArray("results").getJSONObject(it).getString("id") }
        assertEquals(
            UnifiedCatalogSearch.sites.map { it.id }
                .filter { it !in UnifiedCatalogSearch.EXCLUDED_FROM_UNIFIED_SEARCH },
            resultIds
        )
        // Delivery evidence: polls were served and each site's result
        // became pollable at a recorded offset (vc952136 polls were
        // rejected by the bridge whitelist and diagnostics showed
        // nothing).
        val delivery = CatalogSearchProgress.deliveryJson(token)
        assertTrue(delivery.getBoolean("found"))
        assertTrue(delivery.getInt("pollCount") >= 2)
        val recorded = (0 until delivery.getJSONArray("sites").length())
            .map { delivery.getJSONArray("sites").getJSONObject(it) }
        assertEquals(12, recorded.size)
        assertTrue(recorded.all { !it.isNull("recordedAfterMs") })
        // avjoy static ECH hangs reading headers; rendered-first.
        assertTrue(UnifiedCatalogSearch.sites.first { it.id == "avjoy" }.preferRenderedTransport)
    }

    @Test
    fun perSiteTimeoutReportsStuckStageInsteadOfEatingDeadline() = runBlocking {
        val response = UnifiedCatalogSearch.search(
            "jk",
            CatalogPageFetcher { site, url ->
                if (site.id == "pigav") {
                    delay(2_000)
                    CatalogFetchOutcome.Page(200, url, "<div class='no-results'>No results found</div>")
                } else {
                    CatalogFetchOutcome.Page(200, url, "<div class='no-results'>No results found</div>")
                }
            },
            siteTimeoutMs = 250
        )
        val results = response.getJSONArray("results")
        val pigAv = (0 until results.length())
            .map { results.getJSONObject(it) }
            .first { it.getString("id") == "pigav" }
        assertEquals("unknown", pigAv.getString("status"))
        assertTrue(pigAv.getString("message").contains("static"))
        val report = org.json.JSONObject(CatalogDiagnosticStore.get(response.getString("diagnosticRunId"))!!)
        val sites = report.getJSONArray("sites")
        val pigAvDiagnostics = (0 until sites.length())
            .map { sites.getJSONObject(it) }
            .first { it.getString("siteId") == "pigav" }
        val fetch = pigAvDiagnostics.getJSONArray("fetches").getJSONObject(0)
        assertEquals("site_timeout", fetch.getString("diagnosticCode"))
        assertEquals("static", fetch.getString("diagnosticStage"))
    }

    @Test
    fun siteTimeoutKeepsFetchesAndParsesRecordedBeforeTimeout() = runBlocking {
        // avjoy vc952068: static page returned unrecognized, rendered
        // fallback hung, and the timeout result discarded the trace,
        // leaving only "deadline / rendered stage" with no evidence.
        val response = UnifiedCatalogSearch.search(
            "jk",
            CatalogPageFetcher { _, url ->
                CatalogFetchOutcome.Page(200, url, "<html><body><div>shell</div></body></html>")
            },
            renderedPageFetcher = CatalogPageFetcher { _, url ->
                delay(2_000)
                CatalogFetchOutcome.Page(200, url, "<div class='no-results'>No results found</div>")
            },
            siteTimeoutMs = 400
        )
        val report = org.json.JSONObject(CatalogDiagnosticStore.get(response.getString("diagnosticRunId"))!!)
        val sites = report.getJSONArray("sites")
        val avjoy = (0 until sites.length())
            .map { sites.getJSONObject(it) }
            .first { it.getString("siteId") == "avjoy" }
        val fetches = avjoy.getJSONArray("fetches")
        val phases = (0 until fetches.length()).map { fetches.getJSONObject(it).getString("phase") }
        assertTrue("static fetch kept: $phases", "static" in phases)
        assertEquals("search", phases.last())
        assertEquals(
            "site_timeout",
            fetches.getJSONObject(fetches.length() - 1).getString("diagnosticCode")
        )
    }

    @Test
    fun snapshotPollingFinishesOnSettledDomWithoutCards() {
        // jable/javday vc952068: shell DOM, signature null forever,
        // burned the full snapshot wait. Identical DOM for ~5s ends it.
        assertFalse(
            GeckoRenderedPageFetcher.snapshotShouldFinish(null, false, 3, false)
        )
        assertTrue(
            GeckoRenderedPageFetcher.snapshotShouldFinish(
                null, false, GeckoRenderedPageFetcher.STABLE_IDENTICAL_POLLS, false
            )
        )
        assertTrue(
            GeckoRenderedPageFetcher.snapshotShouldFinish("blocked", false, 0, false)
        )
        assertTrue(
            GeckoRenderedPageFetcher.snapshotShouldFinish("cards:a", true, 0, false)
        )
        assertFalse(
            GeckoRenderedPageFetcher.snapshotShouldFinish("cards:a", false, 0, false)
        )
    }

    @Test
    fun chineseUnsupportedTagCloudPageIsEmptyNotUnrecognized() = runBlocking {
        // avple vc952248: Chinese query answered with a full tag-cloud
        // page (184 elements, 41 same-site anchors, 27 /tags/ links, zero
        // /video/ detail links). That is no-results, not a structure error.
        val tagLinks = (1..27).joinToString("") { "<a href='/tags/1/2/tag$it'>tag$it</a>" }
        val navLinks = (1..14).joinToString("") { "<a href='/category$it'>nav$it</a>" }
        val filler = (1..60).joinToString("") { "<div><span>x</span></div>" }
        val response = UnifiedCatalogSearch.search(
            "中文关键词",
            CatalogPageFetcher { site, url ->
                val body = if (site.id == "avple") {
                    "<html><body><header>$navLinks</header><main>$tagLinks$filler</main></body></html>"
                } else {
                    "<div class='no-results'>No results found</div>"
                }
                CatalogFetchOutcome.Page(200, url, body)
            }
        )
        val results = response.getJSONArray("results")
        val avple = (0 until results.length())
            .map { results.getJSONObject(it) }
            .first { it.getString("id") == "avple" }
        assertEquals("empty", avple.getString("status"))
        assertTrue(avple.getString("message").contains("不支持中文"))
        val report = org.json.JSONObject(CatalogDiagnosticStore.get(response.getString("diagnosticRunId"))!!)
        val sites = report.getJSONArray("sites")
        val avpleDiag = (0 until sites.length())
            .map { sites.getJSONObject(it) }
            .first { it.getString("siteId") == "avple" }
        assertEquals("empty", avpleDiag.getString("failureClass"))
        val parse = avpleDiag.getJSONArray("parses").getJSONObject(0)
        assertEquals("no_results", parse.getString("outcome"))
        assertTrue(parse.has("pageStructure"))
        assertEquals(27, parse.getJSONObject("noResultsEvidence").getInt("tagAnchorCount"))
        assertEquals(0, parse.getJSONObject("noResultsEvidence").getInt("detailAnchorCount"))
    }

    @Test
    fun cardContainersWithoutDetailLinksStayUnrecognized() = runBlocking {
        // Real structure change: card containers exist but their links no
        // longer match the detail path. Must not be relabeled no-results.
        val cards = (1..12).joinToString("") {
            "<div class='video-item'><a href='/watch-new/$it'><span>title $it</span></a></div>"
        }
        val navLinks = (1..14).joinToString("") { "<a href='/category$it'>nav$it</a>" }
        val filler = (1..60).joinToString("") { "<div><span>x</span></div>" }
        val response = UnifiedCatalogSearch.search(
            "中文关键词",
            CatalogPageFetcher { site, url ->
                val body = if (site.id == "avple") {
                    "<html><body><header>$navLinks</header><main>$cards$filler</main></body></html>"
                } else {
                    "<div class='no-results'>No results found</div>"
                }
                CatalogFetchOutcome.Page(200, url, body)
            }
        )
        val results = response.getJSONArray("results")
        val avple = (0 until results.length())
            .map { results.getJSONObject(it) }
            .first { it.getString("id") == "avple" }
        assertEquals("unknown", avple.getString("status"))
    }

    @Test
    fun jsShellPageStaysUnrecognizedNotEmpty() = runBlocking {
        // Shell DOM (few elements, no same-site anchors) is not evidence
        // of no results; rendered fallback must still get its chance.
        val response = UnifiedCatalogSearch.search(
            "中文关键词",
            CatalogPageFetcher { site, url ->
                val body = if (site.id == "avple") {
                    "<html><body><div id='app'></div><script src='/app.js'></script></body></html>"
                } else {
                    "<div class='no-results'>No results found</div>"
                }
                CatalogFetchOutcome.Page(200, url, body)
            }
        )
        val results = response.getJSONArray("results")
        val avple = (0 until results.length())
            .map { results.getJSONObject(it) }
            .first { it.getString("id") == "avple" }
        assertEquals("unknown", avple.getString("status"))
    }
}
