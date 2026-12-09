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

// src/common/index.ts
var manifest = browser.runtime.getManifest();
createLogger(`${manifest.short_name} v${manifest.version}`, "display: inline-block; background-color: #e0005a; color: #ffffff; font-weight: bold; padding: 1px 3px; border-radius: 3px;").info();

export {
  createLogger,
  api,
  options
};
