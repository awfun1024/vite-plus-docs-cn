# Format 代码格式化

`vp fmt` 使用 Oxfmt 格式化代码。

## 概述

`vp fmt` 基于 [Oxfmt](https://oxc.rs/docs/guide/usage/formatter.html)（Oxc 格式化工具）构建。Oxfmt 完全兼容 Prettier，被设计为 Prettier 的快速直接替代品。使用 `vp fmt` 格式化你的项目，使用 `vp check` 一次完成格式化、代码检查和类型检查。

## 用法

```bash
vp fmt
vp fmt --check
vp fmt . --write
```

## 配置

将格式化配置直接放在 `vite.config.ts` 的 `fmt` 块中，这样所有配置都集中在一个地方。我们不建议在 Vite+ 中使用 `.oxfmtrc.json`。有关上游格式化行为和配置参考，请参阅 [Oxfmt 文档](https://oxc.rs/docs/guide/usage/formatter.html)。

```ts
import { defineConfig } from 'vite-plus';

export default defineConfig({
  fmt: {
    singleQuote: true,
  },
});
```
