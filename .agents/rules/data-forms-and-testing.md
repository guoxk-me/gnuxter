---
description: Rules for Nuxt useFetch vs TanStack Vue Query ownership, Vee Validate + Zod forms, 4-layer testing, MSW setup, and ESLint checks in gnuxter.
---

# 数据获取、表单与测试规范

## 数据获取边界（严格遵循 [vue-query-vs-use-fetch.md](../../docs/vue-query-vs-use-fetch.md)）

- **默认使用 Nuxt 原生数据层**：首屏 SSR/SEO 页面、单页详情与列表、需转发 SSR Cookie/Header 的同源请求一律用 `useFetch` / `useAsyncData`；简单提交用 `$fetch` 后刷新对应 Nuxt data key。
- **按业务域选择性启用 `@tanstack/vue-query`**：仅当同一远端资源被多页长期订阅、mutation 失效链路复杂、需后台刷新/轮询或乐观更新回滚时启用。
- **互斥红线**：
  1. 同一远端资源只能有一个缓存所有者，**严禁同时用 `useFetch` 和 `useQuery`**；
  2. Vue Query 的 `queryFn` 必须使用 `$fetch` 或独立 API client，**严禁在 `queryFn` 内调用 `useFetch`**；
  3. 需 SSR 的 Vue Query 页面必须做好预取水合与合理 `staleTime`，避免水合后立刻重复发请求。

## 表单校验

- 表单校验统一使用 `@vee-validate/nuxt`（Vee Validate 5）+ Zod Standard Schema，复用 `shared/` 校验规则，提交期间防重点击并明确展示字段与接口错误。

## 四层测试体系与检查命令

| 测试层 | 目录 | 命令 | 职责 |
| --- | --- | --- | --- |
| 单元测试 | `test/unit/` | `pnpm test:unit --run` | 纯 Node 工具函数与共享逻辑 |
| Nuxt 组件测试 | `test/nuxt/` | `pnpm test:nuxt --run` | `@nuxt/test-utils` 组件、表单、Vue Query 与插件 |
| Nitro SSR 测试 | `test/e2e/` | `pnpm test:ssr --run` | Nitro 接口、分享图、sitemap 与子路径响应 |
| 浏览器 E2E | `tests/` | `pnpm test:e2e` | Playwright 真实浏览器交互 |

- 共享 MSW 生命周期维护在 `test/setup/`；`test/mocks/` 仅放无具体业务处理器的共享 Server，具体测试按用例注册 handler。
- 静态与提交门禁：`pnpm check`（`pnpm lint && pnpm typecheck`）；仓库通过 `simple-git-hooks` + `lint-staged` 在提交前自动校验格式，遵循 Conventional Commits。
