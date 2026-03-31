# 创建项目

`vp create` 以交互方式脚手架生成新的 Vite+ 项目、monorepo 和工作区内的应用。

## 概述

`create` 命令是开始使用 Vite+ 最快的方式。它可以用于以下几种场景：

- 启动一个新的 Vite+ monorepo
- 创建新的独立应用或库
- 在现有项目内添加新的应用或库

此命令可与内置模板、社区模板或远程 GitHub 模板配合使用。

## 用法

```bash
vp create
vp create <template>
vp create <template> -- <template-options>
```

## 内置模板

Vite+ 内置以下模板：

- `vite:monorepo` 创建新的 monorepo
- `vite:application` 创建新应用
- `vite:library` 创建新库
- `vite:generator` 创建新生成器

## 模板来源

`vp create` 不限于内置模板。

- 使用简写模板如 `vite`、`@tanstack/start`、`next-app`、`nuxt`、`react-router` 和 `vue`
- 使用完整包名如 `create-vite` 或 `create-next-app`
- 使用本地模板如 `./tools/create-ui-component` 或 `@acme/generator-*`
- 使用远程模板如 `github:user/repo` 或 `https://github.com/user/template-repo`

运行 `vp create --list` 查看内置模板和 Vite+ 识别的常用简写模板。

## 选项

- `--directory <dir>` 将生成的项目写入指定目录
- `--agent <agent>` 在脚手架过程中创建 AI 代理指令文件
- `--editor <editor>` 写入编辑器配置文件
- `--hooks` 启用 pre-commit 钩子设置
- `--no-hooks` 跳过钩子设置
- `--no-interactive` 无提示运行
- `--verbose` 显示详细脚手架输出
- `--list` 打印可用的内置和热门模板

## 模板选项

`--` 之后的参数会直接传递给选定的模板。当模板本身接受标志时，这一点很重要。

例如，你可以这样传递 Vite 模板选择：

```bash
vp create vite -- --template react-ts
```

## 示例

```bash
# 交互模式
vp create

# 创建 Vite+ monorepo、应用、库或生成器
vp create vite:monorepo
vp create vite:application
vp create vite:library
vp create vite:generator

# 使用社区简写模板
vp create vite
vp create @tanstack/start

# 使用完整包名
vp create create-vite
vp create create-next-app

# 使用远程模板
vp create github:user/repo
vp create https://github.com/user/template-repo
```
