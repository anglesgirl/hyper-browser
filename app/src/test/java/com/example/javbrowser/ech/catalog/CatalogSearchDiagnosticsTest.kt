package com.example.javbrowser.ech.catalog

import kotlinx.coroutines.runBlocking
import org.json.JSONObject
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNotNull
import org.junit.Assert.assertTrue
import org.junit.Test
import org.mozilla.geckoview.WebRequestError

class CatalogSearchDiagnosticsTest {
    @Test
    fun exportContainsUsefulParserCountsButNeverPageOrResultContent() = runBlocking {
        val query = "private query phrase"
        val resultTitle = "Diagnostic Result Title"
        val resultPath = "/video/private-detail-123"
        val response = UnifiedCatalogSearch.search(
            query,
            CatalogPageFetcher { site, url ->
                val body = if (site.id == "avple") {
                    "<div class='video-item'><a href='$resultPath'><span class='title'>$resultTitle</span></a></div>"
                } else {
                    "<html><body><main>no recognized cards</main></body></html>"
                }
                CatalogFetchOutcome.Page(200, url, body, contentType = "text/html; charset=utf-8")
            },
            buildMetadata = catalogBuildMetadata(
                "com.example.javbrowser.ech",
                "2.1.0-beta.5",
                123456L,
                "abcdef0123456789",
                "48749466826"
            )
        )

        val runId = response.getString("diagnosticRunId")
        val reportText = CatalogDiagnosticStore.get(runId)
        assertNotNull(reportText)
        val report = JSONObject(reportText!!)
        assertEquals(3, report.getInt("schemaVersion"))
        val build = report.getJSONObject("build")
        assertEquals("2.1.0-beta.5", build.getString("versionName"))
        assertEquals(123456L, build.getLong("versionCode"))
        assertEquals("abcdef0123456789", build.getString("gitCommitSha"))
        assertEquals("48749466826", build.getString("githubActionsRunId"))
        assertEquals(query, report.getJSONObject("search").getString("query"))
        val sites = report.getJSONArray("sites")
        val avple = (0 until sites.length())
            .map { sites.getJSONObject(it) }
            .first { it.getString("siteId") == "avple" }
        val traceProbe = avple.getJSONObject("cloudflareTraceProbe")
        val fetch = avple.getJSONArray("fetches").getJSONObject(0)
        val parse = avple.getJSONArray("parses").getJSONObject(0)

        assertEquals("not_tested", traceProbe.getString("status"))
        assertEquals(false, traceProbe.getBoolean("requestSent"))
        assertEquals("page", fetch.getString("outcome"))
        assertEquals("text/html; charset=utf-8", fetch.getString("contentType"))
        assertTrue(fetch.has("durationMs"))
        assertTrue(fetch.has("bodySha256"))
        val transport = fetch.getJSONObject("transport")
        assertEquals("unknown", transport.getString("httpProtocol"))
        assertEquals("unknown", transport.getString("tlsVersion"))
        assertEquals("unknown", transport.getString("tlsCipherSuite"))
        assertEquals("unknown", transport.getString("echStatus"))
        assertEquals("unknown", transport.getJSONObject("ech").getString("clientHelloEchOffered"))
        assertEquals("unknown", transport.getJSONObject("ech").getString("accepted"))
        assertEquals("unknown", transport.getJSONObject("ech").getString("rejected"))
        assertEquals("results", parse.getString("outcome"))
        assertEquals(1, parse.getInt("selectorMatchCount"))
        assertEquals(1, parse.getInt("candidateCardCount"))
        assertEquals(1, parse.getInt("validDetailLinkCount"))
        assertEquals(1, parse.getInt("recognizedCardCount"))
        assertFalse(reportText.contains(resultTitle))
        assertFalse(reportText.contains(resultPath))
        assertFalse(reportText.contains("<div"))
    }

