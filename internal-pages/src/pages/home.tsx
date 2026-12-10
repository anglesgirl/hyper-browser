import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "../hyper-browser";
import "../styles.css";

type RecentPage = {
  title?: string;
  url: string;
  visitedAt?: string;
};

function hostLabel(value: string): string {
  try { return new URL(value).hostname.replace(/^www\./, ""); }
  catch { return value; }
}

function HomePage() {
  const [recentPages, setRecentPages] = useState<RecentPage[]>([]);

  useEffect(() => {
    let active = true;
    window.hyperBrowser.requestHomeData()
      .then((items) => {
        if (active) setRecentPages(items.slice(0, 8));
      })
      .catch(() => {
        if (active) setRecentPages([]);
      });
    return () => { active = false; };
  }, []);

  return (
    <main className="home-page">
      <header className="home-header">
        <div className="brand-mark" aria-hidden="true">ECH</div>
        <div>
          <p className="eyebrow">JAVBROWSER · MEDIA SNIFFER</p>
          <h1>JavBrowser ECH</h1>
          <p className="subtitle">Browse the web and collect playable media links.</p>
        </div>
      </header>

      <section className="media-tip" aria-labelledby="media-tip-title">
        <div className="tip-icon" aria-hidden="true">▶</div>
        <div>
          <h2 id="media-tip-title">Detect page media</h2>
          <p>Open a page or start playback, then choose <strong>Detected media</strong> from the browser menu.</p>
          <p className="tip-note">Detection covers video/audio elements, resource URLs, and media response headers. Direct audio/video files can be queued for download.</p>
        </div>
      </section>

      <nav className="home-actions" aria-label="Browser library">
        <button type="button" onClick={() => window.hyperBrowser.showDownloads()}>Downloads</button>
        <button type="button" onClick={() => window.hyperBrowser.showBookmarks()}>Bookmarks</button>
        <button type="button" onClick={() => window.hyperBrowser.showHistory()}>History</button>
      </nav>

      <section className="recent-section" aria-labelledby="recent-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">YOUR BROWSER</p>
            <h2 id="recent-title">Recently visited</h2>
          </div>
        </div>
        {recentPages.length > 0 ? (
          <div className="recent-list">
            {recentPages.map((page) => (
              <a className="recent-page" href={page.url} key={page.url}>
                <span className="page-icon" aria-hidden="true">↗</span>
                <span className="page-copy">
                  <strong>{page.title?.trim() || hostLabel(page.url)}</strong>
                  <span>{hostLabel(page.url)}</span>
                </span>
                <span className="page-arrow" aria-hidden="true">›</span>
              </a>
            ))}
          </div>
        ) : (
          <p className="empty-state">Pages you visit will appear here.</p>
        )}
      </section>

      <footer className="home-footer">
        <span>Media detection stays scoped to the active browser tab. Playlist manifests are identified separately from direct media files.</span>
      </footer>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <HomePage />
  </React.StrictMode>,
);
