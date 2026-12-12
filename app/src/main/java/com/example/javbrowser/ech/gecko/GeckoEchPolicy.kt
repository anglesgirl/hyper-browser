package com.example.javbrowser.ech.gecko

/** Runtime preferences for Gecko's native ECH path; enabled ECH must never fall back to origin TLS. */
internal object GeckoEchPolicy {
    fun preferences(enabled: Boolean): List<String> = listOf(
        // HTTPS records must come from TRR (the configured DoH), never
        // from the native/system resolver: system DNS answers are
        // polluted on the user's network and carry no usable ech=, so a
        // native HTTPS query can only shadow the TRR result with an
        // empty or bogus one.
        "network.dns.native_https_query: false",
        "network.dns.echconfig.enabled: $enabled",
        "network.dns.http3_echconfig.enabled: $enabled",
        "network.dns.force_waiting_https_rr: $enabled",
        "network.dns.echconfig.fallback_to_origin_when_all_failed: ${!enabled}",
        "security.tls.ech.grease_http3: $enabled",
        "security.tls.ech.grease_probability: ${if (enabled) 100 else 0}"
    )
}
