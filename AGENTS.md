# Gnuxter

> 完整版 Nuxt 4 + Vue 3.5 + TypeScript + Tailwind CSS v4 + UI SDK + Pinia + Vue Query + Vee Validate/Zod + i18n + SEO/Takumi OG + PWA + nuxt-security 应用模板。
> 本文件与 `.agents/` 面向**业务项目开发**；模板自身维护规范见 [docs/template-maintenance.md](docs/template-maintenance.md)。

## 不可违背红线

1. **Nuxt 4 目录与 SSR 安全**：前后端共享类型与纯工具放 `shared/`，服务端接口放 `server/`，前端代码放 `app/`；浏览器专用逻辑必须放在 `*.client.ts` / `*.client.vue` 或受 `import.meta.client` / `onMounted` 保护，避免跨请求共享服务端可变状态。
2. **单一数据缓存所有者**：默认使用 Nuxt `useFetch` / `useAsyncData`；仅在需要跨页共享缓存、复杂失效或乐观更新的业务域按需启用 `@tanstack/vue-query`。**严禁对同一远端资源同时使用 `useFetch` 和 `useQuery`，严禁在 `queryFn` 中调用 `useFetch`**（详参 [docs/vue-query-vs-use-fetch.md](docs/vue-query-vs-use-fetch.md)）。
3. **密钥、安全头与子路径兼容**：私密密钥（如 `NUXT_APP_SECRET`）仅存服务端 `runtimeConfig`，禁止暴露至 `runtimeConfig.public` 或 `appConfig`；新增外链脚本/资源需兼顾 `nuxt-security` CSP；路由、资源与 PWA 需兼容子路径部署 `NUXT_APP_BASE_URL`。
4. **双语、SEO 与无障碍**：文案同步维护 `i18n/locales/zh.yaml` 与 `en.yaml`；新增非公开 API 评估 `robots.disallow`；交互基础控件优先复用 `app/components/ui/` 与 `@ui-sdk/vue`。
5. **统一 Lint 与格式**：由 `@nuxt/eslint` + `@antfu/eslint-config` 统一托管代码规范与格式，改动后必过 `pnpm check`（`pnpm lint && pnpm typecheck`）。

## 先读后写（任务路由）

修改代码前，按任务类型先读取对应 `.agents/rules/` 文件（不依赖工具自动加载）：

| 当前任务 | 必须先阅读 |
| --- | --- |
| 任何代码新增、修改或重构 | [.agents/rules/coding-standards.md](.agents/rules/coding-standards.md)、[.agents/rules/feature-delivery.md](.agents/rules/feature-delivery.md) |
| 调整页面/Nitro 服务端路由、插件、配置或安全头 | [.agents/rules/nuxt-architecture.md](.agents/rules/nuxt-architecture.md) |
| 开发 UI 组件、主题、双语、SEO、OG 分享图或 PWA | [.agents/rules/ui-i18n-and-seo.md](.agents/rules/ui-i18n-and-seo.md) |
| 接入数据请求、Vue Query、表单校验或编写测试 | [.agents/rules/data-forms-and-testing.md](.agents/rules/data-forms-and-testing.md) |

## Skills（`.agents/skills/`）

| Skill | 触发场景 |
| --- | --- |
| [feature-dev-assistant](.agents/skills/feature-dev-assistant/SKILL.md) | 统筹分析/日常增量/完整 Nuxt 功能开发、查询已有能力与收尾 DoD 反查 |
| [add-nuxt-feature](.agents/skills/add-nuxt-feature/SKILL.md) | 新增页面、Nitro API、双语、SEO/OG 与分层测试的端到端流程 |

## 核心验证命令

- 静态检查（ESLint + Nuxt Typecheck）：`pnpm check`
- 单元 / 组件 / SSR 测试：`pnpm test:unit --run` · `pnpm test:nuxt --run` · `pnpm test:ssr --run`
- 浏览器 E2E 与构建：`pnpm test:e2e` · `pnpm build`

## 延伸阅读

- 项目说明：[README.zh-CN.md](README.zh-CN.md) · 数据层决策：[docs/vue-query-vs-use-fetch.md](docs/vue-query-vs-use-fetch.md)
- 贡献与提交规范：[CONTRIBUTING.md](CONTRIBUTING.md) · 模板维护：[docs/template-maintenance.md](docs/template-maintenance.md)
