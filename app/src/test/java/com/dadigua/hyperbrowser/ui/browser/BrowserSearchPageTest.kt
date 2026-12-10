package com.example.javbrowser.ech.ui.browser

import com.example.javbrowser.ech.browser.BrowserBookmark
import com.example.javbrowser.ech.browser.BrowserHistoryEntry
import com.example.javbrowser.ech.data.WebAppDefinition
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class BrowserSearchPageTest {
    @Test
    fun blankQueryReturnsNoSuggestions() {
        val suggestions = buildBrowserSearchSuggestions(
            queryText = "   ",
            history = listOf(history("https://archiveofourown.org/works/123", "AO3")),
            bookmarks = listOf(bookmark("https://archiveofourown.org/works/123", "AO3")),
            webApps = emptyList(),
            bookmarkSource = "Bookmark",
            webAppSource = "WebApp",
            historySource = "History"
        )
        assertTrue(suggestions.isEmpty())
    }

    @Test
    fun bookmarksAndHistoryFromAnyWebsiteAreSuggested() {
        val suggestions = buildBrowserSearchSuggestions(
            queryText = "work",
            history = listOf(
                history("https://archiveofourown.org/works/123", "AO3 work history"),
                history("https://docs.example/work", "Other work")
            ),
            bookmarks = listOf(
                bookmark("https://archiveofourown.gay/works/456", "AO3 work bookmark"),
                bookmark("https://docs.example/work", "Other bookmark")
            ),
            webApps = listOf(webApp("other", "Other app", "https://docs.example/work")),
            bookmarkSource = "Bookmark",
            webAppSource = "WebApp",
            historySource = "History"
        )
        assertEquals(3, suggestions.size)
        assertTrue(suggestions.any { it.url == "https://docs.example/work" })
        assertTrue(suggestions.any { it.kind == BrowserSearchSuggestionKind.History })
        assertEquals(BrowserSearchSuggestionKind.Bookmark, suggestions.first().kind)
        assertEquals(BrowserSearchSuggestionKind.History, suggestions.last().kind)
    }

    @Test
    fun internalHistoryUrlsAreNotSuggested() {
        val suggestions = buildBrowserSearchSuggestions(
            queryText = "settings",
            history = listOf(history("hyper://settings", "Settings")),
            bookmarks = emptyList(),
            webApps = emptyList(),
            bookmarkSource = "Bookmark",
            webAppSource = "WebApp",
            historySource = "History"
        )
        assertTrue(suggestions.isEmpty())
    }

    private fun bookmark(url: String, title: String) = BrowserBookmark(url = url, title = title, createdAt = 1L)
    private fun history(url: String, title: String) = BrowserHistoryEntry(url = url, title = title, visitedAt = 1L)
    private fun webApp(id: String, name: String, startUrl: String) = WebAppDefinition(
        id = id, name = name, startUrl = startUrl, iconPath = null, themeColor = 0,
        displayMode = "standalone", createdAt = 1L, lastOpenedAt = 1L
    )
}
