# 极简 Astro 博客

一个使用 **Astro + Markdown** 构建的静态个人博客，包含：

- 极简、响应式的阅读排版
- 自动跟随系统的浅色 / 深色模式
- 首页、文章页、归档页、关于页和 404 页面
- 文章标签、预计阅读时间
- RSS 订阅
- 基础 SEO、Open Graph 和 canonical URL
- GitHub Actions 自动部署到 GitHub Pages

## 本地运行

需要 Node.js 22.23.4 或更高版本。

```bash
pnpm install
pnpm dev
```

打开终端提示的本地地址即可预览。构建生产版本：

```bash
pnpm build
pnpm preview
```

## 修改站点信息

打开 `src/config.ts`，修改：

- `title`：站点标题
- `author`：作者名
- `description`：站点描述
- `nav`：导航链接

个人介绍在 `src/pages/about.astro` 中修改。

## 写一篇新文章

在 `src/content/blog/` 下新建 Markdown 文件，例如：

```md
---
title: "文章标题"
description: "一句话摘要"
pubDate: 2026-11-21
tags: ["随笔", "技术"]
draft: false
---

正文从这里开始。
```

说明：

- `pubDate` 会用于排序和 RSS。
- `updatedDate` 可选，用于标记最后更新时间。
- `draft: true` 的文章不会出现在页面和 RSS 中。
- 文件名会变成文章 URL 的一部分，建议使用简短的英文文件名。

## 部署到 GitHub Pages

1. 在 GitHub 新建仓库，并把当前目录推送到 `main` 分支。
2. 打开仓库的 **Settings → Pages**。
3. 把 **Source** 设置为 **GitHub Actions**。
4. 推送代码后，`.github/workflows/deploy.yml` 会自动构建并发布。

工作流会自动处理两种常见情况：

- 仓库名为 `用户名.github.io`：网站地址是 `https://用户名.github.io/`。
- 普通项目仓库：网站地址是 `https://用户名.github.io/仓库名/`。

如果使用自定义域名，可以在仓库的 **Settings → Secrets and variables → Actions → Variables** 中添加：

- `SITE_URL`：例如 `https://blog.example.com`
- `BASE_PATH`：通常填写 `/`

## 目录结构

```text
.
├── .github/workflows/deploy.yml
├── public/
│   ├── .nojekyll
│   └── favicon.svg
├── src/
│   ├── components/
│   ├── content/blog/       # Markdown 文章
│   ├── layouts/
│   ├── pages/
│   ├── styles/global.css
│   ├── config.ts
│   └── content.config.ts
├── astro.config.mjs
└── package.json
```
