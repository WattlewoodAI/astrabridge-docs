# 星桥 AstraBridge Docs

星桥文档、API 使用指南与 AI 最佳实践的公开源码。

- 正式文档站：https://docs.astrabridgeapi.com/
- AI 最佳实践：https://docs.astrabridgeapi.com/practice/ai-knowledge-workflow/

基于 Astro + Starlight，构建产物为静态网页。文章位于 src/content/docs/，公开配图位于 public/illustrations/。不包含主站 API 服务、生产部署凭据或用户资料。

## 本地开发

使用与 Astro 版本兼容的 Node.js（当前开发使用 Node.js 24）：

    npm ci
    npm run dev

## 静态构建

    npm run build

产物在 dist/，用 npm run preview 本地检查。维护者通过 Git 记录每次源文件变更，再将验证后的 dist/ 发布到独立文档站静态托管目录；不直接修改 API 主站。生产部署由授权维护者执行。

发布新的正式文章后，同步更新 public/sitemap.xml；robots.txt 允许公开文档的抓取，尚未验收的示例页保留 noindex。
