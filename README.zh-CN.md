# 🧱 Gnuxter

[English](./README.md) | 简体中文

Gnuxter 沿用 gnuxter-lite 的首页和问候详情页。在首页输入名字即可生成可分享的问候链接，底部工具栏可切换主题和语言。

## ✨ 功能一览

| 分类 | 实现方案 |
|---|---|
| 🏗️ 框架 | Nuxt 4、Vue 3、TypeScript |
| 🎨 样式 | Tailwind CSS 4、CSS 自定义属性、`@nuxtjs/color-mode` |
| 🗃️ 状态管理 | Pinia |
| 🌐 国际化 | `@nuxtjs/i18n`，中文使用默认路径，英文使用 `/en` 前缀 |
| 🔤 字体 | `@nuxt/fonts`，服务端分享图使用 Noto Sans SC |
| 🖼️ 图标 | `@nuxt/icon` — Lucide 图标集，服务端打包 |
| 🖼️ 图片 | `@nuxt/image` — 图片优化与可扩展图片提供商 |
| 🧰 界面与交互 | VueUse、UI SDK、Tailwind CSS、WebMCP 操作确认 |
| 🔄 远端状态 | `@tanstack/vue-query` — 按业务域选择性使用查询缓存、失效与 mutation |
| 📝 表单 | Vee Validate 5 beta + Zod — Nuxt 自动导入与 Standard Schema 校验 |
| 🏷️ Head 管理 | `@unhead/vue` — Nuxt 使用的类型安全文档 Head 管理 |
| 🔍 SEO | `@nuxtjs/seo` — 聚合元信息、OG 图片、Schema.org、Sitemap、Robots 与链接检查 |
| ♿ 可访问性 | `@nuxt/a11y` — 开发环境下启用审计反馈 |
| 🔒 安全 | `nuxt-security` — 提供 CSP、SRI 与浏览器安全响应头，不启用后端中间件 |
| 📱 设备检测 | `@nuxtjs/device` — 服务端设备类型识别 |
| 📲 PWA | `@vite-pwa/nuxt` — 安装清单、Workbox Service Worker 与可复现应用图标 |
| 📊 数据分析 | 可选 Umami，Vercel 构建启用 Nuxt Scripts 的 Vercel Analytics 和 Speed Insights |
| 🎞️ 动画 | `@formkit/auto-animate` |
| 🔗 链接检查 | 由 `@nuxtjs/seo` 提供的 `nuxt-link-checker` — 默认关闭，建议在 CI 中启用 |
| 🧪 测试 | Vitest 单元、Nuxt 组件和 SSR 测试，MSW 接口模拟，Playwright 浏览器测试 |
| 🧹 代码规范 | `@nuxt/eslint` + `@antfu/eslint-config` |

## 📋 环境要求

- Node.js `^22.22.3 || ^24.15.0 || >=26.0.0`
- pnpm 10.28 及以上

## 🚀 快速开始

```bash
pnpm install
cp .env.example .env
pnpm dev
```

开发服务器默认运行于 `http://localhost:3000`。

`GET /api/health` 返回服务状态、进程运行秒数和时间戳。首页每次请求 `GET /api/pageview` 都会将当前 Nitro 进程的计数加一。多实例分别计数，重启后归零。静态生成只保留首页构建时的快照，动态接口和签名分享图需要 Nitro 服务。

`/hi/:name` 支持换名、复制链接和查看最近五个曾用名。历史记录保存在本次页面会话中。

## 📜 脚本说明

```bash
# 开发
pnpm dev                # 启动开发服务器
pnpm build              # 构建生产版本
pnpm generate           # 生成静态输出
pnpm preview            # 本地预览生产构建

# 质量检查
pnpm check              # 运行 lint 与类型检查
pnpm lint               # 使用 Antfu ESLint 配置检查代码
pnpm lint:fix           # 自动修复代码规范与格式问题
pnpm typecheck          # 运行 Nuxt/Vue TypeScript 检查

# 测试
pnpm test               # 运行全部 Vitest 测试
pnpm test:watch         # 以监听模式运行 Vitest
pnpm test:coverage      # 运行 Vitest 并生成覆盖率报告
pnpm test:unit          # 仅运行单元测试
pnpm test:nuxt          # 仅运行 Nuxt 组件测试
pnpm test:ssr --run     # 验证 Nitro 接口、分享图片与站点地图
pnpm exec playwright install chromium
pnpm test:e2e           # 运行 Playwright 浏览器测试
pnpm test:e2e:ui        # 以 UI 模式运行 Playwright E2E 测试

# PWA
pnpm pwa:assets         # 从 public/favicon.svg 重新生成安装图标
```

## 📁 目录结构

```
app/
├── app.vue
├── assets/css/
│   └── main.css          # Tailwind 入口、设计令牌、基础样式
├── components/
│   ├── ui/
│   ├── OgImage/
│   ├── GreetingIntro.vue
│   ├── InputEntry.vue
│   └── PageView.vue
├── layouts/
│   └── default.vue
├── pages/
│   ├── index.vue
│   └── hi/[name].vue
├── plugins/
└── stores/
i18n/locales/             # zh.yaml / en.yaml
server/
├── api/                  # health.get.ts / pageview.get.ts
└── routes/_og/           # greeting.png.get.ts
shared/                   # types / utils
test/
├── e2e/                  # Nitro SSR
├── mocks/                # 不包含具体业务处理器的共享 MSW Server
├── setup/                # Vitest 共用的 MSW 生命周期
├── nuxt/                 # Nuxt 组件测试（vitest + @nuxt/test-utils）
└── unit/                 # 纯单元测试（vitest，node 环境）
tests/                    # Playwright E2E 测试
.vscode/                  # ESLint 与 Vue 编辑器推荐配置
nuxt.config.ts
pnpm-workspace.yaml       # 包管理策略与安全补丁覆盖
pwa-assets.config.ts      # 可复现的 PWA 图标生成配置
playwright.config.ts
vitest.config.ts
```

