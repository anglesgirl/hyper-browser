package com.example.javbrowser.ech

import android.app.Application
import com.example.javbrowser.ech.browser.BrowserProfileStore
import com.example.javbrowser.ech.browser.DownloadStore
import com.example.javbrowser.ech.extensions.ExtensionRepository
import com.example.javbrowser.ech.webapp.WebAppRepository

class HyperBrowserApp : Application() {
    val profileStore: BrowserProfileStore by lazy { BrowserProfileStore(this) }
    val downloads: DownloadStore by lazy { DownloadStore(this) }
    val webApps: WebAppRepository by lazy { WebAppRepository(this) }
    val extensions: ExtensionRepository by lazy { ExtensionRepository(this) }
}
