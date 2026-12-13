package com.example.javbrowser.ech.catalog

import org.json.JSONArray
import org.json.JSONObject
import java.util.concurrent.ConcurrentHashMap

/**
 * In-memory progress for one unified catalog search, keyed by a
 * page-generated token. The internal home page polls it while the
 * blocking `catalog.search` bridge request runs, so each site's cards
 * appear as soon as that site finishes instead of after the slowest
 * site (or the 45s deadline). Only the latest few searches are kept;
 * entries hold the same per-site result JSON the final response
 * returns, in fixed site order so the list never reshuffles.
 */
internal object CatalogSearchProgress {

    private class Entry(
        val siteOrder: List<Pair<String, String>>,
        val startedAtMs: Long
    ) {
        val completed = ConcurrentHashMap<String, JSONObject>()
        // Delivery evidence for diagnostics: when each site's result
        // became pollable and whether the page actually polled.
        // vc952136 shipped incremental display that never rendered
        // because the bridge whitelist rejected every poll; without
        // these counters that failure is invisible in diagnostics.
        val recordedAtMs = ConcurrentHashMap<String, Long>()
        @Volatile var pollCount: Int = 0
        @Volatile var firstPollAtMs: Long = 0L
        @Volatile var done: Boolean = false
        // Polls arrive every 700ms on the bridge thread; rebuilding
        // (and re-serializing) every completed site's JSON each time
        // is wasted main-thread work. Cache until progress changes.
        @Volatile var cachedKey: String = ""
        @Volatile var cachedSnapshot: JSONObject? = null
    }

    private val entries = ConcurrentHashMap<String, Entry>()
    private const val MAX_ENTRIES = 4
    private const val ENTRY_TTL_MS = 10 * 60_000L

    fun begin(token: String, sites: List<CatalogSearchSite>) {
        if (token.isBlank()) return
        prune()
        entries[token] = Entry(sites.map { it.id to it.name }, System.currentTimeMillis())
    }

    fun record(token: String, result: CatalogSiteSearchResult) {
        if (token.isBlank()) return
        val entry = entries[token] ?: return
        entry.completed.put(result.id, with(UnifiedCatalogSearch) { result.toJson() })
        entry.recordedAtMs.put(result.id, System.currentTimeMillis() - entry.startedAtMs)
    }

    fun finish(token: String) {
        if (token.isBlank()) return
        entries[token]?.done = true
    }

    fun snapshot(token: String): JSONObject {
        entries[token]?.let { entry ->
            if (entry.firstPollAtMs == 0L) {
                entry.firstPollAtMs = System.currentTimeMillis() - entry.startedAtMs
            }
            entry.pollCount += 1
        }
        val entry = entries[token]
            ?: return JSONObject()
                .put("found", false)
                .put("done", false)
                .put("completedCount", 0)
                .put("totalCount", 0)
                .put("results", JSONArray())
                .put("pending", JSONArray())
        val cacheKey = "${entry.completed.size}:${entry.done}"
        entry.cachedSnapshot?.takeIf { entry.cachedKey == cacheKey }?.let { return it }
        val results = JSONArray()
        val pending = JSONArray()
        entry.siteOrder.forEach { (id, name) ->
            val result = entry.completed[id]
            if (result != null) {
                results.put(result)
            } else if (!entry.done) {
                pending.put(JSONObject().put("id", id).put("name", name))
            }
        }
        val snapshot = JSONObject()
            .put("found", true)
            .put("done", entry.done)
            .put("completedCount", entry.completed.size)
            .put("totalCount", entry.siteOrder.size)
            .put("results", results)
            .put("pending", pending)
        entry.cachedKey = cacheKey
        entry.cachedSnapshot = snapshot
        return snapshot
    }

    private fun prune() {
        val now = System.currentTimeMillis()
        entries.entries.removeIf { now - it.value.startedAtMs > ENTRY_TTL_MS }
        while (entries.size >= MAX_ENTRIES) {
            val oldest = entries.minByOrNull { it.value.startedAtMs } ?: break
            entries.remove(oldest.key)
        }
    }

    /** Redacted delivery counters for the diagnostic report. */
    fun deliveryJson(token: String): JSONObject {
        val entry = entries[token]
            ?: return JSONObject().put("tokenPresent", token.isNotBlank()).put("found", false)
        return JSONObject()
            .put("tokenPresent", true)
            .put("found", true)
            .put("pollCount", entry.pollCount)
            .put("firstPollAfterMs", entry.firstPollAtMs)
            .put("sites", JSONArray().apply {
                entry.siteOrder.forEach { (id, _) ->
                    put(JSONObject()
                        .put("siteId", id)
                        .put("recordedAfterMs", entry.recordedAtMs[id] ?: JSONObject.NULL))
                }
            })
    }
}
