---
description: Rules for Nuxt 4 directory layering, SSR safety, runtimeConfig secrets, subpath deployment, and nuxt-security CSP in gnuxter.
---

# Nuxt 架构、SSR 与安全边界

## 目录分层职责

| 目录 | 职责 | 边界要求 |
| --- | --- | --- |
| `app/` | 前端页面、布局、组件、composables、Pinia store、插件与样式 | 客户端专属逻辑须用 `*.client.ts`/`*.client.vue` 或 `import.meta.client` 保护 |
| `server/` | Nitro API（`server/api/`）、服务端路由（`server/routes/_og/`）与服务端插件 | 负责输入校验、签名密钥读取与接口响应，不导入 `app/` 视图代码 |
| `shared/` | 前后端共享纯类型（`shared/types/`）与纯工具（`shared/utils/`） | 保持环境无关（Node 与浏览器均可安全执行） |

## 必须遵守

- **SSR 水合安全**：避免在模块顶层或服务端渲染期间直接读取 `window`/`document`/`localStorage`；不要在服务端模块级变量中存放跨用户共享的可变业务状态（现有 `/api/pageview` 仅为示例计数）。
- **配置与密钥隔离**：
  - 服务端密钥（如 `NUXT_APP_SECRET`）仅存 `runtimeConfig` 顶层；
  - 公开站点参数放 `runtimeConfig.public` 或 `appConfig`；**绝不将私密密钥写入 `public` 或前端代码**。
- **子路径部署兼容（`NUXT_APP_BASE_URL`）**：路由跳转、静态资源、sitemap、llms.txt 与 PWA 清单必须兼容非根路径部署（如 `/starter/`），避免硬编码从 `/` 起步的脆弱路径。
- **前端安全头（`nuxt-security`）**：引入外部脚本、图片域或内联资源时同步核对 [nuxt.config.ts](../../nuxt.config.ts) 中的安全与 CSP 规则；仅启用安全头，不把业务鉴权寄托于前端头配置。

## 验证方式

- 静态与类型：`pnpm check`
- SSR 与子路径验证：`pnpm test:ssr --run`（按需加 `NUXT_APP_BASE_URL=/starter/`）
