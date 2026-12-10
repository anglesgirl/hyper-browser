package com.dadigua.hyperbrowser.browser

import com.example.javbrowser.ech.browser.DetectedMediaKind
import com.example.javbrowser.ech.browser.classifyDetectedMedia
import com.example.javbrowser.ech.browser.mediaCandidateFromPayload
import com.example.javbrowser.ech.browser.mergeMediaCandidate
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test

class MediaCandidateTest {
    @Test
    fun classifiesDirectVideoAndAudioFiles() {
        assertEquals(DetectedMediaKind.Video, classifyDetectedMedia("https://cdn.example/video.mp4?token=x"))
        assertEquals(DetectedMediaKind.Video, classifyDetectedMedia("https://cdn.example/play", "video/webm; codecs=vp9"))
        assertEquals(DetectedMediaKind.Audio, classifyDetectedMedia("https://cdn.example/audio", "audio/mpeg"))
    }

    @Test
    fun classifiesPlaylistManifestsSeparatelyFromMediaSegments() {
        assertEquals(DetectedMediaKind.HlsPlaylist, classifyDetectedMedia("https://cdn.example/index.m3u8"))
        assertEquals(DetectedMediaKind.HlsPlaylist, classifyDetectedMedia("https://cdn.example/playlist", "application/vnd.apple.mpegurl"))
        assertEquals(DetectedMediaKind.DashPlaylist, classifyDetectedMedia("https://cdn.example/manifest.mpd"))
        assertNull(classifyDetectedMedia("https://cdn.example/segment.m4s", "video/mp4"))
        assertNull(classifyDetectedMedia("https://cdn.example/segment.ts", "video/mp2t"))
        assertNull(classifyDetectedMedia("https://cdn.example/segment.m2ts", "video/mp2t"))
        assertNull(classifyDetectedMedia("https://cdn.example/chunk.cmfv", "video/mp4"))
    }

    @Test
    fun ignoresNonMediaAndNonHttpSources() {
        assertNull(classifyDetectedMedia("https://example.com/page", "text/html"))
        assertNull(classifyDetectedMedia("blob:https://example.com/id", "video/mp4"))
        assertNull(classifyDetectedMedia("https://example.com/thumbnail.mp4_preview.webp"))
    }

    @Test
    fun duplicateCandidatesMergeResponseMetadataAndStayUnique() {
        val pageCandidate = requireNotNull(mediaCandidateFromPayload(
            url = "https://cdn.example/movie.mp4",
            pageUrl = "https://site.example/watch",
            pageTitle = "Watch",
            mimeType = null,
            contentDisposition = null,
            sizeBytes = -1,
            source = "element"
        ))
        val responseCandidate = requireNotNull(mediaCandidateFromPayload(
            url = pageCandidate.url,
            pageUrl = pageCandidate.pageUrl,
            pageTitle = pageCandidate.pageTitle,
            mimeType = "video/mp4",
            contentDisposition = "attachment; filename=movie.mp4",
            sizeBytes = 2_000_000,
            source = "response"
        ))
        val merged = mergeMediaCandidate(listOf(pageCandidate), responseCandidate)
        assertEquals(1, merged.size)
        assertEquals("video/mp4", merged.single().mimeType)
        assertEquals(2_000_000L, merged.single().sizeBytes)
        assertTrue(merged.single().source.contains("element, response"))
    }
}
