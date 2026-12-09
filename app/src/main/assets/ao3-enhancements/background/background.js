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
    let actionVerb = action === "hide" ? alreadyExisted && !wasInverted ? "\u5DF2\u6062\u590D\u663E\u793A" : "\u5DF2\u9690\u85CF" : alreadyExisted && wasInverted ? "\u5DF2\u53D6\u6D88\u5F3A\u5236\u663E\u793A" : "\u5DF2\u5F3A\u5236\u663E\u793A";
    api.toast.sendToTab(tab.id, `${what}${actionVerb}\u3002`, { type: "success" });
  };
  browser.contextMenus.removeAll();
  let menus = {
    tag: {
      hide: createLinkMenuItem(
        "\u9690\u85CF\u6807\u7B7E",
        TAG_URL_PATTERNS
      ),
      show: createLinkMenuItem(
        "\u663E\u793A\u6807\u7B7E\uFF08\u53CD\u8F6C\u9690\u85CF\u6761\u4EF6\uFF09",
        TAG_URL_PATTERNS
      )
    },
    author: {
      hide: createLinkMenuItem(
        "\u9690\u85CF\u4F5C\u8005",
        AUTHOR_URL_PATTERNS
      ),
      show: createLinkMenuItem(
        "\u663E\u793A\u4F5C\u8005\uFF08\u53CD\u8F6C\u9690\u85CF\u6761\u4EF6\uFF09",
        AUTHOR_URL_PATTERNS
      ),
      hidePseud: createLinkMenuItem(
        "\u9690\u85CF\u6B64\u7B14\u540D",
        AUTHOR_PSEUD_URL_PATTERNS
      ),
      showPseud: createLinkMenuItem(
        "\u663E\u793A\u6B64\u7B14\u540D\uFF08\u53CD\u8F6C\u9690\u85CF\u6761\u4EF6\uFF09",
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
      (tag) => `\u6807\u7B7E\u201C${tag.name}\u201D`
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
      (author) => `\u4F5C\u8005\u201C${author.userId}\u201D`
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
      (author) => `\u4F5C\u8005\u201C${author.userId}\u201D\u7684\u7B14\u540D\u201C${author.pseud}\u201D`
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
