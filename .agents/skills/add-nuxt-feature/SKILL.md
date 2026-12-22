---
name: add-nuxt-feature
description: >-
  Guides adding a new page, Nitro API endpoint, shared types, YAML i18n keys,
  SEO/OG configuration, and multi-layer tests in gnuxter (full edition). Use
  when building a new route, fullstack Nuxt feature, or form-driven view in
  gnuxter.
---

# 新增 Nuxt 功能（Gnuxter 完整版）

## Prerequisites

- 明确页面路径、是否需要服务端 `server/api/`、SEO 是否收录（`index` vs `noindex`），以及数据层采用 Nuxt 原生 `useFetch` 还是按需 Vue Query（遵循 [docs/vue-query-vs-use-fetch.md](../../../docs/vue-query-vs-use-fetch.md)）。

## Steps

1. **定义共享契约（`shared/`）**：
   - 在 `shared/types/` 定义请求/响应 TypeScript 类型，在 `shared/utils/` 放置前后端共用的纯校验或格式化逻辑。
2. **实现 Nitro API（按需，`server/api/`）**：
   - 按 HTTP 方法命名文件（如 `server/api/items.get.ts`、`server/api/items.post.ts`），用 Zod/Valibot 校验入参，不向前端泄漏内部错误堆栈或私密 `runtimeConfig`。
   - 若接口不应被爬虫抓取，在 [nuxt.config.ts](../../../nuxt.config.ts) 的 `robots.disallow` 补充规则。
3. **实现页面与组件（`app/`）**：
   - 优先复用 `app/components/ui/`（`@ui-sdk/vue`）与 [cn.ts](../../../app/utils/cn.ts)；表单使用 Vee Validate 5 + Zod。
   - 保持单一缓存所有者：页面首屏默认 `useFetch`/`useAsyncData`；仅在复杂跨页远端状态域启用 Vue Query（`queryFn` 用 `$fetch`，禁用 `useFetch`）。
   - 浏览器专用逻辑放在 `*.client.vue` / `*.client.ts` 或 `import.meta.client` 保护内；带副作用的 WebMCP 交互加 `data-agent-confirm`。
4. **同步双语文案与 SEO/OG**：
   - 同步更新 [i18n/locales/zh.yaml](../../../i18n/locales/zh.yaml) 与 [i18n/locales/en.yaml](../../../i18n/locales/en.yaml)。
   - 配置页面标题、描述、`noindex` / `sitemap` 规则及所需 OG 分享图（Takumi `1200 x 630`），兼顾 `NUXT_APP_BASE_URL` 子路径部署与 `nuxt-security` CSP。
5. **补齐分层测试**：
   - 纯工具 → `test/unit/`；组件/表单/Query → `test/nuxt/`；Nitro API/OG/路由响应 → `test/e2e/`；关键用户流程 → `tests/`（Playwright）。

## Verification Gate

1. `pnpm check`（ESLint + `nuxt typecheck` 零错误）。
2. `pnpm test:unit --run && pnpm test:nuxt --run && pnpm test:ssr --run` 通过。
3. `pnpm build` 通过；涉及核心浏览器流程时补跑 `pnpm test:e2e`（必要时测试 `NUXT_APP_BASE_URL=/starter/`）。

## Common Pitfalls

- 对同一接口同时用 `useFetch` 和 `useQuery` 造成双缓存与水合后二次请求。
- 新增静态文案只改了 `zh.yaml` 忘记同步 `en.yaml`。
- 在 SSR 渲染路径直接访问 `window` / `localStorage` 导致水合不一致或服务端报错。
- 引入第三方脚本却未核对 `nuxt-security` CSP 策略。
