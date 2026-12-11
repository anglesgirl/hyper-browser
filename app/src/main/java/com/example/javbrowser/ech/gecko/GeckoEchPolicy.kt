package com.example.javbrowser.ech.gecko

/** Runtime preferences for Gecko's native ECH path; enabled ECH must never fall back to origin TLS. */
internal object GeckoEchPolicy {
    fun preferences(enabled: Boolean): List<String> = listOf(
        "network.dns.native_https_query: $enabled",
        "network.dns.echconfig.enabled: $enabled",
        "network.dns.http3_echconfig.enabled: $enabled",
        "network.dns.force_waiting_https_rr: $enabled",
        "network.dns.echconfig.fallback_to_origin_when_all_failed: ${!enabled}",
        "security.tls.ech.grease_http3: $enabled",
        "security.tls.ech.grease_probability: ${if (enabled) 100 else 0}"
    )
}
