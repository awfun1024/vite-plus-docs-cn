# Run 配置

你可以在 `vite.config.ts` 的 `run` 字段下配置 Vite Task。查看 [`vp run`](/guide/run) 了解更多关于使用 Vite+ 运行脚本和任务的信息。

```ts
import { defineConfig } from 'vite-plus';

export default defineConfig({
  run: {
    enablePrePostScripts: true,
    cache: { /* ... */ },
    tasks: { /* ... */ },
  },
});
```

## `run.enablePrePostScripts`

- **类型：** `boolean`
- **默认值：** `true`

是否在执行脚本 `X` 时自动运行 `preX`/`postX` package.json 脚本作为生命周期钩子。

启用后（默认），运行 `test` 等脚本会自动在之前运行 `pretest`、之后运行 `posttest`（如果它们存在于 `package.json` 中）。

```ts
export default defineConfig({
  run: {
    enablePrePostScripts: false, // 禁用 pre/post 生命周期钩子
  },
});
```

::: warning
此选项只能在工作区根的 `vite.config.ts` 中设置。在包的配置中设置会导致错误。
:::

## `run.cache`

- **类型：** `boolean | { scripts?: boolean, tasks?: boolean }`
- **默认值：** `{ scripts: false, tasks: true }`

控制是否缓存任务结果并在后续运行中回放。

```ts
export default defineConfig({
  run: {
    cache: {
      scripts: true,  // 缓存 package.json 脚本（默认：false）
      tasks: true,    // 缓存任务定义（默认：true）
    },
  },
});
```

`cache: true` 同时启用任务和脚本缓存，`cache: false` 同时禁用。

## `run.tasks`

- **类型：** `Record`

定义可通过 `vp run <task>` 运行的任务。

### `command`

- **类型：** `string`

定义任务要运行的 shell 命令。

```ts
tasks: {
  build: {
    command: 'vp build',
  },
}
```

`vite.config.ts` 中定义的每个任务必须包含自己的 `command`。不能在 `vite.config.ts` 和 `package.json` 中使用相同的任务名定义任务。

使用 `&&` 连接的命令会自动拆分为独立缓存的子任务。请参阅[复合命令](/guide/run#复合命令)。

### `dependsOn`

- **类型：** `string[]`
- **默认值：** `[]`

必须在此任务开始前成功完成的任务。

```ts
tasks: {
  deploy: {
    command: 'deploy-script --prod',
    dependsOn: ['build', 'test'],
  },
}
```

依赖可以使用 `package#task` 格式引用其他包中的任务：

```ts
dependsOn: ['@my/core#build', '@my/utils#lint'];
```

请参阅[任务依赖](/guide/run#任务依赖)了解显式依赖和拓扑依赖如何交互的详情。

### `cache`

- **类型：** `boolean`
- **默认值：** `true`

是否缓存此任务的输出。对于永远不应缓存的任务（如开发服务器），设置为 `false`：

```ts
tasks: {
  dev: {
    command: 'vp dev',
    cache: false,
  },
}
```

### `env`

- **类型：** `string[]`
- **默认值：** `[]`

包含在缓存指纹中的环境变量。当任何列出的变量值发生变化时，缓存失效。

```ts
tasks: {
  build: {
    command: 'vp build',
    env: ['NODE_ENV'],
  },
}
```

支持通配符模式：`VITE_*` 匹配所有以 `VITE_` 开头的变量。

```bash
NODE_ENV=development vp run build  # 首次运行
NODE_ENV=production  vp run build  # 缓存未命中：变量已更改
```

### `untrackedEnv`

- **类型：** `string[]`
- **默认值：** 见下文

传递给任务进程但**不**包含在缓存指纹中的环境变量。更改这些值不会使缓存失效。

```ts
tasks: {
  build: {
    command: 'vp build',
    untrackedEnv: ['CI', 'GITHUB_ACTIONS'],
  },
}
```

一组常见的环境变量会自动传递给所有任务：

- **系统：** `HOME`、`USER`、`PATH`、`SHELL`、`LANG`、`TZ`
- **Node.js：** `NODE_OPTIONS`、`COREPACK_HOME`、`PNPM_HOME`
- **CI/CD：** `CI`、`VERCEL_*`、`NEXT_*`
- **终端：** `TERM`、`COLORTERM`、`FORCE_COLOR`、`NO_COLOR`

### `input`

- **类型：** `Array`
- **默认值：** `[{ auto: true }]`（自动推断）

Vite Task 自动检测命令使用的文件（请参阅[自动文件追踪](/guide/cache#自动文件追踪)）。`input` 选项可用于显式包含或排除特定文件。

**从自动追踪中排除文件：**

```ts
tasks: {
  build: {
    command: 'vp build',
    // 使用 `{ auto: true }` 启用自动指纹化（默认）。
    input: [{ auto: true }, '!**/*.tsbuildinfo', '!dist/**'],
  },
}
```

**仅指定显式文件而不使用自动追踪：**

```ts
tasks: {
  build: {
    command: 'vp build',
    input: ['src/**/*.ts', 'vite.config.ts'],
  },
}
```

**完全禁用文件追踪，仅基于命令/环境变量变化缓存：**

```ts
tasks: {
  greet: {
    command: 'node greet.mjs',
    input: [],
  },
}
```

::: tip
Glob 模式相对于包目录解析，而不是任务的 `cwd`。
:::

### `cwd`

- **类型：** `string`
- **默认值：** 包根目录

任务的工作目录，相对于包根目录。

```ts
tasks: {
  'test-e2e': {
    command: 'vp test',
    cwd: 'tests/e2e',
  },
}
```