## ⚙️ 配置说明

所有模块配置集中于 `nuxt.config.ts`。

### `site`
将 [.env.example](.env.example) 复制为 `.env`，设置 `NUXT_PUBLIC_SITE_URL` 和 `NUXT_PUBLIC_SITE_NAME`。子目录部署时，构建和运行环境使用相同的 `NUXT_APP_BASE_URL`，例如 `/starter/`。由宿主站点管理根目录的 `robots.txt`。设置 `NUXT_PUBLIC_UMAMI_WEBSITE_ID` 后启用 Umami。

### `i18n`
语言包位于 `i18n/locales/`。路径决定语言，直接分享英文问候链接会打开英文页面。

### `fonts`
首次构建需要网络获取字体。分享图使用 Noto Sans SC，授权见 [SIL Open Font License](public/noto-license.txt)。

### `icon`
服务端打包的图标集合。当前包含 Lucide 图标集。

### `colorMode`
底部工具栏通过 `@nuxtjs/color-mode` 切换浅色、深色或跟随系统，并记住用户的选择。

### `image`
`@nuxt/image` 已使用默认 IPX 提供商启用。使用 `NuxtImg` 或 `NuxtPicture` 可优化本地及远程图片。

### `veeValidate`
Vee Validate 5 的组合式 API 已自动导入；由于 v5 尚未发布稳定版，目前明确锁定为 `5.0.0-beta.1`。通用组件采用避免命名冲突的 `VeeForm`、`VeeField`、`VeeFieldArray` 和 `VeeErrorMessage`。Zod Schema 可以直接传给 `validationSchema`，无需添加 `@vee-validate/zod`。

### MSW
单元测试与 Nuxt 组件测试共用 `test/mocks/server.ts` 中基于 Node 的 MSW Server。每个测试通过 `mockServer.use(...)` 声明自己的处理器；处理器会在测试后重置，未 Mock 的网络请求将直接导致测试失败。由于模板已有 PWA Service Worker，此处不会注册浏览器端 Mock Service Worker。

### Vue Query
`app/plugins/vue-query.ts` 已初始化 `@tanstack/vue-query`，并处理 SSR 缓存脱水与客户端水合。默认 `staleTime` 为 5 秒，避免水合后立刻发起重复请求。Nuxt 页面及 SEO 数据继续使用 `useFetch`；仅在需要长期远端状态、mutation 失效或乐观更新的业务域使用 Vue Query。同一资源不能同时交给两套缓存管理。

### `ogImage`
生产环境设置至少 32 字符的私有 `NUXT_APP_SECRET`，所有实例共用。Takumi 在服务端渲染 1200 × 630 的 PNG，客户端换名后通过 `/_og/greeting.png?name=Nuxt` 获取带签名的图片地址。

### `sitemap` / `robots`
`/sitemap.xml` 指向中英文站点地图索引。问候页允许抓取分享预览，通过 `noindex` 排除搜索收录。根目录部署时可检查 `/robots.txt` 和 `/llms.txt`。

### `schemaOrg`
结构化数据身份块，当前配置为 `Organization` 类型。需将 `name` 与 `url` 更新为目标项目的实际信息。

### `security`
`nuxt-security` 通过 CSP、SRI、SSR nonce / SSG hash 与浏览器安全响应头提供纯前端安全基线。CSRF、限流、请求体限制、请求 XSS 校验、CORS、Basic Auth 与 HTTP 方法限制等后端中间件均显式关闭。模板允许 HTTPS API、图片、字体与媒体来源；生产项目应将宽泛的协议来源收紧为实际使用的服务域名。若最终采用纯静态托管，也可以把响应头交给 CDN 平台配置，同时保留当前 CSP 作为可移植的应用内基线。

### `a11y`
开发环境下启用可访问性审计反馈，结果输出至浏览器控制台。

### `linkChecker`
默认关闭。可在 CI 构建阶段通过设置 `enabled: true` 启用。

### `pwa`
生产构建会生成安装清单与 Service Worker。在线时获取最新的 SSR 页面和接口数据。离线时显示重连页，点击重连可返回原地址。新版本就绪后，用户可点击提示刷新。

图标源文件为 `public/favicon.svg`。替换后运行 `pnpm pwa:assets`，即可重新生成 favicon、192/512 图标、maskable 图标与 Apple Touch 图标。

### `eslint`
Nuxt 负责项目感知的全局变量和目录规则，`@antfu/eslint-config` 负责 JavaScript、TypeScript、Vue、import 排序与代码风格。ESLint 同时承担格式化职责，项目不需要 Prettier。

## ✅ 定制清单

在将本模板用于生产项目之前，请完成以下检查项：

- [ ] 配置站点域名、名称和分享图签名密钥
- [ ] 替换 `i18n/locales/en.yaml` 与 `i18n/locales/zh.yaml` 中的语言字符串
- [ ] 替换 `app/pages/index.vue` 中的演示首页
- [ ] 将 CSP 中的 `https:` 来源收紧为产品实际使用的 API、图片、字体、分析与媒体域名
- [ ] 将外部服务凭据保存在私有 `runtimeConfig` 中
- [ ] 在 CI 中启用 `linkChecker`
- [ ] 替换 `public/favicon.svg`，然后运行 `pnpm pwa:assets`
- [ ] 按部署环境验证离线重连和安装提示
- [ ] 为新增业务流程补充相应测试
- [ ] 移除或配置目标项目不需要的模块

## 📄 许可证

MIT
