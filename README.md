# JavBrowser ECH

JavBrowser ECH 是从 AO3 Reader 指定代码基线派生的独立 Android GeckoView 浏览器，应用 ID 为 `com.example.javbrowser.ech`。该功能分支不修改原 AO3 Reader 应用，也不修改 `anglesgirl/javbrowser` 参考仓库。

## 网页媒体检测

内置 Gecko WebExtension 被动观察 HTTP(S) 媒体响应头，并扫描页面中的 `video`、`audio`、`source` 元素和 Performance resource URLs。检测结果按标签页隔离并去重，可复制媒体地址；直链视频和音频可加入应用下载队列。下载任务会保留来源页 Referer，下载文件名尽量采用响应中的 Content-Disposition。

HLS (`.m3u8`) 和 DASH (`.mpd`) 播放列表会单独显示，但当前版本不会合并播放列表分片，因此只提供复制链接，不显示直接下载按钮。原生下载器不共享 Gecko 的 HttpOnly Cookie jar，也不会继承任意自定义请求头或绕过 DRM；受登录、令牌或 DRM 保护的资源可能无法下载。媒体检测不会注入主世界脚本，也不会拦截或修改网页请求。

## 浏览器功能

首页提供最近访问、书签、历史和下载入口；地址栏使用 Google、Bing 或自定义搜索。外部 HTTP(S) 链接可以交由浏览器打开。保留项目中的 GeckoView 隐私、安全、书签同步、WebApp 和扩展管理能力。媒体列表使用 Javbrowser 参考风格的深色背景与紫色强调色 `#BB86FC`。

## CI 验证

GitHub Actions 执行内部页面 TypeScript 校验、同步单元测试、Android 单元测试、Lint 和 debug APK 构建。构建工件名为 `JavBrowser-ECH-debug-apk`，仅作为 Actions artifact，不更新 `main`，也不发布公开版本。
