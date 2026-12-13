// DOM-stub regression tests for public/player-reveal-content.js.
// Run: node internal-pages/test/player-reveal.test.mjs
import { readFileSync } from "node:fs";
import vm from "node:vm";
import assert from "node:assert";

const source = readFileSync(
  new URL("../public/player-reveal-content.js", import.meta.url),
  "utf8"
);

class El {
  constructor(tag, opts = {}) {
    this.tagName = tag.toUpperCase();
    this.id = opts.id || "";
    this.className = opts.className || "";
    this.attrs = opts.attrs || {};
    this.children = [];
    this.parentElement = null;
    this.dataset = {};
    this.textContent = opts.text || "";
    this.rect = opts.rect || { left: 0, top: 0, right: 400, bottom: 225, width: 400, height: 225 };
    this.computed = Object.assign(
      { position: "static", visibility: "visible", opacity: "1", display: "block",
        pointerEvents: "auto", backgroundColor: "rgba(0, 0, 0, 0)" },
      opts.computed || {}
    );
    this.styleProps = {};
    this.style = {
      getPropertyValue: (k) => this.styleProps[k] ?? opts.inline?.[k] ?? "",
      setProperty: (k, v) => { this.styleProps[k] = v; },
    };
    if (opts.src) this.attrs.src = opts.src;
    this.controls = false;
    this.paused = true;
    this.readyState = 0;
    this.networkState = 0;
    this.currentSrc = opts.src || "";
  }
  getAttribute(name) { return this.attrs[name] ?? null; }
  append(child) { child.parentElement = this; this.children.push(child); return child; }
  getBoundingClientRect() { return this.rect; }
  contains(other) {
    let node = other;
    while (node) { if (node === this) return true; node = node.parentElement; }
    return false;
  }
  matchesOne(sel) {
    sel = sel.trim();
    if (sel.startsWith(".")) return this.className.split(/\s+/).includes(sel.slice(1));
    const role = sel.match(/^\[role='([^']+)'\]$/);
    if (role) return this.attrs.role === role[1];
    const aria = sel.match(/^\[aria-expanded='([^']+)'\]$/);
    if (aria) return this.attrs["aria-expanded"] === aria[1];
    const cls = sel.match(/^\[class\*='([^']+)'\]$/);
    if (cls) return this.className.includes(cls[1]);
    return this.tagName === sel.toUpperCase();
  }
  matches(sel) { return sel.split(",").some((s) => this.matchesOne(s)); }
  closest(sel) {
    let node = this;
    while (node) { if (node.matches && node.matches(sel)) return node; node = node.parentElement; }
    return null;
  }
  querySelectorAll(sel) {
    const out = [];
    const walk = (el) => {
      for (const child of el.children) {
        if (child.matches(sel)) out.push(child);
        walk(child);
      }
    };
    walk(this);
    return out;
  }
  querySelector(sel) { return this.querySelectorAll(sel)[0] || null; }
}

function runPage(build, hostname = "example.com") {
  const body = new El("body");
  const documentElement = new El("html");
  documentElement.append(body);
  const listeners = {};
  const timers = [];
  let topElement = null;
  const document = {
    body,
    documentElement,
    querySelectorAll: (sel) => documentElement.querySelectorAll(sel),
    querySelector: (sel) => documentElement.querySelector(sel),
    elementFromPoint: () => topElement,
    addEventListener: (type, fn) => { listeners[type] = fn; },
  };
  const sandbox = {
    document,
    window: {
      innerWidth: 400, innerHeight: 800,
      setTimeout: (fn) => { timers.push(fn); return timers.length; },
      setInterval: () => 1, clearInterval: () => {},
    },
    location: { href: `https://${hostname}/watch`, hostname },
    getComputedStyle: (el) => el.computed,
    MutationObserver: class { observe() {} },
    Element: El,
    HTMLMediaElement: { NETWORK_EMPTY: 0 },
    URL,
    console,
  };
  sandbox.window.document = document;
  const api = build(body, (el) => { topElement = el; });
  vm.runInNewContext(source, sandbox);
  return { body, listeners, runTimers: () => { while (timers.length) timers.shift()(); }, ...api };
}

