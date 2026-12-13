package com.example.javbrowser.ech.catalog

import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNotNull
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test
import java.net.InetAddress
import java.net.SocketTimeoutException
import java.security.cert.CertificateException
import java.security.cert.X509Certificate
import javax.net.ssl.X509TrustManager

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

    @Test
    fun systemTrustManagerIsNeverConscryptsOwn() {
        // vc951473: Conscrypt inserted at provider #1, then a plain
        // TrustManagerFactory lookup returned Conscrypt's own manager,
        // whose hostname-aware check NPE'd on a null
        // x509TrustManagerExtension for every static fetch.
        // No ensureProvider(): unit tests run on the JVM without the
        // Conscrypt native library. Selection itself must skip Conscrypt.
        val manager = ConscryptEch.systemTrustManager()
        assertTrue(ConscryptEch.isPlatformTrustManager(manager))
    }

    @Test
    fun policyAcceptsNullHostnameLikeProvenStack() {
        // vc951539: every static handshake NPE'd with config offered.
        // Han1meViewer's proven NetworkSecurityPolicy takes String?;
        // Conscrypt calls it with a null hostname during handshake,
        // and a non-null Kotlin parameter throws via Intrinsics.
        val delegate = object : X509TrustManager {
            override fun checkClientTrusted(chain: Array<out X509Certificate>?, authType: String?) = Unit
            override fun checkServerTrusted(chain: Array<out X509Certificate>?, authType: String?) = Unit
            override fun getAcceptedIssuers(): Array<X509Certificate> = emptyArray()
        }
        val policy = ConscryptEch.PolicyTrustManager(delegate) { byteArrayOf(1) }
            .getNetworkSecurityPolicy()
        assertEquals(
            org.conscrypt.DomainEncryptionMode.DISABLED,
            policy.getDomainEncryptionMode(null)
        )
        assertEquals(
            org.conscrypt.DomainEncryptionMode.REQUIRED,
            policy.getDomainEncryptionMode("example.com")
        )
        assertFalse(policy.isCertificateTransparencyVerificationRequired(null))
        assertNotNull(policy.getCertificateTransparencyVerificationReason(null))
    }

    @Test
    fun policyTrustManagerHasNoHostnameAwareOverloadLikeProvenStack() {
        // Han1meViewer's device-proven PolicyTrustManager exposes only
        // the 2-arg check + getNetworkSecurityPolicy.
        val threeArg = ConscryptEch.PolicyTrustManager::class.java.methods.any {
            it.name == "checkServerTrusted" && it.parameterCount == 3
        }
        assertFalse(threeArg)
    }

    @Test
    fun sharedConfigIsLabeledSharedByPublicName() {
        // vc951539: 71-byte shared configs were labeled "own" because
        // labeling keyed off the dohSource string.
        val wire = java.util.Base64.getDecoder().decode(sharedEchBase64)
        assertEquals(71, wire.size)
        assertTrue(EchDoh.isSharedEchConfig(wire))
        assertEquals("shared", EchDoh.echConfigSourceOf(wire))
    }

    @Test
    fun errorDetailsCarryBoundedStackTopWithoutMessage() {
        val error = CatalogEchException(
            diagnosticStage = "ech_handshake",
            diagnosticCode = "ech_handshake_failed",
            message = "静态 ECH 握手失败",
            cause = NullPointerException("secret-detail-must-not-leak")
        )
        val details = catalogErrorDetails(error, "query")
        val stackTop = details.getJSONArray("stackTop")
        assertTrue(stackTop.length() in 1..6)
        assertFalse(details.toString().contains("secret-detail-must-not-leak"))
    }

    @Test
    fun echHandshakeFailureKeepsEvidenceAndSpecificClass() {
        val site = UnifiedCatalogSearch.sites.first { it.id == "pigav" }
        val trace = CatalogSiteDiagnosticTrace(site, "query", site.searchUrlFor("query"))
        val error = CatalogEchException(
            diagnosticStage = "ech_handshake",
            diagnosticCode = "ech_handshake_failed",
            message = "静态 ECH 握手失败",
            cause = NullPointerException("x509TrustManagerExtension must not be null"),
            transportObservation = CatalogTransportObservation(
                transport = EchStaticPageFetcher.TRANSPORT_NAME,
                echOffered = true,
                echAccepted = false,
                echConfigSource = "own",
                echConfigBytes = 71,
                dohSource = "doh"
            )
        )
        trace.recordFetch(
            phase = "static",
            outcome = "error",
            durationMs = 10,
            requestedUrl = site.searchUrlFor("query"),
            message = error.message,
            error = error,
            transportObservation = error.transportObservation,
            diagnosticStage = error.diagnosticStage,
            diagnosticCode = error.diagnosticCode
        )
        val finished = trace.finish("failed")
        assertEquals("ech_failed", finished.getString("failureClass"))
        val transport = finished.getJSONArray("fetches").getJSONObject(0)
            .getJSONObject("transport")
        assertEquals("conscrypt_ech", transport.getString("transport"))
        assertEquals("offered", transport.getString("echStatus"))
        assertEquals("own", transport.getJSONObject("ech").getString("configSource"))
        assertEquals(71, transport.getJSONObject("ech").getInt("configBytes"))
    }

    @Test
    fun coverEvidenceCountsShapesWithoutValues() {
        val site = UnifiedCatalogSearch.sites.first { it.id == "avjoy" }
        val document = org.jsoup.Jsoup.parse(
            """
            <div class="row content-row">
              <div class="col-md-6 col-lg-4 col-xl-3">
                <img src="http://cdn.example/secret-cover.jpg">
                <div class="content-info"><a href="/video/example-1">Example</a></div>
              </div>
              <div class="col-md-6 col-lg-4 col-xl-3">
                <video poster="https://cdn.example/poster.jpg"></video>
                <div class="content-info"><a href="/video/example-2">Example 2</a></div>
              </div>
            </div>
            """.trimIndent(),
            "https://avjoy.me/search/videos/query"
        )
        val summary = catalogCoverEvidenceSummary(site, document)
        assertEquals(2, summary.getInt("cardsScanned"))
        assertEquals(2, summary.getInt("resultAnchors"))
        assertEquals(2, summary.getInt("anchorsInsideCard"))
        assertEquals(0, summary.getInt("anchorsOutsideCard"))
        assertEquals(1, summary.getInt("cardsWithImg"))
        assertEquals(1, summary.getInt("videoPosterCount"))
        val schemes = summary.getJSONArray("imgSourceSchemeCounts")
        val httpCount = (0 until schemes.length())
            .map { schemes.getJSONObject(it) }
            .first { it.getString("scheme") == "http" }.getInt("count")
        assertEquals(1, httpCount)
        assertFalse(summary.toString().contains("secret-cover"))
        assertFalse(summary.toString().contains("cdn.example"))
    }

    @Test
    fun readTimeoutIsNotRetriedButConnectTimeoutIs() {
        val fetcher = EchStaticPageFetcher()
        // avjoy.me vc952136: accepted, then H2 read-headers timeout.
        assertFalse(fetcher.isRetryableStaticFailure(SocketTimeoutException("timeout")))
        assertFalse(fetcher.isRetryableStaticFailure(SocketTimeoutException("Read timed out")))
        assertTrue(fetcher.isRetryableStaticFailure(
            SocketTimeoutException("failed to connect to avjoy.me/104.18.10.118 (port 443) after 4000ms")))
        assertTrue(fetcher.isRetryableStaticFailure(java.io.IOException("reset")))
    }

    @Test
    fun staticBudgetCountsDownAndClampsAtZero() {
        // vc952248: per-call timeouts alone let static fetches run
        // 11.7–23.6s (DoH + redirects outside the call cap).
        assertEquals(10_000L, EchStaticPageFetcher.TOTAL_BUDGET_MS)
        assertEquals(4_000L, EchStaticPageFetcher.remainingStaticBudgetMs(10_000L, 6_000L))
        assertEquals(0L, EchStaticPageFetcher.remainingStaticBudgetMs(10_000L, 12_000L))
    }

    @Test
    fun onlyPortTimeoutEarnsRenderedBridgeRetry() {
        // vc952248: avjoy/javhd/supjav rendered fallback died on a
        // never-connected content-script port; other outcomes must
        // not burn a second render.
        assertTrue(GeckoRenderedPageFetcher.shouldRetryBridge(
            CatalogFetchOutcome.Skipped("x", "content_bridge", "catalog_port_timeout")))
        assertFalse(GeckoRenderedPageFetcher.shouldRetryBridge(
            CatalogFetchOutcome.Skipped("x", "render_queue", "render_queue_timeout")))
        assertFalse(GeckoRenderedPageFetcher.shouldRetryBridge(
            CatalogFetchOutcome.Page(200, "https://avple.tv/search", "<html/>")))
    }
}
