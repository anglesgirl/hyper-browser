package com.example.javbrowser.ech.catalog

import android.util.Log
import org.conscrypt.Conscrypt
import org.conscrypt.DomainEncryptionMode
import org.conscrypt.NetworkSecurityPolicy
import org.conscrypt.metrics.CertificateTransparencyVerificationReason
import java.net.InetAddress
import java.net.Socket
import java.security.KeyStore
import java.security.SecureRandom
import java.security.cert.X509Certificate
import javax.net.ssl.SSLContext
import javax.net.ssl.SSLSocket
import javax.net.ssl.SSLSocketFactory
import javax.net.ssl.TrustManagerFactory
import javax.net.ssl.X509TrustManager

/**
 * Conscrypt ECH wiring for OkHttp, adapted from the proven web-to-app
 * ConscryptEchForwarder (same provider install, same PolicyTrustManager
 * pattern, same socket-factory hook).
 *
 * How it works (aligned 2026-12-13 with Han1meViewer's device-proven
 * stack after vc951473/vc951539 static handshakes NPE'd on every site):
 *  - Conscrypt is NOT installed as a global security provider. The
 *    SSLContext is created from a standalone provider instance
 *    (SSLContext.getInstance("TLSv1.3", provider)), exactly like
 *    Han1meViewer. Inserting Conscrypt at provider #1 (the previous
 *    shape) changed TrustManagerFactory resolution process-wide and
 *    was one of the diffs against the proven stack.
 *  - Conscrypt reads the [NetworkSecurityPolicy] reflectively, through
 *    [PolicyTrustManager.getNetworkSecurityPolicy], once per host during
 *    the handshake. The policy answers REQUIRED when [EchDoh] has an
 *    ECHConfigList for the host, DISABLED otherwise.
 *  - [EchSocketFactory] is the only createSocket overload OkHttp uses for
 *    HTTPS (Socket, host, port, autoClose). Before OkHttp starts the
 *    handshake it calls [Conscrypt.setEchConfigList] on the fresh
 *    socket (no setHostname, matching Han1meViewer).
 *
 * PROGUARD WARNING: [PolicyTrustManager.getNetworkSecurityPolicy] is
 * reached by Conscrypt via reflection. If R8 strips or renames it,
 * setEchConfigList becomes a silent no-op (no error, no ECH extension on
 * the wire). proguard-rules.pro keeps org.conscrypt.** and this whole
 * object for exactly that reason. The upstream release build does not
 * minify today, but the keeps are mandatory the day it does.
 */
object ConscryptEch {

    private const val TAG = "ConscryptEch"

    private val providerLock = Any()

    @Volatile
    private var providerInstance: java.security.Provider? = null

    @Volatile
    private var providerInstalled: Boolean? = null

    @Volatile
    private var platformTrustManager: X509TrustManager? = null

    /**
     * Creates the standalone Conscrypt provider instance (never
     * installed globally). Idempotent; returns true when available.
     * Callers that cannot run ECH (provider missing) must fail closed,
     * never fall back to a plaintext OkHttp path for an ECH-configured
     * host.
     */
    fun ensureProvider(): Boolean {
        providerInstalled?.let { return it }
        synchronized(providerLock) {
            providerInstalled?.let { return it }
            val ok = try {
                if (providerInstance == null) providerInstance = Conscrypt.newProvider()
                providerInstance != null
            } catch (e: Exception) {
                Log.w(TAG, "Conscrypt provider creation failed: ${e.message}")
                false
            }
            providerInstalled = ok
            return ok
        }
    }

    private fun provider(): java.security.Provider {
        if (!ensureProvider()) throw IllegalStateException("Conscrypt provider unavailable")
        return providerInstance ?: throw IllegalStateException("Conscrypt provider unavailable")
    }

    /**
     * The delegate must be Android's platform trust manager, never
     * Conscrypt's own. The previous shape inserted Conscrypt at
     * provider #1, so a plain TrustManagerFactory.getInstance(default)
     * afterwards returned Conscrypt's TrustManagerImpl; its hostname-aware
     * checkServerTrusted then dereferences a null
     * x509TrustManagerExtension on device (vc951473: every static fetch
     * died with that NPE before ECH could be offered). Han1meViewer's
     * proven stack never installs Conscrypt globally and therefore
     * always delegates to the platform manager. Resolve explicitly from
     * a non-Conscrypt provider and cache it.
     */
    fun systemTrustManager(): X509TrustManager {
        platformTrustManager?.let { return it }
        synchronized(providerLock) {
            platformTrustManager?.let { return it }
            val algorithm = TrustManagerFactory.getDefaultAlgorithm()
            val providers = java.security.Security.getProviders()
                .filter { !it.name.equals("Conscrypt", ignoreCase = true) }
            for (provider in providers) {
                val manager = runCatching {
                    val factory = TrustManagerFactory.getInstance(algorithm, provider)
                    factory.init(null as KeyStore?)
                    factory.trustManagers.filterIsInstance<X509TrustManager>().firstOrNull()
                }.getOrNull()
                if (manager != null) {
                    platformTrustManager = manager
                    return manager
                }
            }
            val factory = TrustManagerFactory.getInstance(algorithm)
            factory.init(null as KeyStore?)
            return factory.trustManagers.filterIsInstance<X509TrustManager>().first()
                .also { platformTrustManager = it }
        }
    }

    internal fun isPlatformTrustManager(manager: X509TrustManager): Boolean =
        !manager.javaClass.name.startsWith("org.conscrypt.")

