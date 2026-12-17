# 🧱 Gnuxter

English | [简体中文](./README.zh-CN.md)

Gnuxter uses the same homepage and greeting page as gnuxter-lite. Enter a name to create a shareable greeting. Use the footer controls to change the theme and language.

## ✨ Features

| Category | Implementation |
|---|---|
| 🏗️ Framework | Nuxt 4, Vue 3, TypeScript |
| 🎨 Styling | Tailwind CSS 4, CSS custom properties, `@nuxtjs/color-mode` |
| 🗃️ State | Pinia |
| 🌐 Internationalization | `@nuxtjs/i18n` with default Chinese routes and an English `/en` prefix |
| 🔤 Fonts | `@nuxt/fonts` with Noto Sans SC for server-rendered share images |
| 🖼️ Icons | `@nuxt/icon` — Lucide collection, server-side bundle |
| 🖼️ Images | `@nuxt/image` — optimized images and provider-ready delivery |
| 🧰 UI and interaction | VueUse, UI SDK, Tailwind CSS and WebMCP confirmations |
| 🔄 Remote State | `@tanstack/vue-query` — opt-in query caching, invalidation, and mutations by business domain |
| 📝 Forms | Vee Validate 5 beta + Zod — Nuxt auto-imports and Standard Schema validation |
| 🏷️ Head | `@unhead/vue` — typed document head management used by Nuxt |
| 🔍 SEO | `@nuxtjs/seo` — aggregated SEO suite for metadata, OG images, Schema.org, Sitemap, Robots, and link checking |
| ♿ Accessibility | `@nuxt/a11y` — audit feedback enabled in development |
| 🔒 Security | `nuxt-security` — CSP, SRI, and browser security headers without backend middleware |
| 📱 Device | `@nuxtjs/device` — server-side device detection |
| 📲 PWA | `@vite-pwa/nuxt` — install manifest, Workbox service worker, and reproducible app icons |
| 📊 Analytics | Optional Umami, plus Vercel Analytics via Nuxt Scripts and Speed Insights on Vercel builds |
| 🎞️ Animation | `@formkit/auto-animate` |
| 🔗 Link Integrity | `nuxt-link-checker` via `@nuxtjs/seo` — disabled by default, intended for CI |
| 🧪 Testing | Vitest unit, component and SSR suites, MSW API mocks and Playwright browser tests |
| 🧹 Linting | `@nuxt/eslint` + `@antfu/eslint-config` |

## 📋 Prerequisites

- Node.js `^22.22.3 || ^24.15.0 || >=26.0.0`
- pnpm 10.28 or later

## 🚀 Getting Started

```bash
pnpm install
cp .env.example .env
pnpm dev
```

The development server starts at `http://localhost:3000`.

`GET /api/health` returns process status, uptime in seconds and a timestamp. Each `GET /api/pageview` request increments the counter for one Nitro process. Each instance counts independently and resets on restart. Static output captures the homepage count at build time. Live APIs and signed previews require a Nitro server.

On `/hi/:name`, visitors can change names, copy the URL and revisit up to five previous names held in memory.

## 📜 Scripts

```bash
# Development
pnpm dev                # start development server
pnpm build              # build for production
pnpm generate           # generate static output
pnpm preview            # preview production build locally

# Quality
pnpm check              # run lint and type checking
pnpm lint               # check code with the Antfu ESLint config
pnpm lint:fix           # fix lint and formatting issues
pnpm typecheck          # run Nuxt/Vue TypeScript checks

# Testing
pnpm test               # run all Vitest tests
pnpm test:watch         # run Vitest in watch mode
pnpm test:coverage      # run Vitest with coverage report
pnpm test:unit          # run unit tests only
pnpm test:nuxt          # run Nuxt component tests only
pnpm test:ssr --run     # exercise Nitro APIs, share cards and sitemaps
pnpm exec playwright install chromium
pnpm test:e2e           # run Playwright browser tests
pnpm test:e2e:ui        # run Playwright E2E tests with UI

# PWA
pnpm pwa:assets         # regenerate install icons from public/favicon.svg
```

## 📁 Project Structure

```
app/
├── app.vue
├── assets/css/
│   └── main.css          # Tailwind entry, design tokens, base styles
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
├── mocks/                # shared MSW server without business-specific handlers
├── setup/                # Vitest-wide MSW lifecycle
├── nuxt/                 # Nuxt component tests (vitest + @nuxt/test-utils)
└── unit/                 # pure unit tests (vitest, node environment)
tests/                    # Playwright E2E tests
.vscode/                  # ESLint and Vue editor recommendations
nuxt.config.ts
pnpm-workspace.yaml       # package-manager policy and security overrides
pwa-assets.config.ts      # deterministic PWA icon generation
playwright.config.ts
vitest.config.ts
```

## ⚙️ Configuration Reference

