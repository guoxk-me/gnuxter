# Gnuxter 完整功能开发流程

仅在**完整开发模式**（新增完整页面、Nitro API 或跨层交互功能）下按此流程推进，按任务裁剪不适用阶段。

```text
阶段 1 需求与数据层选型 ─► 阶段 2 shared 契约与 Nitro API ─► 阶段 3 页面/组件与双语
  ─► 阶段 4 SEO/OG/安全头集成 ─► 阶段 5 分层测试补齐 ─► 阶段 6 静态检查与构建验收
```

## 阶段 1：需求与数据层选型
- **必读**：`AGENTS.md`、[capabilities.md](capabilities.md)。
- 确认路由结构（中英路径）、SEO 收录策略、是否需要 Nitro API，以及数据层归属（默认 `useFetch`/`useAsyncData`；仅高交互共享缓存域选用 Vue Query）。

## 阶段 2：`shared/` 契约与 Nitro API
- 在 `shared/types/` 与 `shared/utils/` 定义环境无关的共享类型、Zod Schema 与纯工具函数。
- 实现 `server/api/` 路由，做好入参校验与错误状态码，并评估 `nuxt.config.ts` 中 `robots.disallow`。

## 阶段 3：页面、组件与双语
- 在 `app/pages/` 与 `app/components/` 复用 `app/components/ui/`、`cn()` 与语义主题变量。
- 表单采用 Vee Validate + Zod；浏览器专用逻辑放入 `*.client.ts`/`*.client.vue` 或 `import.meta.client`。
- 同步更新 `i18n/locales/zh.yaml` 与 `en.yaml`。

## 阶段 4：SEO、OG 分享图与安全头
- 配置页面 Head/SEO 元信息与 `noindex`/`sitemap` 规则；如需专属分享图，按 Takumi 规范扩展 `OgImage/`。
- 如涉及外部脚本或第三方资源，核对 `nuxt-security` CSP 配置与 `NUXT_APP_BASE_URL` 子路径兼容。

## 阶段 5：分层测试补齐
- 按影响范围补充 `test/unit/`（纯逻辑）、`test/nuxt/`（组件/表单/Query）、`test/e2e/`（Nitro SSR）及必要的 `tests/`（Playwright）。

## 阶段 6：静态检查与构建验收
- 运行：`pnpm check && pnpm test:unit --run && pnpm test:nuxt --run && pnpm test:ssr --run && pnpm build`（涉及浏览器交互时补跑 `pnpm test:e2e`）。
- 如实汇报已执行与未执行的验证项。