// 1. Wrapper containing a player iframe must never be neutralized,
//    even when it covers another large iframe (7mmtv embed player).
{
  let wrapper;
  runPage((body, setTop) => {
    const adFrame = body.append(new El("iframe", { src: "https://ads.example/banner" }));
    wrapper = body.append(new El("div", {
      className: "player-wrap",
      computed: { position: "absolute" },
    }));
    wrapper.append(new El("iframe", { src: "https://7mmtv.sx/embed/player/123" }));
    setTop(wrapper);
    return { adFrame };
  });
  assert.notEqual(wrapper.styleProps.visibility, "hidden",
    "player wrapper must not be hidden");
  console.log("ok: player iframe wrapper protected");
}

// 2. Black mask over a video is still neutralized.
{
  let mask;
  runPage((body, setTop) => {
    body.append(new El("video", { src: "https://example.com/v.mp4" }));
    mask = body.append(new El("div", {
      computed: { position: "absolute", backgroundColor: "rgb(0, 0, 0)" },
    }));
    setTop(mask);
    return {};
  });
  assert.equal(mask.styleProps.visibility, "hidden", "black mask hidden");
  console.log("ok: black mask still removed");
}

// 3. Player hidden by cosmetic filter is forced back visible.
{
  let video;
  runPage((body) => {
    video = body.append(new El("video", {
      src: "https://example.com/v.mp4",
      computed: { display: "none", visibility: "hidden" },
      rect: { left: 0, top: 0, right: 0, bottom: 0, width: 0, height: 0 },
    }));
    return {};
  });
  assert.equal(video.styleProps.display, "block", "hidden player unhidden");
  assert.equal(video.styleProps.visibility, "visible");
  console.log("ok: cosmetic-hidden player restored");
}

// 4. Sort dropdown: menu hidden by cosmetic filter is restored when the
//    trigger is expanded, and clicking the sort button is not swallowed.
{
  let menu, button, prevented = false;
  const { listeners } = runPage((body, setTop) => {
    body.append(new El("video", { src: "https://example.com/v.mp4" }));
    const bar = body.append(new El("div", {
      className: "toolbar-overlay",
      computed: { position: "absolute" },
    }));
    button = bar.append(new El("button", { attrs: { "aria-expanded": "true" } }));
    menu = bar.append(new El("div", {
      className: "dropdown-menu",
      computed: { display: "none" },
      rect: { left: 0, top: 0, right: 200, bottom: 200, width: 200, height: 200 },
    }));
    menu.append(new El("button", { text: "最新" }));
    menu.append(new El("button", { text: "最热" }));
    setTop(bar);
    return {};
  });
  assert.equal(menu.styleProps.display, "block", "dropdown menu restored");
  listeners.click({
    target: button, clientX: 200, clientY: 100,
    preventDefault: () => { prevented = true; },
    stopPropagation: () => { prevented = true; },
  });
  assert.equal(prevented, false, "sort button click must not be swallowed");
  console.log("ok: dropdown menu restored and button clickable");
}

// 5. Click on a plain ad layer over the player is still swallowed.
{
  let prevented = false, mask;
  const { listeners } = runPage((body, setTop) => {
    body.append(new El("video", { src: "https://example.com/v.mp4" }));
    mask = body.append(new El("div", {
      className: "ad-overlay",
      computed: { position: "absolute" },
    }));
    setTop(mask);
    return {};
  });
  listeners.click({
    target: mask, clientX: 200, clientY: 100,
    preventDefault: () => { prevented = true; },
    stopPropagation: () => {},
  });
  assert.equal(prevented, true, "ad layer click swallowed");
  console.log("ok: ad layer click still intercepted");
}

