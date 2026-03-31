# 任务缓存

Vite Task 可以自动追踪依赖并缓存通过 `vp run` 运行的任务。

## 概述

当任务成功运行（退出码为 0）时，其终端输出（stdout/stderr）会被保存。在下次运行时，Vite Task 会检查是否有任何变化：

1. **参数：** 传递给任务的[额外参数](/guide/run#额外参数)是否发生了变化？
2. **环境变量：** 任何[指纹化的环境变量](/config/run#env)是否发生了变化？
3. **输入文件：** 命令读取的任何文件是否发生了变化？

如果一切匹配，缓存的输出会立即回放，命令不会运行。

::: info
目前只有终端输出会被缓存和回放。输出文件如 `dist/` 不会被缓存。如果你删除了它们，使用 `--no-cache` 强制重新运行。输出文件缓存计划在未来版本中实现。
:::

当发生缓存未命中时，Vite Task 会告诉你确切原因：

```
$ vp lint
✗ cache miss: 'src/utils.ts' modified, executing

$ vp build
✗ cache miss: env changed, executing

$ vp test
✗ cache miss: args changed, executing
```

## 缓存何时启用？ {#缓存何时启用}

通过 `vp run` 运行的命令要么是 `vite.config.ts` 中定义的**任务**，要么是 `package.json` 中定义的**脚本**。任务名和脚本名不能重叠。

默认情况下，**任务启用缓存，脚本不启用。**

任务缓存有三种控制方式，按优先级排序：

### 1. 每任务 `cache: false`

任务可以设置 [`cache: false`](/config/run#cache) 以退出缓存。这不能被任何其他缓存控制标志覆盖。

### 2. CLI 标志

`--no-cache` 禁用所有缓存。

`--cache` 同时为任务和脚本启用缓存，相当于为该次调用设置 [`run.cache: true`](/config/run#run-cache)。

### 3. 工作区配置

根 `vite.config.ts` 中的 [`run.cache`](/config/run#run-cache) 选项控制每个类别的默认值：

| 设置 | 默认值 | 效果 |
| --------------- | ------- | --------------------------------------- |
| `cache.tasks` | `true` | 缓存 `vite.config.ts` 中定义的任务 |
| `cache.scripts` | `false` | 缓存 `package.json` 脚本 |

## 自动文件追踪

Vite Task 追踪每个命令在执行期间读取的文件。当任务运行时，它会记录进程打开的文件，如 `.ts` 源文件、`vite.config.ts` 和 `package.json`，并记录它们的内容哈希。在下次运行时，它会重新检查这些哈希以确定是否有变化。

这意味着缓存对大多数命令开箱即用，无需任何配置。

Vite Task 还记录：

- **缺失文件：** 如果命令探测了一个不存在的文件，例如模块解析期间的 `utils.ts`，之后创建该文件会正确地使缓存失效。
- **目录列表：** 如果命令扫描了一个目录，例如测试运行器查找 `*.test.ts`，在该目录中添加或删除文件会使缓存失效。

### 避免过于宽泛的输入追踪

自动追踪有时可能包含比必要更多的文件，导致不必要的缓存未命中：

- **工具缓存文件：** 一些工具维护自己的缓存，如 TypeScript 的 `.tsbuildinfo` 或 Cargo 的 `target/`。即使源代码没有变化，这些文件也可能在运行之间改变，导致不必要的缓存失效。
- **目录列表：** 当命令扫描目录时，如使用 `**/*.js` 进行 glob 匹配，Vite Task 看到的是目录读取而不是 glob 模式。该目录中任何文件的添加或删除，即使不相关，也会使缓存失效。

使用 [`input`](/config/run#input) 选项排除文件或用显式文件模式替换自动追踪：

```ts
tasks: {
  build: {
    command: 'tsc',
    input: [{ auto: true }, '!**/*.tsbuildinfo'],
  },
}
```

## 环境变量

默认情况下，任务在干净的环境中运行。只有一小部分常见变量（如 `PATH`、`HOME` 和 `CI`）会被传递。其他环境变量既不对任务可见，也不包含在缓存指纹中。

要将环境变量添加到缓存键中，将其添加到 [`env`](/config/run#env)。更改其值将使缓存失效：

```ts
tasks: {
  build: {
    command: 'webpack --mode production',
    env: ['NODE_ENV'],
  },
}
```

要将变量传递给任务**但不**影响缓存行为，使用 [`untrackedEnv`](/config/run#untracked-env)。这对于 `CI` 或 `GITHUB_ACTIONS` 等变量很有用，它们应该在任务中可用，但通常不影响缓存行为。

请参阅 [Run 配置](/config/run#env) 了解通配符模式和自动传递变量的完整列表。

## 缓存共享

Vite Task 的缓存基于内容。如果两个任务运行相同的命令并使用相同的输入，它们共享缓存条目。当多个任务包含共同步骤时，这会自然发生，无论是作为独立任务还是[复合命令](/guide/run#复合命令)的一部分：

```json [package.json]
{
  "scripts": {
    "check": "vp lint && vp build",
    "release": "vp lint && deploy-script"
  }
}
```

启用缓存后（例如通过 `--cache` 或 [`run.cache.scripts: true`](/config/run#run-cache)），先运行 `check` 意味着 `release` 中的 `vp lint` 步骤是即时缓存命中，因为两者对相同文件运行相同的命令。

## 缓存命令

当你需要清除缓存的任务结果时，使用 `vp cache clean`：

```bash
vp cache clean
```

任务缓存存储在项目根目录的 `node_modules/.vite/task-cache` 中。`vp cache clean` 会删除该缓存目录。
