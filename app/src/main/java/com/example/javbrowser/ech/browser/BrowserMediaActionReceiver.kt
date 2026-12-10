package com.example.javbrowser.ech.browser

import android.app.PendingIntent
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent

class BrowserMediaActionReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        BrowserMediaNotificationController.get(context).handleAction(
            intent.action,
            intent.getStringExtra(EXTRA_OWNER_KEY)
        )
    }

    companion object {
        const val EXTRA_OWNER_KEY = "com.example.javbrowser.ech.media.OWNER_KEY"

        const val ACTION_PLAY = "com.example.javbrowser.ech.media.PLAY"
        const val ACTION_PAUSE = "com.example.javbrowser.ech.media.PAUSE"
        const val ACTION_STOP = "com.example.javbrowser.ech.media.STOP"
        const val ACTION_SEEK_FORWARD = "com.example.javbrowser.ech.media.SEEK_FORWARD"
        const val ACTION_SEEK_BACKWARD = "com.example.javbrowser.ech.media.SEEK_BACKWARD"
        const val ACTION_NEXT = "com.example.javbrowser.ech.media.NEXT"
        const val ACTION_PREVIOUS = "com.example.javbrowser.ech.media.PREVIOUS"

        fun pendingIntent(
            context: Context,
            action: String,
            ownerKey: String,
            requestCode: Int
        ): PendingIntent =
            PendingIntent.getBroadcast(
                context.applicationContext,
                requestCode,
                Intent(context.applicationContext, BrowserMediaActionReceiver::class.java)
                    .setAction(action)
                    .putExtra(EXTRA_OWNER_KEY, ownerKey),
                PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
            )
    }
}
