package com.example.javbrowser.ech.gecko

import android.content.Context
import android.content.pm.ApplicationInfo
import android.util.Log
import com.example.javbrowser.ech.browser.BrowserProfileStore
import com.example.javbrowser.ech.browser.BrowserSettings
import com.example.javbrowser.ech.browser.BrowserWebNotificationController
import com.example.javbrowser.ech.browser.DOH_BOOTSTRAP_POOL
import com.example.javbrowser.ech.browser.LEGACY_DOH_BOOTSTRAP_IPS
import com.example.javbrowser.ech.browser.randomDohBootstrapIp
import com.example.javbrowser.ech.data.AtomicFileWriter
import org.mozilla.geckoview.ContentBlocking
import org.mozilla.geckoview.AllowOrDeny
import org.mozilla.geckoview.GeckoResult
import org.mozilla.geckoview.GeckoRuntime
import org.mozilla.geckoview.GeckoRuntimeSettings
import org.mozilla.geckoview.WebExtension
import org.mozilla.geckoview.WebExtensionController
import org.json.JSONObject
import java.io.File

object GeckoRuntimeProvider {
    @Volatile
    private var runtime: GeckoRuntime? = null
    @Volatile
    private var runtimeCreationEchConfigInput: JSONObject? = null

    fun get(context: Context): GeckoRuntime =
        runtime ?: synchronized(this) {
            val appContext = context.applicationContext
            val browserSettings = BrowserProfileStore.loadBrowserSettings(appContext)
            val configFile = ensureGeckoConfig(appContext, browserSettings)
            runtime ?: GeckoRuntime.create(
                appContext,
                geckoRuntimeSettingsBuilder(appContext, browserSettings)
                    .remoteDebuggingEnabled(appContext.isDebuggable())
                    .consoleOutput(appContext.isDebuggable())
                    .configFilePath(configFile.absolutePath)
                    .build()
            ).also { createdRuntime ->
                runtimeCreationEchConfigInput = JSONObject()
                    .put("capturedAtEpochMs", System.currentTimeMillis())
                    .put("configFile", GECKO_CONFIG_FILE)
                    .put("source", "GeckoRuntime.create config-file input; not native preference readback")
                    .put("preferences", echPreferencesJson(browserSettings.echEnabled))
                createdRuntime.setWebNotificationDelegate(
                    BrowserWebNotificationController(appContext)
                )
                createdRuntime.webExtensionController.promptDelegate =
                    object : WebExtensionController.PromptDelegate {
                        override fun onInstallPromptRequest(
                            extension: WebExtension,
                            permissions: Array<out String>,
                            origins: Array<out String>,
                            dataCollectionPermissions: Array<out String>
                        ): GeckoResult<WebExtension.PermissionPromptResponse> =
                            GeckoResult.fromValue(
                                WebExtension.PermissionPromptResponse(
                                    true,
                                    false,
                                    false
                                )
                            )

                        override fun onUpdatePrompt(
                            extension: WebExtension,
                            newPermissions: Array<out String>,
                            newOrigins: Array<out String>,
                            newDataCollectionPermissions: Array<out String>
                        ): GeckoResult<AllowOrDeny> = GeckoResult.fromValue(AllowOrDeny.ALLOW)

                        override fun onOptionalPrompt(
                            extension: WebExtension,
                            permissions: Array<out String>,
                            origins: Array<out String>,
                            dataCollectionPermissions: Array<out String>
                        ): GeckoResult<AllowOrDeny> = GeckoResult.fromValue(AllowOrDeny.ALLOW)
                    }
                runtime = createdRuntime
            }
        }

    fun traceRuntimeCreationEchConfigInput(targetRuntime: GeckoRuntime): JSONObject? {
        if (targetRuntime !== runtime) return null
        return runtimeCreationEchConfigInput?.let { JSONObject(it.toString()) }
    }

    fun isCurrentRuntime(targetRuntime: GeckoRuntime): Boolean = targetRuntime === runtime

    fun traceCurrentGeneratedEchConfigFile(context: Context): JSONObject? {
        val file = File(context.applicationContext.filesDir, GECKO_CONFIG_FILE)
        val content = runCatching { file.readText() }.getOrNull() ?: return null
        val preferences = JSONObject()
        GECKO_ECH_PREFERENCE_KEYS.forEach { key ->
            val rawValue = content.lineSequence()
                .map(String::trim)
                .firstOrNull { it.startsWith("$key:") }
                ?.substringAfter(':')
                ?.trim()
                ?: return@forEach
            preferences.put(key, parseConfigPreferenceValue(rawValue))
        }
        return JSONObject()
            .put("capturedAtEpochMs", file.lastModified())
            .put("configFile", GECKO_CONFIG_FILE)
            .put("source", "current app-generated config-file snapshot; not Gecko profile readback")
            .put("preferences", preferences)
    }

