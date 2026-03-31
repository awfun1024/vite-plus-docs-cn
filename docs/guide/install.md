# 安装依赖

`vp install` 使用当前工作区的包管理器安装依赖。

## 概述

使用 Vite+ 管理跨 pnpm、npm 和 Yarn 的依赖。无需在 `pnpm install`、`npm install` 和 `yarn install` 之间切换，你可以统一使用 `vp install`、`vp add`、`vp remove` 和其他 Vite+ 包管理命令。

Vite+ 按以下顺序从工作区根目录检测包管理器：

1. `package.json` 中的 `packageManager`
2. `pnpm-workspace.yaml`
3. `pnpm-lock.yaml`
4. `yarn.lock` 或 `.yarnrc.yml`
5. `package-lock.json`
6. `.pnpmfile.cjs` 或 `pnpmfile.cjs`
7. `yarn.config.cjs`

如果以上文件都不存在，`vp` 默认使用 `pnpm`。Vite+ 会自动下载匹配的包管理器并用于你运行的命令。

## 用法

```bash
vp install
```

常用安装流程：

```bash
vp install
vp install --frozen-lockfile
vp install --lockfile-only
vp install --filter web
vp install -w
```

`vp install` 会映射到检测到的包管理器的正确底层安装行为，包括 pnpm、npm 和 Yarn 的正确 lockfile 标志。

## 全局包

使用 `-g` 标志全局安装、更新或移除包：

- `vp install -g <pkg>` 全局安装包
- `vp uninstall -g <pkg>` 移除全局包
- `vp update -g [pkg]` 更新一个或所有全局包
- `vp list -g [pkg]` 列出全局包

## 管理依赖

Vite+ 提供所有常用的包管理命令：

- `vp install` 安装项目当前的依赖图
- `vp add <pkg>` 添加包到 `dependencies`，使用 `-D` 添加到 `devDependencies`
- `vp remove <pkg>` 移除包
- `vp update` 更新依赖
- `vp dedupe` 在包管理器支持的情况下减少重复依赖条目
- `vp outdated` 显示可用更新
- `vp list` 显示已安装的包
- `vp why <pkg>` 解释为什么某个包存在
- `vp info <pkg>` 显示包的注册表元数据
- `vp link` 和 `vp unlink` 管理本地包链接
- `vp dlx <pkg>` 运行包的二进制文件而不添加到项目中
- `vp pm <cmd>` 当你需要标准化 `vp` 命令集以外的行为时，直接转发包管理器特定的命令

### 命令指南

#### 安装

当你想安装当前 `package.json` 和 lockfile 描述的确切内容时，使用 `vp install`。

- `vp install` 标准安装命令
- `vp install --frozen-lockfile` 如果 lockfile 需要更改则失败
- `vp install --no-frozen-lockfile` 明确允许 lockfile 更新
- `vp install --lockfile-only` 仅更新 lockfile 而不执行完整安装
- `vp install --prefer-offline` 和 `vp install --offline` 优先或要求使用缓存包
- `vp install --ignore-scripts` 跳过生命周期脚本
- `vp install --filter <scope>` 在 monorepo 中限定安装范围
- `vp install -w` 在工作区根目录安装

#### 全局安装

当你需要在单个项目之外使用由包管理器管理的工具时，使用这些命令。

- `vp install -g typescript`
- `vp uninstall -g typescript`
- `vp update -g`
- `vp list -g`

#### 添加和移除

日常依赖编辑使用 `vp add` 和 `vp remove`，而非手动编辑 `package.json`。

- `vp add react`
- `vp add -D typescript vitest`
- `vp add -O fsevents`
- `vp add --save-peer react`
- `vp remove react`
- `vp remove --filter web react`

#### 更新、去重和过时检查

使用这些命令来长期维护依赖图。

- `vp update` 将包刷新到更新版本
- `vp outdated` 显示哪些包有更新版本可用
- `vp dedupe` 让包管理器尽可能合并重复项

#### 检查

当你需要了解当前依赖状态时，使用这些命令。

- `vp list` 显示已安装的包
- `vp why react` 解释为什么安装了 `react`
- `vp info react` 显示注册表元数据，如版本和 dist-tags

#### 高级用法

当你需要更底层的包管理器行为时，使用这些命令。

- `vp link` 和 `vp unlink` 管理本地开发链接
- `vp dlx create-vite` 运行包的二进制文件而不将其保存为依赖
- `vp pm <cmd>` 直接转发到已解析的包管理器

示例：

```bash
vp pm config get registry
vp pm cache clean --force
vp pm exec tsc --version
```
