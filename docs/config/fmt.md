# Format 配置

`vp fmt` 和 `vp check` 从 `vite.config.ts` 的 `fmt` 块读取 Oxfmt 设置。详情请参阅 [Oxfmt 配置](https://oxc.rs/docs/guide/usage/formatter/config.html)。

## 示例

```ts
import { defineConfig } from 'vite-plus';

export default defineConfig({
  fmt: {
    ignorePatterns: ['dist/**'],
    singleQuote: true,
    semi: true,
    experimentalSortPackageJson: true,
  },
});
```
