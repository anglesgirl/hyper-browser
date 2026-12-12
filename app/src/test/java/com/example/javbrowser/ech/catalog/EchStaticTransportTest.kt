package com.example.javbrowser.ech.catalog

import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNotNull
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test
import java.net.InetAddress
import java.net.SocketTimeoutException

/**
 * Static ECH transport regressions. The 2026-12-12 device report was
 * "static always connection-reset": GeckoWebExecutor only uses a site's
 * own published ech= and has no shared-ECH fallback, so Cloudflare
 * sites without ech= (javhdporn/avple/supjav measured) went out with
 * plaintext SNI. These tests pin the replacement stack's config
 * parsing, Cloudflare-edge detection and failure classification.
 */
class EchStaticTransportTest {

    // Shared Cloudflare ECHConfigList as published in pigav.com's HTTPS
    // record (public DNS, measured 2026-12-12; public_name
    // cloudflare-ech.com). Used only as a parse fixture.
    private val sharedEchBase64 =
        "AEX+DQBB7gAgACD8GC9iW+KMZYpZtwMP4gi4dWwND3Aq0yIgHo+boodVfAAEAAEAAQASY2xvdWRmbGFyZS1lY2guY29tAAA="

    @Test
    fun extractsQuotedEchAndHintsFromHttpsRecord() {
        val data = "1 . alpn=\"h3,h2\" ipv4hint=\"104.26.6.55,104.26.7.55\" " +
            "ech=\"$sharedEchBase64\" ipv6hint=\"2606:4700:20::681a:637\""
        val ech = EchDoh.extractEchFromHttpsData(data)
        assertNotNull(ech)
        assertTrue(ech!!.isNotEmpty())
        val (v4, v6) = EchDoh.extractHintsFromHttpsData(data)
        assertEquals(listOf("104.26.6.55", "104.26.7.55"), v4.map { it.hostAddress })
        assertEquals(1, v6.size)
    }

    @Test
    fun extractsUnquotedEchAndRejectsGarbage() {
        val data = "1 . alpn=h2 ech=$sharedEchBase64"
        assertNotNull(EchDoh.extractEchFromHttpsData(data))
        assertNull(EchDoh.extractEchFromHttpsData("1 . alpn=\"h3,h2\" ipv4hint=\"104.20.28.203\""))
        assertNull(EchDoh.extractEchFromHttpsData("1 . ech=\"not-valid-base64!!!\""))
        assertNull(EchDoh.extractEchFromHttpsData(""))
    }

    @Test
    fun extractsEchFromWireFormRecord() {
        val echBytes = java.util.Base64.getDecoder().decode(sharedEchBase64)
        // RDATA: priority=1, target=root, key=5 (ech), len, value.
        val rdata = byteArrayOf(0, 1, 0, 0, 5, (echBytes.size shr 8).toByte(), echBytes.size.toByte()) + echBytes
        val hex = rdata.joinToString("") { "%02x".format(it) }
        val extracted = EchDoh.extractEchFromHttpsData("\\# ${rdata.size} $hex")
        assertNotNull(extracted)
        assertTrue(echBytes.contentEquals(extracted!!))
    }

    @Test
    fun cloudflareEdgeDetectionCoversCatalogHosts() {
        // Measured 2026-12-12 A/hint addresses: CF sites without own
        // ech= must be eligible for the shared config; non-CF sites
        // must not be (shared ECH cannot terminate there).
        assertTrue(EchDoh.isCloudflareIp(InetAddress.getByName("104.26.8.60"))) // javhdporn
        assertTrue(EchDoh.isCloudflareIp(InetAddress.getByName("104.20.28.203"))) // avple
        assertTrue(EchDoh.isCloudflareIp(InetAddress.getByName("172.66.147.203"))) // supjav
        assertTrue(EchDoh.isCloudflareIp(InetAddress.getByName("104.18.10.118"))) // bootstrap
        assertFalse(EchDoh.isCloudflareIp(InetAddress.getByName("74.86.142.55"))) // 7mmtv
        assertFalse(EchDoh.isCloudflareIp(InetAddress.getByName("4.78.139.50"))) // whos
        assertFalse(EchDoh.isCloudflareIp(InetAddress.getByName("8.39.125.92"))) // avjoy origin
    }

    @Test
    fun echFailureClassificationIsBoundedAndHostOnly() {
        assertEquals(
            "ech_network_reset",
            EchStaticPageFetcher.echFailureCode(java.io.IOException("Connection reset by peer"))
        )
        assertEquals(
            "ech_timeout",
            EchStaticPageFetcher.echFailureCode(SocketTimeoutException("timeout"))
        )
        assertEquals(
            "ech_handshake_failed",
            EchStaticPageFetcher.echFailureCode(java.io.IOException("handshake failure"))
        )
        val message = EchStaticPageFetcher.echFailureMessage(
            "avple.tv", java.io.IOException("Connection reset by peer")
        )
        assertTrue(message.contains("avple.tv"))
        assertFalse(message.contains("search"))
    }

    @Test
    fun transportDiagnosticsRecordEchEvidence() {
        val transport = catalogTransportDiagnostics(
            phase = "static",
            responseReceived = true,
            observation = CatalogTransportObservation(
                secureConnection = true,
                serverCertificateAvailable = true,
                transport = EchStaticPageFetcher.TRANSPORT_NAME,
                echOffered = true,
                echAccepted = true,
                echConfigSource = "shared",
                echConfigBytes = 71,
                dohSource = "doh+共享"
            )
        )
        assertEquals("conscrypt_ech", transport.getString("transport"))
        assertEquals("accepted", transport.getString("echStatus"))
        val ech = transport.getJSONObject("ech")
        assertEquals(true, ech.getBoolean("clientHelloEchOffered"))
        assertEquals(true, ech.getBoolean("accepted"))
        assertEquals("shared", ech.getString("configSource"))
        assertEquals(71, ech.getInt("configBytes"))
    }

    @Test
    fun echFailureClassesDoNotMasqueradeAsParserFailure() {
        val site = UnifiedCatalogSearch.sites.first { it.id == "avple" }
        val trace = CatalogSiteDiagnosticTrace(site, "query", site.searchUrlFor("query"))
        trace.recordFetch(
            phase = "static",
            outcome = "error",
            durationMs = 10,
            requestedUrl = site.searchUrlFor("query"),
            message = "静态 ECH 无可用配置",
            diagnosticStage = "ech_config",
            diagnosticCode = "ech_no_config"
        )
        val finished = trace.finish("unknown")
        assertEquals("ech_no_config", finished.getString("failureClass"))
        assertFalse(finished.toString().contains("query\""))
    }
}
