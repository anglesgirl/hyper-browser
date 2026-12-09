(() => {
  // node_modules/.pnpm/@antfu+utils@9.3.0/node_modules/@antfu/utils/dist/index.mjs
  function toArray(array) {
    return array = array ?? [], Array.isArray(array) ? array : [array];
  }
  function notNullish(v) {
    return v != null;
  }
  function notUndefined(v) {
    return v !== void 0;
  }
  function objectMap(obj, fn) {
    return Object.fromEntries(
      Object.entries(obj).map(([k, v]) => fn(k, v)).filter(notNullish)
    );
  }
  function throttle$1(delay, callback, options2) {
    var _ref = options2 || {}, _ref$noTrailing = _ref.noTrailing, noTrailing = _ref$noTrailing === void 0 ? !1 : _ref$noTrailing, _ref$noLeading = _ref.noLeading, noLeading = _ref$noLeading === void 0 ? !1 : _ref$noLeading, _ref$debounceMode = _ref.debounceMode, debounceMode = _ref$debounceMode === void 0 ? void 0 : _ref$debounceMode, timeoutID, cancelled = !1, lastExec = 0;
    function clearExistingTimeout() {
      timeoutID && clearTimeout(timeoutID);
    }
    function cancel(options3) {
      var _ref2 = options3 || {}, _ref2$upcomingOnly = _ref2.upcomingOnly, upcomingOnly = _ref2$upcomingOnly === void 0 ? !1 : _ref2$upcomingOnly;
      clearExistingTimeout(), cancelled = !upcomingOnly;
    }
    function wrapper() {
      for (var _len = arguments.length, arguments_ = new Array(_len), _key = 0; _key < _len; _key++)
        arguments_[_key] = arguments[_key];
      var self = this, elapsed = Date.now() - lastExec;
      if (cancelled)
        return;
      function exec() {
        lastExec = Date.now(), callback.apply(self, arguments_);
      }
      function clear() {
        timeoutID = void 0;
      }
      !noLeading && debounceMode && !timeoutID && exec(), clearExistingTimeout(), debounceMode === void 0 && elapsed > delay ? noLeading ? (lastExec = Date.now(), noTrailing || (timeoutID = setTimeout(debounceMode ? clear : exec, delay))) : exec() : noTrailing !== !0 && (timeoutID = setTimeout(debounceMode ? clear : exec, debounceMode === void 0 ? delay - elapsed : delay));
    }
    return wrapper.cancel = cancel, wrapper;
  }
  function debounce$1(delay, callback, options2) {
    var _ref = options2 || {}, _ref$atBegin = _ref.atBegin, atBegin = _ref$atBegin === void 0 ? !1 : _ref$atBegin;
    return throttle$1(delay, callback, {
      debounceMode: atBegin !== !1
    });
  }
  function debounce(...args) {
    return debounce$1(...args);
  }

  // src/common/logger.ts
  var C = globalThis.console, Logger = class _Logger {
    constructor(prefix) {
      this.prefix = prefix;
    }
    prefix;
    static verbose = !0;
    get log() {
      return _Logger.verbose ? C.log.bind(C, ...this.prefix) : () => {
      };
    }
    get debug() {
      return _Logger.verbose ? C.debug.bind(C, ...this.prefix) : () => {
      };
    }
    get info() {
      return C.info.bind(C, ...this.prefix);
    }
    get warn() {
      return C.warn.bind(C, ...this.prefix);
    }
    get error() {
      return C.error.bind(C, ...this.prefix);
    }
    child(name, formatting = "color: #fff7;") {
      return new _Logger([`${this.prefix[0]}%c %c${name}`, ...this.prefix.slice(1), "", formatting]);
    }
  }, logger = new Logger(["%c[AO3E]", "color: #fff3;"]);
  function createLogger(...args) {
    return logger.child(...args);
  }
  browser.storage.local.get("option.verbose").then((value) => {
    Logger.verbose = value["option.verbose"] ?? !1;
  });

  // src/common/api.ts
  var APIMethod = class {
    constructor(name) {
      this.name = name;
      this.#boundCallback = this.callback.bind(this);
    }
    name;
    #callbacks = [];
    #boundCallback;
    async sendToBackground(...args) {
      return await browser.runtime.sendMessage({ [this.name]: args });
    }
    async sendToTab(tabIdOrFrame, ...args) {
      let tabId = typeof tabIdOrFrame == "number" ? tabIdOrFrame : tabIdOrFrame.tabId, frameId = typeof tabIdOrFrame == "number" ? void 0 : tabIdOrFrame.frameId;
      return await browser.tabs.sendMessage(tabId, { [this.name]: args }, { frameId });
    }
    addListener(cb) {
      this.#callbacks.push(cb), this.attachCallback();
    }
    removeListener(cb) {
      this.#callbacks = this.#callbacks.filter((c) => c !== cb), this.attachCallback();
    }
    hasListener(cb) {
      return this.#callbacks.includes(cb);
    }
    attachCallback() {
      this.#callbacks.length && !browser.runtime.onMessage.hasListener(this.#boundCallback) ? browser.runtime.onMessage.addListener(this.#boundCallback) : !this.#callbacks.length && browser.runtime.onMessage.hasListener(this.#boundCallback) && browser.runtime.onMessage.removeListener(this.#boundCallback);
    }
    callback(msg, _sender, sendResponse) {
      return (async () => {
        if (msg && typeof msg == "object" && this.name in msg) {
          let data = msg[this.name];
          for (let callback of this.#callbacks) {
            let result = await callback(...data);
            if (result) {
              sendResponse(result);
              return;
            }
          }
        }
      })(), !0;
    }
  };
  function createAPI() {
    return new Proxy({}, {
      get(api2, prop) {
        return api2[prop] ??= new APIMethod(prop);
      }
    });
  }
  var api = /* @__PURE__ */ createAPI();

  // src/common/storage.ts
  var onChanged = browser.storage.onChanged;
  function createStorage(details) {
    let { area, name, prefix, defaults, ignoredEvents = [] } = details, logger2 = createLogger(name), listeners = /* @__PURE__ */ new Set();
    return {
      ...details,
      get,
      set,
      addListener(listener2) {
        listeners.add(listener2), updateListener();
      },
      removeListener(listener2) {
        listeners.delete(listener2), updateListener();
      },
      hasListener(listener2) {
        return listeners.has(listener2);
      }
    };
    async function get(ids) {
      let request = toArray(ids ?? Object.keys(defaults)).map((id) => `${prefix}${id}`), rawResponse = await browser.storage[area].get(request), response = request.map((key) => {
        let id = key.substring(prefix.length);
        return [id, rawResponse[key] ?? defaults[id]];
      });
      return logger2.debug(response), ids === void 0 || Array.isArray(ids) ? Object.fromEntries(response) : response[0][1];
    }
    async function set(obj) {
      let items = objectMap(obj, (id, value) => [`${prefix}${id}`, value]);
      logger2.debug("Setting:", items), await browser.storage.local.set(items);
    }
    function listener(changes, areaName) {
      if (areaName !== "local")
        return;
      let keys = Object.keys(changes).filter((key) => key.startsWith(prefix));
      if (!keys.length)
        return;
      let entries = keys.map((key) => {
        let id = key.slice(prefix.length);
        return ignoredEvents.includes(id) ? void 0 : [id, changes[key].newValue];
      }).filter(notUndefined);
      if (entries.length) {
        logger2.debug("Change:", entries);
        let change = Object.fromEntries(entries);
        listeners.forEach((l) => l(change));
      }
    }
    function updateListener() {
      listeners.size === 0 && onChanged.hasListener(listener) ? onChanged.removeListener(listener) : onChanged.hasListener(listener) || onChanged.addListener(listener);
    }
  }

  // src/common/cache.ts
  var cache = createStorage({
    area: "local",
    name: "Cache",
    prefix: "cache.",
    defaults: {
      chapterDates: {}
    }
  });

  // src/common/constants.ts
  var ADDON_CLASS = "AO3E";

  // src/common/data.ts
  var TagType = /* @__PURE__ */ ((TagType2) => (TagType2.Rating = "r", TagType2.ArchiveWarning = "w", TagType2.Category = "c", TagType2.Fandom = "f", TagType2.Relationship = "R", TagType2.Character = "C", TagType2.Freeform = "F", TagType2))(TagType || {});
  Object.defineProperties(TagType, {
    values: {
      enumerable: !1,
      value() {
        return Object.values(TagType);
      }
    },
    toDisplayString: {
      enumerable: !1,
      value(type) {
        switch (type) {
          case "r" /* Rating */:
            return "\u5206\u7EA7";
          case "w" /* ArchiveWarning */:
            return "\u6863\u6848\u8B66\u544A";
          case "c" /* Category */:
            return "\u5206\u7C7B";
          case "f" /* Fandom */:
            return "\u540C\u4EBA\u5708";
          case "R" /* Relationship */:
            return "\u5173\u7CFB";
          case "C" /* Character */:
            return "\u89D2\u8272";
          case "F" /* Freeform */:
            return "\u9644\u52A0\u6807\u7B7E";
        }
      }
    },
    toCSSClass: {
      enumerable: !1,
      value(type) {
        switch (type) {
          // Special cases that are not in ul.tags
          case "r" /* Rating */:
            return "rating";
          case "c" /* Category */:
            return "category";
          // All other cases
          case "w" /* ArchiveWarning */:
            return "warnings";
          case "f" /* Fandom */:
            return "fandoms";
          case "R" /* Relationship */:
            return "relationships";
          case "C" /* Character */:
            return "characters";
          case "F" /* Freeform */:
            return "freeforms";
        }
      }
    }
  });

  // src/common/options.ts
  var options = createStorage({
    area: "local",
    name: "Options",
    prefix: "option.",
    ignoredEvents: ["theme", "user"],
    defaults: {
      showTotalTime: !0,
      showTotalFinish: !0,
      showChapterWords: !0,
      showChapterTime: !0,
      showChapterFinish: !0,
      showChapterDate: !0,
      wordsPerMinute: 200,
      showKudosHitsRatio: !0,
      hideShowReason: !0,
      hideCrossovers: { enabled: !0, maxFandoms: 7 },
      hideLanguages: { enabled: !1, show: [] },
      hideAuthors: { enabled: !1, filters: [] },
      hideTags: { enabled: !1, filters: [] },
      styleWidthEnabled: !0,
      styleWidth: 40,
      showStatsColumns: !0,
      forceAlignment: null,
      theme: { chosen: "inherit", current: "light" },
      user: {},
      verbose: !1
    }
  });

  // src/common/dom.ts
  var SVG_TAGS = /* @__PURE__ */ "svg,animate,animateMotion,animateTransform,circle,clipPath,color-profile,defs,desc,discard,ellipse,feBlend,feColorMatrix,feComponentTransfer,feComposite,feConvolveMatrix,feDiffuseLighting,feDisplacementMap,feDistantLight,feDropShadow,feFlood,feFuncA,feFuncB,feFuncG,feFuncR,feGaussianBlur,feImage,feMerge,feMergeNode,feMorphology,feOffset,fePointLight,feSpecularLighting,feSpotLight,feTile,feTurbulence,filter,foreignObject,g,hatch,hatchpath,image,line,linearGradient,marker,mask,mesh,meshgradient,meshpatch,meshrow,metadata,mpath,path,pattern,polygon,polyline,radialGradient,rect,set,solidcolor,stop,switch,symbol,text,textPath,title,tspan,unknown,use,view".split(","), isSVGTag = (tag) => SVG_TAGS.includes(tag), IS_NON_DIMENSIONAL = /acit|ex(?:[sgnp]|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i;
  function isFragment(type) {
    return type === DocumentFragment;
  }
  function setCSSProps(element, style) {
    for (let [name, value] of Object.entries(style))
      name.startsWith("-") ? element.style.setProperty(name, value) : typeof value == "number" && !IS_NON_DIMENSIONAL.test(name) ? element.style[name] = `${value}px` : element.style[name] = value;
  }
  function create(type) {
    return type instanceof HTMLElement || type instanceof SVGElement ? type.cloneNode(!0) : typeof type == "string" ? isSVGTag(type) ? document.createElementNS("http://www.w3.org/2000/svg", type) : document.createElement(type) : isFragment(type) ? document.createDocumentFragment() : type(type.defaultProps);
  }
  function setAttribute(element, name, value) {
    value != null && element.setAttribute(name, value);
  }
  function addChildren(parent, children) {
    for (let child of children)
      child instanceof Node ? parent.appendChild(child) : Array.isArray(child) ? addChildren(parent, child) : typeof child != "boolean" && typeof child < "u" && child !== null && parent.appendChild(document.createTextNode(child));
  }
  var booleanishAttributes = /* @__PURE__ */ new Set([
    // These attributes allow "false" as a valid value
    "contentEditable",
    "draggable",
    "spellCheck",
    "value",
    // SVG-specific
    "autoReverse",
    "externalResourcesRequired",
    "focusable",
    "preserveAlpha"
  ]);
  function h(type, attributes, ...children) {
    let element = create(type);
    if (addChildren(element, children), element instanceof DocumentFragment || !attributes)
      return element;
    for (let [name, value] of Object.entries(attributes))
      if (name === "htmlFor" && (name = "for"), name === "class" || name === "className")
        setAttribute(
          element,
          "class",
          `${element.getAttribute("class") ?? ""} ${String(value)}`.trim()
        );
      else if (name === "style" && value instanceof Object)
        setCSSProps(element, value);
      else if (name.startsWith("on")) {
        let eventName = name.slice(2).toLowerCase().replace(/^-/, "");
        element.addEventListener(eventName, value);
      } else name !== "key" && (booleanishAttributes.has(name) || value !== !1) && setAttribute(element, name, value === !0 ? "" : value);
    return element;
  }
  var Fragment = typeof DocumentFragment == "function" ? DocumentFragment : () => {
  }, React = {
    createElement: h,
    Fragment
  }, createElement = h, dom_default = React;

  // icons-jsx:~icons/jsx/line-md/close-circle.jsx
  var close_circle_default = /* @__PURE__ */ createElement("svg", { viewBox: "0 0 24 24", width: "1.2em", height: "1.2em" }, /* @__PURE__ */ createElement("g", { fill: "none", stroke: "currentColor", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-width": "2" }, /* @__PURE__ */ createElement("path", { "stroke-dasharray": "60", d: "M3 12c0 -4.97 4.03 -9 9 -9c4.97 0 9 4.03 9 9c0 4.97 -4.03 9 -9 9c-4.97 0 -9 -4.03 -9 -9Z" }, /* @__PURE__ */ createElement("animate", { fill: "freeze", attributeName: "stroke-dashoffset", dur: "0.6s", values: "60;0" })), /* @__PURE__ */ createElement("path", { "stroke-dasharray": "8", "stroke-dashoffset": "8", d: "M12 12l4 4M12 12l-4 -4M12 12l-4 4M12 12l4 -4" }, /* @__PURE__ */ createElement("animate", { fill: "freeze", attributeName: "stroke-dashoffset", begin: "0.6s", dur: "0.2s", to: "0" }))));

  // icons-jsx:~icons/jsx/line-md/confirm.jsx
  var confirm_default = /* @__PURE__ */ createElement("svg", { viewBox: "0 0 24 24", width: "1.2em", height: "1.2em" }, /* @__PURE__ */ createElement("path", { fill: "none", stroke: "currentColor", "stroke-dasharray": "26", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-width": "2", d: "M5 11l6 6l10 -10" }, /* @__PURE__ */ createElement("animate", { fill: "freeze", attributeName: "stroke-dashoffset", dur: "0.6s", values: "26;0" })));

  // src/common/toast/toast.css?inline
  var toast_default = `.container {
  --stack-gap: 10px;
  --safe-area-gap: env(safe-area-inset-bottom);
  --toast-bg: #fff;
  --toast-fg: #000;
  --toast-border-color: #eaeaea;
  --toast-width: 320px;
  position: fixed;
  bottom: calc(var(--safe-area-gap, 0px) + 20px);
  right: 20px;
  z-index: 5000;
  font-size: 14px;
  @media (max-width: 440px) {
    right: 5vw;
    --toast-width: 90vw;
  }
  .toast {
    position: absolute;
    bottom: 0;
    right: 0;
    width: var(--toast-width);
    transform: translateY(20px);
    opacity: 0;
    transition: all .4s ease;
    .inner {
      box-sizing: border-box;
      border-radius: 5px;
      border: 1px solid var(--toast-border-color);
      display: flex;
      align-items: center;
      padding: 12px;
      color: var(--toast-fg);
      background-color: var(--toast-bg);
      height: var(--height);
      transition: all .25s ease;
      box-shadow: 0 5px 10px #0006;
      .icon {
        margin-right: 10px;
      }
    }
    &:after {
      content: "";
      position: absolute;
      left: 0;
      right: 0;
      top: 100%;
      width: 100%;
      height: 1000px;
      background: transparent;
    }
    &.toast-1 {
      transform: translate(0);
      opacity: 1;
    }
    &:not(:last-child) {
      --i: calc(var(--index) - 1);
      transform: translateY(calc(1px - (var(--stack-gap) * var(--i)))) scale(calc(1 - .05 * var(--i)));
      opacity: 1;
      .inner {
        height: var(--front-height);
      }
    }
    &.toast-4 {
      opacity: 0;
    }
  }
}
.container:hover .toast {
  transform: translateY(calc(var(--hover-offset-y) - var(--stack-gap) * (var(--index) - 1)));
  .inner {
    height: var(--height);
  }
}
`;

  // src/common/toast/toast.tsx
  var toastContainer = null, instances = /* @__PURE__ */ new Set();
  function getContainer() {
    if (toastContainer)
      return toastContainer;
    let wrapper = /* @__PURE__ */ dom_default.createElement("div", null), shadow = wrapper.attachShadow({ mode: "open" }), sheet = new CSSStyleSheet();
    return sheet.replaceSync(toast_default), "wrappedJSObject" in shadow ? shadow.wrappedJSObject.adoptedStyleSheets.push(sheet) : shadow.adoptedStyleSheets = [sheet], toastContainer = /* @__PURE__ */ dom_default.createElement(
      "div",
      {
        class: "container",
        onMouseEnter: () => instances.forEach((toast2) => toast2.stop()),
        onMouseLeave: () => instances.forEach((toast2) => toast2.start())
      }
    ), shadow.appendChild(toastContainer), document.body.appendChild(wrapper), toastContainer;
  }
  var Toast = class {
    el;
    timeout;
    type;
    timeoutId = null;
    constructor(message, { timeout = 5e3, type } = {}) {
      this.el = /* @__PURE__ */ dom_default.createElement(
        "div",
        {
          class: "toast",
          "data-type": type,
          "aria-live": "polite",
          "aria-atomic": "true",
          "aria-role": "alert"
        },
        /* @__PURE__ */ dom_default.createElement("div", { class: "inner" }, type && /* @__PURE__ */ dom_default.createElement("div", { class: "icon" }, type === "success" ? /* @__PURE__ */ dom_default.createElement(confirm_default, null) : /* @__PURE__ */ dom_default.createElement(close_circle_default, null)), /* @__PURE__ */ dom_default.createElement("div", { class: "text" }, message))
      ), this.timeout = timeout, this.type = type, instances.add(this);
    }
    show() {
      getContainer().appendChild(this.el), this.start(), setTimeout(sortToast, 50);
    }
    hide() {
      let { el } = this;
      el && (el.style.opacity = "0", el.style.visibility = "hidden", el.style.transform = "translateY(10px)", this.stop(), setTimeout(() => {
        getContainer().removeChild(el), instances.delete(this), sortToast();
      }, 150));
    }
    stop() {
      this.timeoutId !== null && globalThis.clearTimeout(this.timeoutId);
    }
    start() {
      this.timeoutId = globalThis.setTimeout(() => this.hide(), this.timeout);
    }
  };
  function toast(message, options2) {
    new Toast(message, options2).show();
  }
  function sortToast() {
    let toasts = Array.from(instances).reverse().slice(0, 4), heights = [];
    toasts.forEach((toast2, index) => {
      let sortIndex = index + 1, el = toast2.el, height = +(el.getAttribute("data-height") || 0) || el.clientHeight;
      if (heights.push(height), el.className = `toast toast-${sortIndex}`, el.dataset.height = `${height}`, el.style.setProperty("--index", `${sortIndex}`), el.style.setProperty("--height", `${height}px`), el.style.setProperty("--front-height", `${heights[0]}px`), sortIndex > 1) {
        let hoverOffsetY = heights.slice(0, sortIndex - 1).reduce((res, next) => res += next, 0);
        el.style.setProperty("--hover-offset-y", `-${hoverOffsetY}px`);
      } else
        el.style.removeProperty("--hover-offset-y");
    });
  }

  // src/common/utils.ts
  function parseUser(doc) {
    let userId = doc.getElementById("header")?.querySelector('a[href^="/users/" i][href$="/preferences" i]')?.href.match(/\/users\/(.+?)\/preferences/i)?.[1];
    if (userId)
      return { userId };
  }
  var cachedToken;
  async function fetchAndParseDocument(...args) {
    let res = await safeFetch(...args);
    return parseDocument(res);
  }
  async function safeFetch(...args) {
    cachedToken = void 0;
    let res = await globalThis.fetch(...args);
    if (!res || res.status !== 200)
      throw new Error("Status was not 200 OK");
    return res;
  }
  async function parseDocument(response) {
    let text = await response.text(), doc = new DOMParser().parseFromString(text, "text/html");
    return cachedToken = doc.querySelector('meta[name="csrf-token"]')?.content, doc;
  }

  // src/common/index.ts
  var manifest = browser.runtime.getManifest();
  createLogger(`${manifest.short_name} v${manifest.version}`, "display: inline-block; background-color: #e0005a; color: #ffffff; font-weight: bold; padding: 1px 3px; border-radius: 3px;").info();

  // icons-jsx:~icons/jsx/mdi/eye-off.jsx
  var eye_off_default = /* @__PURE__ */ createElement("svg", { viewBox: "0 0 24 24", width: "1.2em", height: "1.2em" }, /* @__PURE__ */ createElement("path", { fill: "currentColor", d: "M11.83 9L15 12.16V12a3 3 0 0 0-3-3zm-4.3.8l1.55 1.55c-.05.21-.08.42-.08.65a3 3 0 0 0 3 3c.22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53a5 5 0 0 1-5-5c0-.79.2-1.53.53-2.2M2 4.27l2.28 2.28l.45.45C3.08 8.3 1.78 10 1 12c1.73 4.39 6 7.5 11 7.5c1.55 0 3.03-.3 4.38-.84l.43.42L19.73 22L21 20.73L3.27 3M12 7a5 5 0 0 1 5 5c0 .64-.13 1.26-.36 1.82l2.93 2.93c1.5-1.25 2.7-2.89 3.43-4.75c-1.73-4.39-6-7.5-11-7.5c-1.4 0-2.74.25-4 .7l2.17 2.15C10.74 7.13 11.35 7 12 7" }));

  // icons-jsx:~icons/jsx/mdi/eye.jsx
  var eye_default = /* @__PURE__ */ createElement("svg", { viewBox: "0 0 24 24", width: "1.2em", height: "1.2em" }, /* @__PURE__ */ createElement("path", { fill: "currentColor", d: "M12 9a3 3 0 0 0-3 3a3 3 0 0 0 3 3a3 3 0 0 0 3-3a3 3 0 0 0-3-3m0 8a5 5 0 0 1-5-5a5 5 0 0 1 5-5a5 5 0 0 1 5 5a5 5 0 0 1-5 5m0-12.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5" }));

  // src/content_script/Unit.ts
  var Unit = class {
    constructor(options2) {
      this.options = options2;
    }
    options;
    static get logger() {
      return logger.child(this.name);
    }
    get logger() {
      return this.constructor.logger;
    }
    static get name() {
      return "Unit";
    }
    get name() {
      return this.constructor.name;
    }
    static async clean() {
    }
    get enabled() {
      return !1;
    }
    async ready() {
    }
  };

  // src/content_script/utils.tsx
  function getTag(linkUrl) {
    let url = new URL(linkUrl), a = document.querySelector(`a[href="${url.pathname}"]`);
    if (a)
      return getTagFromElement(a);
  }
  function getTagFromElement(tagElement) {
    let parent = tagElement?.closest(".fandoms,li"), tagType;
    for (let type of TagType.values()) {
      let cssClass = TagType.toCSSClass(type);
      if (parent?.classList.contains(cssClass)) {
        tagType = type;
        break;
      }
    }
    return {
      name: tagElement.textContent,
      type: tagType
    };
  }
  function isDarkTheme() {
    let bgColor = window.getComputedStyle(document.body).backgroundColor;
    return bgColor && bgColor !== "rgba(0, 0, 0, 0)" && bgColor !== "transparent" ? isDark(bgColor) : !1;
  }
  function isDark(color) {
    let rgbMatch = color.match(
      /rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/
    );
    if (rgbMatch) {
      let r = Number.parseFloat(rgbMatch[1]), g = Number.parseFloat(rgbMatch[2]), b = Number.parseFloat(rgbMatch[3]);
      return 0.299 * r + 0.587 * g + 0.114 * b < 128;
    }
    return !1;
  }

  // src/content_script/units/HideWorks.tsx
  var BLURB_WRAPPER_CLASS = `${ADDON_CLASS}--hide-works--wrapper`;
  function addHideReason(reasons, key, reason) {
    key in reasons || (reasons[key] = []), reasons[key].push(reason);
  }
  var HideWorks = class extends Unit {
    static get name() {
      return "HideWorks";
    }
    get enabled() {
      return this.options.hideCrossovers.enabled || this.options.hideLanguages.enabled || this.options.hideAuthors.enabled || this.options.hideTags.enabled;
    }
    static async clean() {
      let wrappers = document.querySelectorAll(`.${BLURB_WRAPPER_CLASS}`);
      this.logger.debug("Cleaning wrappers", wrappers);
      for (let wrapper of wrappers) {
        let parent = wrapper.parentNode;
        delete parent.dataset.ao3eHidden, wrapper.parentNode.append(...wrapper.childNodes), wrapper.remove();
      }
    }
    async ready() {
      this.logger.debug("Hiding works...");
      let blurbElements = document.querySelectorAll(".blurb");
      for (let blurbElement of blurbElements) {
        let blurb = getBlurb(blurbElement), hideReasons = this.processBlurb(blurb);
        Object.keys(hideReasons).length !== 0 && this.hideWork(blurbElement, hideReasons);
      }
    }
    processBlurb(blurb) {
      let { options: { hideLanguages, hideAuthors, hideCrossovers, hideTags } } = this, hideReasons = {};
      hideLanguages?.enabled && blurb.language && !hideLanguages.show.some((e) => e.label === blurb.language) && addHideReason(hideReasons, "\u8BED\u8A00", blurb.language), hideCrossovers?.enabled && blurb.fandoms.length > hideCrossovers.maxFandoms && addHideReason(hideReasons, "\u540C\u4EBA\u5708\u8FC7\u591A", `${blurb.fandoms.length} > ${hideCrossovers.maxFandoms}`);
      let tagMatches = hideTags?.enabled ? blurb.tags.map((tag) => hideTags.filters.find((filter) => tagFilterMatchesTag(filter, tag))).filter((e) => e !== void 0) : [], authorFilters = hideAuthors?.enabled ? blurb.authors.map((author) => hideAuthors.filters.find((filter) => filter.userId === author.userId && (filter.pseud === void 0 || filter.pseud === author.pseud))).filter((e) => e !== void 0) : [], pseudMatches = hideAuthors?.enabled ? blurb.authors.map((author) => hideAuthors.filters.find((filter) => filter.userId === author.userId && filter.pseud !== void 0 && filter.pseud === author.pseud)).filter((e) => e !== void 0) : [];
      if ([...tagMatches, ...authorFilters, ...pseudMatches].some((f) => f?.invert))
        return hideReasons;
      for (let tagFilter of tagMatches)
        addHideReason(hideReasons, tagFilter.type ? TagType.toDisplayString(tagFilter.type) : "\u6807\u7B7E", tagFilter.name);
      for (let authorFilter of authorFilters)
        addHideReason(hideReasons, "\u4F5C\u8005", authorFilter.userId);
      for (let authorFilter of pseudMatches)
        addHideReason(hideReasons, "\u4F5C\u8005", `${authorFilter.userId} (${authorFilter.pseud})`);
      return hideReasons;
    }
    hideWork(blurb, reasons) {
      this.logger.debug("Hiding:", blurb);
      let wrapper = /* @__PURE__ */ dom_default.createElement("div", { class: BLURB_WRAPPER_CLASS, "data-ao3e-hidden": !0 });
      if (wrapper.append(...blurb.childNodes), blurb.append(wrapper), !this.options.hideShowReason) {
        blurb.hidden = !0;
        return;
      }
      let reasonText = Object.entries(reasons).map(([key, vals]) => `${key}: ${vals.join(", ")}`).join(" | "), isHiddenSpan = /* @__PURE__ */ dom_default.createElement("span", { title: "\u6B64\u4F5C\u54C1\u5DF2\u9690\u85CF\u3002" }, /* @__PURE__ */ dom_default.createElement(eye_off_default, null)), wasHiddenSpan = /* @__PURE__ */ dom_default.createElement("span", { title: "\u6B64\u4F5C\u54C1\u6B64\u524D\u5DF2\u9690\u85CF\u3002" }, /* @__PURE__ */ dom_default.createElement(eye_default, null)), showButtonSpan = /* @__PURE__ */ dom_default.createElement("span", null, /* @__PURE__ */ dom_default.createElement(eye_default, null), " ", "\u663E\u793A"), hideButtonSpan = /* @__PURE__ */ dom_default.createElement("span", null, /* @__PURE__ */ dom_default.createElement(eye_off_default, null), " ", "\u9690\u85CF"), toggleButton = /* @__PURE__ */ dom_default.createElement("button", null, showButtonSpan), msg = /* @__PURE__ */ dom_default.createElement("div", { class: `${ADDON_CLASS}  ${ADDON_CLASS}--hide-works--msg` }, /* @__PURE__ */ dom_default.createElement("div", null, isHiddenSpan, /* @__PURE__ */ dom_default.createElement("em", null, reasonText)), /* @__PURE__ */ dom_default.createElement("div", { class: "actions" }, toggleButton));
      toggleButton.addEventListener("click", (e) => {
        e.preventDefault(), wrapper.dataset.ao3eHidden !== void 0 ? (isHiddenSpan.parentNode.replaceChild(wasHiddenSpan, isHiddenSpan), toggleButton.replaceChild(hideButtonSpan, showButtonSpan), delete wrapper.dataset.ao3eHidden) : (wasHiddenSpan.parentNode.replaceChild(isHiddenSpan, wasHiddenSpan), toggleButton.replaceChild(showButtonSpan, hideButtonSpan), wrapper.dataset.ao3eHidden = "");
      }), blurb.insertBefore(msg, blurb.childNodes[0]);
    }
  };
  function getBlurb(blurbElement) {
    let language = blurbElement.querySelector("dd.language")?.textContent, fandoms = Array.from(blurbElement.querySelectorAll(".fandoms a")).map(
      (fandom) => fandom.textContent
    ), authors = Array.from(
      blurbElement.querySelectorAll(".heading a[rel=author]")
    ).map((author) => {
      let parts = new URL(author.href).pathname.split("/");
      return {
        userId: parts[2],
        pseud: parts[4]
      };
    }), tags = [
      ...Array.from(blurbElement.querySelector(".required-tags .rating")?.textContent?.split(",") || []).map((name) => ({
        name: name.trim(),
        type: "r"
      })),
      ...Array.from(blurbElement.querySelector(".required-tags .category")?.textContent?.split(",") || []).map((name) => ({
        name: name.trim(),
        type: "c"
      })),
      ...Array.from(blurbElement.querySelectorAll(".fandoms .tag")).map((tag) => ({
        name: tag.textContent,
        type: "f"
      })),
      ...Array.from(
        blurbElement.querySelectorAll(":not(.own) > ul.tags .tag")
      ).map((tag) => getTagFromElement(tag))
    ];
    return { language, fandoms, authors, tags };
  }
  function tagFilterMatchesTag(filter, tag) {
    return filter.type !== void 0 && filter.type !== tag.type ? !1 : filter.matcher === "contains" ? tag.name.toLowerCase().includes(filter.name.toLowerCase()) : filter.matcher === "regex" ? new RegExp(filter.name.toLowerCase()).test(tag.name.toLowerCase()) : filter.name === tag.name;
  }

  // src/content_script/units/OptionsUpdater.tsx
  var OptionsUpdater = class _OptionsUpdater extends Unit {
    // Make sure this only runs once
    static hasUpdated = !1;
    static get name() {
      return "OptionsUpdater";
    }
    get enabled() {
      return !_OptionsUpdater.hasUpdated;
    }
    async ready() {
      let theme = isDarkTheme() ? "dark" : "light";
      theme !== this.options.theme.current && (this.logger.warn(
        `Current theme ${theme} did not match stored ${this.options.theme.current}.`
      ), this.options.theme.current = theme, await options.set({ theme: this.options.theme }), _OptionsUpdater.hasUpdated = !0);
      let user = parseUser(document);
      user && user.userId !== this.options.user?.userId && (this.logger.warn(`Current user ${user.userId} did not match stored ${this.options.user?.userId}.`), this.options.user = user, await options.set({ user: this.options.user }), _OptionsUpdater.hasUpdated = !0);
    }
  };

  // icons-jsx:~icons/jsx/mdi/refresh.jsx
  var refresh_default = /* @__PURE__ */ createElement("svg", { viewBox: "0 0 24 24", width: "1.2em", height: "1.2em" }, /* @__PURE__ */ createElement("path", { fill: "currentColor", d: "M17.65 6.35A7.96 7.96 0 0 0 12 4a8 8 0 0 0-8 8a8 8 0 0 0 8 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0 1 12 18a6 6 0 0 1-6-6a6 6 0 0 1 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4z" }));

  // src/content_script/units/Stats/utils.tsx
  function processTime(delta) {
    let days = Math.floor(delta / 86400);
    delta -= days * 86400;
    let hours = Math.floor(delta / 3600) % 24;
    delta -= hours * 3600;
    let minutes = Math.floor(delta / 60) % 60;
    return delta -= minutes * 60, days === 0 && hours === 0 && minutes === 0 && (minutes = 1), [days, hours, minutes];
  }
  function formatDuration(totalSeconds) {
    let [days, hours, minutes] = processTime(totalSeconds);
    return Object.entries({ \u5929: days, \u5C0F\u65F6: hours, \u5206\u949F: minutes }).map(([type, amount]) => amount ? `${amount}${type}` : null).filter((x) => x !== null).join("\u3001");
  }
  function formatTime(date) {
    return `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
  }
  function formatFinishAt(totalSeconds) {
    let now = Date.now(), completion = new Date(now + totalSeconds * 1e3), formatted = formatTime(completion), dateDiff = Math.floor((completion.getTime() - now) / (1e3 * 60 * 60 * 24));
    return dateDiff === 1 ? formatted = `\u660E\u5929 ${formatted}` : dateDiff > 1 && (formatted = `${dateDiff} \u5929\u540E ${formatted}`), formatted;
  }
  function finishAtValueElement(totalSeconds) {
    let valueElement, calcData = () => {
      let value = formatFinishAt(totalSeconds), title = `\u6309\u5F53\u524D\u65F6\u95F4 ${formatTime(/* @__PURE__ */ new Date())} \u8BA1\u7B97\u3002\u70B9\u51FB\u4EE5\u66F4\u65B0\u3002`;
      return {
        value,
        title,
        ariaLabel: `${value}. ${title}`
      };
    }, refresh = () => {
      let data2 = calcData();
      valueElement.querySelector(".time").textContent = data2.value, valueElement.title = data2.title, valueElement.setAttribute("aria-label", data2.ariaLabel);
    }, refreshKey = (e) => {
      (e.key === " " || e.key === "Enter") && (e.preventDefault(), refresh());
    }, data = calcData();
    return valueElement = /* @__PURE__ */ dom_default.createElement(
      "span",
      {
        title: data.title,
        "aria-label": data.ariaLabel,
        tabIndex: 0,
        onClick: refresh,
        onKeyDown: refreshKey,
        role: "button"
      },
      /* @__PURE__ */ dom_default.createElement("span", { class: "time" }, data.value),
      /* @__PURE__ */ dom_default.createElement(refresh_default, null)
    ), valueElement;
  }

  // src/content_script/units/Stats/ChapterStats.tsx
  var ChapterStats = class extends Unit {
    static get name() {
      return "ChapterStats";
    }
    get enabled() {
      return this.options.showChapterWords || this.options.showChapterTime || this.options.showChapterFinish || this.options.showChapterDate;
    }
    async ready() {
      let chapters = document.querySelectorAll("#chapters > div.chapter");
      if (chapters.length === 0)
        return;
      this.logger.debug("Adding to chapters: ", chapters);
      let chapterDates = this.options.showChapterDate ? await this.getChapterDates(chapters) : [];
      for (let chapter of chapters) {
        let lastPrefaceModule = chapter.querySelector(
          ".chapter.preface.group:first-of-type > :last-child"
        ), chapterStats = [];
        if ((this.options.showChapterWords || this.options.showChapterTime || this.options.showChapterFinish) && this.addWordsAndTime(chapter, chapterStats), this.options.showChapterDate) {
          let workId = new URL(document.location.toString()).pathname.split("/")[2], value = chapterDates[Number.parseInt(chapter.id.substring(8)) - 1];
          chapterStats.push({
            label: "\u53D1\u5E03\u4E8E\uFF1A",
            value: /* @__PURE__ */ dom_default.createElement("a", { href: `https://archiveofourown.org/works/${workId}/navigate` }, value),
            klass: "published"
          });
        }
        let moduleElement = /* @__PURE__ */ dom_default.createElement(
          "div",
          {
            id: "chapter-stats",
            class: `${ADDON_CLASS}  ${ADDON_CLASS}--chapter-stats module`,
            role: "complementary"
          },
          /* @__PURE__ */ dom_default.createElement("h3", { class: "heading" }, "\u7AE0\u8282\u7EDF\u8BA1\uFF1A"),
          /* @__PURE__ */ dom_default.createElement("blockquote", { class: "meta" }, /* @__PURE__ */ dom_default.createElement("dl", { class: "stats" }, chapterStats.map(({ label, value, klass }) => /* @__PURE__ */ dom_default.createElement("div", null, /* @__PURE__ */ dom_default.createElement("dt", { class: klass }, label), /* @__PURE__ */ dom_default.createElement("dd", { class: klass }, value)))))
        );
        lastPrefaceModule.parentNode.insertBefore(
          moduleElement,
          lastPrefaceModule.nextSibling
        );
      }
    }
    addWordsAndTime(chapter, chapterStats) {
      let chapterTextElement = chapter.querySelector(
        '.userstuff[role="article"]'
      );
      if (!chapterTextElement)
        return;
      let chapterWordCount = chapterTextElement.textContent.split(/\s+/).length, totalSeconds = chapterWordCount / this.options.wordsPerMinute * 60;
      this.options.showChapterWords && chapterStats.push({
        label: "\u5B57\u6570\uFF1A",
        value: `${chapterWordCount}`,
        klass: "words"
      }), this.options.showChapterTime && chapterStats.push({
        label: "\u9605\u8BFB\u65F6\u957F\uFF1A",
        value: `${formatDuration(totalSeconds)}`,
        klass: "reading-time"
      }), this.options.showChapterFinish && chapterStats.push({
        label: "\u9884\u8BA1\u8BFB\u5B8C\u65F6\u95F4\uFF1A",
        value: finishAtValueElement(totalSeconds),
        klass: "finish-at"
      });
    }
    async getChapterDates(chapters) {
      let lastChapter = chapters[chapters.length - 1], lastChapterNum = Number.parseInt(lastChapter.id.substring(8)) - 1, workId = new URL(document.location.toString()).pathname.split("/")[2];
      if (!workId)
        return [];
      let chapterDatesCache = await cache.get("chapterDates"), chapterDates = chapterDatesCache[workId];
      if (chapterDates === void 0 || chapterDates.length < lastChapterNum) {
        chapterDates = [], this.logger.debug("Cached chapterDates was", JSON.stringify(chapterDates), "Fetching...");
        try {
          let navigateUrl = `https://archiveofourown.org/works/${workId}/navigate`, chapterDatetimes = (await fetchAndParseDocument(navigateUrl)).querySelectorAll(
            ".chapter.index li .datetime"
          );
          for (let chapterDatetime of chapterDatetimes)
            chapterDates.push(chapterDatetime.textContent.slice(1, -1));
          chapterDatesCache[workId] = chapterDates, await cache.set({ chapterDates: chapterDatesCache });
        } catch (err) {
          this.logger.error(err);
        }
      }
      return chapterDates;
    }
  };

  // src/content_script/units/Stats/TotalStats.tsx
  var TotalStats = class extends Unit {
    static get name() {
      return "TotalStats";
    }
    get enabled() {
      return !0;
    }
    static async clean() {
      let statsElements = document.querySelectorAll("dl.stats");
      this.logger.debug("Cleaning stats elements: ", statsElements);
      for (let statsElement of statsElements) {
        let divs = statsElement.querySelectorAll("div");
        for (let div of divs)
          statsElement.append(...div.childNodes), div.remove();
      }
    }
    async ready() {
      let statsElements = document.querySelectorAll("dl.stats");
      this.logger.debug("Adding to stats elements: ", statsElements);
      for (let statsElement of statsElements)
        this.fixDl(statsElement), (this.options.showTotalTime || this.options.showTotalFinish) && this.addTotalTime(statsElement), this.options.showKudosHitsRatio && this.addKudosHitsRatio(statsElement);
    }
    fixDl(statsElement) {
      for (let child of statsElement.childNodes)
        child.nodeType === 3 && !/\S/.test(child.nodeValue ?? "") && statsElement.removeChild(child);
      let dts = Array.from(statsElement.querySelectorAll("dt")), dds = Array.from(statsElement.querySelectorAll("dd")), fragment = document.createDocumentFragment();
      for (let [dt, dd] of dts.map((e, i) => [e, dds[i]])) {
        let wrapper = /* @__PURE__ */ dom_default.createElement("div", { class: dt.className }, dt, dd);
        fragment.append(wrapper);
      }
      statsElement.append(fragment);
    }
    addTotalTime(statsElement) {
      let wordsElement = statsElement.querySelector("dd.words");
      if (!wordsElement) {
        if (wordsElement = Array.from(statsElement.querySelectorAll("dt")).find(
          (el) => el.textContent === "Words:"
        ) || null, !wordsElement)
          return;
        wordsElement = wordsElement.nextSibling;
      }
      let totalSeconds = Number.parseInt(wordsElement.textContent.replace(/,/g, "")) / this.options.wordsPerMinute * 60, beforeNode = wordsElement.parentNode.nextSibling, parentNode = beforeNode.parentNode, readingTime = formatDuration(totalSeconds);
      this.options.showTotalTime && (beforeNode = this.addStatsItem(
        "reading-time",
        "\u9605\u8BFB\u65F6\u957F\uFF1A",
        readingTime,
        parentNode,
        beforeNode
      ).nextSibling), this.options.showTotalFinish && this.addStatsItem(
        "finish-at",
        "\u9884\u8BA1\u8BFB\u5B8C\u65F6\u95F4\uFF1A",
        finishAtValueElement(totalSeconds),
        parentNode,
        beforeNode
      );
    }
    addKudosHitsRatio(statsElement) {
      let kudosElement = statsElement.querySelector("dd.kudos"), hitsElement = statsElement.querySelector("dd.hits");
      if (kudosElement === null || hitsElement === null)
        return;
      let kudos = Number.parseInt(kudosElement.textContent.replace(/,/g, "")), hits = Number.parseInt(hitsElement.textContent.replace(/,/g, ""));
      if (hits < 1)
        return;
      let ratioPercent = `${(kudos / hits * 100).toFixed(2)}%`;
      this.addStatsItem(
        "kudos-hits-ratio",
        "\u8D5E\u6570/\u70B9\u51FB\u6570\uFF1A",
        ratioPercent,
        statsElement,
        hitsElement.nextSibling
      );
    }
    addStatsItem(klass, label, value, parent, beforeElement) {
      let element = (
        // Need ADDON_CLASS on children too, as this.clean removes the wrapper div
        /* @__PURE__ */ dom_default.createElement("div", { class: ADDON_CLASS }, /* @__PURE__ */ dom_default.createElement("dt", { class: `${ADDON_CLASS}  ${klass}` }, label), /* @__PURE__ */ dom_default.createElement("dd", { class: `${ADDON_CLASS}  ${klass}` }, value))
      );
      return parent.insertBefore(element, beforeElement), element;
    }
  };

  // src/content_script/units/Stats/Stats.ts
  var Stats = class extends Unit {
    total;
    chapter;
    constructor(options2) {
      super(options2), this.total = new TotalStats(options2), this.chapter = new ChapterStats(options2);
    }
    get name() {
      return "Stats";
    }
    get enabled() {
      return !0;
    }
    static async clean() {
      await TotalStats.clean(), await ChapterStats.clean();
      for (let statValueElement of document.querySelectorAll("dl.stats dd")) {
        let original = statValueElement.dataset.ao3eOriginal;
        original && (statValueElement.textContent = original), delete statValueElement.dataset.ao3eOriginal;
      }
    }
    async ready() {
      this.total.enabled && await this.total.ready(), this.chapter.enabled && await this.chapter.ready();
      for (let statValueElement of document.querySelectorAll("dl.stats dd")) {
        statValueElement.querySelector("a") && (statValueElement = statValueElement.querySelector("a"));
        let statNumericValues = statValueElement.textContent.replace(/,/g, "").split("/").map((val) => [!Number.isNaN(+val), val]);
        statNumericValues.some(([isNum]) => isNum) && (statValueElement.dataset.ao3eOriginal = statValueElement.textContent, statValueElement.textContent = statNumericValues.map(([isNum, val]) => isNum ? val.replace(/\B(?=(\d{3})+(?!\d))/g, "\u2009") : val).join("/"));
      }
    }
  };

  // src/content_script/units/StyleTweaks.tsx
  var StyleTweaks = class extends Unit {
    get name() {
      return "StyleTweaks";
    }
    get enabled() {
      return this.options.styleWidthEnabled || this.options.showStatsColumns;
    }
    async ready() {
      let styleTag = document.createElement("style");
      styleTag.classList.add(ADDON_CLASS), document.head.appendChild(styleTag);
      let sheet = styleTag.sheet;
      this.options.styleWidthEnabled && (this.insertRule(
        sheet,
        `#workskin {
          width: ${100 - this.options.styleWidth}%
        }`
      ), this.insertRule(
        sheet,
        `.preface {
          margin: 0 !important
        }`
      )), this.options.showStatsColumns && this.insertRule(
        sheet,
        `dl.stats > div {
          display: flex !important;
          flex-direction: column !important;
          align-items: flex-start;
          margin-right: 1em;
          margin-bottom: 0.25em;
        }`
      ), this.options.forceAlignment && this.insertRule(
        sheet,
        `.userstuff * {
          text-align: ${this.options.forceAlignment} !important;
        }`
      ), this.logger.debug(
        "Using style tweaks rules: ",
        Array.from(sheet.cssRules).map((rule) => rule.cssText)
      );
    }
    insertRule(sheet, rule) {
      sheet.insertRule(rule, sheet.cssRules.length);
    }
  };

  // icons-jsx:~icons/jsx/ao3e/icon.jsx
  var icon_default = /* @__PURE__ */ createElement("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", color: "#970000", viewBox: "0 0 24 24" }, /* @__PURE__ */ createElement("g", { fill: "currentColor" }, /* @__PURE__ */ createElement("path", { d: "M23 8.662c.284-.13.696-.411.836-.246.21.251-.458.475-.747.663-.916.6-1.728 1.225-2.473 2.046-.957 1.057-1.94 2.372-2.545 3.812.617.032 3.016.156 3.594 1.478.463 1.06-.387 2.153-1.318 2.623.662.413 1.807.943 1.742 1.895-.158 2.339-3.69 2.237-5.17.694-.243-.289-.357-.482-.25-.578.152-.133.326.186.676.476.224.186.376.25.57.353 1.3.682 3.334.402 3.473-.79.064-.554-.663-.954-1.215-1.203-.497-.223-1.511-.385-1.491-.95.02-.553.523-.45 1.028-.649.549-.217 1.002-.9 1.001-1.114-.005-.904-2.058-.887-3.216-.919-.274.605-.47 1.224-.69 2.155-.14.582-.151 1.894-.747 2.025-.736.164-1.012-.476-1.453-.989-.593-.689-1.433-1.634-1.938-2.22-3.028 1.001-5.384 2.088-8.243 3.707-1.309.74-2.06 1.587-2.54 1.351-.396-.193-.34-.632-.147-.885.392-.52.925-1.223 1.393-1.885.6-.848 1.053-1.664 1.371-2.44.69-1.686 1.228-4.713 1.473-5.85.087-.412.308-.348.321-.148.027.418-.237 2.044-.29 2.38-.435 2.775-.77 4.402-2.005 6.338 2.192-1.356 4.797-3.014 7.58-3.949-2.833-3.254-5.827-6.335-9.991-8.277-.638-.363-1.673-.44-1.673-.684 0-.27.78-.06 1.04.007 2.38.595 4.81 2.137 6.591 3.438 2.141 1.565 4.706 3.96 5.67 5.073.656-.226 2.282-.456 3.69-.495.75-1.578 2.545-4.012 4.78-5.433.412-.263.84-.593 1.313-.81m-8.58 8.058c.423.427.741.932 1.109 1.395.173-.589.404-1.214.642-1.755-.618.082-1.28.203-1.75.36", style: "stroke-width:0.998344" }), /* @__PURE__ */ createElement("path", { d: "M19.196 5.532h-.437a.673.673 0 0 1-.656-.674.63.63 0 0 1 .215-.474l.282-.277a.707.707 0 0 0 0-1.004l-.641-.636a.72.72 0 0 0-.504-.201.73.73 0 0 0-.503.201l-.27.27a.65.65 0 0 1-.49.222c-.368 0-.676-.299-.676-.653v-.44a.72.72 0 0 0-.705-.722h-.875a.715.715 0 0 0-.702.722v.437c0 .354-.308.653-.676.653a.64.64 0 0 1-.478-.213l-.279-.276a.7.7 0 0 0-.503-.201.73.73 0 0 0-.504.201l-.647.633a.71.71 0 0 0 0 1.002l.27.27c.144.13.225.302.225.486a.67.67 0 0 1-.656.674h-.438c-.394 0-.725.307-.725.699v.874c0 .389.331.7.725.7h.438c.356 0 .656.308.656.673 0 .184-.081.357-.225.486l-.27.268a.71.71 0 0 0 0 1.001l.641.639c.127.13.314.201.504.201s.374-.074.503-.201l.28-.276a.64.64 0 0 1 .477-.213c.369 0 .676.299.676.653v.437c0 .389.311.723.705.723h.875c.391 0 .702-.331.702-.723v-.437c0-.354.308-.653.676-.653a.67.67 0 0 1 .49.221l.27.27a.726.726 0 0 0 1.007 0l.642-.638a.71.71 0 0 0 0-1.004l-.282-.276a.63.63 0 0 1-.216-.475c0-.368.3-.673.656-.673h.437c.392 0 .67-.308.67-.7v-.877c.006-.392-.273-.7-.664-.7m-2.523 1.136a2.301 2.301 0 1 1-4.604 0 2.301 2.301 0 1 1 4.604 0", style: "stroke-width:0.0287735" })));

  // icons-jsx:~icons/jsx/mdi/openInNew.jsx
  var openInNew_default = /* @__PURE__ */ createElement("svg", { viewBox: "0 0 24 24", width: "1.2em", height: "1.2em" }, /* @__PURE__ */ createElement("path", { fill: "currentColor", d: "M14 3v2h3.59l-9.83 9.83l1.41 1.41L19 6.41V10h2V3m-2 16H5V5h7V3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7h-2z" }));

  // src/content_script/units/Tools.tsx
  var Tools = class extends Unit {
    get name() {
      return "Tools";
    }
    get enabled() {
      return !0;
    }
    async ready() {
      this.logger.debug("Adding dropdown button.");
      let primaryNavigation = document.querySelector(
        "#header ul.primary.navigation"
      ), lastDropdown = Array.from(
        primaryNavigation.querySelectorAll(":scope > li.dropdown")
      ).pop(), dropdownEl = /* @__PURE__ */ dom_default.createElement(
        "li",
        {
          class: `dropdown ${ADDON_CLASS}  ${ADDON_CLASS}--tools`,
          "aria-haspopup": "true"
        },
        /* @__PURE__ */ dom_default.createElement(
          "a",
          {
            href: "#",
            class: "dropdown-toggle",
            "data-toggle": "dropdown"
          },
          /* @__PURE__ */ dom_default.createElement(icon_default, null),
          /* @__PURE__ */ dom_default.createElement("span", null, "AO3 \u589E\u5F3A\u529F\u80FD")
        ),
        /* @__PURE__ */ dom_default.createElement("ul", { class: "dropdown-menu menu", role: "menu" })
      );
      primaryNavigation.insertBefore(dropdownEl, lastDropdown.nextElementSibling), this.addTool(
        "options",
        /* @__PURE__ */ dom_default.createElement(
          "a",
          {
            href: "#",
            onClick: (e) => {
              e.preventDefault(), api.openOptionsPage.sendToBackground();
            }
          },
          /* @__PURE__ */ dom_default.createElement("span", null, "\u9009\u9879"),
          /* @__PURE__ */ dom_default.createElement(openInNew_default, null)
        )
      );
    }
    addTool(id, innerEl) {
      let el = /* @__PURE__ */ dom_default.createElement("li", { role: "menuitem", class: `${ADDON_CLASS}--tools--${id}` }, innerEl);
      return document.querySelector(`.${ADDON_CLASS}--tools ul`).append(el), el;
    }
  };

  // src/content_script/units/index.ts
  var UNITS = [
    StyleTweaks,
    HideWorks,
    Tools,
    Stats,
    OptionsUpdater
  ];

  // src/content_script/content_script.ts
  async function clean() {
    logger.info("Cleaning up..."), await Promise.all(UNITS.map((u) => u.clean()));
    let toRemove = document.querySelectorAll(`.${ADDON_CLASS}`);
    toRemove.length && (logger.debug("Removing old elements: ", toRemove), toRemove.forEach((el) => {
      el.remove();
    }));
  }
  async function run() {
    let opts = await options.get(), enabled = UNITS.map((U) => new U(opts)).filter((u) => u.enabled);
    logger.info("Enabled units:", enabled.map((u) => u.name)), document.readyState !== "loading" ? await clean() : await waitForReady(), await Promise.all(enabled.map((u) => u.ready()));
  }
  function waitForReady() {
    return new Promise((resolve) => {
      document.addEventListener("DOMContentLoaded", () => resolve());
    });
  }
  var debouncedRun = debounce(500, () => {
    run().catch((err) => {
      logger.error(err);
    });
  });
  options.addListener(() => {
    logger.info("Options have changed, reloading."), debouncedRun();
  });
  api.getTag.addListener(async (linkUrl) => getTag(linkUrl));
  api.toast.addListener(async (...args) => {
    toast(...args);
  });
  run().catch((err) => {
    logger.error(err);
  });
})();
