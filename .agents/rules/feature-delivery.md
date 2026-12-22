---
description: Change-impact delivery checklist and confirmation gates for daily and full-feature work in gnuxter.
---

# 关联交付与确认门

## 按改动类型自动检查（存在影响才同步，尊重用户限定范围）

| 当你修改了 | 必须同时检查 |
| --- | --- |
| 新增或调整页面路由 | `i18n/locales/zh.yaml` 与 `en.yaml`、页面 SEO 元信息（title/description/`noindex`）、`nuxt.config.ts` 中 `sitemap` 规则、子路径 `NUXT_APP_BASE_URL` 兼容 |
| 新增或调整 `server/api/` 接口 | `shared/types/` 共享类型、输入校验、错误状态码、`nuxt.config.ts` 中 `robots.disallow`、`test/e2e/` SSR 测试 |
| 修改分享图或品牌视觉 | `app/components/OgImage/`、`server/routes/_og/`、字体打包（`bundleFonts: true`）；改动 `public/favicon.svg` 后提示运行 `pnpm pwa:assets` |
| 修改表单字段 | Vee Validate + Zod Schema 校验、错误提示双语、提交防重与失败回显 |
| 修改远端数据缓存 | 确认单一缓存所有者（`useFetch` vs Vue Query 互斥）及写后刷新/失效逻辑 |
| 新增或调整外链脚本/资源 | `nuxt-security` CSP 配置与 `@nuxt/scripts` 规则 |
| 修改公共 UI 组件或主题变量 | `app/assets/css/main.css` 明暗主题、可访问性（`@nuxt/a11y`）与 `test/nuxt/` 组件测试 |

## 确认门（默认执行 vs 必须先确认）

| 操作类型 | 行为 |
| --- | --- |
| 检索现有代码、复用 `app/components/ui/` 与 `shared/`、补齐双语/SEO/单测、运行 `pnpm check` 与测试 | **直接执行** |
| 需求存在关键交互或业务规则歧义、路由/多语言 URL 结构未定 | **先确认**，不自行编造 |
| 调整 `nuxt-security` CSP 策略、认证/会话机制、新增重量级依赖或引入跨页 Vue Query 体系 | **先确认** |

## 禁止默默省略

- 任何可见文案变更必须同步更新 `i18n/locales/zh.yaml` 与 `i18n/locales/en.yaml`。
- 交付汇报须明确列出已执行的测试层（`unit` / `nuxt` / `ssr` / `e2e`）及未执行项，不以单测代替 SSR 或浏览器构建验证。
