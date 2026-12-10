package com.example.javbrowser.ech.browser

import java.net.URLDecoder

internal enum class DetectedMediaKind(val label: String, val supportsDirectDownload: Boolean) {
    Video("Video", true),
    Audio("Audio", true),
    HlsPlaylist("HLS playlist", false),
    DashPlaylist("DASH playlist", false)
}

internal data class DetectedMediaCandidate(
    val url: String,
    val pageUrl: String,
    val pageTitle: String,
    val mimeType: String?,
    val contentDisposition: String?,
    val sizeBytes: Long,
    val source: String,
    val kind: DetectedMediaKind
) {
    val displayName: String
        get() = fileNameFromHeaders(contentDisposition)
            ?: fileNameFromUrl(url)
            ?: pageTitle.takeIf { it.isNotBlank() }
            ?: kind.label
}

internal fun classifyDetectedMedia(
    url: String,
    mimeType: String? = null,
    contentDisposition: String? = null
): DetectedMediaKind? {
    if (!url.startsWith("https://", ignoreCase = true) && !url.startsWith("http://", ignoreCase = true)) {
        return null
    }
    val normalizedMime = mimeType.orEmpty().substringBefore(';').trim().lowercase()
    val path = runCatching { java.net.URI(url).path.orEmpty() }.getOrDefault(url.substringBefore('?').substringBefore('#'))
        .lowercase()
    val headerFileName = fileNameFromHeaders(contentDisposition).orEmpty().lowercase()
    val names = listOf(path.substringAfterLast('/'), headerFileName)
        .map { it.substringBefore('?').substringBefore('#') }
    fun hasExtension(vararg extensions: String): Boolean = names.any { name -> extensions.any(name::endsWith) }

    if (normalizedMime.contains("mpegurl") || normalizedMime == "application/vnd.apple.mpegurl" ||
        hasExtension(".m3u8")) {
        return DetectedMediaKind.HlsPlaylist
    }
    if (normalizedMime == "application/dash+xml" || hasExtension(".mpd")) {
        return DetectedMediaKind.DashPlaylist
    }
    if (hasExtension(".m4s", ".cmfv", ".cmfa", ".ts", ".m2ts") || normalizedMime == "video/mp2t") return null
    if ((normalizedMime.startsWith("video/") && normalizedMime != "video/mp2t") ||
        hasExtension(".mp4", ".m4v", ".mov", ".webm", ".mkv", ".avi", ".3gp", ".wmv", ".flv")) {
        return DetectedMediaKind.Video
    }
    if (normalizedMime.startsWith("audio/") ||
        hasExtension(".mp3", ".m4a", ".aac", ".ogg", ".oga", ".opus", ".wav", ".flac", ".wma")) {
        return DetectedMediaKind.Audio
    }
    return null
}

internal fun mediaCandidateFromPayload(
    url: String,
    pageUrl: String,
    pageTitle: String,
    mimeType: String?,
    contentDisposition: String?,
    sizeBytes: Long,
    source: String
): DetectedMediaCandidate? {
    val kind = classifyDetectedMedia(url, mimeType, contentDisposition) ?: return null
    return DetectedMediaCandidate(
        url = url.trim(),
        pageUrl = pageUrl.trim(),
        pageTitle = pageTitle.trim(),
        mimeType = mimeType?.trim()?.takeIf(String::isNotBlank),
        contentDisposition = contentDisposition?.trim()?.takeIf(String::isNotBlank),
        sizeBytes = sizeBytes.takeIf { it > 0L } ?: -1L,
        source = source.trim().ifBlank { "page" },
        kind = kind
    )
}

internal fun mergeMediaCandidate(
    current: List<DetectedMediaCandidate>,
    candidate: DetectedMediaCandidate,
    maximumItems: Int = 100
): List<DetectedMediaCandidate> {
    val index = current.indexOfFirst { it.url == candidate.url }
    if (index < 0) return (listOf(candidate) + current).take(maximumItems)
    val merged = current.toMutableList()
    val previous = merged[index]
    merged[index] = previous.copy(
        pageUrl = candidate.pageUrl.ifBlank { previous.pageUrl },
        pageTitle = candidate.pageTitle.ifBlank { previous.pageTitle },
        mimeType = candidate.mimeType ?: previous.mimeType,
        contentDisposition = candidate.contentDisposition ?: previous.contentDisposition,
        sizeBytes = candidate.sizeBytes.takeIf { it > 0L } ?: previous.sizeBytes,
        source = if (candidate.source == previous.source) previous.source else "${previous.source}, ${candidate.source}",
        kind = classifyDetectedMedia(candidate.url, candidate.mimeType ?: previous.mimeType, candidate.contentDisposition ?: previous.contentDisposition)
            ?: previous.kind
    )
    return merged
}

private fun fileNameFromHeaders(contentDisposition: String?): String? {
    if (contentDisposition.isNullOrBlank()) return null
    val raw = Regex("""filename\*?=(?:UTF-8''|\")?([^;\"]+)""", RegexOption.IGNORE_CASE)
        .find(contentDisposition)?.groupValues?.getOrNull(1)?.trim()?.trim('"', '\'')
        ?.takeIf { it.isNotBlank() }
        ?: return null
    return runCatching { URLDecoder.decode(raw, "UTF-8") }.getOrDefault(raw)
        .substringAfterLast('/')
        .substringAfterLast('\\')
        .takeIf { it.isNotBlank() }
}

private fun fileNameFromUrl(url: String): String? {
    val path = runCatching { java.net.URI(url).path.orEmpty() }.getOrDefault("")
    val raw = path.substringAfterLast('/').takeIf { it.isNotBlank() } ?: return null
    return runCatching { URLDecoder.decode(raw, "UTF-8") }.getOrDefault(raw)
        .takeIf { it.isNotBlank() }
}
