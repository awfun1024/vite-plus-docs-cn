# 迁移到 Vite+

`vp migrate` 帮助将现有项目迁移到 Vite+。

## 概述

此命令是将分散的 Vite、Vitest、Oxlint、Oxfmt、ESLint 和 Prettier 配置整合到 Vite+ 的起点。

当你想将现有项目迁移到 Vite+ 默认配置，而不是手动配置每个工具时，请使用此命令。

## 用法

```bash
vp migrate
vp migrate <path>
vp migrate --no-interactive
```

## 目标路径

位置参数 `PATH` 是可选的。

- 如果省略，`vp migrate` 将迁移当前目录
- 如果提供路径，则迁移该目标目录

```bash
vp migrate
vp migrate my-app
```

## 选项

- `--agent <name>` 将 AI 代理指令写入项目
- `--no-agent` 跳过代理指令设置
- `--editor <name>` 将编辑器配置文件写入项目
- `--no-editor` 跳过编辑器配置设置
- `--hooks` 设置 pre-commit 钩子
- `--no-hooks` 跳过钩子设置
- `--no-interactive` 无提示运行迁移

## 迁移流程

`migrate` 命令旨在快速将现有项目迁移到 Vite+。以下是该命令的操作：

- 更新项目依赖
- 必要时重写导入语句
- 将工具特定配置合并到 `vite.config.ts`
- 将脚本更新为 Vite+ 命令
- 可设置提交钩子
- 可写入代理和编辑器配置文件

大多数项目在运行 `vp migrate` 后还需要进一步的手动调整。

## 推荐工作流

运行迁移前：

- 先升级到 Vite 8+ 和 Vitest 4.1+
- 确保了解现有的 lint、format 或 test 配置中需要保留的内容

运行迁移后：

- 运行 `vp install`
- 运行 `vp check`
- 运行 `vp test`
- 运行 `vp build`

## 迁移提示词 {#迁移提示词}

如果你想将此工作交给 AI 编程助手（或者读者本身就是 AI 编程助手），可以使用以下迁移提示词：

```md
将此项目迁移到 Vite+。Vite+ 替代当前围绕运行时管理、包管理、dev/build/test 命令、代码检查、格式化和打包的分散工具。在进行更改之前，运行 `vp help` 了解 Vite+ 的功能，以及 `vp help migrate`。在工作区根目录中使用 `vp migrate --no-interactive`。迁移前确保项目使用 Vite 8+ 和 Vitest 4.1+。

迁移后：

- 确认 `vite` 导入在需要时已重写为 `vite-plus`
- 确认 `vitest` 导入在需要时已重写为 `vite-plus/test`
- 仅在确认上述重写完成后，移除旧的 `vite` 和 `vitest` 依赖
- 将剩余的工具特定配置移入 `vite.config.ts` 中相应的配置块

需要记住的命令映射：

- `vp run <script>` 等同于 `pnpm run <script>`
- `vp test` 运行内置测试命令，而 `vp run test` 运行 `package.json` 中的 `test` 脚本
- `vp install`、`vp add` 和 `vp remove` 通过 `packageManager` 声明的包管理器代理
- `vp dev`、`vp build`、`vp preview`、`vp lint`、`vp fmt`、`vp check` 和 `vp pack` 替代对应的独立工具
- 验证循环优先使用 `vp check`

最后，通过运行以下命令验证迁移：`vp install`、`vp check`、`vp test` 和 `vp build`

在结束时总结迁移情况，并报告仍需手动跟进的事项。
```

## 示例

```bash
# 迁移当前项目
vp migrate

# 迁移指定目录
vp migrate my-app

# 无提示运行
vp migrate --no-interactive

# 迁移时写入代理和编辑器配置
vp migrate --agent claude --editor zed
```
