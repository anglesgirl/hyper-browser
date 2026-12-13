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

function runPage(build) {
  const body = new El("body");
  const documentElement = new El("html");
  documentElement.append(body);
  const listeners = {};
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
      setTimeout: () => 1, setInterval: () => 1, clearInterval: () => {},
    },
    location: { href: "https://example.com/watch", hostname: "example.com" },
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
  return { body, listeners, ...api };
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

console.log("player-reveal tests passed");
