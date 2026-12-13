package com.example.javbrowser.ech.catalog

import kotlinx.coroutines.runBlocking
import org.jsoup.Jsoup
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
                } else if (site.id == "jable") {
                    "<main><div class='no-results'>No results found</div></main>"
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
        val search = report.getJSONObject("search")
        assertEquals("{query}", search.getString("query"))
        assertEquals("{query}", search.getString("normalizedQuery"))
        assertEquals(query, response.getString("query"))
        assertFalse(reportText.contains(query))
        val sites = report.getJSONArray("sites")
        val avple = (0 until sites.length())
            .map { sites.getJSONObject(it) }
            .first { it.getString("siteId") == "avple" }
        val traceProbe = avple.getJSONObject("cloudflareTraceProbe")
        val fetch = avple.getJSONArray("fetches").getJSONObject(0)
        val parse = avple.getJSONArray("parses").getJSONObject(0)
        val missav = (0 until sites.length())
            .map { sites.getJSONObject(it) }
            .first { it.getString("siteId") == "missav" }
        val unrecognizedParse = missav.getJSONArray("parses").getJSONObject(0)
        val jable = (0 until sites.length())
            .map { sites.getJSONObject(it) }
            .first { it.getString("siteId") == "jable" }
        val emptyParse = jable.getJSONArray("parses").getJSONObject(0)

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
        assertFalse(parse.has("pageStructure"))
        assertEquals("unrecognized", unrecognizedParse.getString("outcome"))
        assertTrue(unrecognizedParse.has("pageStructure"))
        assertEquals("explicitly_empty", emptyParse.getString("outcome"))
        assertFalse(emptyParse.has("pageStructure"))
        assertTrue(unrecognizedParse.getJSONObject("pageStructure").getInt("elementsScanned") > 0)
        assertFalse(reportText.contains(resultTitle))
        assertFalse(reportText.contains(resultPath))
        assertFalse(reportText.contains("<div"))
        assertFalse(reportText.contains("no recognized cards"))

        assertTrue(CatalogDiagnosticStore.attachCloudflareTraceProbe(
            runId,
            "missav",
            JSONObject().put("futureField", JSONObject()
                .put("nestedQuery", query)
                .put("array", org.json.JSONArray().put(query)))
        ))
        val reportWithLateField = CatalogDiagnosticStore.get(runId)!!
        assertFalse(reportWithLateField.contains(query))
        val savedMissav = (0 until JSONObject(reportWithLateField).getJSONArray("sites").length())
            .map { JSONObject(reportWithLateField).getJSONArray("sites").getJSONObject(it) }
            .first { it.getString("siteId") == "missav" }
        val lateField = savedMissav.getJSONObject("cloudflareTraceProbe").getJSONObject("futureField")
        assertEquals("{query}", lateField.getString("nestedQuery"))
        assertEquals("{query}", lateField.getJSONArray("array").getString(0))
    }

    @Test
    fun storedReportRedactsRawAndNormalizedSearchTerms() = runBlocking {
        val rawQuery = "FC2 PPV 12345"
        val normalizedQuery = "FC2-PPV-12345"
        val response = UnifiedCatalogSearch.search(
            rawQuery,
            CatalogPageFetcher { _, url ->
                CatalogFetchOutcome.Page(200, url, "<div class='no-results'>No results found</div>")
            }
        )
        val reportText = CatalogDiagnosticStore.get(response.getString("diagnosticRunId"))!!

        assertFalse(reportText.contains(rawQuery))
        assertFalse(reportText.contains(normalizedQuery))
        assertTrue(reportText.contains("{query}"))
    }

    @Test
    fun structureSummaryUsesAllowlistedCountsAndStopsAtTheElementLimit() {
        val site = UnifiedCatalogSearch.sites.first { it.id == "avple" }
        val query = "private query phrase"
        val document = Jsoup.parse(
            """
                <main>
                  <div class="video-item card private query phrase">
                    <a href="https://avple.tv/video/private-query-slug">
                      <span>private query phrase page title copy</span>
                      <img src="https://avple.tv/covers/private-query-slug.jpg">
                    </a>
                  </div>
                  <a href="https://evil.example/video/blocked">private query phrase external link</a>
                  <img src="/private-query-image.jpg">
                </main>
            """.trimIndent(),
            "https://avple.tv/search"
        )

        val summary = catalogPageStructureSummary(site, site, document)
        val tagCounts = summary.getJSONArray("tagCounts")
        val classCounts = summary.getJSONArray("classTokenCounts")
        fun taggedCount(name: String) = (0 until tagCounts.length())
            .map { tagCounts.getJSONObject(it) }
            .first { it.getString("tag") == name }
            .getInt("count")
        fun classCount(name: String) = (0 until classCounts.length())
            .map { classCounts.getJSONObject(it) }
            .first { it.getString("token") == name }
            .getInt("count")

        assertEquals(1, taggedCount("div"))
        assertEquals(2, taggedCount("a"))
        assertEquals(1, classCount("video-item"))
        assertEquals(1, classCount("card"))
        assertEquals(1, summary.getInt("cardLikeContainerCount"))
        assertEquals(1, summary.getJSONObject("anchors").getInt("allowlistedHttps"))
        assertEquals(1, summary.getJSONObject("anchors").getInt("siteDetailPathMatches"))
        assertEquals(1, summary.getJSONObject("anchors").getInt("resultLikePathMatches"))
        assertEquals(2, summary.getJSONObject("images").getInt("total"))
        assertEquals(1, summary.getJSONObject("images").getInt("insideResultLikeRegion"))
        val serialized = summary.toString()
        assertFalse(serialized.contains(query))
        assertFalse(serialized.contains("private-query-slug"))
        assertFalse(serialized.contains("private-query-image"))
        assertFalse(serialized.contains("page title copy"))
        assertFalse(serialized.contains("avple.tv"))
        assertFalse(serialized.contains("evil.example"))

        val largeDocument = Jsoup.parse("<main>${"<div></div>".repeat(20_050)}</main>", "https://avple.tv/")
        val capped = catalogPageStructureSummary(site, site, largeDocument)
        assertEquals(20_000, capped.getInt("elementsScanned"))
        assertTrue(capped.getBoolean("scanCapped"))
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
            body = "h=missav.ws\nsni=encrypted\nhttp=http/3\ntls=TLSv1.3\ncolo=LAX\nloc=CN\nkex=X25519\nip=203.0.113.8\nuag=private-agent"
        )

        assertEquals("reported", probe.getString("status"))
        assertEquals("missav.ws", probe.getString("targetHost"))
        assertTrue(probe.getString("scope").contains("trace_request_only"))
        val fields = probe.getJSONObject("traceFields")
        assertEquals("missav.ws", fields.getString("h"))
        assertEquals("encrypted", fields.getString("sni"))
        assertEquals("http/3", fields.getString("http"))
        assertEquals("TLSv1.3", fields.getString("tls"))
        assertEquals("LAX", fields.getString("colo"))
        assertEquals("CN", fields.getString("loc"))
        assertEquals("X25519", fields.getString("kex"))
        assertFalse(probe.toString().contains("203.0.113.8"))
        assertFalse(probe.toString().contains("private-agent"))
    }

    @Test
    fun sessionTraceKeepsItsOwnFieldsAndMarksMissingResponseMetadata() {
        val session = catalogCloudflareTraceSessionProbeResponse(
            targetHost = "missav.ws",
            finalUrl = "https://missav.ws/cdn-cgi/trace",
            secure = true,
            body = "h=missav.ws\nsni=encrypted\nhttp=http/3\ntls=TLSv1.3\ncolo=SJC\nloc=CN\nkex=X25519MLKEM768\nip=203.0.113.8\nuag=private-agent"
        )
        val fields = session.getJSONObject("traceFields")
        val evidence = session.getJSONObject("cloudflareEvidence")

        assertEquals("reported_partial", session.getString("status"))
        assertTrue(session.getBoolean("requestSent"))
        assertEquals("private_browsing_session", session.getString("sessionMode"))
        assertTrue(session.getString("source").contains("private GeckoSession"))
        assertTrue(session.isNull("httpStatus"))
        assertFalse(session.getBoolean("responseHeadersAvailable"))
        assertEquals("missav.ws", fields.getString("h"))
        assertEquals("encrypted", fields.getString("sni"))
        assertEquals("http/3", fields.getString("http"))
        assertEquals("TLSv1.3", fields.getString("tls"))
        assertEquals("SJC", fields.getString("colo"))
        assertEquals("CN", fields.getString("loc"))
        assertEquals("X25519MLKEM768", fields.getString("kex"))
        assertEquals("unknown", evidence.getString("cloudflareServerHeaderVerified"))
        assertFalse(session.toString().contains("203.0.113.8"))
        assertFalse(session.toString().contains("private-agent"))

        val mismatched = catalogCloudflareTraceSessionProbeResponse(
            targetHost = "missav.ws",
            finalUrl = "https://missav.ws/cdn-cgi/trace",
            secure = true,
            body = "h=another.example\nsni=encrypted"
        )
        assertEquals("not_supported", mismatched.getString("status"))
        assertTrue(mismatched.isNull("traceFields"))
    }

    @Test
    fun runtimeConfigEvidenceSeparatesLiveDohFromEchConfigSnapshots() {
        val preferences = JSONObject()
            .put("network.dns.native_https_query", true)
            .put("network.dns.echconfig.enabled", true)
            .put("network.dns.http3_echconfig.enabled", true)
            .put("network.dns.force_waiting_https_rr", true)
            .put("network.dns.echconfig.fallback_to_origin_when_all_failed", false)
            .put("security.tls.ech.grease_http3", true)
            .put("security.tls.ech.grease_probability", 0.0)
        val creationInput = JSONObject()
            .put("source", "GeckoRuntime.create config-file input; not native preference readback")
            .put("preferences", preferences)
        val currentFile = JSONObject()
            .put("source", "current app-generated config-file snapshot; not Gecko profile readback")
            .put("preferences", JSONObject(preferences.toString()))

        val evidence = catalogRuntimeConfigEvidence(
            resolverMode = 3,
            trustedResolverUri = "https://dns.example/dns-query?token=secret-value",
            defaultResolverUri = "https://dns.example/dns-query",
            echRuntimeCreationConfigInput = creationInput,
            echCurrentGeneratedConfigFile = currentFile,
            runtimeMatchesProviderSingleton = true
        )
        val live = evidence.getJSONObject("runtimeSettingsLiveReadback")
        val ech = evidence.getJSONObject("ech")

        assertEquals("TRR_MODE_ONLY", live.getString("trustedRecursiveResolverModeName"))
        assertEquals("https://dns.example/", live.getString("trustedRecursiveResolverUriSanitized"))
        assertTrue(evidence.getBoolean("runtimeMatchesProviderSingleton"))
        assertTrue(ech.getBoolean("runtimeCreationInputMatchesCurrentFile"))
        assertEquals(true, ech.getJSONObject("runtimeCreationConfigInput")
            .getJSONObject("preferences").getBoolean("network.dns.echconfig.enabled"))
        assertEquals("unavailable_in_GeckoView_151", ech.getString("nativeRuntimePreferenceReadback"))
        assertEquals("unknown", ech.getString("negotiatedEchOutcome"))
        assertFalse(evidence.toString().contains("secret-value"))

        val changedFile = JSONObject(currentFile.toString())
            .put("preferences", JSONObject(preferences.toString())
                .put("network.dns.echconfig.enabled", false))
        val changedEvidence = catalogRuntimeConfigEvidence(
            resolverMode = 3,
            trustedResolverUri = "https://dns.example/dns-query",
            defaultResolverUri = "https://dns.example/dns-query",
            echRuntimeCreationConfigInput = creationInput,
            echCurrentGeneratedConfigFile = changedFile,
            runtimeMatchesProviderSingleton = true
        )
        assertFalse(changedEvidence.getJSONObject("ech").getBoolean("runtimeCreationInputMatchesCurrentFile"))
    }

    @Test
    fun comparisonStoresIndependentPathsAndRuntimeEvidenceInManualDiagnosticReport() = runBlocking {
        val search = UnifiedCatalogSearch.search(
            "jk",
            CatalogPageFetcher { _, url ->
                CatalogFetchOutcome.Page(200, url, "<div class='no-results'>No results found</div>")
            }
        )
        val runId = search.getString("diagnosticRunId")
        val runtimeEvidence = catalogRuntimeConfigEvidence(
            resolverMode = 3,
            trustedResolverUri = "https://dns.example/dns-query",
            defaultResolverUri = "https://dns.example/dns-query",
            echRuntimeCreationConfigInput = null,
            echCurrentGeneratedConfigFile = null,
            runtimeMatchesProviderSingleton = true
        )
        val session = catalogCloudflareTraceSessionProbeResponse(
            "missav.ws", "https://missav.ws/cdn-cgi/trace", true,
            "h=missav.ws\nsni=encrypted\nhttp=http/3"
        ).put("runtimeConfigEvidence", runtimeEvidence)
        val executor = catalogCloudflareTraceProbeResponse(
            targetHost = "missav.ws",
            statusCode = 200,
            redirected = false,
            secure = true,
            serverHeader = "cloudflare",
            cfRayHeaderPresent = true,
            contentType = "text/plain",
            body = "h=missav.ws\nsni=plaintext\nhttp=http/2"
        ).put("runtimeConfigEvidence", runtimeEvidence)
        val comparison = catalogCloudflareTraceComparison(
            targetHost = "missav.ws",
            targetUrl = "https://missav.ws/cdn-cgi/trace",
            sessionProbe = session,
            executorProbe = executor
        )

        assertEquals("complete", comparison.getString("status"))
        assertTrue(comparison.getBoolean("sameTargetUrl"))
        assertEquals("geckoSession", comparison.getJSONArray("requestOrder").getString(0))
        assertEquals("geckoWebExecutor", comparison.getJSONArray("requestOrder").getString(1))
        assertEquals("encrypted", comparison.getJSONObject("geckoSession")
            .getJSONObject("traceFields").getString("sni"))
        assertEquals("plaintext", comparison.getJSONObject("geckoWebExecutor")
            .getJSONObject("traceFields").getString("sni"))
        assertTrue(comparison.getJSONObject("geckoSession").has("runtimeConfigEvidence"))
        assertTrue(comparison.getJSONObject("geckoWebExecutor").has("runtimeConfigEvidence"))

        val missav = UnifiedCatalogSearch.sites.first { it.id == "missav" }
        assertTrue(CatalogDiagnosticStore.attachCloudflareTraceComparison(runId, missav.id, comparison))
        val stored = JSONObject(CatalogDiagnosticStore.get(runId)!!)
        val storedSite = (0 until stored.getJSONArray("sites").length())
            .map { stored.getJSONArray("sites").getJSONObject(it) }
            .first { it.getString("siteId") == missav.id }
        assertTrue(storedSite.getJSONObject("cloudflareTraceComparison").has("geckoSession"))
        assertTrue(storedSite.getJSONObject("cloudflareTraceSessionProbe").has("runtimeConfigEvidence"))
        assertTrue(storedSite.getJSONObject("cloudflareTraceProbe").has("runtimeConfigEvidence"))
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
                if (site.id == "pigav") {
                    CatalogFetchOutcome.TimedOut("Gecko 搜索请求超时（14 秒）")
                } else {
                    CatalogFetchOutcome.Page(200, url, "<div class='no-results'>No results found</div>")
                }
            }
        )
        val runId = response.getString("diagnosticRunId")
        val report = JSONObject(CatalogDiagnosticStore.get(runId)!!)
        val pigAv = (0 until report.getJSONArray("sites").length())
            .map { report.getJSONArray("sites").getJSONObject(it) }
            .first { it.getString("siteId") == "pigav" }
        val fetch = pigAv.getJSONArray("fetches").getJSONObject(0)

        assertEquals("timeout", fetch.getString("outcome"))
        assertTrue(fetch.getString("message").contains("超时"))
        assertFalse(fetch.getJSONObject("transport").getBoolean("responseReceived"))
        assertEquals("unknown", fetch.getJSONObject("transport").getString("echStatus"))
        assertEquals("failed", pigAv.getString("finalStatus"))
        assertFalse(fetch.getString("outcome").contains("empty"))
    }
}
