---
description: Core coding standards for readable, maintainable Nuxt 4, Vue 3, and TypeScript code in gnuxter.
---

# 编码规范（可读易改、高内聚低耦合）

## 核心原则

- **可读易改优先**：优先写出直观、易删改的代码。单次使用的简单逻辑就地编写，不为简单字段拷贝、单行工具函数或假想的未来扩展制造多余抽象。
- **高内聚、低耦合**：
  - 组件聚焦 UI 与交互编排；数据获取、浏览器副作用（监听器、定时器、WebMCP/PWA 事件）收口在 composable 或 `*.client.ts` 插件。
  - 公共基础组件（`app/components/ui/`）通过 props/slots 保持业务无关，不反向依赖业务 store 或具体页面。
- **收敛修改边界**：只改当前任务需要的文件，禁止顺手重构无关代码或引入未经必要的第三方依赖。

## 命名与 TypeScript 约束

- 组件文件使用 `PascalCase.vue`（`app/pages/` 遵循 Nuxt 文件路由规则如 `index.vue`、`hi/[name].vue`）；TS 工具、composable 与 Nitro 路由遵循 `kebab-case`（如 `use-page-view.ts`、`health.get.ts`）。
- 布尔状态用 `is`/`has`/`can`/`should` 前缀；数组用复数名；类型/接口用 `PascalCase`（不加 `I` 前缀）。
- 禁止显式 `any`；用 Zod/Valibot 解析外部不可信输入（查询参数、表单、API 响应），避免 `as` 强转掩盖类型缺陷。
- 生产代码禁止残留 `console.log`；注释仅解释**为什么（SSR 约束、安全头、子路径兼容、业务规则）**；删除功能时同步清理死代码、孤立 `zh.yaml`/`en.yaml` 文案键与失效测试。
- 严格遵循 `@nuxt/eslint` + `@antfu/eslint-config` 风格，不手工禁用关键规则绕过检查。
