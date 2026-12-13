(() => {
  "use strict";

  const SESSION_COMMAND_TARGET = "hyper.internal.sessionCommand";
  const NATIVE_APP = "hyperBrowserCatalog";
  const MAX_HTML_CHARS = 2_000_000;
  const MAX_TRACE_TEXT_CHARS = 16 * 1024;
  const MAX_CONNECT_ATTEMPTS = 10;
  const CONNECT_RETRY_DELAYS_MS = [100, 200, 400, 800, 1200, 1600, 2000, 2000, 2000];
  const runtime = globalThis.browser?.runtime;
  if (!runtime?.connectNative) return;

  let port;
  let connectAttempts = 0;
  let reconnectTimer;
  let stopped = false;

  function handleMessage(rawMessage) {
    const message = rawMessage;
    if (message?.target !== SESSION_COMMAND_TARGET ||
        typeof message.requestId !== "string") {
      return;
    }

    if (message.type === "catalog.trace.read") {
      if (location.pathname.replace(/\/+$/, "") !== "/cdn-cgi/trace") return;
      const text = document.body?.innerText ?? document.body?.textContent ?? "";
      port.postMessage({
        target: SESSION_COMMAND_TARGET,
        requestId: message.requestId,
        ok: true,
        data: {
          url: location.href,
          text: text.slice(0, MAX_TRACE_TEXT_CHARS),
          truncated: text.length > MAX_TRACE_TEXT_CHARS,
        },
      });
      return;
    }
    if (message.type !== "catalog.rendered.read") return;

    const fullHtml = document.documentElement?.outerHTML ?? "";
    // Cheap FNV-1a hash so native can skip re-parsing an unchanged DOM
    // on every readiness poll (full Jsoup parse per 500ms x 3 sessions
    // was a visible jank source during unified search).
    let hash = 0x811c9dc5;
    for (let i = 0; i < fullHtml.length; i += 1) {
      hash ^= fullHtml.charCodeAt(i);
      hash = Math.imul(hash, 0x01000193);
    }
    port.postMessage({
      target: SESSION_COMMAND_TARGET,
      requestId: message.requestId,
      ok: true,
      data: {
        url: location.href,
        html: fullHtml.slice(0, MAX_HTML_CHARS),
        truncated: fullHtml.length > MAX_HTML_CHARS,
        htmlHash: (hash >>> 0).toString(16),
        htmlLength: fullHtml.length,
      },
    });
  }

  function scheduleReconnect() {
    if (stopped || reconnectTimer || connectAttempts >= MAX_CONNECT_ATTEMPTS) return;
    const delay = CONNECT_RETRY_DELAYS_MS[Math.min(connectAttempts - 1, CONNECT_RETRY_DELAYS_MS.length - 1)];
    reconnectTimer = setTimeout(() => {
      reconnectTimer = undefined;
      connectNative();
    }, delay);
  }

  function connectNative() {
    if (stopped || port || connectAttempts >= MAX_CONNECT_ATTEMPTS) return;
    connectAttempts += 1;
    let candidate;
    try {
      candidate = runtime.connectNative(NATIVE_APP);
    } catch {
      scheduleReconnect();
      return;
    }
    if (!candidate) {
      scheduleReconnect();
      return;
    }
    port = candidate;
    candidate.onMessage?.addListener((message) => {
      connectAttempts = 0;
      handleMessage(message);
    });
    candidate.onDisconnect?.addListener(() => {
      if (port === candidate) port = undefined;
      scheduleReconnect();
    });
  }

  window.addEventListener("pagehide", () => {
    stopped = true;
    if (reconnectTimer) clearTimeout(reconnectTimer);
    try { port?.disconnect(); } catch { /* session is already closing */ }
    port = undefined;
  }, { once: true });

  connectNative();
})();
