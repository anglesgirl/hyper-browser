import React, { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import "../hyper-browser";
import "../styles.css";

type RecentPage = { title?: string; url: string; visitedAt?: string };
type CatalogSite = { id: string; name: string; homeUrl: string; excludedFromUnifiedSearch?: boolean };
type SearchItem = { title: string; url: string; coverUrl: string | null; code: string | null; tags: string[] };
type SiteResult = {
  id: string;
  name: string;
  searchUrl: string;
  status: "results" | "empty" | "action" | "unknown" | "failed";
  message: string;
  items: SearchItem[];
};
type SearchResponse = { query: string; normalizedQuery: string; mode: "keyword" | "code"; diagnosticRunId?: string; timedOutSites?: number; results: SiteResult[] };
type SearchProgress = {
  found: boolean;
  done: boolean;
  completedCount: number;
  totalCount: number;
  results: SiteResult[];
  pending: { id: string; name: string }[];
};
type TraceFields = { h: string; sni: string; http: string; tls: string; colo: string; loc: string; kex: string };
type TraceRuntimeConfigEvidence = {
  runtimeMatchesProviderSingleton?: boolean;
  runtimeSettingsLiveReadback?: { trustedRecursiveResolverModeName?: string };
  ech?: {
    runtimeCreationConfigInput?: { preferences?: Record<string, boolean | number | string> } | null;
    currentGeneratedConfigFile?: { preferences?: Record<string, boolean | number | string> } | null;
    runtimeCreationInputMatchesCurrentFile?: boolean | null;
    nativeRuntimePreferenceReadback?: string;
    negotiatedEchOutcome?: string;
  };
};
type TracePathResult = {
  status: "reported" | "reported_partial" | "not_supported" | "probe_failed";
  targetHost: string;
  requestSent?: boolean | null;
  durationMs?: number;
  reason: string;
  traceFields?: TraceFields | null;
  runtimeConfigEvidence?: TraceRuntimeConfigEvidence;
};
type TraceProbeResult = {
  status: "complete" | "partial";
  targetHost: string;
  targetUrl: string;
  sameTargetUrl: boolean;
  requestOrder: string[];
  geckoSession: TracePathResult;
  geckoWebExecutor: TracePathResult;
};
type RankingItem = {
  rank: number | null;
  title: string;
  actress: string;
  code: string;
  maker: string;
  detail: string;
  imageUrl: string;
  linkUrl: string;
};
type RankingSection = {
  id: string;
  title: string;
  category: "ONLINE" | "PHYSICAL";
  period: string;
  note: string;
  sourceUrl: string;
  cachedAt?: number;
  error: string;
  items: RankingItem[];
};
type Rankings = {
  sections: RankingSection[];
  updatedAt: number;
  fromCache: boolean;
  successCount: number;
  sourceCount: number;
  warning?: string;
};
type CatCatchState = { installed: boolean; enabled: boolean; version: string };
type Page = "home" | "search" | "rankings";
type RankingFilter = "ALL" | "ONLINE" | "PHYSICAL";

function hostLabel(value: string): string {
  try { return new URL(value).hostname.replace(/^www\./, ""); }
  catch { return value; }
}

function statusLabel(status: SiteResult["status"]): string {
  switch (status) {
    case "results": return "已取得";
    case "empty": return "无结果";
    case "action": return "需要验证/登录";
    case "unknown": return "结构未识别";
    case "failed": return "连接失败";
  }
}

function tracePathStatusLabel(result: TracePathResult, path: "session" | "executor"): string {
  if (result.status === "reported_partial") return "已读取 trace 页面字段（HTTP 状态/响应头不可读）";
  if (result.status === "reported") return "已验证 Cloudflare trace 响应";
  if (result.status === "not_supported") return "未验证为可用 trace 响应";
  return path === "session" ? "GeckoSession 路径失败" : "GeckoWebExecutor 路径失败";
}

function traceRuntimeSummary(evidence?: TraceRuntimeConfigEvidence): string {
  if (!evidence) return "Runtime 配置证据不可用。";
  const mode = evidence.runtimeSettingsLiveReadback?.trustedRecursiveResolverModeName || "unknown";
  const echEnabled = evidence.ech?.runtimeCreationConfigInput?.preferences?.["network.dns.echconfig.enabled"];
  const generatedEnabled = evidence.ech?.currentGeneratedConfigFile?.preferences?.["network.dns.echconfig.enabled"];
  const echInput = typeof echEnabled === "boolean" ? String(echEnabled) : "unknown";
  const echFile = typeof generatedEnabled === "boolean" ? String(generatedEnabled) : "unknown";
  const snapshotMatch = evidence.ech?.runtimeCreationInputMatchesCurrentFile === true ? "一致"
    : evidence.ech?.runtimeCreationInputMatchesCurrentFile === false ? "不同" : "未知";
  const runtime = evidence.runtimeMatchesProviderSingleton === true ? "共享Runtime"
    : evidence.runtimeMatchesProviderSingleton === false ? "非当前单例Runtime" : "Runtime未知";
  const readback = evidence.ech?.nativeRuntimePreferenceReadback === "unavailable_in_GeckoView_151"
    ? "GeckoView 151 无原生 ECH pref readback"
    : "ECH 原生回读未知";
  return `${runtime} · live DoH=${mode} · ECH 创建输入=${echInput} · 当前生成文件=${echFile}（与创建输入${snapshotMatch}）· ${readback}`;
}

// Owns the query text locally: keystrokes re-render only this form,
// never the (potentially 200+ card) results tree, and progress-poll
// re-renders of the parent cannot reset the input or its IME
// composition state.
const CatalogSearchForm = React.memo(function CatalogSearchForm({
  searching,
  onSubmitText,
}: {
  searching: boolean;
  onSubmitText: (text: string) => void;
}) {
  const [query, setQuery] = useState("");
  return (
    <form
      className="catalog-search"
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmitText(query);
      }}
    >
      <span className="search-symbol" aria-hidden="true">⌕</span>
      <input
        aria-label="搜索片名或番号"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="搜索片名 / 番号"
        autoComplete="off"
        autoCapitalize="none"
        autoCorrect="off"
        enterKeyHint="search"
        spellCheck={false}
      />
      {query && <button className="clear-search" type="button" aria-label="清除" onClick={() => setQuery("")}>×</button>}
      <button className="search-submit" type="submit" disabled={searching}>{searching ? "搜索中" : "搜索"}</button>
    </form>
  );
});