    @Test
    fun transportDiagnosticsKeepObservedSecuritySeparateFromUnknownNegotiation() {
        val transport = catalogTransportDiagnostics(
            phase = "static",
            responseReceived = true,
            observation = CatalogTransportObservation(
                secureConnection = true,
                serverCertificateAvailable = true
            )
        )

        assertEquals("GeckoWebExecutor.WebResponse", transport.getString("metadataSource"))
        assertEquals(true, transport.get("secureConnection"))
        assertEquals(true, transport.get("serverCertificateAvailable"))
        assertEquals("unknown", transport.getString("httpProtocol"))
        assertEquals("unknown", transport.getString("tlsVersion"))
        assertEquals("unknown", transport.getString("tlsCipherSuite"))
        assertEquals("unknown", transport.getString("echStatus"))
        assertTrue(transport.getString("unavailableReason").contains("ECH handshake outcome"))
    }

    @Test
    fun missingCiBuildIdentityIsMarkedUnknown() {
        val build = catalogBuildMetadata(
            "com.example.javbrowser.ech",
            "2.1.0-beta.5",
            123456L,
            null,
            ""
        )

        assertEquals("unknown", build.getString("gitCommitSha"))
        assertEquals("unknown", build.getString("githubActionsRunId"))
    }

    @Test
    fun urlAndErrorTextAreRedactedWithoutRemovingDiagnosticMeaning() {
        val safeUrl = redactCatalogUrl(
            "https://catalog.example/search/private%20phrase?token=secret-value#results",
            "private phrase"
        )
        val safeText = redactCatalogText("Request for private phrase failed", "private phrase")
        val safeError = redactCatalogText(
            "Failed at https://user:password@catalog.example/search?token=secret-value#results",
            "private phrase"
        )

        assertTrue(safeUrl.startsWith("https://catalog.example/"))
        assertFalse(safeUrl.contains("private", ignoreCase = true))
        assertFalse(safeUrl.contains("secret-value"))
        assertFalse(safeUrl.contains("token="))
        assertEquals("Request for {query} failed", safeText)
        assertFalse(safeError.contains("user:password"))
        assertFalse(safeError.contains("secret-value"))
        assertFalse(safeError.contains("token="))

        val redactedSearchUrl = redactCatalogUrl(
            "https://catalog.example/search/%E7%BE%8E%E5%B0%91?search=%E7%BE%8E%E5%B0%91&searchTarget=local",
            "美少"
        )
        assertEquals("https://catalog.example/search/%7Bquery%7D", redactedSearchUrl)
    }

    @Test
    fun cloudflareTraceReportsSelectedFieldsForVerifiedSameHostOnly() {
        val probe = catalogCloudflareTraceProbeResponse(
            targetHost = "missav.ws",
            statusCode = 200,
            redirected = false,
            secure = true,
            serverHeader = "cloudflare",
            cfRayHeaderPresent = true,
            contentType = "text/plain; charset=UTF-8",
            body = "h=missav.ws\nsni=encrypted\nhttp=http/3\ntls=TLSv1.3\ncolo=LAX\nkex=X25519\nip=203.0.113.8\nuag=private-agent"
        )

        assertEquals("reported", probe.getString("status"))
        assertEquals("missav.ws", probe.getString("targetHost"))
        assertTrue(probe.getString("scope").contains("trace_request_only"))
        val fields = probe.getJSONObject("traceFields")
        assertEquals("encrypted", fields.getString("sni"))
        assertEquals("http/3", fields.getString("http"))
        assertEquals("TLSv1.3", fields.getString("tls"))
        assertEquals("LAX", fields.getString("colo"))
        assertEquals("X25519", fields.getString("kex"))
        assertFalse(probe.toString().contains("203.0.113.8"))
        assertFalse(probe.toString().contains("private-agent"))
    }

