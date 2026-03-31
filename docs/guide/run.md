# Run 任务运行

`vp run` 运行 `package.json` 脚本和 `vite.config.ts` 中定义的任务。它的工作方式类似 `pnpm run`，但内置了缓存、依赖排序和工作区感知执行。

## 概述

将 `vp run` 与现有的 `package.json` 脚本配合使用：

```json [package.json]
{
  "scripts": {
    "build": "node compile-legacy-app.js",
    "test": "jest"
  }
}
```

`vp run build` 执行关联的构建脚本：

```
$ node compile-legacy-app.js

building legacy app for production...

✓ built in 69s
```

不带任务名使用 `vp run` 进入交互式任务运行器：

```
Select a task (↑/↓, Enter to run, Esc to clear):

  › build: node compile-legacy-app.js
    test: jest
```

## 缓存

`package.json` 脚本默认不缓存。使用 `--cache` 启用缓存：

```bash
vp run --cache build
```

```
$ node compile-legacy-app.js
✓ built in 69s
```

如果没有任何变化，下次运行时从缓存回放输出：

```
$ node compile-legacy-app.js ✓ cache hit, replaying
✓ built in 69s

---
vp run: cache hit, 69s saved.
```

如果输入发生变化，任务重新运行：

```
node compile-legacy-app.js ✗ cache miss: 'legacy/index.js' modified, executing
```

## 任务定义

Vite Task 自动追踪命令使用的文件。你可以直接在 `vite.config.ts` 中定义任务，以默认启用缓存或控制哪些文件和环境变量影响缓存行为。

```ts
import { defineConfig } from 'vite-plus';

export default defineConfig({
  run: {
    tasks: {
      build: {
        command: 'vp build',
        dependsOn: ['lint'],
        env: ['NODE_ENV'],
      },
      deploy: {
        command: 'deploy-script --prod',
        cache: false,
        dependsOn: ['build', 'test'],
      },
    },
  },
});
```

如果你想原样运行现有的 `package.json` 脚本，使用 `vp run <script>`。如果你需要任务级缓存、依赖或环境/输入控制，请定义带有显式 `command` 的任务。任务名可以来自 `vite.config.ts` 或 `package.json`，但不能同时存在于两者中。

::: info
在 `vite.config.ts` 中定义的任务默认启用缓存。`package.json` 脚本默认不启用。请参阅[缓存何时启用？](/guide/cache#缓存何时启用)了解完整的解析顺序。
:::

请参阅 [Run 配置](/config/run) 了解完整的 `run` 块参考。

## 任务依赖

使用 [`dependsOn`](#depends-on) 按正确顺序运行任务。使用上述配置运行 `vp run deploy` 会先运行 `build` 和 `test`。依赖还可以使用 `package#task` 表示法指向同一项目中的其他包：

```ts
dependsOn: ['@my/core#build', '@my/utils#lint'];
```

## 在工作区中运行

没有包选择标志时，`vp run` 在当前工作目录的包中运行任务：

```bash
cd packages/app
vp run build
```

你也可以从任何位置显式指定包：

```bash
vp run @my/app#build
```

工作区包排序基于每个包 `package.json` 中声明的常规 monorepo 依赖图。换句话说，当 Vite+ 讨论包依赖时，它指的是工作区包之间的常规 `dependencies` 关系，而不是任务运行器特有的图。

### 递归 (`-r`)

在每个工作区包中按依赖顺序运行任务：

```bash
vp run -r build
```

该依赖顺序来自通过 `package.json` 依赖引用的工作区包。

### 传递 (`-t`)

在一个包及其所有依赖中运行任务：

```bash
vp run -t @my/app#build
```

如果 `@my/app` 依赖 `@my/utils`，后者又依赖 `@my/core`，这将按顺序运行所有三个。Vite+ 从 `package.json` 中声明的常规工作区包依赖解析该链。

### 过滤 (`--filter`)

按名称、目录或 glob 模式选择包。语法与 pnpm 的 `--filter` 匹配：

```bash
# 按名称
vp run --filter @my/app build

# 按 glob
vp run --filter "@my/*" build

# 按目录
vp run --filter ./packages/app build

# 包含依赖
vp run --filter "@my/app..." build

# 包含被依赖方
vp run --filter "...@my/core" build

# 排除包
vp run --filter "@my/*" --filter "!@my/utils" build
```

多个 `--filter` 标志作为并集组合。排除过滤器在所有包含之后应用。

### 工作区根 (`-w`)

显式在工作区根包中运行任务：

```bash
vp run -w build
```

## 复合命令

使用 `&&` 连接的命令会被拆分为独立的子任务。当[缓存启用](/guide/cache#缓存何时启用)时，每个子任务单独缓存。这适用于 `vite.config.ts` 任务和 `package.json` 脚本：

```json [package.json]
{
  "scripts": {
    "check": "vp lint && vp build"
  }
}
```

现在运行 `vp run --cache check`：

```
$ vp lint
Found 0 warnings and 0 errors.

$ vp build
✓ built in 28ms

---
vp run: 0/2 cache hit (0%).
```

每个子任务有自己的缓存条目。如果只有 `.ts` 文件变化但 lint 仍然通过，下次调用 `vp run --cache check` 时只有 `vp build` 重新运行：

```
$ vp lint ✓ cache hit, replaying
$ vp build ✗ cache miss: 'src/index.ts' modified, executing
✓ built in 30ms

---
vp run: 1/2 cache hit (50%), 120ms saved.
```

### 嵌套 `vp run`

当命令包含 `vp run` 时，Vite Task 将其内联为独立任务而不是生成嵌套进程。每个子任务独立缓存，输出保持扁平：

```json [package.json]
{
  "scripts": {
    "ci": "vp run lint && vp run test && vp run build"
  }
}
```

运行 `vp run ci` 展开为三个任务：

```
┌────────┐   ┌────────┐   ┌────────┐
│  lint  │──▶│  test  │──▶│ build  │
└────────┘   └────────┘   └────────┘
```

标志在嵌套脚本中也有效。例如，脚本中的 `vp run -r build` 会展开为每个包的独立构建任务。

::: info
一个常见的 monorepo 模式是根脚本递归运行任务：

```json [package.json (root)]
{
  "scripts": {
    "build": "vp run -r build"
  }
}
```

这会产生潜在的递归：root 的 `build` -> `vp run -r build` -> 包含 root 的 `build` -> ...

Vite Task 会检测到这一点并自动裁剪自引用，因此其他包正常构建。
:::

## 执行摘要

使用 `-v` 显示详细的执行摘要：

```bash
vp run -r -v build
```

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    Vite+ Task Runner • Execution Summary
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Statistics:   3 tasks • 3 cache hits • 0 cache misses
Performance:  100% cache hit rate, 468ms saved in total

Task Details:
────────────────────────────────────────────────
  [1] @my/core#build: ~/packages/core$ vp build ✓
      → Cache hit - output replayed - 200ms saved
  ·······················································
  [2] @my/utils#build: ~/packages/utils$ vp build ✓
      → Cache hit - output replayed - 150ms saved
  ·······················································
  [3] @my/app#build: ~/packages/app$ vp build ✓
      → Cache hit - output replayed - 118ms saved
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

使用 `--last-details` 查看上次运行的摘要而不重新运行任务：

```bash
vp run --last-details
```

## 额外参数

任务名之后的参数会传递给任务命令：

```bash
vp run test --reporter verbose
```
