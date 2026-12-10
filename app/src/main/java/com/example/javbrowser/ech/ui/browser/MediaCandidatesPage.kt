package com.example.javbrowser.ech.ui.browser

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.javbrowser.ech.R
import com.example.javbrowser.ech.browser.DetectedMediaCandidate
import com.example.javbrowser.ech.browser.DetectedMediaKind

private val MediaBackground = Color(0xFF121212)
private val MediaCardBackground = Color(0xFF1F1F1F)
private val MediaPurple = Color(0xFFBB86FC)
private val MediaSecondary = Color(0xFFBDB5C7)

@Composable
internal fun MediaCandidatesPage(
    candidates: List<DetectedMediaCandidate>,
    onBack: () -> Unit,
    onCopy: (DetectedMediaCandidate) -> Unit,
    onDownload: (DetectedMediaCandidate) -> Unit,
    onClear: () -> Unit
) {
    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(MediaBackground)
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(start = 12.dp, end = 12.dp, top = 8.dp, bottom = 4.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            TextButton(onClick = onBack) { Text("‹  ${stringResource(R.string.menu_back)}", color = MediaPurple) }
            Column(modifier = Modifier.weight(1f)) {
                Text(stringResource(R.string.media_detected_title), color = Color.White, fontSize = 19.sp, fontWeight = FontWeight.Bold)
                Text(stringResource(R.string.media_detected_count, candidates.size), color = MediaSecondary, fontSize = 12.sp)
            }
            if (candidates.isNotEmpty()) {
                TextButton(onClick = onClear) { Text(stringResource(R.string.media_detected_clear), color = MediaSecondary) }
            }
        }

        if (candidates.any { !it.kind.supportsDirectDownload }) {
            Text(
                text = stringResource(R.string.media_playlist_note),
                modifier = Modifier.padding(horizontal = 16.dp, vertical = 4.dp),
                color = MediaSecondary,
                fontSize = 12.sp,
                lineHeight = 17.sp
            )
        }

        if (candidates.isEmpty()) {
            Box(modifier = Modifier.fillMaxSize().padding(24.dp), contentAlignment = Alignment.Center) {
                Column(horizontalAlignment = Alignment.CenterHorizontally) {
                    Text("▶", color = MediaPurple, fontSize = 34.sp)
                    Spacer(Modifier.size(12.dp))
                    Text(stringResource(R.string.media_detected_empty_title), color = Color.White, fontWeight = FontWeight.SemiBold)
                    Spacer(Modifier.size(6.dp))
                    Text(
                        stringResource(R.string.media_detected_empty_body),
                        color = MediaSecondary,
                        fontSize = 13.sp,
                        lineHeight = 18.sp
                    )
                }
            }
        } else {
            LazyColumn(
                modifier = Modifier.fillMaxSize(),
                contentPadding = PaddingValues(start = 12.dp, top = 8.dp, end = 12.dp, bottom = 20.dp),
                verticalArrangement = Arrangement.spacedBy(9.dp)
            ) {
                items(candidates, key = { it.url }) { candidate ->
                    Card(
                        modifier = Modifier.fillMaxWidth(),
                        shape = RoundedCornerShape(16.dp),
                        colors = CardDefaults.cardColors(containerColor = MediaCardBackground)
                    ) {
                        Column(modifier = Modifier.padding(14.dp)) {
                            Text(
                                candidate.displayName,
                                color = Color.White,
                                fontSize = 14.sp,
                                fontWeight = FontWeight.SemiBold,
                                maxLines = 2,
                                overflow = TextOverflow.Ellipsis
                            )
                            Spacer(Modifier.height(5.dp))
                            Text(
                                text = listOfNotNull(kindLabel(candidate.kind), candidate.mimeType?.takeIf { it.isNotBlank() }, candidate.sizeBytes.takeIf { it > 0L }?.let(::formatMediaSize))
                                    .joinToString(" · "),
                                color = MediaPurple,
                                fontSize = 11.sp,
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis
                            )
                            Spacer(Modifier.height(4.dp))
                            Text(
                                text = candidate.url,
                                color = MediaSecondary,
                                fontSize = 11.sp,
                                lineHeight = 15.sp,
                                maxLines = 2,
                                overflow = TextOverflow.Ellipsis
                            )
                            Row(
                                modifier = Modifier.fillMaxWidth().padding(top = 5.dp),
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.End
                            ) {
                                TextButton(onClick = { onCopy(candidate) }) {
                                    Text(stringResource(R.string.media_detected_copy_url), color = MediaPurple)
                                }
                                if (candidate.kind.supportsDirectDownload) {
                                    TextButton(onClick = { onDownload(candidate) }) {
                                        Text(stringResource(R.string.media_detected_download), color = MediaPurple)
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}

@Composable
private fun kindLabel(kind: DetectedMediaKind): String = when (kind) {
    DetectedMediaKind.Video -> stringResource(R.string.media_kind_video)
    DetectedMediaKind.Audio -> stringResource(R.string.media_kind_audio)
    DetectedMediaKind.HlsPlaylist -> stringResource(R.string.media_kind_hls)
    DetectedMediaKind.DashPlaylist -> stringResource(R.string.media_kind_dash)
}

private fun formatMediaSize(bytes: Long): String = when {
    bytes >= 1_000_000_000L -> "%.1f GB".format(bytes / 1_000_000_000.0)
    bytes >= 1_000_000L -> "%.1f MB".format(bytes / 1_000_000.0)
    bytes >= 1_000L -> "%.0f KB".format(bytes / 1_000.0)
    else -> "$bytes B"
}
