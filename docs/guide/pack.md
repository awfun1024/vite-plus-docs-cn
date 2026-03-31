# Pack 打包

`vp pack` 使用 [tsdown](https://tsdown.dev/guide/) 为生产环境构建库。

## 概述

`vp pack` 使用 tsdown 构建库和独立可执行文件。用于可发布的包和二进制输出。如果你想构建 Web 应用，请使用 `vp build`。

`vp pack` 开箱即用地覆盖了库构建所需的一切，包括声明文件生成、多种输出格式、source map 和压缩。

有关 tsdown 工作原理的更多信息，请参阅官方 [tsdown 指南](https://tsdown.dev/guide/)。

## 用法

```bash
vp pack
vp pack src/index.ts --dts
vp pack --watch
```

## 配置

将打包配置直接放在 `vite.config.ts` 的 `pack` 块中，这样所有配置都集中在一个地方。我们不建议在 Vite+ 中使用 `tsdown.config.ts`。

请参阅 [tsdown 指南](https://tsdown.dev/guide/) 和 [tsdown 配置文件文档](https://tsdown.dev/options/config-file) 了解更多关于使用和配置 `vp pack` 的信息。

可用于配置：

- [声明文件 (`dts`)](https://tsdown.dev/options/dts)
- [输出格式](https://tsdown.dev/options/format)
- [监听模式](https://tsdown.dev/options/watch)
- [独立可执行文件](https://tsdown.dev/options/exe#executable)

```ts
import { defineConfig } from 'vite-plus';

export default defineConfig({
  pack: {
    dts: true,
    format: ['esm', 'cjs'],
    sourcemap: true,
  },
});
```

## 独立可执行文件

`vp pack` 还可以通过 tsdown 的实验性 [`exe` 选项](https://tsdown.dev/options/exe#executable) 构建独立可执行文件。

当你想将 CLI 或其他基于 Node 的工具作为原生可执行文件发布，无需单独安装 Node.js 时，可以使用此功能。

```ts
import { defineConfig } from 'vite-plus';

export default defineConfig({
  pack: {
    entry: ['src/cli.ts'],
    exe: true,
  },
});
```

请参阅官方 [tsdown 可执行文件文档](https://tsdown.dev/options/exe#executable) 了解配置自定义文件名、嵌入资源和跨平台目标的详情。
