# Contributing / 参与贡献

使用 Node.js `^22.22.3 || ^24.15.0 || >=26.0.0`（推荐 `.nvmrc` 指定的 Node 24）和 pnpm `10.28+`。

## Local Development / 本地开发

```sh
pnpm install --frozen-lockfile
cp .env.example .env
pnpm dev
```

## Quality Gates / 提交前检查

```sh
pnpm check                  # ESLint + Nuxt typecheck
pnpm test:unit --run        # 单元测试
pnpm test:nuxt --run        # Nuxt 组件测试
pnpm test:ssr --run         # Nitro SSR / OG / sitemap 测试
pnpm test:e2e               # Playwright 浏览器测试（需先安装 chromium）
pnpm build                  # 生产构建验证
```

## Conventions / 开发与提交规范

- 遵循 [AGENTS.md](AGENTS.md) 与 `.agents/` 下的领域规则及 Skills；模板自身维护见 [docs/template-maintenance.md](docs/template-maintenance.md)。
- 代码规范与格式化由 `@nuxt/eslint` + `@antfu/eslint-config` 托管，提交前由 `simple-git-hooks` + `lint-staged` 自动校验。
- 新增或修改可见文案须同步更新 `i18n/locales/zh.yaml` 与 `en.yaml`；数据请求遵循 [docs/vue-query-vs-use-fetch.md](docs/vue-query-vs-use-fetch.md)。
- 提交信息使用 Conventional Commits（首行 ≤ 100 字符），如 `feat(seo): add product og image route`。支持类型：`feat`、`fix`、`docs`、`style`、`refactor`、`perf`、`test`、`build`、`ci`、`chore`、`revert`。