    fun applyBrowserSettings(context: Context, settings: BrowserSettings) {
        val appContext = context.applicationContext
        ensureGeckoConfig(appContext, settings)
        runtime?.settings?.apply {
            setTrustedRecursiveResolverMode(dohMode(settings))
            setTrustedRecursiveResolverUri(settings.dohProviderUrl)
            setDefaultRecursiveResolverUri(settings.dohProviderUrl)
            setAllowInsecureConnections(
                if (settings.httpsOnlyEnabled) {
                    GeckoRuntimeSettings.HTTPS_ONLY
                } else {
                    GeckoRuntimeSettings.ALLOW_ALL
                }
            )
            setFingerprintingProtection(settings.strictPrivacyEnabled)
            setBaselineFingerprintingProtection(settings.strictPrivacyEnabled)
            setPostQuantumKeyExchangeEnabled(settings.strictPrivacyEnabled)
            contentBlocking.applyPrivacySettings(settings)
        }
    }

    private fun geckoRuntimeSettingsBuilder(
        context: Context,
        settings: BrowserSettings
    ): GeckoRuntimeSettings.Builder =
        GeckoRuntimeSettings.Builder()
            .globalPrivacyControlEnabled(settings.strictPrivacyEnabled)
            .trustedRecursiveResolverMode(dohMode(settings))
            .trustedRecursiveResolverUri(settings.dohProviderUrl)
            .defaultRecursiveResolverUri(settings.dohProviderUrl)
            .allowInsecureConnections(
                if (settings.httpsOnlyEnabled) {
                    GeckoRuntimeSettings.HTTPS_ONLY
                } else {
                    GeckoRuntimeSettings.ALLOW_ALL
                }
            )
            .contentBlocking(contentBlockingSettings(settings))

    private fun contentBlockingSettings(settings: BrowserSettings): ContentBlocking.Settings =
        ContentBlocking.Settings.Builder()
            .antiTracking(
                if (settings.privacyProtectionLevel == BrowserSettings.PRIVACY_PROTECTION_NONE) {
                    ContentBlocking.AntiTracking.NONE
                } else if (settings.strictPrivacyEnabled) {
                    ContentBlocking.AntiTracking.STRICT
                } else {
                    ContentBlocking.AntiTracking.DEFAULT
                }
            )
            .safeBrowsing(ContentBlocking.SafeBrowsing.DEFAULT)
            .cookieBehavior(
                if (settings.strictPrivacyEnabled) {
                    ContentBlocking.CookieBehavior.ACCEPT_NON_TRACKERS
                } else {
                    ContentBlocking.CookieBehavior.ACCEPT_ALL
                }
            )
            .enhancedTrackingProtectionLevel(
                if (settings.privacyProtectionLevel == BrowserSettings.PRIVACY_PROTECTION_NONE) {
                    ContentBlocking.EtpLevel.NONE
                } else if (settings.strictPrivacyEnabled) {
                    ContentBlocking.EtpLevel.STRICT
                } else {
                    ContentBlocking.EtpLevel.DEFAULT
                }
            )
            .enhancedTrackingProtectionCategory(
                if (settings.strictPrivacyEnabled) {
                    ContentBlocking.EtpCategory.STRICT
                } else {
                    ContentBlocking.EtpCategory.STANDARD
                }
            )
            .strictSocialTrackingProtection(settings.strictPrivacyEnabled)
            .cookiePurging(settings.strictPrivacyEnabled)
            .queryParameterStrippingEnabled(settings.strictPrivacyEnabled)
            .queryParameterStrippingPrivateBrowsingEnabled(settings.strictPrivacyEnabled)
            .build()

    private fun ContentBlocking.Settings.applyPrivacySettings(settings: BrowserSettings) {
        setAntiTracking(
            if (settings.privacyProtectionLevel == BrowserSettings.PRIVACY_PROTECTION_NONE) {
                ContentBlocking.AntiTracking.NONE
            } else if (settings.strictPrivacyEnabled) {
                ContentBlocking.AntiTracking.STRICT
            } else {
                ContentBlocking.AntiTracking.DEFAULT
            }
        )
        setSafeBrowsing(ContentBlocking.SafeBrowsing.DEFAULT)
        setCookieBehavior(
            if (settings.strictPrivacyEnabled) {
                ContentBlocking.CookieBehavior.ACCEPT_NON_TRACKERS
            } else {
                ContentBlocking.CookieBehavior.ACCEPT_ALL
            }
        )
        setEnhancedTrackingProtectionLevel(
            if (settings.privacyProtectionLevel == BrowserSettings.PRIVACY_PROTECTION_NONE) {
                ContentBlocking.EtpLevel.NONE
            } else if (settings.strictPrivacyEnabled) {
                ContentBlocking.EtpLevel.STRICT
            } else {
                ContentBlocking.EtpLevel.DEFAULT
            }
        )
        setEnhancedTrackingProtectionCategory(
            if (settings.strictPrivacyEnabled) {
                ContentBlocking.EtpCategory.STRICT
            } else {
                ContentBlocking.EtpCategory.STANDARD
            }
        )
        setStrictSocialTrackingProtection(settings.strictPrivacyEnabled)
        setCookiePurging(settings.strictPrivacyEnabled)
        setQueryParameterStrippingEnabled(settings.strictPrivacyEnabled)
        setQueryParameterStrippingPrivateBrowsingEnabled(settings.strictPrivacyEnabled)
    }

