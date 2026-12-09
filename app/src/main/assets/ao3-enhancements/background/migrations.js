import "./chunk.js";

// src/background/migrations.ts
async function migrate() {
  await browser.storage.local.remove([
    "cache.kudosChecked",
    "cache.workPagesChecked",
    "cache.kudosGiven",
    "cache.bookmarked",
    "cache.subscribed"
  ]);
  let key = "cache.chapterDates", { [key]: val } = await browser.storage.local.get(key);
  if (typeof val == "string") {
    let parsed = JSON.parse(val);
    await browser.storage.local.set({ [key]: parsed });
  }
  let data = await browser.storage.local.get([
    "option.hideAuthors",
    "option.hideAuthorsList",
    "option.hideCrossovers",
    "option.hideCrossoversMaxFandoms",
    "option.hideLanguages",
    "option.hideLanguagesList",
    "option.hideTags",
    "option.hideTagsAllowList",
    "option.hideTagsDenyList"
  ]);
  if (typeof data["option.hideAuthors"] == "boolean") {
    let list = JSON.parse(data["option.hideAuthorsList"]), filters = Array.isArray(list) ? list.map((l) => ({
      userId: l
    })) : [];
    await browser.storage.local.set({
      "option.hideAuthors": { enabled: data["option.hideAuthors"], filters }
    }), await browser.storage.local.remove(["option.hideAuthorsList"]);
  }
  if (typeof data["option.hideCrossovers"] == "boolean") {
    let maxFandoms = data["option.hideCrossoversMaxFandoms"];
    await browser.storage.local.set({
      "option.hideCrossovers": { enabled: data["option.hideCrossovers"], maxFandoms }
    }), await browser.storage.local.remove(["option.hideCrossoversMaxFandoms"]);
  }
  if (typeof data["option.hideLanguages"] == "boolean") {
    let list = JSON.parse(data["option.hideLanguagesList"]), show = Array.isArray(list) ? list.map((l) => ({ label: l.text, value: l.value })) : [];
    await browser.storage.local.set({
      "option.hideLanguages": { enabled: data["option.hideLanguages"], show }
    }), await browser.storage.local.remove(["option.hideLanguagesList"]);
  }
  if (typeof data["option.hideTags"] == "boolean") {
    let oldTypeToNewType = (old) => {
      switch (old) {
        case "fandom":
          return "f" /* Fandom */;
        case "warning":
          return "w" /* ArchiveWarning */;
        case "category":
          return "c" /* Category */;
        case "relationship":
          return "R" /* Relationship */;
        case "character":
          return "C" /* Character */;
        case "freeform":
          return "F" /* Freeform */;
        default:
          return;
      }
    }, denyList = JSON.parse(data["option.hideTagsDenyList"]), allowList = JSON.parse(data["option.hideTagsAllowList"]), filters = [];
    Array.isArray(denyList) && filters.push(...denyList.map((l) => ({
      name: typeof l == "string" ? l : l.tag,
      type: oldTypeToNewType(typeof l == "string" ? "unknown" : l.type),
      matcher: "exact"
    }))), Array.isArray(allowList) && filters.push(...allowList.map((l) => ({
      name: typeof l == "string" ? l : l.tag,
      type: oldTypeToNewType(typeof l == "string" ? "unknown" : l.type),
      matcher: "exact",
      invert: !0
    }))), await browser.storage.local.set({
      "option.hideTags": { enabled: data["option.hideTags"], filters }
    }), await browser.storage.local.remove(["option.hideTagsAllowList", "option.hideTagsDenyList"]);
  }
  let theme = await browser.storage.local.get(["option.theme"]);
  if (typeof theme["option.theme"] == "string") {
    let parsed = JSON.parse(theme["option.theme"]);
    await browser.storage.local.set({ "option.theme": parsed });
  }
  let user = await browser.storage.local.get(["option.user"]);
  if (typeof user["option.user"] == "string") {
    let parsed = JSON.parse(user["option.user"]);
    typeof parsed == "object" && parsed !== null && "username" in parsed ? await browser.storage.local.set({ "option.user": { userId: parsed.username } }) : await browser.storage.local.set({ "option.user": {} });
  }
  typeof data["option.hideTags"] == "object" && Array.isArray(data["option.hideTags"].filters) && data["option.hideTags"].filters.length > 0 && data["option.hideTags"].filters.some((f) => f.matcher === "exact" && f.name === void 0) && await browser.storage.local.set({
    "option.hideTags": {
      enabled: data["option.hideTags"].enabled,
      filters: data["option.hideTags"].filters.filter((f) => f.matcher === "exact" && f.name !== void 0)
    }
  });
}
export {
  migrate
};
