(() => {
  // Player reveal: some play pages put an ad layer over the player, and
  // after the ad blocker removes the ad itself a black mask / transparent
  // click-catcher stays on top, so the video never loads visibly and taps
  // never reach the play button. This script only acts when a real player
  // (large <video> or player-like <iframe>) exists AND another element
  // actually covers its center, and only neutralizes layers that look
  // like ad/mask overlays. Legit player UI (play button, controls) and
  // normal page content are left alone; no ad is ever un-hidden.
  const MAX_LAYERS = 5;
  const MIN_PLAYER_WIDTH = 200;
  const MIN_PLAYER_HEIGHT = 100;
  const AD_HINT = /(?:^|[-_\s])(?:ad|ads|advert|banner|popup|popunder|overlay|mask|modal|interstitial|promo|sponsor|vast|preroll)(?:$|[-_\s])/i;
  const PLAYER_HINT = /(?:player|embed|video|stream|watch)/i;
  const SEVEN_MMTV_HOST = "7mmtv.sx";
  const SEVEN_MMTV_TOS_SELECTOR = ".mvspan_2_s_k_i_p_row";
  // Cosmetic rules also hide 7MMTV's play overlay; without it there is
  // no reachable play control even when the consent row is back.
  const SEVEN_MMTV_RESTORE_SELECTORS = [SEVEN_MMTV_TOS_SELECTOR, ".player-overlay"];
  const CAPTCHA_HINT = /(?:captcha|turnstile|hcaptcha|recaptcha|challenges\.cloudflare)/i;
  let lastUiClickAt = 0;
  let checking = false;
  let scheduled = 0;

  function isSevenMmTvHost(hostname) {
    const host = String(hostname || "").toLowerCase();
    return host === SEVEN_MMTV_HOST || host.endsWith(`.${SEVEN_MMTV_HOST}`);
  }

  function rectOf(el) {
    try { return el.getBoundingClientRect(); } catch { return null; }
  }

  function isSiteTosUi(el) {
    return isSevenMmTvHost(location.hostname) &&
      !!el.closest(SEVEN_MMTV_TOS_SELECTOR);
  }

  // 7MMTV creates its player-consent control in this row, which its bundled
  // cosmetic filter hides. Restore only that row; leave request blocking intact.
  function preserveSiteTos() {
    if (!isSevenMmTvHost(location.hostname)) return;
    for (const selector of SEVEN_MMTV_RESTORE_SELECTORS) {
      document.querySelectorAll(selector).forEach((row) => {
        // revert (not block): the consent row may be a table row / flex
        // item whose layout display:block would break.
        row.style.setProperty("display", "revert", "important");
        row.style.setProperty("visibility", "visible", "important");
        row.style.setProperty("opacity", "1", "important");
        row.style.setProperty("pointer-events", "auto", "important");
      });
    }
  }

  // Human-verification widgets must never be treated as ad/mask layers:
  // neutralizing one makes the check impossible to complete.
  function containsCaptcha(el) {
    const hint = `${el.id || ""} ${typeof el.className === "string" ? el.className : ""}`;
    if (CAPTCHA_HINT.test(hint)) return true;
    if (el.querySelectorAll) {
      for (const frame of el.querySelectorAll("iframe")) {
        if (CAPTCHA_HINT.test(frame.getAttribute("src") || "")) return true;
      }
    }
    return false;
  }

  function isLargeEnough(rect) {
    return rect && rect.width >= MIN_PLAYER_WIDTH && rect.height >= MIN_PLAYER_HEIGHT;
  }

  function findPlayers() {
    const players = [];
    document.querySelectorAll("video").forEach((video) => {
      if (isLargeEnough(rectOf(video))) players.push(video);
    });
    document.querySelectorAll("iframe").forEach((iframe) => {
      const rect = rectOf(iframe);
      if (!isLargeEnough(rect)) return;
      const hint = `${iframe.id} ${iframe.className} ${iframe.getAttribute("src") || ""}`;
      const ratio = rect.width / Math.max(1, rect.height);
      if (PLAYER_HINT.test(hint) || (ratio > 1.2 && ratio < 2.4)) players.push(iframe);
    });
    return players;
  }

  function coversPlayer(layerRect, playerRect) {
    if (!layerRect || !playerRect) return false;
    const overlapW = Math.min(layerRect.right, playerRect.right) - Math.max(layerRect.left, playerRect.left);
    const overlapH = Math.min(layerRect.bottom, playerRect.bottom) - Math.max(layerRect.top, playerRect.top);
    if (overlapW <= 0 || overlapH <= 0) return false;
    return (overlapW * overlapH) >= 0.7 * playerRect.width * playerRect.height;
  }

  function isDarkSolid(el) {
    const style = getComputedStyle(el);
    const bg = style.backgroundColor || "";
    const match = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
    if (!match) return false;
    const alpha = match[4] === undefined ? 1 : Number(match[4]);
    return alpha > 0.85 && Number(match[1]) < 40 && Number(match[2]) < 40 && Number(match[3]) < 40;
  }

  function hasExternalLink(el) {
    const links = el.querySelectorAll ? el.querySelectorAll("a[href]") : [];
    for (const link of links) {
      try {
        const url = new URL(link.href, location.href);
        if (/^https?:$/.test(url.protocol) && url.hostname !== location.hostname) return true;
      } catch { /* ignore */ }
    }
    if (el.tagName === "A" && el.href) {
      try {
        const url = new URL(el.href, location.href);
        if (/^https?:$/.test(url.protocol) && url.hostname !== location.hostname) return true;
      } catch { /* ignore */ }
    }
    return false;
  }

  // Decide whether the element covering the player is an ad/mask layer
  // rather than player UI. Player UI (transparent play button, control
  // bar) has none of these signals and is kept.
  function containsPlayer(el) {
    if (!el.querySelector) return false;
    if (el.querySelector("video")) return true;
    // A wrapper around a player-like iframe is the player, not a mask:
    // 7mmtv-style embed players live in such wrappers, and hiding the
    // wrapper hides the player itself.
    for (const iframe of el.querySelectorAll("iframe")) {
      const hint = `${iframe.id} ${iframe.className} ${iframe.getAttribute("src") || ""}`;
      if (PLAYER_HINT.test(hint)) return true;
    }
    return false;
  }

  function isAdOrMaskLayer(el, player, playerRect) {
    if (!el || el === player || el.contains(player) || player.contains(el)) return false;
    if (el === document.documentElement || el === document.body) return false;
    if (isSiteTosUi(el)) return false;
    if (containsCaptcha(el)) return false;
    if (containsPlayer(el)) return false;
    // Menus/dropdowns are page UI, never a mask (rou.video sort menu).
    if (el.querySelector &&
        el.querySelector("select, [role='menu'], [role='listbox']")) return false;
    const layerRect = rectOf(el);
    if (!coversPlayer(layerRect, playerRect)) return false;
    const style = getComputedStyle(el);
    const positioned = style.position === "fixed" || style.position === "absolute";
    const hintText = `${el.id || ""} ${typeof el.className === "string" ? el.className : ""}`;
    if (AD_HINT.test(hintText)) return true;
    if (hasExternalLink(el)) return true;
    if (el.querySelector && el.querySelector("iframe, img")) {
      // Leftover ad container whose creative was blocked/removed, or a
      // live ad frame sitting on the player.
      return positioned;
    }
    const text = (el.textContent || "").trim();
    const hasButton = !!(el.querySelector && el.querySelector("button, [role='button']"));
    if (isDarkSolid(el) && text.length < 40 && !hasButton) return true;
    const viewportCover = layerRect.width >= window.innerWidth * 0.9 &&
      layerRect.height >= window.innerHeight * 0.9;
    if (viewportCover && positioned && text.length < 40 && !hasButton) return true;
    return false;
  }

  function neutralize(el) {
    el.dataset.hyperPlayerReveal = "hidden";
    el.style.setProperty("pointer-events", "none", "important");
    el.style.setProperty("visibility", "hidden", "important");
  }

  function raisePlayer(player) {
    const style = getComputedStyle(player);
    if (style.visibility === "hidden") player.style.setProperty("visibility", "visible", "important");
    if (Number(style.opacity) === 0) player.style.setProperty("opacity", "1", "important");
    if (style.position === "static") player.style.setProperty("position", "relative", "important");
    player.style.setProperty("z-index", "9999", "important");
    // The wrapper often carries the stacking context; raise it too when
    // it is roughly the player's size (not a whole page column).
    const parent = player.parentElement;
    if (parent && parent !== document.body) {
      const parentRect = rectOf(parent);
      const playerRect = rectOf(player);
      if (parentRect && playerRect &&
          parentRect.width <= playerRect.width * 1.3 &&
          parentRect.height <= playerRect.height * 1.3) {
        const parentStyle = getComputedStyle(parent);
        if (parentStyle.position === "static") {
          parent.style.setProperty("position", "relative", "important");
        }
        parent.style.setProperty("z-index", "9999", "important");
      }
    }
  }

  function revealPlayer(player) {
    const playerRect = rectOf(player);
    if (!isLargeEnough(playerRect)) return false;
    const centerX = Math.min(Math.max(playerRect.left + playerRect.width / 2, 1), window.innerWidth - 1);
    const centerY = Math.min(Math.max(playerRect.top + playerRect.height / 2, 1), window.innerHeight - 1);
    if (centerY < 0 || centerY > window.innerHeight) return false;
    let removed = 0;
    for (let i = 0; i < MAX_LAYERS; i += 1) {
      const top = document.elementFromPoint(centerX, centerY);
      if (!top || top === player || player.contains(top)) break;
      if (!isAdOrMaskLayer(top, player, playerRect)) break;
      neutralize(top);
      removed += 1;
    }
    if (removed > 0) {
      raisePlayer(player);
      if (player.tagName === "VIDEO") {
        // The mask ate every tap, so native controls may be off; give
        // the user a reachable play button. Never autoplay.
        if (!player.controls) player.controls = true;
        if (player.paused && player.readyState < 2 && player.currentSrc &&
            player.networkState === HTMLMediaElement.NETWORK_EMPTY) {
          try { player.load(); } catch { /* site player owns loading */ }
        }
      }
    }
    return removed > 0;
  }

  // Cosmetic ad filters sometimes hide the player itself or a dropdown
  // menu (display:none !important). Force those back visible; this only
  // un-hides real players/menus, never ad creatives.
  function unhide(el) {
    const style = getComputedStyle(el);
    if (style.display === "none") el.style.setProperty("display", "block", "important");
    if (style.visibility === "hidden") el.style.setProperty("visibility", "visible", "important");
    if (Number(style.opacity) === 0) el.style.setProperty("opacity", "1", "important");
    if (style.pointerEvents === "none") el.style.setProperty("pointer-events", "auto", "important");
  }

  // Sites often keep a second, full-size ad/preload video hidden until it
  // is needed. Never override the site's explicit inline hiding: a forced
  // !important display would also prevent it from hiding the element again.
  function isExplicitlyHidden(el) {
    return el.style.getPropertyValue("display").trim().toLowerCase() === "none" ||
      el.style.getPropertyValue("visibility").trim().toLowerCase() === "hidden";
  }

  function unhideHiddenPlayersAndMenus() {
    document.querySelectorAll("video, iframe").forEach((el) => {
      const hint = `${el.id} ${el.className} ${el.getAttribute("src") || ""}`;
      if (el.tagName === "IFRAME" && !PLAYER_HINT.test(hint)) return;
      if (!el.getAttribute("src") && el.tagName === "IFRAME") return;
      if (isExplicitlyHidden(el)) return;
      const style = getComputedStyle(el);
      if (style.display === "none" || style.visibility === "hidden") unhide(el);
      // The wrapper may be the hidden node (cosmetic rule on container).
      let node = el.parentElement;
      for (let i = 0; node && i < 3; i += 1) {
        if (isExplicitlyHidden(node)) break;
        const nodeStyle = getComputedStyle(node);
        if (nodeStyle.display === "none" || nodeStyle.visibility === "hidden") unhide(node);
        node = node.parentElement;
      }
    });
    document.querySelectorAll(
      "[role='menu'], [role='listbox'], .dropdown-menu, .dropdown-content, .select-menu, " +
      "[class*='dropdown'], [class*='popover']"
    ).forEach((el) => {
      // Only revive a menu the page is trying to show: an expanded
      // trigger, the menu marked open, or a menu appearing right after
      // the user tapped a button (rou.video sort menu has no
      // aria-expanded; cosmetic filtering hides it on open). Closed
      // menus the site itself hides must stay hidden, so a bare
      // display:none is not enough.
      const expanded = document.querySelector("[aria-expanded='true']");
      const markedOpen = /\b(open|show|visible|active)\b/i.test(
        typeof el.className === "string" ? el.className : ""
      ) || el.getAttribute("data-state") === "open";
      const afterUiClick = Date.now() - lastUiClickAt < 2000;
      if (!expanded && !markedOpen && !afterUiClick) return;
      // A real menu holds several same-site choices; ad popups link out.
      const items = el.querySelectorAll
        ? el.querySelectorAll("a, button, li, [role='menuitem'], [role='option']")
        : [];
      if (items.length < 2 || hasExternalLink(el)) return;
      const hintText = `${el.id || ""} ${typeof el.className === "string" ? el.className : ""}`;
      if (AD_HINT.test(hintText)) return;
      const style = getComputedStyle(el);
      if (style.display === "none" || style.visibility === "hidden" ||
          style.pointerEvents === "none") unhide(el);
      // The cosmetic rule may sit on a wrapper instead of the menu.
      let node = el.parentElement;
      for (let i = 0; node && i < 2; i += 1) {
        const nodeStyle = getComputedStyle(node);
        if (nodeStyle.display === "none" || nodeStyle.visibility === "hidden") unhide(node);
        node = node.parentElement;
      }
    });
  }

  function check() {
    if (checking) return;
    checking = true;
    try {
      preserveSiteTos();
      unhideHiddenPlayersAndMenus();
      findPlayers().forEach((player) => revealPlayer(player));
    } catch { /* never break the page */ } finally {
      checking = false;
    }
  }

  function schedule() {
    if (scheduled) return;
    scheduled = window.setTimeout(() => {
      scheduled = 0;
      check();
    }, 400);
  }

  // A tap on a covering ad/mask layer must not navigate to the ad: drop
  // the layer and swallow that one click; the next tap reaches the player.
  document.addEventListener("click", (event) => {
    try {
      // Never swallow clicks on real interactive UI (sort/dropdown
      // buttons, selects, menu items): only ad click-catchers, which
      // are plain layers or external anchors, get intercepted.
      const target = event.target instanceof Element ? event.target : null;
      if (target && target.closest(
        "button, select, input, textarea, [role='button'], [role='menuitem'], [role='option']"
      )) {
        // A menu may open (and be cosmetic-hidden) right after this tap.
        lastUiClickAt = Date.now();
        schedule();
        window.setTimeout(check, 600);
        return;
      }
      for (const player of findPlayers()) {
        const playerRect = rectOf(player);
        if (!isLargeEnough(playerRect)) continue;
        const { clientX, clientY } = event;
        if (clientX < playerRect.left || clientX > playerRect.right ||
            clientY < playerRect.top || clientY > playerRect.bottom) continue;
        let node = event.target instanceof Element ? event.target : null;
        while (node && node !== document.body) {
          if (isAdOrMaskLayer(node, player, playerRect)) {
            event.preventDefault();
            event.stopPropagation();
            revealPlayer(player);
            return;
          }
          if (node === player || player.contains(node)) return;
          node = node.parentElement;
        }
      }
    } catch { /* never break clicks */ }
  }, true);

  check();
  // Ads/masks are often injected seconds after load.
  let ticks = 0;
  const timer = window.setInterval(() => {
    ticks += 1;
    check();
    if (ticks >= 15) window.clearInterval(timer);
  }, 1000);
  const observer = new MutationObserver(schedule);
  if (document.documentElement) {
    observer.observe(document.documentElement, { subtree: true, childList: true });
  }
})();
