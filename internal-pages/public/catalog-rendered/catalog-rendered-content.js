(() => {
  "use strict";

  const SESSION_COMMAND_TARGET = "hyper.internal.sessionCommand";
  const NATIVE_APP = "hyperBrowserCatalog";
  const MAX_HTML_CHARS = 2_000_000;
  const runtime = globalThis.browser?.runtime;
  if (!runtime?.connectNative) return;

  let port;
  try {
    port = runtime.connectNative(NATIVE_APP);
  } catch {
    return;
  }
  if (!port) return;

  port.onMessage?.addListener((rawMessage) => {
    const message = rawMessage;
    if (message?.target !== SESSION_COMMAND_TARGET ||
        typeof message.requestId !== "string" ||
        message.type !== "catalog.rendered.read") {
      return;
    }

    const fullHtml = document.documentElement?.outerHTML ?? "";
    port.postMessage({
      target: SESSION_COMMAND_TARGET,
      requestId: message.requestId,
      ok: true,
      data: {
        url: location.href,
        html: fullHtml.slice(0, MAX_HTML_CHARS),
        truncated: fullHtml.length > MAX_HTML_CHARS,
      },
    });
  });
})();