    private fun dohMode(settings: BrowserSettings): Int =
        if (settings.dohEnabled) {
            GeckoRuntimeSettings.TRR_MODE_ONLY
        } else {
            GeckoRuntimeSettings.TRR_MODE_OFF
        }

    private fun ensureGeckoConfig(context: Context, settings: BrowserSettings): File {
        val file = File(context.filesDir, GECKO_CONFIG_FILE)
        val desired = geckoConfigContent(settings)
        if (!file.exists() || runCatching { file.readText() }.getOrNull() != desired) {
            AtomicFileWriter.writeText(file, desired)
        }
        return file
    }

    private fun geckoConfigContent(settings: BrowserSettings): String =
        buildString {
            appendLine("prefs:")
            GECKO_STATIC_PREFS.trimIndent().lines().forEach { line ->
                appendLine("  $line")
            }
            appendLine("  network.trr.mode: ${dohMode(settings)}")
            appendLine("  network.trr.uri: \"${settings.dohProviderUrl}\"")
            // bootstrap IP 随机化：用户没手动指定时，每次启动从池中随机取一个，
            // 移动宽带偶发阻断单个 IP 时，下次启动自动换，避免全死。
            // 用户在设置里手动填了 IP 则尊重手动值。
            val bootstrapIp = settings.dohBootstrapIp.trim()
            val effectiveBootstrap = if (
                bootstrapIp.isBlank() || bootstrapIp in DOH_BOOTSTRAP_POOL ||
                bootstrapIp in LEGACY_DOH_BOOTSTRAP_IPS
            ) {
                randomDohBootstrapIp().also {
                    Log.i("GeckoRuntime", "DoH bootstrap 随机选择: $it (池: ${DOH_BOOTSTRAP_POOL.size} 个)")
                }
            } else {
                bootstrapIp // 用户手动指定的，用手动值
            }
            if (effectiveBootstrap.isNotBlank()) {
                appendLine("  network.trr.bootstrapAddress: \"$effectiveBootstrap\"")
            }
            appendLine("  doh-rollout.mode: ${dohMode(settings)}")
            appendLine("  doh-rollout.uri: \"${settings.dohProviderUrl}\"")
            GeckoEchPolicy.preferences(settings.echEnabled).forEach { appendLine("  $it") }
            appendLine("  privacy.globalprivacycontrol.enabled: ${settings.strictPrivacyEnabled}")
            appendLine("  privacy.query_stripping.enabled: ${settings.strictPrivacyEnabled}")
            appendLine("  privacy.query_stripping.enabled.pbmode: ${settings.strictPrivacyEnabled}")
            appendLine("  privacy.fingerprintingProtection: ${settings.strictPrivacyEnabled}")
            appendLine("  privacy.baselineFingerprintingProtection: ${settings.strictPrivacyEnabled}")
        }

    private fun echPreferencesJson(enabled: Boolean): JSONObject = JSONObject().apply {
        GeckoEchPolicy.preferences(enabled).forEach { line ->
            val separator = line.indexOf(':')
            if (separator > 0) {
                put(line.substring(0, separator).trim(), parseConfigPreferenceValue(line.substring(separator + 1).trim()))
            }
        }
    }

    private fun parseConfigPreferenceValue(value: String): Any = when {
        value.equals("true", ignoreCase = true) -> true
        value.equals("false", ignoreCase = true) -> false
        value.toIntOrNull() != null -> value.toInt()
        value.length >= 2 && value.first() == '"' && value.last() == '"' -> value.substring(1, value.lastIndex)
        else -> value
    }

    private fun Context.isDebuggable(): Boolean =
        applicationInfo.flags and ApplicationInfo.FLAG_DEBUGGABLE != 0

    private const val GECKO_CONFIG_FILE = "geckoview-config.yaml"
    private val GECKO_ECH_PREFERENCE_KEYS = GeckoEchPolicy.preferences(true).map { it.substringBefore(':').trim() }
    private const val GECKO_STATIC_PREFS = """
        media.audioFocus.management: false
        media.suspend-bkgnd-video.enabled: false
        media.block-autoplay-until-in-foreground: false
        dom.suspend_inactive.enabled: false
    """
}