// 6. rou.video sort menu: no aria-expanded, cosmetic-hidden on open;
//    restored only after the user taps the sort button. A closed menu
//    with no tap stays hidden, and ad popups linking out stay hidden.
{
  let menu, button;
  const { listeners, runTimers } = runPage((body) => {
    button = body.append(new El("button", { text: "排序" }));
    menu = body.append(new El("div", {
      className: "sort-dropdown-panel",
      computed: { display: "none" },
      rect: { left: 0, top: 0, right: 200, bottom: 200, width: 200, height: 200 },
    }));
    menu.append(new El("button", { text: "最新" }));
    menu.append(new El("button", { text: "最热" }));
    return {};
  }, "rou.video");
  assert.equal(menu.styleProps.display, undefined,
    "closed menu stays hidden before any tap");
  listeners.click({
    target: button, clientX: 50, clientY: 50,
    preventDefault: () => {}, stopPropagation: () => {},
  });
  runTimers();
  assert.equal(menu.styleProps.display, "block",
    "sort menu restored after tap");
  console.log("ok: rou sort menu restored narrowly after tap");
}

// 7. 7MMTV: consent row and play overlay restored (display revert, not
//    block); a captcha layer over the player is never neutralized.
{
  let row, overlay, captcha;
  runPage((body, setTop) => {
    body.append(new El("video", { src: "https://7mmtv.sx/v.mp4" }));
    row = body.append(new El("div", {
      className: "mvspan_2_s_k_i_p_row",
      computed: { display: "none" },
    }));
    overlay = body.append(new El("div", {
      className: "player-overlay",
      computed: { display: "none" },
    }));
    captcha = body.append(new El("div", {
      className: "cf-turnstile-modal",
      computed: { position: "fixed", backgroundColor: "rgb(0, 0, 0)" },
    }));
    captcha.append(new El("iframe", {
      src: "https://challenges.cloudflare.com/turnstile/widget",
    }));
    setTop(captcha);
    return {};
  }, "7mmtv.sx");
  assert.equal(row.styleProps.display, "revert", "consent row restored");
  assert.equal(overlay.styleProps.display, "revert", "play overlay restored");
  assert.notEqual(captcha.styleProps.visibility, "hidden",
    "captcha layer must not be neutralized");
  console.log("ok: 7mmtv consent+overlay restored, captcha protected");
}

// 8. rou.video uses a separate ad video with inline display:none and a
//    higher z-index than the main player. It must remain site-controlled.
{
  let adVideo, mainVideo;
  runPage((body) => {
    const player = body.append(new El("div", { className: "rv-player" }));
    mainVideo = player.append(new El("video", { className: "rv-player-video" }));
    adVideo = player.append(new El("video", {
      inline: { display: "none" },
      computed: { display: "none", position: "absolute" },
      rect: { left: 0, top: 0, right: 0, bottom: 0, width: 0, height: 0 },
    }));
    return {};
  }, "rou.video");
  assert.equal(adVideo.styleProps.display, undefined,
    "site-hidden ad video must not be forced visible with !important");
  assert.equal(adVideo.style.getPropertyValue("display"), "none");
  assert.equal(mainVideo.styleProps.display, undefined, "main video remains untouched");
  console.log("ok: rou hidden ad video stays hidden");
}

// 9. A site may intentionally hide an entire player wrapper inline.
{
  let wrapper;
  runPage((body) => {
    wrapper = body.append(new El("div", {
      inline: { display: "none" }, computed: { display: "none" },
    }));
    wrapper.append(new El("video", { src: "https://example.com/preview.mp4" }));
    return {};
  });
  assert.equal(wrapper.styleProps.display, undefined,
    "site-hidden parent must not be forced visible");
  console.log("ok: inline-hidden player wrapper stays hidden");
}

console.log("player-reveal tests passed");
