package com.example.javbrowser.ech.catalog

import kotlinx.coroutines.runBlocking
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test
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
}
