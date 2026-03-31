# 配置 Vite+

Vite+ 将项目配置集中在一个地方：`vite.config.ts`，让你可以将许多顶级配置文件整合到一个文件中。你可以保留现有的 Vite 配置（如 `server` 或 `build`），并为工作流的其余部分添加 Vite+ 配置块：

```ts
import { defineConfig } from 'vite-plus';

export default defineConfig({
  server: {},
  build: {},
  preview: {},
  test: {},
  lint: {},
  fmt: {},
  run: {},
  pack: {},
  staged: {},
});
```

## Vite+ 特有配置

Vite+ 在基础 Vite 配置之上扩展了以下内容：

- [`lint`](/config/lint) 用于 Oxlint
- [`fmt`](/config/fmt) 用于 Oxfmt
- [`test`](/config/test) 用于 Vitest
- [`run`](/config/run) 用于 Vite Task
- [`pack`](/config/pack) 用于 tsdown
- [`staged`](/config/staged) 用于暂存文件检查
