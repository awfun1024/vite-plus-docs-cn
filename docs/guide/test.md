# Test 测试

`vp test` 使用 [Vitest](https://vitest.dev) 运行测试。

## 概述

`vp test` 基于 [Vitest](https://vitest.dev/) 构建，因此你获得一个 Vite 原生测试运行器，复用你的 Vite 配置和插件，支持 Jest 风格的断言、快照和覆盖率，并能干净地处理现代 ESM、TypeScript 和 JSX 项目。

## 用法

```bash
vp test
vp test watch
vp test run --coverage
```

::: info
与单独使用 Vitest 不同，`vp test` 默认不会进入监听模式。当你需要正常的测试运行时使用 `vp test`，当你想进入监听模式时使用 `vp test watch`。
:::

## 配置

将测试配置直接放在 `vite.config.ts` 的 `test` 块中，这样所有配置都集中在一个地方。我们不建议在 Vite+ 中使用 `vitest.config.ts`。

```ts
import { defineConfig } from 'vite-plus';

export default defineConfig({
  test: {
    include: ['src/**/*.test.ts'],
  },
});
```

完整的 Vitest 配置参考请查看 [Vitest 配置文档](https://vitest.dev/config/)。
