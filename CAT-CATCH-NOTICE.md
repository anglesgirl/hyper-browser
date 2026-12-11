# Cat Catch third-party notice

This browser bundles the Firefox WebExtension build of **Cat Catch (猫抓) 2.7.4** by 笨猫猫 / xifangczy.

- Upstream project: https://github.com/xifangczy/cat-catch
- Bundled source revision: `33b21ba98995d01602cd289f082754fa00ccf042`
- License: GNU General Public License v3.0 only (GPL-3.0-only); see `internal-pages/public/cat-catch/LICENSE`.
- Firefox manifest: upstream `manifest.firefox.json`, copied as `manifest.json` for GeckoView's built-in-extension asset loader. Both bundled manifest copies use the Manifest V3 command key `_execute_action` instead of the obsolete `_execute_browser_action`; other Cat Catch source files are unchanged.

The bundled extension is a separate WebExtension component. Its corresponding source is included under `internal-pages/public/cat-catch/`. The Android app's existing source-code license does not replace Cat Catch's license. If distributing the combined APK, provide the corresponding source and GPL-3.0-only license notices with it.