    /**
     * Delegating trust manager whose [getNetworkSecurityPolicy] Conscrypt
     * reflects on during the handshake. Do NOT rename this method or the
     * class: Conscrypt finds it by name, and R8 will happily strip it.
     *
     * Deliberately NO 3-arg hostname-aware checkServerTrusted overload:
     * Han1meViewer's PolicyTrustManager (device-proven ECH accepted,
     * same Conscrypt 2.7.0, same phone/Android) exposes only the 2-arg
     * check plus getNetworkSecurityPolicy. The previous hyper-browser
     * shape added a reflective 3-arg delegate call; aligning to the
     * proven shape removes that variable from the handshake. OkHttp
     * still verifies the hostname after the handshake.
     */
    class PolicyTrustManager(
        private val delegate: X509TrustManager,
        private val configForHost: (String) -> ByteArray?,
    ) : X509TrustManager {

        // Hostname parameters MUST stay nullable (Han1meViewer proven
        // shape): Conscrypt calls these policy methods with a null
        // hostname during the handshake, and Kotlin's Intrinsics null
        // check on a non-null String parameter then throws NPE inside
        // the handshake — vc951539: config offered (71B), every static
        // site died with NullPointerException before ECH acceptance.
        private val policy = object : NetworkSecurityPolicy {
            override fun isCertificateTransparencyVerificationRequired(hostname: String?): Boolean = false

            override fun getCertificateTransparencyVerificationReason(
                hostname: String?,
            ): CertificateTransparencyVerificationReason =
                CertificateTransparencyVerificationReason.UNKNOWN

            override fun getDomainEncryptionMode(hostname: String?): DomainEncryptionMode =
                when {
                    hostname == null -> DomainEncryptionMode.DISABLED
                    configForHost(hostname) != null -> DomainEncryptionMode.REQUIRED
                    else -> DomainEncryptionMode.DISABLED
                }
        }

        fun getNetworkSecurityPolicy(): NetworkSecurityPolicy = policy

        override fun checkClientTrusted(chain: Array<out X509Certificate>?, authType: String?) {
            delegate.checkClientTrusted(chain, authType)
        }

        override fun checkServerTrusted(chain: Array<out X509Certificate>?, authType: String?) {
            delegate.checkServerTrusted(chain, authType)
        }

        override fun getAcceptedIssuers(): Array<X509Certificate> = delegate.acceptedIssuers
    }

    /**
     * Wraps the Conscrypt socket factory. Only the (Socket, host, port,
     * autoClose) overload injects ECH — it is the one OkHttp uses for
     * HTTPS; the other overloads have no reliable hostname for the
     * ECHConfigList lookup and delegate plain.
     */
    class EchSocketFactory(
        private val delegate: SSLSocketFactory,
        private val configForHost: (String) -> ByteArray?,
    ) : SSLSocketFactory() {

        override fun getDefaultCipherSuites(): Array<String> = delegate.defaultCipherSuites

        override fun getSupportedCipherSuites(): Array<String> = delegate.supportedCipherSuites

        override fun createSocket(s: Socket, host: String, port: Int, autoClose: Boolean): Socket {
            val socket = delegate.createSocket(s, host, port, autoClose)
            return maybeEch(socket, host)
        }

        override fun createSocket(host: String, port: Int): Socket = delegate.createSocket(host, port)

        override fun createSocket(host: String, port: Int, localHost: InetAddress, localPort: Int): Socket =
            delegate.createSocket(host, port, localHost, localPort)

        override fun createSocket(host: InetAddress, port: Int): Socket = delegate.createSocket(host, port)

        override fun createSocket(address: InetAddress, port: Int, localAddress: InetAddress, localPort: Int): Socket =
            delegate.createSocket(address, port, localAddress, localPort)

        override fun createSocket(): Socket = delegate.createSocket()

        private fun maybeEch(socket: Socket, host: String): Socket {
            if (socket is SSLSocket) {
                try {
                    // No Conscrypt.setHostname: Han1meViewer's proven
                    // factory only injects the ECHConfigList; OkHttp
                    // sets SNI/hostname on the socket before handshake.
                    val config = configForHost(host)
                    if (config != null) {
                        Conscrypt.setEchConfigList(socket, config)
                        Log.d(TAG, "ECH configured for $host (${config.size}B)")
                    }
                } catch (e: Exception) {
                    Log.w(TAG, "ECH setup failed for $host: ${e.message}")
                }
            }
            return socket
        }
    }

    /**
     * The (socket factory, trust manager) pair OkHttp's
     * sslSocketFactory(factory, trustManager) needs. By default the
     * policy and the socket factory both resolve the ECH config
     * through [EchDoh], so a host that published a config gets
     * REQUIRED + the config bytes, and a host that did not gets
     * DISABLED + plain TLS 1.3. Callers may inject a fixed config
     * provider instead (the shared-ECH rescue client injects the
     * official shared config for every host).
     *
     * "TLSv1.3" from the standalone provider instance, SecureRandom
     * passed explicitly — Han1meViewer's exact construction. Static
     * catalog search is ECH-only/fail-closed, so TLS 1.2-only hosts
     * are out of scope here (rendered path covers them).
     */
    fun newSslPair(configForHost: (String) -> ByteArray? = { host -> EchDoh.configFor(host) }): Pair<SSLSocketFactory, X509TrustManager> {
        val trustManager = PolicyTrustManager(systemTrustManager(), configForHost)
        val context = SSLContext.getInstance("TLSv1.3", provider())
        context.init(null, arrayOf(trustManager), SecureRandom())
        return EchSocketFactory(context.socketFactory, configForHost) to trustManager
    }
}
