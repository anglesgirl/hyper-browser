import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "../hyper-browser";
import "../styles.css";

type RecentWork = {
  title?: string;
  url: string;
  visitedAt?: string;
};

function isAo3Url(value: string): boolean {
  try {
    const host = new URL(value).hostname.toLowerCase().replace(/\.$/, "");
    return host === "archiveofourown.org" || host.endsWith(".archiveofourown.org") ||
      host === "archiveofourown.gay" || host.endsWith(".archiveofourown.gay");
  } catch {
    return false;
  }
}

function HomePage() {
  const [query, setQuery] = useState("");
  const [recentWorks, setRecentWorks] = useState<RecentWork[]>([]);

  useEffect(() => {
    let active = true;
    window.hyperBrowser.requestHomeData()
      .then((items) => {
        if (active) setRecentWorks(items.filter((item) => isAo3Url(item.url)).slice(0, 6));
      })
      .catch(() => {
        if (active) setRecentWorks([]);
      });
    return () => { active = false; };
  }, []);

  function searchWorks(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = query.trim();
    if (!value) return;
    const params = new URLSearchParams({ "work_search[query]": value });
    window.location.href = `https://archiveofourown.org/works/search?${params.toString()}`;
  }

  return (
    <main className="ao3-page">
      <header className="ao3-header">
        <div className="ao3-mark" aria-hidden="true">AO3</div>
        <div>
          <p className="ao3-eyebrow">ARCHIVE OF OUR OWN</p>
          <h1>AO3 阅读器</h1>
          <p className="ao3-subtitle">为作品阅读、收藏与离线阅读而设计</p>
        </div>
      </header>

      <form className="ao3-search" onSubmit={searchWorks}>
        <label htmlFor="work-search">搜索 AO3 作品</label>
        <div className="ao3-search-row">
          <input
            id="work-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="输入作品名、作者或关键词"
            autoComplete="off"
          />
          <button type="submit">搜索</button>
        </div>
      </form>

      <nav className="ao3-actions" aria-label="AO3 阅读入口">
        <a href="https://archiveofourown.org/works">浏览作品</a>
        <a href="https://archiveofourown.org/bookmarks">AO3 收藏</a>
        <button type="button" onClick={() => window.hyperBrowser.showBookmarks()}>本地书签</button>
        <button type="button" onClick={() => window.hyperBrowser.showDownloads()}>已下载作品</button>
      </nav>

      <section className="recent-section" aria-labelledby="recent-title">
        <div className="section-heading">
          <div>
            <p className="ao3-eyebrow">YOUR LIBRARY</p>
            <h2 id="recent-title">最近阅读</h2>
          </div>
          <button type="button" className="text-button" onClick={() => window.hyperBrowser.showHistory()}>
            阅读记录
          </button>
        </div>
        {recentWorks.length > 0 ? (
          <div className="recent-list">
            {recentWorks.map((work) => (
              <a className="recent-work" href={work.url} key={work.url}>
                <span className="work-icon" aria-hidden="true">✦</span>
                <span className="work-copy">
                  <strong>{work.title?.trim() || "AO3 作品"}</strong>
                  <span>{work.url.replace(/^https?:\/\/(www\.)?/, "")}</span>
                </span>
                <span className="work-arrow" aria-hidden="true">›</span>
              </a>
            ))}
          </div>
        ) : (
          <p className="empty-state">你打开过的 AO3 作品会显示在这里。</p>
        )}
      </section>

      <footer className="ao3-footer">
        <span>阅读体验由 AO3 提供内容；账号与收藏仍由 AO3 管理。</span>
        <a href="https://archiveofourown.org/">打开 Archive of Our Own</a>
      </footer>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <HomePage />
  </React.StrictMode>,
);
