---
name: feature-dev-assistant
description: >-
  Orchestrates Nuxt 4 feature development, daily incremental edits, and
  read-only code reviews in gnuxter (full edition). Selects the working mode,
  checks existing app/server/shared capabilities first, enforces useFetch vs Vue
  Query ownership, routes to add-nuxt-feature, and runs a final DoD audit. Use
  for any non-trivial page, Nitro API, form, SEO/OG change, bug fix, or review
  in gnuxter.
---

# Gnuxter 开发小助手

## 1. 先选模式

| 模式 | 触发示例 | 行为 |
| --- | --- | --- |
| **分析/审查模式** | `/plan`、review、先分析、评估方案 | 只读核查页面、Nitro 路由、缓存边界与安全头，**不修改文件** |
| **日常增量模式** | 改组件样式、补文案、修接口或单测 Bug | 定位目标文件 → 按 [feature-delivery.md](../../rules/feature-delivery.md) 核查联动影响（双语/SEO/robots/单测）→ 实施验证；**不贴完整阶段清单** |
| **完整开发模式** | 新增完整业务页面 + Nitro API + 表单/数据层 + 测试 | 按 [references/pipeline.md](references/pipeline.md) 分阶段推进，按需裁剪不适用阶段 |

## 2. 先读后写（防重复造轮子）

1. 先查阅 [references/capabilities.md](references/capabilities.md)，优先复用 `app/components/ui/`、`cn()`、`usePageView` 写法、`@nuxtjs/seo`、Takumi OG、Vee Validate + Zod 与 MSW 共享夹具。
2. 涉及新页面、新接口或端到端功能时，按 [add-nuxt-feature](../add-nuxt-feature/SKILL.md) 执行。

## 3. 确认门边界

- **直接执行**：检索代码、复用现有 UI/工具、同步 `zh.yaml`/`en.yaml`、补齐对应层测试、运行 `pnpm check` 与测试。
- **先确认再写入**：业务规则或 URL 结构存在歧义、调整 `nuxt-security` CSP 策略、在业务域引入 Vue Query 体系、新增重量级依赖或大范围重构。

## 4. 结束前反向自查（DoD）

收尾前对照改动反查（如实标出“已完成 / 不适用 / 未验证”）：

- [ ] **分层与 SSR**：`shared/` 无环境依赖；浏览器逻辑已做客户端隔离；无私密密钥进入 `public`
- [ ] **数据与表单**：同一资源无 `useFetch` + `useQuery` 双缓存；表单使用 Vee Validate + Zod
- [ ] **双语与 SEO**：`zh.yaml` 与 `en.yaml` 同步更新；新增 API 已评估 `robots.disallow`；动态页 SEO/OG 正确
- [ ] **子路径与安全**：兼容 `NUXT_APP_BASE_URL`；外部资源符合 `nuxt-security` CSP
- [ ] **门禁验收**：通过 `pnpm check` 与受影响的 `test:unit` / `test:nuxt` / `test:ssr` / `build`