All module configuration is centralized in `nuxt.config.ts`.

### `site`
Copy [.env.example](.env.example) to `.env` and set `NUXT_PUBLIC_SITE_URL` and `NUXT_PUBLIC_SITE_NAME`. For subdirectory hosting, set the same `NUXT_APP_BASE_URL` such as `/starter/` at build time and runtime. The host manages the root `robots.txt`. Set `NUXT_PUBLIC_UMAMI_WEBSITE_ID` to enable Umami.

### `i18n`
YAML messages live in `i18n/locales/`. The URL determines the language, so shared English links open in English.

### `fonts`
The initial build downloads fonts. The share card uses Noto Sans SC under the [SIL Open Font License](public/noto-license.txt).

### `icon`
Icon collections bundled server-side. Currently includes the Lucide collection.

### `colorMode`
The footer uses `@nuxtjs/color-mode` to select light, dark or system mode and remember the visitor's preference.

### `image`
`@nuxt/image` is enabled with its default IPX provider. Use `NuxtImg` or `NuxtPicture` for optimized local and remote images.

### `veeValidate`
Vee Validate 5 composables are auto-imported and currently pinned to `5.0.0-beta.1`, because v5 has not published a stable release yet. Its generic components use the collision-safe names `VeeForm`, `VeeField`, `VeeFieldArray`, and `VeeErrorMessage`. Zod schemas can be passed directly as `validationSchema`; do not add `@vee-validate/zod`.

### MSW
The unit and Nuxt component suites share a Node-based MSW server from `test/mocks/server.ts`. Add handlers inside each test with `mockServer.use(...)`; handlers reset after every case, and unmocked network requests fail the test. Browser Service Worker mocking is intentionally not registered because this template already uses a PWA Service Worker.

### Vue Query
`@tanstack/vue-query` is initialized by `app/plugins/vue-query.ts` with SSR cache dehydration and client hydration. Its default `staleTime` is five seconds to prevent an immediate duplicate request after hydration. Keep `useFetch` for Nuxt page and SEO data; use Vue Query only for domains that need long-lived remote state, mutation invalidation, or optimistic updates. A resource must not be owned by both caches.

### `ogImage`
Set a private, stable `NUXT_APP_SECRET` of at least 32 characters across all production instances. Takumi renders 1200 × 630 PNG cards on the server. After a name change, `/_og/greeting.png?name=Nuxt` resolves the signed image URL.

### `sitemap` / `robots`
`/sitemap.xml` points to the bilingual sitemap index. Greeting pages allow preview crawlers and use `noindex` to stay out of search results. Root deployments publish `/robots.txt` and `/llms.txt`.

### `schemaOrg`
Structured data identity block. Currently configured as `Organization`. Update `name` and `url` to match the target project.

### `security`
`nuxt-security` provides the frontend security baseline through CSP, SRI, SSR nonces or SSG hashes, and browser security headers. Backend-oriented middleware is explicitly disabled: CSRF, rate limiting, request-size limiting, XSS request validation, CORS handling, Basic Auth, and HTTP method restriction. The starter allows HTTPS API, image, font, and media sources; production projects should replace these broad protocol sources with their actual service domains. For a fully static deployment, response headers may instead be managed by the CDN, while this CSP remains a portable in-app baseline.

### `a11y`
Accessibility audit feedback is enabled in development. Findings are surfaced in the browser console.

### `linkChecker`
Disabled by default. Enable during CI builds by setting `enabled: true` or via environment variable.

### `pwa`
The production build includes a manifest and service worker. SSR pages and API calls use live network responses. Offline navigation shows a retry page that preserves the original URL. A notification lets visitors apply a waiting update.

The source icon is `public/favicon.svg`. Run `pnpm pwa:assets` after replacing it to regenerate the favicon, 192/512 icons, maskable icon, and Apple touch icon.

### `eslint`
Nuxt keeps project-aware globals and directory rules, while `@antfu/eslint-config` owns JavaScript, TypeScript, Vue, import ordering, and code style. ESLint is also the formatter; the project does not require Prettier.

## ✅ Customization Checklist

Before adapting this template for a production project, address the following:

- [ ] Configure the site URL, name and image signing secret
- [ ] Replace locale strings in `i18n/locales/en.yaml` and `i18n/locales/zh.yaml`
- [ ] Replace the demo landing page in `app/pages/index.vue`
- [ ] Restrict CSP `https:` sources to the API, image, font, analytics, and media domains used by the product
- [ ] Store external service credentials in private `runtimeConfig`
- [ ] Enable `linkChecker` in CI
- [ ] Replace `public/favicon.svg`, then run `pnpm pwa:assets`
- [ ] Check offline retry and installation prompts on the deployment target
- [ ] Cover new product flows with tests
- [ ] Remove or configure modules that are not required for the target project

## 📄 License

MIT
