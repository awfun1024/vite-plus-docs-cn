# Check 一键检查

`vp check` 同时运行格式化、代码检查和类型检查。

## 概述

`vp check` 是 Vite+ 中快速静态检查的默认命令。它通过 [Oxfmt](https://oxc.rs/docs/guide/usage/formatter.html) 进行格式化，通过 [Oxlint](https://oxc.rs/docs/guide/usage/linter.html) 进行代码检查，并通过 [tsgolint](https://github.com/oxc-project/tsgolint) 进行 TypeScript 类型检查。通过将所有这些任务合并到一个命令中，`vp check` 比分别运行格式化、代码检查和类型检查要快得多。

当 `vite.config.ts` 的 `lint.options` 块中启用了 `typeCheck` 时，`vp check` 还会通过由 TypeScript Go 工具链和 [tsgolint](https://github.com/oxc-project/tsgolint) 驱动的 Oxlint 类型感知路径运行 TypeScript 类型检查。

`vp create` 和 `vp migrate` 默认同时启用 `typeAware` 和 `typeCheck`。我们建议开启 `typeCheck`，这样 `vp check` 就成为开发过程中静态检查的唯一命令。

## 用法

```bash
vp check
vp check --fix # 格式化并运行自动修复。
```

## 配置

`vp check` 使用你已为代码检查和格式化定义的相同配置：

- `vite.config.ts` 中的 [`lint`](/guide/lint#配置) 块
- `vite.config.ts` 中的 [`fmt`](/guide/fmt#配置) 块
- TypeScript 项目结构和 tsconfig 文件用于类型感知代码检查

推荐的基础 `lint` 配置：

```ts
import { defineConfig } from 'vite-plus';

export default defineConfig({
  lint: {
    options: {
      typeAware: true,
      typeCheck: true,
    },
  },
});
```
