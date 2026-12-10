(() => {
  const NATIVE_APP = "hyperBrowser";
  const BACKGROUND_TARGET = "hyper.media.sniffer";
  const sent = new Map();

  function mediaKind(url, mimeType = "", contentDisposition = "") {
    const value = `${url} ${contentDisposition}`.toLowerCase();
    const mime = mimeType.toLowerCase().split(";")[0].trim();
    if (mime.includes("mpegurl") || /\.m3u8(?:[?#]|$)/i.test(value)) return "hls";
    if (mime === "application/dash+xml" || /\.mpd(?:[?#]|$)/i.test(value)) return "dash";
    if (mime === "video/mp2t" || /\.(m4s|cmfv|cmfa|ts|m2ts)(?:[?#]|$)/i.test(value)) return "";
    if (mime.startsWith("video/") || /\.(mp4|m4v|mov|webm|mkv|avi|3gp|wmv|flv)(?:[?#]|$)/i.test(value)) return "video";
    if (mime.startsWith("audio/") || /\.(mp3|m4a|aac|ogg|oga|opus|wav|flac|wma)(?:[?#]|$)/i.test(value)) return "audio";
    return "";
  }

  function emit(rawUrl, details = {}) {
    if (typeof rawUrl !== "string" || !rawUrl.trim()) return;
    let url;
    try { url = new URL(rawUrl, location.href).href; } catch { return; }
    if (!/^https?:\/\//i.test(url)) return;
    const mimeType = typeof details.mimeType === "string" ? details.mimeType : "";
    const contentDisposition = typeof details.contentDisposition === "string" ? details.contentDisposition : "";
    if (!mediaKind(url, mimeType, contentDisposition)) return;

    const key = url;
    const score = (mimeType ? 2 : 0) + (contentDisposition ? 1 : 0);
    const previous = sent.get(key);
    const now = Date.now();
    if (previous && now - previous.at < 5000 && score <= previous.score) return;
    sent.set(key, { at: now, score });
    if (sent.size > 500) sent.delete(sent.keys().next().value);

    browser.runtime.sendNativeMessage(NATIVE_APP, {
      type: "media.detected",
      payload: {
        url,
        pageUrl: location.href,
        pageTitle: document.title || "",
        mimeType,
        contentDisposition,
        sizeBytes: Number(details.sizeBytes) || -1,
        source: typeof details.source === "string" ? details.source : "page"
      }
    }).catch(() => undefined);
  }

  function scanElement(element) {
    if (!(element instanceof Element)) return;
    const media = element.matches("video, audio, source") ? element : null;
    if (media) {
      const source = media.getAttribute("src") || media.currentSrc || "";
      if (source) emit(source, { source: "element" });
    }
    if (element.matches("video, audio")) {
      const active = element;
      ["loadedmetadata", "play", "durationchange"].forEach((eventName) => {
        active.addEventListener(eventName, () => {
          if (active.currentSrc) emit(active.currentSrc, { source: "element" });
        }, { passive: true });
      });
    }
    element.querySelectorAll?.("video, audio, source").forEach((child) => scanElement(child));
  }

  function scanResources(entries) {
    for (const entry of entries) emit(entry.name, { source: "resource" });
  }

  browser.runtime.onMessage.addListener((message) => {
    if (!message || message.target !== BACKGROUND_TARGET || message.type !== "response") return false;
    const candidate = message.candidate;
    if (!candidate || typeof candidate.url !== "string") return false;
    emit(candidate.url, {
      mimeType: candidate.mimeType,
      contentDisposition: candidate.contentDisposition,
      sizeBytes: candidate.sizeBytes,
      source: "response"
    });
    return false;
  });

  scanResources(performance.getEntriesByType("resource"));
  document.querySelectorAll("video, audio, source").forEach((element) => scanElement(element));
  if ("PerformanceObserver" in window) {
    try {
      new PerformanceObserver((list) => scanResources(list.getEntries()))
        .observe({ type: "resource", buffered: true });
    } catch { /* Resource timing is an optional signal. */ }
  }
  const observer = new MutationObserver((records) => {
    for (const record of records) {
      record.addedNodes.forEach((node) => {
        if (node instanceof Element) scanElement(node);
      });
      if (record.type === "attributes" && record.target instanceof Element) scanElement(record.target);
    }
  });
  observer.observe(document.documentElement || document, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ["src"]
  });
})();
