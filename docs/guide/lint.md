# Lint 代码检查

`vp lint` 使用 Oxlint 进行代码检查。

## 概述

`vp lint` 基于 [Oxlint](https://oxc.rs/docs/guide/usage/linter.html)（Oxc 代码检查工具）构建。Oxlint 被设计为大多数前端项目中 ESLint 的快速替代品，内置了对核心 ESLint 规则和许多流行社区规则的支持。使用 `vp lint` 检查你的项目，使用 `vp check` 一次完成格式化、代码检查和类型检查。

## 用法

```bash
vp lint
vp lint --fix
vp lint --type-aware
```

## 配置

将 lint 配置直接放在 `vite.config.ts` 的 `lint` 块中，这样所有配置都集中在一个地方。我们不建议在 Vite+ 中使用 `oxlint.config.ts` 或 `.oxlintrc.json`。有关上游规则集、选项和兼容性详情，请参阅 [Oxlint 文档](https://oxc.rs/docs/guide/usage/linter.html)。

```ts
import { defineConfig } from 'vite-plus';

export default defineConfig({
  lint: {
    ignorePatterns: ['dist/**'],
    options: {
      typeAware: true,
      typeCheck: true,
    },
  },
});
```

## 类型感知代码检查

我们建议在 `lint` 块中同时启用 `typeAware` 和 `typeCheck`：

- `typeAware: true` 启用需要 TypeScript 类型信息的规则
- `typeCheck: true` 在代码检查期间启用完整的类型检查

此路径由基于 TypeScript Go 工具链的 [tsgolint](https://github.com/oxc-project/tsgolint) 驱动。它使 Oxlint 可以访问类型信息，并允许直接通过 `vp lint` 和 `vp check` 进行类型检查。

## JS 插件

如果你正在从 ESLint 迁移，仍然依赖一些关键的基于 JavaScript 的 ESLint 插件，Oxlint 提供了 [JS 插件支持](https://oxc.rs/docs/guide/usage/linter/js-plugins)，可以帮助你在完成迁移时保持这些插件运行。
