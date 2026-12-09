# AO3 Reader

一个专为 Archive of Our Own（AO3）作品阅读设计的 Android 阅读器，包名为 `com.anglesgirl.ao3reader`。它使用 GeckoView 打开 AO3，保留 AO3 登录会话、作品与章节导航、书签、下载/离线阅读，以及随应用提供的 AO3 Translator。

## 阅读功能

- 首页提供 AO3 作品搜索、作品入口、AO3 收藏、本地书签、下载作品和最近阅读。最近阅读列表只显示 AO3 域名记录。
- 登录 Cookie 与会话由 GeckoView 保存在应用配置中；不会重置现有浏览数据。
- 内置 AO3 Translator 扩展；内容脚本只注入 AO3 页面，并保留扩展提供的外链图片改写/代理选项。
- 普通关键词从地址栏提交时搜索 AO3 作品；Android 外部链接入口限定为 `archiveofourown.org` 与 `archiveofourown.gay`。
- 保留 DoH、HTTPS-Only、隐私保护、书签备份/同步等阅读相关设置。

## 已清理的无关功能

已移除 JAV 多站搜索与采集、movy 防盗链、通用视频嗅探/播放器、内置 uBlock Origin、X 站点补丁、通用 WebApp 启动器首页、Firebase Analytics 遥测和 Chrome Companion 扩展打包。

## 开发与验证

网页内置页位于 `internal-pages/`，Android 应用位于 `app/`。通过 GitHub Actions 执行 Android 单元测试、lint 和 APK 构建；本地可运行 `pnpm --dir internal-pages typecheck` 与 `pnpm --dir internal-pages build`。此分支的 CI 构建只生成调试 APK，不代表正式发布。

## 第三方组件

阅读器使用 Mozilla GeckoView 和 GPL-3.0 授权的 AO3 Translator。依赖说明与许可摘要见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。
