import {
  api,
  createLogger,
  options
} from "./chunk.js";

// src/background/menus.ts
var lastMenuInstanceId = 0, nextMenuInstanceId = 1, COMMON_MENU_PROPS = {
  contexts: ["link"],
  documentUrlPatterns: ["*://*.archiveofourown.org/*"],
  type: "checkbox"
}, TAG_URL_PATTERNS = ["*://*.archiveofourown.org/tags/*"], AUTHOR_URL_PATTERNS = ["*://*.archiveofourown.org/users/*", "*://*.archiveofourown.org/users/*/pseuds/*"], AUTHOR_PSEUD_URL_PATTERNS = ["*://*.archiveofourown.org/users/*/pseuds/*"], logger = createLogger("BG/menus");
function onCreated() {
  browser.runtime.lastError && logger.error("Error creating menu item:", browser.runtime.lastError);
}
if (browser.contextMenus) {
  let sendHideToast = function(tab, action, what, alreadyExisted, wasInverted) {
    let actionVerb = action === "hide" ? alreadyExisted && !wasInverted ? "unhidden" : "hidden" : alreadyExisted && wasInverted ? "unshown" : "shown";
    api.toast.sendToTab(tab.id, `The ${what} has been ${actionVerb}.`, { type: "success" });
  };
  browser.contextMenus.removeAll();
  let menus = {
    tag: {
      hide: createLinkMenuItem(
        "Hide tag.",
        TAG_URL_PATTERNS
      ),
      show: createLinkMenuItem(
        "Show tag (inverts hide).",
        TAG_URL_PATTERNS
      )
    },
    author: {
      hide: createLinkMenuItem(
        "Hide author.",
        AUTHOR_URL_PATTERNS
      ),
      show: createLinkMenuItem(
        "Show author (inverts hide).",
        AUTHOR_URL_PATTERNS
      ),
      hidePseud: createLinkMenuItem(
        "Hide this author pseud.",
        AUTHOR_PSEUD_URL_PATTERNS
      ),
      showPseud: createLinkMenuItem(
        "Show this author pseud (inverts hide).",
        AUTHOR_PSEUD_URL_PATTERNS
      )
    }
  }, exactTagFilterPredicate = (tag) => (f) => f.name === tag.name && f.matcher === "exact" && (f.type === void 0 || f.type === tag.type), authorFilterPredicate = (author) => (f) => f.userId === author.userId && f.pseud === void 0, authorPseudFilterPredicate = (author) => (f) => f.userId === author.userId && f.pseud === author.pseud;
  async function onMenuClick(info, tab) {
    if (!info.linkUrl)
      return;
    let parts = new URL(info.linkUrl).pathname.split("/").filter(Boolean);
    async function onMenuClickForHideWorks(hideId, showId, getFilters, getItem, predicate, createFilter, setFilters, formatItem) {
      if (info.menuItemId === hideId || info.menuItemId === showId) {
        let item = await getItem(), filters = await getFilters(), filterIndex = filters.findIndex(predicate(item)), oldFilter = filterIndex !== -1 ? filters[filterIndex] : void 0, newFilter = createFilter(item);
        oldFilter && filters.splice(filterIndex, 1), info.menuItemId === hideId ? (sendHideToast(tab, "hide", formatItem(item), !!oldFilter, oldFilter?.invert), (!oldFilter || oldFilter && oldFilter.invert) && filters.push({ ...newFilter })) : info.menuItemId === showId && (sendHideToast(tab, "show", formatItem(item), !!oldFilter, oldFilter?.invert), (!oldFilter || oldFilter && !oldFilter.invert) && filters.push({ ...newFilter, invert: !0 })), await setFilters(filters);
      }
    }
    await onMenuClickForHideWorks(
      menus.tag.hide,
      menus.tag.show,
      async () => (await options.get("hideTags")).filters,
      async () => api.getTag.sendToTab(tab.id, info.linkUrl),
      exactTagFilterPredicate,
      (tag) => ({ ...tag, matcher: "exact" }),
      async (filters) => await options.set({
        hideTags: { enabled: !0, filters }
      }),
      (tag) => `tag "${tag.name}"`
    ), await onMenuClickForHideWorks(
      menus.author.hide,
      menus.author.show,
      async () => (await options.get("hideAuthors")).filters,
      async () => ({ userId: parts[1] }),
      authorFilterPredicate,
      (author) => ({ userId: author.userId }),
      async (filters) => await options.set({
        hideAuthors: { enabled: !0, filters }
      }),
      (author) => `author "${author.userId}"`
    ), await onMenuClickForHideWorks(
      menus.author.hidePseud,
      menus.author.showPseud,
      async () => (await options.get("hideAuthors")).filters,
      async () => ({ userId: parts[1], pseud: parts[3] }),
      authorPseudFilterPredicate,
      (author) => ({ userId: author.userId, pseud: author.pseud }),
      async (filters) => await options.set({
        hideAuthors: { enabled: !0, filters }
      }),
      (author) => `pseud "${author.pseud}" of author "${author.userId}"`
    );
  }
  {
    async function onMenuShown(info, tab) {
      if (!info.linkUrl)
        return;
      let parts = new URL(info.linkUrl).pathname.split("/").filter(Boolean), menuInstanceId = nextMenuInstanceId++;
      lastMenuInstanceId = menuInstanceId;
      async function onMenuShownForHideWorks(hideId, showId, getFilters, getItem, predicate) {
        if (info.menuIds.includes(hideId) || info.menuIds.includes(showId)) {
          let filter = (await getFilters()).find(predicate(await getItem()));
          console.log("filter", filter), await browser.contextMenus.update(hideId, {
            checked: !!filter && !filter.invert || !1
          }), await browser.contextMenus.update(showId, {
            checked: !!filter && filter.invert || !1
          });
        }
      }
      await onMenuShownForHideWorks(
        menus.tag.hide,
        menus.tag.show,
        async () => (await options.get("hideTags")).filters,
        async () => api.getTag.sendToTab(tab.id, info.linkUrl),
        exactTagFilterPredicate
      ), await onMenuShownForHideWorks(
        menus.author.hide,
        menus.author.show,
        async () => (await options.get("hideAuthors")).filters,
        async () => ({ userId: parts[1] }),
        authorFilterPredicate
      ), await onMenuShownForHideWorks(
        menus.author.hidePseud,
        menus.author.showPseud,
        async () => (await options.get("hideAuthors")).filters,
        async () => ({ userId: parts[1], pseud: parts[3] }),
        authorPseudFilterPredicate
      ), menuInstanceId === lastMenuInstanceId && await browser.contextMenus.refresh();
    }
    browser.contextMenus.onShown.addListener((info, tab) => {
      console.log(info, tab), tab && onMenuShown(info, tab).catch((e) => logger.error(e));
    }), browser.contextMenus.onHidden.addListener(() => {
      lastMenuInstanceId = 0;
    });
  }
  browser.contextMenus.onClicked.addListener((info, tab) => {
    tab && onMenuClick(info, tab).catch((e) => logger.error(e));
  });
}
function createLinkMenuItem(title, urlPatterns) {
  return browser.contextMenus?.create({
    ...COMMON_MENU_PROPS,
    id: title,
    title,
    targetUrlPatterns: urlPatterns
  }, onCreated);
}

// src/background/background.ts
browser.runtime.onInstalled.addListener(async () => {
  await runMigrations();
});
api.openOptionsPage.addListener(async () => {
  await browser.runtime.openOptionsPage();
});
api.runMigrations.addListener(async () => {
  await runMigrations(), browser.runtime.reload();
});
async function runMigrations() {
  await import("./migrations.js").then(({ migrate }) => migrate());
}