    @Test
    fun nonCloudflareOrMismatchedTraceIsNotSupportedAndDoesNotExposeFields() {
        val nonCloudflare = catalogCloudflareTraceProbeResponse(
            targetHost = "missav.ws",
            statusCode = 200,
            redirected = false,
            secure = true,
            serverHeader = "nginx",
            cfRayHeaderPresent = false,
            contentType = "text/plain",
            body = "h=missav.ws\nsni=encrypted\nhttp=http/3"
        )
        val otherHost = catalogCloudflareTraceProbeResponse(
            targetHost = "missav.ws",
            statusCode = 200,
            redirected = false,
            secure = true,
            serverHeader = "cloudflare",
            cfRayHeaderPresent = true,
            contentType = "text/plain",
            body = "h=another.example\nsni=encrypted\nhttp=http/3"
        )

        assertEquals("not_supported", nonCloudflare.getString("status"))
        assertTrue(nonCloudflare.isNull("traceFields"))
        assertEquals("not_supported", otherHost.getString("status"))
        assertTrue(otherHost.isNull("traceFields"))
    }

    @Test
    fun serverFailureIsRecordedAsProbeFailed() {
        val probe = catalogCloudflareTraceProbeResponse(
            targetHost = "missav.ws",
            statusCode = 503,
            redirected = false,
            secure = true,
            serverHeader = "cloudflare",
            cfRayHeaderPresent = true,
            contentType = "text/plain",
            body = "sni=encrypted"
        )
        val forbidden = catalogCloudflareTraceProbeResponse(
            targetHost = "missav.ws",
            statusCode = 403,
            redirected = false,
            secure = true,
            serverHeader = "cloudflare",
            cfRayHeaderPresent = true,
            contentType = "text/plain",
            body = "access denied"
        )

        assertEquals("probe_failed", probe.getString("status"))
        assertTrue(probe.isNull("traceFields"))
        assertEquals("probe_failed", forbidden.getString("status"))
    }

    @Test
    fun geckoErrorMetadataKeepsNumericCodeAndCategory() {
        val error = WebRequestError(
            WebRequestError.ERROR_NET_RESET,
            WebRequestError.ERROR_CATEGORY_NETWORK
        )

        val details = catalogErrorDetails(error, "search phrase")

        assertEquals(WebRequestError.ERROR_NET_RESET, details.getInt("geckoErrorCode"))
        assertEquals("0x93", details.getString("geckoErrorCodeHex"))
        assertEquals(WebRequestError.ERROR_CATEGORY_NETWORK, details.getInt("geckoErrorCategory"))
        assertEquals("network", details.getString("geckoErrorCategoryName"))
        assertTrue(details.has("causeTypes"))
    }

    @Test
    fun staticTimeoutIsExportedAsTimeoutAndNotAsAnEmptyResult() = runBlocking {
        val response = UnifiedCatalogSearch.search(
            "美少",
            CatalogPageFetcher { site, url ->
                if (site.id == "whos") {
                    CatalogFetchOutcome.TimedOut("Gecko 搜索请求超时（14 秒）")
                } else {
                    CatalogFetchOutcome.Page(200, url, "<div class='no-results'>No results found</div>")
                }
            }
        )
        val runId = response.getString("diagnosticRunId")
        val report = JSONObject(CatalogDiagnosticStore.get(runId)!!)
        val whos = (0 until report.getJSONArray("sites").length())
            .map { report.getJSONArray("sites").getJSONObject(it) }
            .first { it.getString("siteId") == "whos" }
        val fetch = whos.getJSONArray("fetches").getJSONObject(0)

        assertEquals("timeout", fetch.getString("outcome"))
        assertTrue(fetch.getString("message").contains("超时"))
        assertFalse(fetch.getJSONObject("transport").getBoolean("responseReceived"))
        assertEquals("unknown", fetch.getJSONObject("transport").getString("echStatus"))
        assertEquals("failed", whos.getString("finalStatus"))
        assertFalse(fetch.getString("outcome").contains("empty"))
    }
}
