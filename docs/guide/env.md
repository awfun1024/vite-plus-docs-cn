# 环境管理

`vp env` 全局和按项目管理 Node.js 版本。

## 概述

默认启用托管模式，因此 `node`、`npm` 和相关 shim 会通过 Vite+ 解析，并为当前项目选择正确的 Node.js 版本。默认情况下，Vite+ 将其托管运行时和相关文件存储在 `~/.vite-plus` 中。如果需要，你可以通过 `VITE_PLUS_HOME` 覆盖该位置。

如果你想保持此行为，运行：

```bash
vp env on
```

这将启用托管模式，shim 始终使用 Vite+ 托管的 Node.js 安装。

如果你不想让 Vite+ 优先管理 Node.js，运行：

```bash
vp env off
```

这将切换到系统优先模式，shim 优先使用你的系统 Node.js，仅在需要时回退到 Vite+ 托管的运行时。

## 命令

### 设置

- `vp env setup` 在 `VITE_PLUS_HOME/bin` 中创建或更新 shim
- `vp env on` 启用托管模式，shim 始终使用 Vite+ 托管的 Node.js
- `vp env off` 启用系统优先模式，shim 优先使用系统 Node.js
- `vp env print` 打印当前会话的 shell 代码片段

### 管理

- `vp env default` 设置或显示全局默认 Node.js 版本
- `vp env pin` 在当前目录中固定 Node.js 版本
- `vp env unpin` 从当前目录中移除 `.node-version`
- `vp env use` 为当前 shell 会话设置 Node.js 版本
- `vp env install` 安装 Node.js 版本
- `vp env uninstall` 移除已安装的 Node.js 版本
- `vp env exec` 使用指定的 Node.js 版本运行命令

### 检查

- `vp env current` 显示当前解析的环境
- `vp env doctor` 运行环境诊断
- `vp env which` 显示将要使用的工具路径
- `vp env list` 显示本地已安装的 Node.js 版本
- `vp env list-remote` 显示注册表中可用的 Node.js 版本

## 项目设置

- 使用 `.node-version` 固定项目版本
- 正常使用 `vp install`、`vp dev` 和 `vp build`
- 让 Vite+ 为项目选择正确的运行时

## 示例

```bash
# 设置
vp env setup          # 为 node、npm、npx 创建 shim
vp env on             # 使用 Vite+ 托管的 Node.js
vp env print          # 打印当前会话的 shell 代码片段

# 管理
vp env pin lts        # 将项目固定到最新 LTS 版本
vp env install        # 安装 .node-version 或 package.json 中的版本
vp env default lts    # 设置全局默认版本
vp env use 20         # 在当前 shell 会话中使用 Node.js 20
vp env use --unset    # 移除会话覆盖

# 检查
vp env current        # 显示当前解析的环境
vp env current --json # JSON 输出用于自动化
vp env which node     # 显示将使用哪个 node 二进制文件
vp env list-remote --lts # 仅列出 LTS 版本

# 执行
vp env exec --node lts npm i  # 使用最新 LTS 执行 npm
vp env exec node -v           # 使用 shim 模式自动版本解析
```
