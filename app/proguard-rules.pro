# ECH (Conscrypt) — MANDATORY even though the debug build does not
# minify today. Conscrypt reaches
# ConscryptEch$PolicyTrustManager.getNetworkSecurityPolicy() and the
# hostname-aware checkServerTrusted overload by reflection; if R8
# strips or renames them, setEchConfigList silently becomes a no-op
# (no error, no ECH extension on the wire) and the app would believe
# ECH works while it does not. Han1meViewer clean-ech lesson,
# 2026-10-05.
-keep class org.conscrypt.** { *; }
-keep class com.example.javbrowser.ech.catalog.ConscryptEch { *; }
-keep class com.example.javbrowser.ech.catalog.ConscryptEch$PolicyTrustManager { *; }
-keep class com.example.javbrowser.ech.catalog.ConscryptEch$EchSocketFactory { *; }
