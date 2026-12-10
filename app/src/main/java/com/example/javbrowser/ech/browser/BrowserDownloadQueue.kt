package com.example.javbrowser.ech.browser

import com.example.javbrowser.ech.gecko.GeckoDownloadRequest
import java.util.concurrent.ConcurrentHashMap

object BrowserDownloadQueue {
    private val geckoRequests = ConcurrentHashMap<String, GeckoDownloadRequest>()

    fun putGeckoRequest(id: String, request: GeckoDownloadRequest) {
        geckoRequests[id] = request
    }

    fun takeGeckoRequest(id: String): GeckoDownloadRequest? =
        geckoRequests.remove(id)
}
