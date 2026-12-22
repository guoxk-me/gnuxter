---
description: Rules for UI SDK components, Tailwind CSS v4 tokens, color mode, YAML i18n, SEO/Takumi OG images, PWA, and WebMCP in gnuxter.
---

# UI、国际化、SEO 与 PWA 规范

## UI 与样式

- 交互基础控件优先复用 `app/components/ui/`（`UiButton`、`UiInput`、`UiSeparator`、`UiToaster`、`UiTooltip`）与 `@ui-sdk/vue`，确保键盘导航、焦点管理与可访问性。
- 样式合并统一使用 [app/utils/cn.ts](../../app/utils/cn.ts)；颜色与主题遵循 [app/assets/css/main.css](../../app/assets/css/main.css) 的 Tailwind CSS v4 语义令牌与 `@nuxtjs/color-mode`（系统 / 明亮 / 暗色）。
- 图标统一使用 `@nuxt/icon`（本地 Lucide 图标集），图片优先 `@nuxt/image`，字体由 `@nuxt/fonts` 管理。

## 国际化（`@nuxtjs/i18n`）

- 中文（`zh`）使用默认路径，英文（`en`）使用 `/en` 前缀。
- 所有新增或变更的用户可见文本**必须同步维护 [i18n/locales/zh.yaml](../../i18n/locales/zh.yaml) 与 [i18n/locales/en.yaml](../../i18n/locales/en.yaml)**，禁止在模板中硬编码业务文案。

## SEO、分享图、PWA 与 WebMCP

- 新增业务 API 路径需同步评估 [nuxt.config.ts](../../nuxt.config.ts) 的 `robots.disallow`；不希望被搜索引擎收录的动态页显式标记 `noindex` 并在 `sitemap.exclude` 中排除。
- 服务端分享图（OG Image）采用 Takumi 渲染（默认 `1200 x 630`，`bundleFonts: true`），模板放在 `app/components/OgImage/`。
- PWA 保持 `registerType: 'prompt'` 与离线重连页 [public/offline.htm](../../public/offline.htm)；更新 `public/favicon.svg` 后运行 `pnpm pwa:assets` 重新生成安装图标。
- 在 [app/plugins/webmcp.client.ts](../../app/plugins/webmcp.client.ts) 暴露页面工具时，带写副作用或敏感交互的元素必须标注 `data-agent-confirm` 以触发确认流程。
