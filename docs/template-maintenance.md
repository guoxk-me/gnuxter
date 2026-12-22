# 模板自身维护指南（Maintainers Only）

> 本文件仅面向维护 `gnuxter` 模板仓库本身的作者。使用本模板开发业务项目的开发者请阅读 [AGENTS.md](../AGENTS.md) 与 [README.zh-CN.md](../README.zh-CN.md)。

## 1. 完整版 vs Lite 版边界守卫

- `gnuxter` 与 `gnuxter-lite` 当前独立演进、共享 Nuxt 4 核心底座：
  - 修复公共基础能力（主题、i18n、SEO/Takumi OG、PWA、WebMCP、子路径兼容）时，先核实 `gnuxter-lite` 是否存在相同问题；
  - 保留本仓独有能力（`@tanstack/vue-query`、`@vee-validate/nuxt` + `zod`、`nuxt-security`、`@formkit/auto-animate`、`@nuxtjs/device`、`workflow`、`msw`、`@playwright/test`），不反向污染 `gnuxter-lite`。

## 2. `g-cli` 与依赖策略对齐

- `g-cli` 通过 `gh:guoxk-me/gnuxter#dev` 拉取本模板（默认来源分支为 `dev`）。若未来变更默认分支或引入初始化/组装脚本，同步更新 `g-cli/src/templates.ts` 与 `g-cli/README.md`。
- 依赖策略与安全补丁覆盖统一维护在 [pnpm-workspace.yaml](../pnpm-workspace.yaml)，CI 使用 `pnpm install --frozen-lockfile --strict-peer-dependencies`。

## 3. 规范防漂移同步清单

| 模板变更类型 | 必须同步检查 |
| --- | --- |
| 增删 Nuxt 模块、安全头或数据层策略 | [AGENTS.md](../AGENTS.md) · [.agents/rules/nuxt-architecture.md](../.agents/rules/nuxt-architecture.md) · [.agents/rules/data-forms-and-testing.md](../.agents/rules/data-forms-and-testing.md) |
| 增删共享 UI 组件、插件或工具 | [.agents/skills/feature-dev-assistant/references/capabilities.md](../.agents/skills/feature-dev-assistant/references/capabilities.md) |
| 变更 `package.json` 脚本、测试项目或 Node/pnpm 版本 | [AGENTS.md](../AGENTS.md) · [CONTRIBUTING.md](../CONTRIBUTING.md) · [.agents/rules/data-forms-and-testing.md](../.agents/rules/data-forms-and-testing.md) |
