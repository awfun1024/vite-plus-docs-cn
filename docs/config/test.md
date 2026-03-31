# Test 配置

`vp test` 从 `vite.config.ts` 的 `test` 块读取 Vitest 设置。详情请参阅 [Vitest 配置](https://vitest.dev/config/)。

## 示例

```ts
import { defineConfig } from 'vite-plus';

export default defineConfig({
  test: {
    include: ['src/**/*.test.ts'],
    coverage: {
      reporter: ['text', 'html'],
    },
  },
});
```