function HomePage() {
  const [recentPages, setRecentPages] = useState<RecentPage[]>([]);
  const [sites, setSites] = useState<CatalogSite[]>([]);
  const [sitesLoading, setSitesLoading] = useState(true);
  const [catCatch, setCatCatch] = useState<CatCatchState | null>(null);
  const [catCatchLoading, setCatCatchLoading] = useState(true);
  const [catCatchError, setCatCatchError] = useState("");
  const [page, setPage] = useState<Page>("home");
  const searchRequestId = useRef(0);
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState("");
  const [diagnosticExportMessage, setDiagnosticExportMessage] = useState("");
  const [searchResponse, setSearchResponse] = useState<SearchResponse | null>(null);
  const [searchProgress, setSearchProgress] = useState<SearchProgress | null>(null);
  const [searchQueryText, setSearchQueryText] = useState("");
  const [traceProbeResults, setTraceProbeResults] = useState<Record<string, TraceProbeResult>>({});
  const [traceProbeBusySiteId, setTraceProbeBusySiteId] = useState<string | null>(null);
  const [rankings, setRankings] = useState<Rankings | null>(null);
  const [rankingLoading, setRankingLoading] = useState(false);
  const [rankingError, setRankingError] = useState("");
  const [rankingFilter, setRankingFilter] = useState<RankingFilter>("ALL");

  useEffect(() => {
    let active = true;
    void window.hyperBrowser.requestHomeData().then((items) => {
      if (active) setRecentPages(items.slice(0, 5));
    }).catch(() => {
      if (active) setRecentPages([]);
    });
    void window.hyperBrowser.requestCatalogSites().then((items) => {
      if (active) {
        setSites(items);
        setSitesLoading(false);
      }
    }).catch(() => {
      if (active) {
        setSites([]);
        setSitesLoading(false);
      }
    });
    void window.hyperBrowser.requestCatCatchState().then((state) => {
      if (active) {
        setCatCatch(state);
        setCatCatchError("");
        setCatCatchLoading(false);
      }
    }).catch(() => {
      if (active) {
        setCatCatch(null);
        setCatCatchError("无法读取扩展状态；可点“刷新”重试。");
        setCatCatchLoading(false);
      }
    });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (page !== "rankings" || rankings) return;
    let active = true;
    setRankingLoading(true);
    setRankingError("");
    void window.hyperBrowser.requestSalesRankings().then((result) => {
      if (active) setRankings(result);
    }).catch((error: unknown) => {
      if (active) setRankingError(error instanceof Error ? error.message : "排行榜加载失败");
    }).finally(() => {
      if (active) setRankingLoading(false);
    });
    return () => { active = false; };
  }, [page, rankings]);

  const visibleRankings = useMemo(() => {
    const sections = rankings?.sections || [];
    return rankingFilter === "ALL" ? sections : sections.filter((section) => section.category === rankingFilter);
  }, [rankings, rankingFilter]);

  const submitSearch = React.useCallback(async (rawText: string) => {
    const requestId = ++searchRequestId.current;
    const text = rawText.trim();
    if (!text) {
      setSearching(false);
      setSearchResponse(null);
      setSearchError("请输入片名关键词或番号。");
      setPage("search");
      return;
    }
    setPage("search");
    setSearching(true);
    setSearchError("");
    setDiagnosticExportMessage("");
    setSearchResponse(null);
    setSearchProgress(null);
    setSearchQueryText(text);
    setTraceProbeResults({});
    setTraceProbeBusySiteId(null);
    // Incremental display: poll per-site progress while the blocking
    // search runs, so finished sites show immediately instead of
    // after the slowest site / 45s deadline.
    const progressToken = `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    let lastProgressKey = "";
    const pollTimer = window.setInterval(() => {
      void window.hyperBrowser.requestCatalogSearchProgress(progressToken)
        .then((progress) => {
          if (requestId !== searchRequestId.current || !progress.found) return;
          // Skip identical snapshots: re-rendering the whole results
          // tree every 700ms (even with no new site) janks scrolling
          // and can disturb IME composition in the search input.
          const key = `${progress.completedCount}/${progress.totalCount}:${progress.results.map((r) => r.id).join(",")}`;
          if (key === lastProgressKey) return;
          lastProgressKey = key;
          setSearchProgress(progress);
        })
        .catch(() => undefined);
    }, 700);
    try {
      const result = await window.hyperBrowser.searchCatalog(text, progressToken);
      if (requestId === searchRequestId.current) setSearchResponse(result);
      void window.hyperBrowser.requestCatalogSites().then((updatedSites) => {
        if (requestId === searchRequestId.current) setSites(updatedSites);
      }).catch(() => undefined);
    } catch (error) {
      if (requestId === searchRequestId.current) {
        setSearchError(error instanceof Error ? error.message : "综合搜索暂时失败，请检查网络后重试。");
      }
    } finally {
      window.clearInterval(pollTimer);
      if (requestId === searchRequestId.current) setSearching(false);
    }
  }, []);

  async function exportSearchDiagnostics() {
    const runId = searchResponse?.diagnosticRunId;
    if (!runId) {
      setDiagnosticExportMessage("当前搜索没有可导出的诊断记录，请重新搜索后再试。");
      return;
    }
    setDiagnosticExportMessage("正在打开系统保存位置…");
    try {
      const result = await window.hyperBrowser.exportCatalogDiagnostics(runId);
      setDiagnosticExportMessage(result.canceled ? "已取消导出。" : result.message || "诊断 JSON 已保存。");
    } catch (error) {
      setDiagnosticExportMessage(error instanceof Error ? error.message : "诊断日志导出失败。");
    }
  }

  async function testCloudflareTrace(siteId: string) {
    const runId = searchResponse?.diagnosticRunId;
    if (!runId || traceProbeBusySiteId) return;
    const requestId = searchRequestId.current;
    setTraceProbeBusySiteId(siteId);
    try {
      const result = await window.hyperBrowser.probeCatalogCloudflareTrace(runId, siteId);
      if (requestId !== searchRequestId.current) return;
      setTraceProbeResults((current) => ({ ...current, [siteId]: result }));
    } catch (error) {
      if (requestId !== searchRequestId.current) return;
      const targetHost = hostLabel(searchResponse.results.find((result) => result.id === siteId)?.searchUrl || "");
      const reason = error instanceof Error ? error.message : "Cloudflare trace 双路径测试未能完成。";
      setTraceProbeResults((current) => ({
        ...current,
        [siteId]: {
          status: "partial",
          targetHost,
          targetUrl: `https://${targetHost}/cdn-cgi/trace`,
          sameTargetUrl: true,
          requestOrder: ["geckoSession", "geckoWebExecutor"],
          geckoSession: { status: "probe_failed", targetHost, requestSent: false, reason },
          geckoWebExecutor: { status: "probe_failed", targetHost, requestSent: false, reason },
        },
      }));
    } finally {
      if (requestId === searchRequestId.current) {
        setTraceProbeBusySiteId((current) => current === siteId ? null : current);
      }
    }
  }

  async function refreshRankings(forceRefresh: boolean) {
    setRankingLoading(true);
    setRankingError("");
    try {
      const result = await window.hyperBrowser.requestSalesRankings(forceRefresh);
      setRankings(result);
    } catch (error) {
      setRankingError(error instanceof Error ? error.message : "排行榜加载失败，请稍后重试。");
    } finally {
      setRankingLoading(false);
    }
  }

  async function refreshCatCatchState() {
    setCatCatchLoading(true);
    setCatCatchError("");
    try {
      setCatCatch(await window.hyperBrowser.requestCatCatchState());
    } catch (error) {
      setCatCatch(null);
      setCatCatchError(error instanceof Error ? error.message : "无法读取扩展状态。");
    } finally {
      setCatCatchLoading(false);
    }
  }

  return (
    <main className="home-page">
      <header className="home-header">
        <div className="brand-block">
          <div className="brand-mark" aria-hidden="true">J</div>
          <div className="brand-copy">
            <p className="eyebrow">JAVBROWSER · ECH</p>
            <h1>JavBrowser</h1>
          </div>
        </div>
        <nav className="icon-toolbar" aria-label="浏览器快捷入口">
          <button type="button" aria-label="书签" title="书签" onClick={() => window.hyperBrowser.showBookmarks()}><span>▣</span></button>
          <button type="button" aria-label="历史" title="历史" onClick={() => window.hyperBrowser.showHistory()}><span>◷</span></button>
          <button type="button" aria-label="下载" title="下载" onClick={() => window.hyperBrowser.showDownloads()}><span>↓</span></button>
          <button type="button" aria-label="已嗅探媒体" title="已嗅探媒体" onClick={() => window.hyperBrowser.showDetectedMedia()}><span>◉</span></button>
          <button type="button" aria-label="扩展" title="扩展" onClick={() => window.hyperBrowser.showExtensions()}><span>◇</span></button>
        </nav>
      </header>

      <CatalogSearchForm searching={searching} onSubmitText={submitSearch} />
      <p className="search-hint">综合搜索覆盖 12 个站点，结果逐站显示；慢站超时不挡已完成结果。</p>

      {page === "home" && (
        <>
          <section className="quick-nav" aria-label="JavBrowser 功能导航">
            <button type="button" className="quick-card ranking-link" onClick={() => setPage("rankings")}>
              <span className="quick-icon">榜</span><span><strong>销售排行榜</strong><small>6 个线上与实体来源</small></span><span className="quick-arrow">›</span>
            </button>
            <a className="quick-card" href="https://javtrailers.com/ja/videos">
              <span className="quick-icon">新</span><span><strong>JavTrailers 新着</strong><small>原站列表 · 日期筛选尚未迁移</small></span><span className="quick-arrow">↗</span>
            </a>
          </section>

          <section className="sniffer-card" aria-labelledby="sniffer-title">
            <div className="sniffer-symbol" aria-hidden="true">CC</div>
            <div className="sniffer-main">
              <div className="sniffer-heading">
                <div><p className="eyebrow">BROWSER MEDIA TOOL</p><h2 id="sniffer-title">猫抓 · 媒体嗅探</h2></div>
                <span className={`extension-state ${catCatch?.enabled ? "is-ready" : "is-warning"}`}>
                  {catCatchLoading ? "检查中" : catCatch === null ? "状态不可用" : catCatch.enabled ? `已启用${catCatch.version ? ` · v${catCatch.version}` : ""}` : catCatch.installed ? "已安装但停用" : "未检测到扩展"}
                </span>
                <button type="button" className="text-button" onClick={() => void refreshCatCatchState()} disabled={catCatchLoading}>刷新</button>
              </div>
              <p>进入视频网页并开始播放后，从浏览器扩展菜单打开猫抓；已检测到的视频/音频可在媒体面板复制或加入下载队列。</p>
              <div className="sniffer-actions">
                <button type="button" className="primary-button" onClick={() => window.hyperBrowser.showExtensions()}>打开扩展面板</button>
                <button type="button" className="secondary-button" onClick={() => window.hyperBrowser.showDetectedMedia()}>已嗅探媒体</button>
                <button type="button" className="text-button" onClick={() => window.hyperBrowser.showDownloads()}>下载队列</button>
              </div>
              {catCatchError && <p className="source-error" role="status">{catCatchError}</p>}
            </div>
          </section>

          <section className="sites-section" aria-labelledby="sites-title">
            <div className="section-heading">
              <div><p className="eyebrow">QUICK ACCESS</p><h2 id="sites-title">多站点入口</h2></div>
              <span className="section-count">{sitesLoading ? "加载中" : sites.length ? `${sites.length} 个站点` : "目录不可用"}</span>
            </div>
            <div className="site-grid">
              {sites.map((site, index) => (
                <a className="site-tile" href={site.homeUrl} key={site.id}>
                  <span className="site-index">{String(index + 1).padStart(2, "0")}</span>
                  <strong>{site.name}</strong>
                  <small>{hostLabel(site.homeUrl)}</small>
                </a>
              ))}
              {sites.length === 0 && <p className="empty-state">站点目录暂时不可用；可重启应用后重试。</p>}
            </div>
          </section>

          <section className="recent-section" aria-labelledby="recent-title">
            <div className="section-heading">
              <div><p className="eyebrow">YOUR BROWSER</p><h2 id="recent-title">最近访问</h2></div>
              <button className="text-button" type="button" onClick={() => window.hyperBrowser.showHistory()}>全部历史 ›</button>
            </div>
            {recentPages.length > 0 ? (
              <div className="recent-list">
                {recentPages.map((item) => (
                  <a className="recent-page" href={item.url} key={item.url}>
                    <span className="page-icon" aria-hidden="true">↗</span>
                    <span className="page-copy"><strong>{item.title?.trim() || hostLabel(item.url)}</strong><span>{hostLabel(item.url)}</span></span>
                    <span className="page-arrow" aria-hidden="true">›</span>
                  </a>
                ))}
              </div>
            ) : <p className="empty-state compact-empty">访问过的网站会显示在这里。</p>}
          </section>
        </>
      )}

      {page === "search" && (
        <section className="results-section" aria-labelledby="results-title">
          <div className="section-heading results-heading">
            <div><p className="eyebrow">UNIFIED SEARCH</p><h2 id="results-title">{searchResponse ? `“${searchResponse.query}” 搜索结果` : searchQueryText ? `“${searchQueryText}” 搜索结果` : "综合搜索"}</h2></div>
            <button className="text-button" type="button" onClick={() => { setPage("home"); setSearchError(""); }}>返回首页</button>
          </div>
          {searching && <div className="loading-state"><span className="loading-dot" />正在查询站点{searchProgress ? `（已完成 ${searchProgress.completedCount}/${searchProgress.totalCount}，结果逐站显示）` : "（结果逐站显示）"}…</div>}
          {searchError && <p className="error-state">{searchError}</p>}
          {(searchResponse || searchProgress) && (
            <>
              <p className="result-summary">{searchResponse ? `${searchResponse.mode === "code" ? "番号优先匹配" : "关键词搜索"} · 已完成 ${searchResponse.results.length - (searchResponse.timedOutSites || 0)}/${searchResponse.results.length} 个站点${searchResponse.timedOutSites ? ` · ${searchResponse.timedOutSites} 个站点到时限后已停止` : ""}` : `已完成 ${searchProgress?.completedCount ?? 0}/${searchProgress?.totalCount ?? 0} 个站点，其余查询中…`}</p>
              {searchResponse && <div className="diagnostic-export-card">
                <p>导出文件会包含本次搜索词、各站耗时、HTTP/Gecko 错误和页面识别计数；不会包含 Cookie、页面 HTML、结果标题或结果链接。分享前请确认搜索词可提供。</p>
                <p>双路径 trace 仅在你点击某站按钮后执行：先用普通非私密 GeckoSession 打开，再由匿名 GeckoWebExecutor 请求同一个 <code>/cdn-cgi/trace</code> URL。Session 使用普通浏览 profile 上下文，可能携带该站点已有 Cookie；目标站/CDN 会看到两条连接的出口 IP。Session 回调不提供 HTTP 状态码和响应头，因此该路径只能报告部分验证结果。普通搜索不会自动探测，也不会改变搜索结果或 ECH 设置。</p>
                <button className="secondary-button" type="button" onClick={() => void exportSearchDiagnostics()} disabled={!searchResponse.diagnosticRunId || diagnosticExportMessage === "正在打开系统保存位置…"}>
                  {diagnosticExportMessage === "正在打开系统保存位置…" ? "准备导出…" : "导出诊断 JSON"}
                </button>
                {diagnosticExportMessage && <span role="status">{diagnosticExportMessage}</span>}
              </div>}
              <div className="site-results">
                {(searchResponse?.results ?? searchProgress?.results ?? []).map((result) => (
                  <details className={`site-result status-${result.status}`} key={result.id} open={result.status === "results"}>
                    <summary>
                      <span className="result-site-name">{result.name}</span>
                      <span className={`status-pill status-pill-${result.status}`}>{statusLabel(result.status)}{result.items.length > 0 ? ` · ${result.items.length}` : ""}</span>
                      <span className="result-chevron">›</span>
                    </summary>
                    <div className="site-result-body">
                      <div className="result-diagnostic"><span>{result.message}</span><a href={result.searchUrl}>打开原站搜索 ↗</a></div>
                      <div className="trace-probe">
                        <button className="text-button" type="button" onClick={() => void testCloudflareTrace(result.id)} disabled={!searchResponse?.diagnosticRunId || traceProbeBusySiteId !== null}>
                          {traceProbeBusySiteId === result.id ? "正在依次测试两条 trace 路径…" : "测试目标站双路径 trace 对照（额外请求）"}
                        </button>
                        {traceProbeResults[result.id] && (
                          <div className="trace-probe-result" role="status">
                            <strong>双路径结果 · {traceProbeResults[result.id].status === "complete" ? "两次请求均已启动" : "存在未启动或失败的路径"}</strong>
                            <span>目标主机：{traceProbeResults[result.id].targetHost} · 同一 URL：{traceProbeResults[result.id].sameTargetUrl ? traceProbeResults[result.id].targetUrl : "否"} · 顺序：GeckoSession → GeckoWebExecutor</span>
                            <div className="trace-path-results">
                              {([
                                { label: "普通非私密 GeckoSession", kind: "session" as const, value: traceProbeResults[result.id].geckoSession },
                                { label: "GeckoWebExecutor（匿名）", kind: "executor" as const, value: traceProbeResults[result.id].geckoWebExecutor },
                              ] as const).map(({ label, kind, value }) => (
                                <div className="trace-path-card" key={kind}>
                                  <strong>{label} · {tracePathStatusLabel(value, kind)}</strong>
                                  <span>已请求：{value.requestSent === null || value.requestSent === undefined ? "未知" : value.requestSent ? "是" : "否"}{value.durationMs !== undefined ? ` · ${value.durationMs} ms` : ""}</span>
                                  {value.traceFields && (
                                    <span>h={value.traceFields.h} · SNI={value.traceFields.sni} · HTTP={value.traceFields.http} · TLS={value.traceFields.tls} · colo={value.traceFields.colo} · loc={value.traceFields.loc} · kex={value.traceFields.kex}</span>
                                  )}
                                  <span>{traceRuntimeSummary(value.runtimeConfigEvidence)}</span>
                                  <span>{value.reason}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                      {result.items.length > 0 && (
                        <div className="search-item-list">
                          {result.items.map((item) => (
                            <a className="search-item" href={item.url} key={item.url}>
                              {item.coverUrl && <img src={item.coverUrl} alt="" loading="lazy" decoding="async" width={53} height={67} fetchPriority="low" onError={(event) => { event.currentTarget.style.display = "none"; }} />}
                              <span className="search-item-copy">
                                <strong>{item.title}</strong>
                                {item.code && <small className="item-code">{item.code}</small>}
                                {item.tags.length > 0 && <span className="item-tags">{item.tags.map((tag) => <small key={tag}>{tag}</small>)}</span>}
                                <small className="item-host">{hostLabel(item.url)}</small>
                              </span>
                              <span className="page-arrow">›</span>
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </details>
                ))}
                {!searchResponse && (searchProgress?.pending ?? []).map((site) => (
                  <details className="site-result status-pending" key={site.id}>
                    <summary>
                      <span className="result-site-name">{site.name}</span>
                      <span className="status-pill status-pill-pending">查询中…</span>
                      <span className="result-chevron">›</span>
                    </summary>
                  </details>
                ))}
              </div>
            </>
          )}
        </section>
      )}

      {page === "rankings" && (
        <section className="rankings-section" aria-labelledby="rankings-title">
          <div className="section-heading results-heading">
            <div><p className="eyebrow">SALES RANKING</p><h2 id="rankings-title">销售排行榜</h2></div>
            <button className="text-button" type="button" onClick={() => setPage("home")}>返回首页</button>
          </div>
          <div className="ranking-toolbar">
            <div className="filter-tabs" role="group" aria-label="排行榜分类">
              <button type="button" className={rankingFilter === "ALL" ? "selected" : ""} onClick={() => setRankingFilter("ALL")}>全部</button>
              <button type="button" className={rankingFilter === "ONLINE" ? "selected" : ""} onClick={() => setRankingFilter("ONLINE")}>线上</button>
              <button type="button" className={rankingFilter === "PHYSICAL" ? "selected" : ""} onClick={() => setRankingFilter("PHYSICAL")}>实体店</button>
            </div>
            <button className="refresh-button" type="button" disabled={rankingLoading} onClick={() => void refreshRankings(true)}>{rankingLoading ? "更新中…" : "↻ 刷新"}</button>
          </div>
          {rankings && <p className="ranking-updated">{rankings.fromCache ? "使用缓存" : "已更新"} · {rankings.successCount}/{rankings.sourceCount} 个来源 · {new Date(rankings.updatedAt).toLocaleString()}</p>}
          {rankings?.warning && <p className="warning-state">{rankings.warning}</p>}
          {rankingLoading && !rankings && <div className="loading-state"><span className="loading-dot" />正在读取六个排行榜来源…</div>}
          {rankingError && <p className="error-state">{rankingError}<button type="button" onClick={() => void refreshRankings(true)}>重试</button></p>}
          <div className="ranking-sources">
            {visibleRankings.map((section) => (
              <details className="ranking-source" key={section.id} open={section.items.length > 0}>
                <summary>
                  <span className={`category-mark ${section.category === "ONLINE" ? "online" : "physical"}`}>{section.category === "ONLINE" ? "网" : "店"}</span>
                  <span className="ranking-source-copy"><strong>{section.title}</strong><small>{section.period} · {section.items.length ? `${section.items.length} 条${section.error ? " · 缓存" : ""}` : section.error ? "抓取失败" : "暂无条目"}</small></span>
                  <span className="result-chevron">›</span>
                </summary>
                <div className="ranking-source-body">
                  <p className="source-note">{section.note}</p>
                  {section.error && <p className="source-error">来源读取失败：{section.error}{section.cachedAt ? `；显示上次可用数据（${new Date(section.cachedAt).toLocaleString()}）` : "；该来源暂无可用缓存"}</p>}
                  {section.items.length > 0 && (
                    <div className="ranking-item-list">
                      {section.items.map((item, index) => (
                        <a className="ranking-item" href={item.linkUrl || section.sourceUrl} key={`${section.id}-${item.rank ?? index}-${item.code || item.title}`}>
                          <span className="rank-number">{item.rank ?? index + 1}</span>
                          {item.imageUrl && <img src={item.imageUrl} alt="" loading="lazy" decoding="async" width={53} height={67} fetchPriority="low" onError={(event) => { event.currentTarget.style.display = "none"; }} />}
                          <span className="ranking-item-copy">
                            <strong>{item.title || "未命名条目"}</strong>
                            {item.code && <small className="item-code">{item.code}</small>}
                            {(item.actress || item.maker) && <small>{[item.actress, item.maker].filter(Boolean).join(" · ")}</small>}
                            {item.detail && <small>{item.detail}</small>}
                          </span>
                          <span className="page-arrow">›</span>
                        </a>
                      ))}
                    </div>
                  )}
                  <a className="source-link" href={section.sourceUrl}>查看来源页面 ↗</a>
                </div>
              </details>
            ))}
            {rankings && visibleRankings.length === 0 && <p className="empty-state">这个分类暂无来源。</p>}
          </div>
        </section>
      )}

      <footer className="home-footer">
        <span>搜索结果直接来自各站首屏；无结果的站点会单独标记，部分站点不支持中文，可换英文或番号试试。</span>
      </footer>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <HomePage />
  </React.StrictMode>,
);
