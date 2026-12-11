package com.example.javbrowser.ech.catalog

import android.content.Context

/** Persists only HTTPS host aliases discovered from a known site's HTTP redirect and verified page. */
internal object CatalogSiteDomainStore {
    private const val PREFERENCES_NAME = "catalog_site_domains"
    private const val KEY_PREFIX = "host:"

    fun load(context: Context): Map<String, String> {
        val preferences = context.applicationContext
            .getSharedPreferences(PREFERENCES_NAME, Context.MODE_PRIVATE)
        return UnifiedCatalogSearch.sites
            .distinctBy(CatalogSearchSite::domainKey)
            .mapNotNull { site ->
                val host = preferences.getString(KEY_PREFIX + site.domainKey, null)
                    ?.trim()
                    ?.lowercase()
                    ?.takeIf(String::isNotBlank)
                    ?: return@mapNotNull null
                val url = "https://$host/"
                if (site.allows(url) || site.redirectAlias(url) == host) {
                    site.domainKey to host
                } else {
                    null
                }
            }
            .toMap()
    }

    fun remember(context: Context, site: CatalogSearchSite, host: String) {
        val normalizedHost = host.trim().lowercase()
        if (normalizedHost.isBlank()) return
        val url = "https://$normalizedHost/"
        if (!site.allows(url) && site.redirectAlias(url) != normalizedHost) return
        if (site.allows(url)) return
        context.applicationContext
            .getSharedPreferences(PREFERENCES_NAME, Context.MODE_PRIVATE)
            .edit()
            .putString(KEY_PREFIX + site.domainKey, normalizedHost)
            .apply()
    }
}
