# 快速开始

Vite+ 是面向 Web 开发的统一工具链和入口。它将 [Vite](https://vite.dev/)、[Vitest](https://vitest.dev/)、[Oxlint](https://oxc.rs/docs/guide/usage/linter.html)、[Oxfmt](https://oxc.rs/docs/guide/usage/formatter.html)、[Rolldown](https://rolldown.rs/)、[tsdown](https://tsdown.dev/) 和 [Vite Task](https://github.com/voidzero-dev/vite-task) 整合为一体，在一个地方管理你的运行时、包管理器和前端工具链。

Vite+ 由两部分组成：`vp` 是全局安装的命令行工具，`vite-plus` 是每个项目中本地安装的包。

如果你已有 Vite 项目，可以使用 [`vp migrate`](/guide/migrate) 迁移到 Vite+，或将我们的[迁移提示词](/guide/migrate#迁移提示词)粘贴给你的 AI 编程助手。

## 安装 `vp`

### macOS / Linux

```bash
curl -fsSL https://vite.plus | bash
```

### Windows

```powershell
irm https://vite.plus/ps1 | iex
```

安装完成后，打开新的终端窗口并运行：

```bash
vp help
```

::: info
Vite+ 会管理你的全局 Node.js 运行时和包管理器。如果你不想使用此功能，运行 `vp env off`。如果你觉得 Vite+ 不适合你，输入 `vp implode` 即可卸载，但请[向我们反馈你的想法](https://discord.gg/cAnsqHh5PX)。
:::

## 快速上手

创建项目、安装依赖并使用默认命令：

```bash
vp create  # 创建新项目
vp install # 安装依赖
vp dev     # 启动开发服务器
vp check   # 格式化、代码检查、类型检查
vp test    # 运行 JavaScript 测试
vp build   # 构建生产版本
```

你也可以直接运行 `vp` 进入交互式命令行。

## 核心命令

Vite+ 可以处理完整的前端本地开发流程，从创建项目、开发、检查与测试到构建生产版本。

### 起步

- [`vp create`](/guide/create) 创建新应用、库和 monorepo。
- [`vp migrate`](/guide/migrate) 将现有项目迁移到 Vite+。
- [`vp config`](/guide/commit-hooks) 配置提交钩子和代理集成。
- [`vp staged`](/guide/commit-hooks) 对暂存文件运行检查。
- [`vp install`](/guide/install) 使用正确的包管理器安装依赖。
- [`vp env`](/guide/env) 管理 Node.js 版本。

### 开发

- [`vp dev`](/guide/dev) 启动由 Vite 驱动的开发服务器。
- [`vp check`](/guide/check) 同时运行格式化、代码检查和类型检查。
- [`vp lint`](/guide/lint)、[`vp fmt`](/guide/fmt) 和 [`vp test`](/guide/test) 可单独运行这些工具。

### 执行

- [`vp run`](/guide/run) 在工作区间中运行任务，支持缓存。
- [`vp cache`](/guide/cache) 清除任务缓存条目。
- [`vpx`](/guide/vpx) 全局运行二进制包。
- [`vp exec`](/guide/vpx) 运行项目本地的二进制包。
- [`vp dlx`](/guide/vpx) 运行包中的二进制文件而不添加为依赖。

### 构建

- [`vp build`](/guide/build) 构建应用。
- [`vp pack`](/guide/pack) 构建库或独立产物。
- [`vp preview`](/guide/build) 本地预览生产构建。

### 管理依赖

- [`vp add`](/guide/install)、[`vp remove`](/guide/install)、[`vp update`](/guide/install)、[`vp dedupe`](/guide/install)、[`vp outdated`](/guide/install)、[`vp why`](/guide/install) 和 [`vp info`](/guide/install) 封装包管理器工作流。
- [`vp pm <cmd>`](/guide/install) 直接调用其他包管理器命令。

### 维护

- [`vp upgrade`](/guide/upgrade) 更新 `vp` 安装本身。
- [`vp implode`](/guide/implode) 从你的机器中移除 `vp` 及相关 Vite+ 数据。

::: info
Vite+ 内置了许多预定义命令，如 `vp build`、`vp test` 和 `vp dev`。这些命令是内置的，无法更改。如果你想运行 `package.json` 中的脚本，请使用 `vp run <name>`。[了解更多关于 `vp run` 的信息。](/guide/run)
:::
