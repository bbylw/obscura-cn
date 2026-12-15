# Obscura 中文文档

[Obscura](https://github.com/h4ckf0r0day/obscura) 中文文档站，内容根据上游 `README.md` 与 `wiki`（官方 `docs/` 镜像）翻译整理。网站使用 Nimbus（基于 Astro）和 pnpm 构建。

## 技术栈

- Node.js 26.15.0
- pnpm 12.29.0
- Astro 7.5.1
- @cloudflare/nimbus-docs 0.20.2

## 本地开发

```bash
corepack enable
pnpm install
pnpm dev
```

开发服务器默认运行在 `http://localhost:4321`。

## 构建与检查

```bash
pnpm lint:docs
pnpm build
pnpm preview
```

## 部署地址

默认部署到 GitHub Pages 项目站点：<https://w404.nyc.mn/obscura-cn/>。推送到 `main` 分支后，由 `.github/workflows/deploy.yml` 自动构建并部署。

部署到其他域名时，可设置环境变量 `SITE_URL` 和 `BASE_PATH`，例如：

```bash
SITE_URL=https://your-domain.example BASE_PATH=/ pnpm build
```

## 翻译说明

- 页面正文为上游英文文档的简体中文翻译，代码、命令、参数和 API 名称保持原样。
- 上游文档描述 `main` 分支；已安装版本的行为可能不同。
- 文档内容来源：[h4ckf0r0day/obscura](https://github.com/h4ckf0r0day/obscura)，许可证为 Apache-2.0。
