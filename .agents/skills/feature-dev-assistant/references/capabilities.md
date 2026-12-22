# Gnuxter（完整版）公共能力速查表

开发新功能前先对照下表复用现有基础设施，避免重复造轮子。

| 场景 | 已有能力与源码路径 | 使用边界 |
| --- | --- | --- |
| 基础交互组件（UI SDK） | `app/components/ui/`（`UiButton`、`UiInput`、`UiSeparator`、`UiToaster`、`UiTooltip`） | 基于 `@ui-sdk/vue`，自带键盘导航与焦点管理 |
| 样式合并与主题令牌 | [app/utils/cn.ts](../../../../app/utils/cn.ts) · [app/assets/css/main.css](../../../../app/assets/css/main.css) | Tailwind CSS v4 语义变量 + `@nuxtjs/color-mode` |
| 主题与语言切换 | [ColorModeSwitch.vue](../../../../app/components/ColorModeSwitch.vue) · [LanguageSwitch.vue](../../../../app/components/LanguageSwitch.vue) · [PreferenceMenu.vue](../../../../app/components/PreferenceMenu.vue) | 复用现有偏好切换与无障碍交互 |
| 状态管理与示例接口 | [app/stores/user.ts](../../../../app/stores/user.ts) · [app/composables/use-page-view.ts](../../../../app/composables/use-page-view.ts) | Pinia 状态与 Nuxt 数据请求参考写法 |
| 服务端 Nitro API 样例 | [server/api/health.get.ts](../../../../server/api/health.get.ts) · [server/api/pageview.get.ts](../../../../server/api/pageview.get.ts) | 搭配 `shared/types/` 共享类型 |
| 服务端分享图（OG Image） | [SiteCard.takumi.vue](../../../../app/components/OgImage/SiteCard.takumi.vue) · [server/routes/_og/greeting.png.get.ts](../../../../server/routes/_og/greeting.png.get.ts) | 1200×630 PNG，服务端 Takumi 渲染与字体打包 |
| 选择性远端状态（Vue Query） | [app/plugins/vue-query.ts](../../../../app/plugins/vue-query.ts) | 仅在满足多页订阅/复杂失效/乐观更新的业务域启用，不与 `useFetch` 重叠 |
| 表单校验与动画 | `@vee-validate/nuxt` + `zod` · [app/plugins/auto-animate.ts](../../../../app/plugins/auto-animate.ts) | Standard Schema 表单校验与 `v-auto-animate` / `useAutoAnimate` |
| PWA 提示与离线页 | [PwaPrompt.client.vue](../../../../app/components/PwaPrompt.client.vue) · [public/offline.htm](../../../../public/offline.htm) | 仅客户端提示更新，断网回退原地址重连页 |
| WebMCP 页面工具 | [app/plugins/webmcp.client.ts](../../../../app/plugins/webmcp.client.ts) · [AgentConfirmation.client.vue](../../../../app/components/AgentConfirmation.client.vue) | 写操作元素标注 `data-agent-confirm` |
| 共享测试夹具（MSW） | `test/mocks/` · `test/setup/` | 共享 MSW 生命周期，具体测试按用例注册业务 handler |
