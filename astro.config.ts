import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import nimbus, {
  defineConfig as defineNimbusConfig,
} from "@cloudflare/nimbus-docs";
import { tableScroll } from "@cloudflare/nimbus-docs/markdown";

// GitHub Pages project site: https://w404.nyc.mn/obscura-cn/
// Set SITE_URL and BASE_PATH in the deployment environment for another host.
const site = process.env.SITE_URL ?? "https://w404.nyc.mn";
const base = process.env.BASE_PATH ?? "/obscura-cn";

const nimbusConfig = defineNimbusConfig({
  site,
  title: "Obscura",
  description: "用 Rust 编写的开源无头浏览器，面向 AI 智能体与网页抓取。",
  locale: "zh-CN",
  homeLabel: "首页",
  github: "https://github.com/h4ckf0r0day/obscura",
  socialImageAlt: "Obscura",
  sidebar: {
    items: [
      "index",
      "overview",
      "readme",
      {
        label: "快速开始",
        icon: "ph:rocket-launch",
        collapsed: false,
        items: [
          "quickstart/installation",
          "quickstart/first-fetch",
          "quickstart/extract-data",
          "quickstart/connect-puppeteer-playwright",
        ],
      },
      {
        label: "指南",
        icon: "ph:book-open",
        collapsed: false,
        items: [
          "guides/build-from-source",
          "guides/stealth-and-proxies",
          "guides/markdown-extraction",
          "guides/puppeteer",
          "guides/playwright",
          "guides/mcp-server",
          "guides/watch-agent-sessions",
          "guides/rust-library",
          "guides/persist-cookies-storage",
          "guides/intercept-requests",
          "guides/production-at-scale",
        ],
      },
      {
        label: "参考",
        icon: "ph:terminal-window",
        collapsed: false,
        items: [
          "reference/cli",
          "reference/cdp-media",
          "reference/environment-variables",
        ],
      },
      {
        label: "贡献",
        icon: "ph:git-branch",
        collapsed: true,
        items: [
          "contributing/architecture",
          "contributing/adding-cdp-method",
          "contributing/testing-debugging",
        ],
      },
      {
        label: "GitHub",
        link: "https://github.com/h4ckf0r0day/obscura",
      },
    ],
  },
});

export default defineConfig({
  site,
  base,
  output: "static",
  vite: {
    plugins: [tailwindcss()],
  },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: "hover",
  },
  integrations: [
    nimbus(nimbusConfig, {
      rules: {
        "nimbus/frontmatter-shape": "error",
        "nimbus/internal-link": "error",
      },
      markdown: {
        hastPlugins: [tableScroll()],
        features: { headingAttributes: true },
      },
    }),
  ],
});
