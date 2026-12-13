# Pingpong3D

一路机位，还原整场乒乓球比赛的三维。项目主页：https://pingpong3d.github.io/

Whole table tennis matches in 3D from a single camera. Project page: https://pingpong3d.github.io/en/

演示视频 / Demo video: https://www.youtube.com/watch?v=znmov_M5QFA

这个仓库只放项目主页（静态网页和演示片段），不含系统代码。片段里的比赛画面来自公开转播，版权归原转播方所有，这里只用于技术演示。

This repository only hosts the project page (a static site and demo clips), not the system's code. Match footage in the clips comes from public broadcasts; all rights belong to the original broadcasters, and it is used here only for technical demonstration.

## 公告 / News

- [中文公告](https://pingpong3d.github.io/news/) · [News in English](https://pingpong3d.github.io/en/news/)
- 纯静态页面，无需构建。以仓库根目录为站点根目录预览（如 `ruby -run -e httpd . -b 127.0.0.1 -p 8000`，支持视频拖动），各页面使用站内绝对路径。
- 发布文章时，在 `news/<slug>/` 和 `en/news/<slug>/` 分别放置 `index.html`。按日期从新到旧更新两份公告列表及其 `hasPart`，同步首页的最新公告链接、文章元数据、语言互链和 `sitemap.xml`。
- `site.css` 包含全站排版与导航，`news/news.css` 包含列表、正文、表格和结果图。只发布可公开的统计和插图，不提交原视频、标注或模型实现。
