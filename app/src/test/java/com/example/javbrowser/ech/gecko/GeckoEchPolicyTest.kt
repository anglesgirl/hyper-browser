package com.example.javbrowser.ech.gecko

import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class GeckoEchPolicyTest {
    @Test
    fun enabledEchNeverFallsBackToOriginWhenAllEchAttemptsFail() {
        val preferences = GeckoEchPolicy.preferences(enabled = true)
        assertTrue(preferences.contains("network.dns.echconfig.enabled: true"))
        assertTrue(preferences.contains("network.dns.force_waiting_https_rr: true"))
        assertTrue(preferences.contains("network.dns.echconfig.fallback_to_origin_when_all_failed: false"))
    }

    @Test
    fun explicitlyDisabledEchRetainsTheExistingOriginFallbackSetting() {
        val preferences = GeckoEchPolicy.preferences(enabled = false)
        assertEquals("network.dns.echconfig.enabled: false", preferences[1])
        assertTrue(preferences.contains("network.dns.echconfig.fallback_to_origin_when_all_failed: true"))
    }
}
