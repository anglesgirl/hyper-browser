package com.example.javbrowser.ech.catalog

import kotlinx.coroutines.runBlocking
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test
import org.mozilla.geckoview.WebRequestError
import java.util.Collections

class UnifiedCatalogSearchTest {
    @Test
    fun siteAllowlistRequiresExactHttpsHost() {
        val site = UnifiedCatalogSearch.sites.first { it.id == "jable" }

        assertTrue(site.allows("https://jable.tv/search/test/"))
        assertTrue(site.allows("https://www.jable.tv/videos/example"))
        assertFalse(site.allows("http://jable.tv/search/test/"))
        assertFalse(site.allows("https://jable.tv.attacker.example/search/test/"))
        assertFalse(site.allows("https://attacker.example/search/test/"))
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
    fun searchDelegatesEverySiteThroughTheInjectedFetcher() = runBlocking {
        val fetchedSites = Collections.synchronizedSet(mutableSetOf<String>())
        val response = UnifiedCatalogSearch.search(
            "FC2 PPV 12345",
            CatalogPageFetcher { site, url ->
                assertTrue(site.allows(url))
                assertTrue(url.startsWith("https://"))
                fetchedSites += site.id
                CatalogFetchOutcome.Page(200, url, "<html><body></body></html>")
            }
        )

        assertEquals(UnifiedCatalogSearch.sites.size, fetchedSites.size)
        assertEquals(UnifiedCatalogSearch.sites.size, response.getJSONArray("results").length())
        assertEquals("FC2-PPV-12345", response.getString("normalizedQuery"))
        assertEquals("code", response.getString("mode"))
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
        for (index in 0 until results.length()) {
            val result = results.getJSONObject(index)
            assertEquals("failed", result.getString("status"))
            assertTrue(result.getString("message").contains("静态页面未识别结果卡片"))
            assertTrue(result.getString("message").contains("0x93"))
            assertFalse(result.getString("message").contains("没有搜索结果"))
        }
    }

    @Test
    fun explicitEmptyPageDoesNotTriggerRenderedFallback() = runBlocking {
        var rendered = 0
        val response = UnifiedCatalogSearch.search(
            "FC2 PPV 12345",
            CatalogPageFetcher { _, url ->
                CatalogFetchOutcome.Page(200, url, "<div class='no-results'>No results found</div>")
            },
            CatalogPageFetcher { _, url ->
                rendered += 1
                CatalogFetchOutcome.Page(null, url, "<html></html>")
            }
        )

        assertEquals(0, rendered)
        val results = response.getJSONArray("results")
        for (index in 0 until results.length()) {
            assertEquals("empty", results.getJSONObject(index).getString("status"))
        }
    }
}
