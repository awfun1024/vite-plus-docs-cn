# 运行二进制包

使用 `vpx`、`vp exec` 和 `vp dlx` 运行二进制文件，无需在本地安装、下载包和项目特定工具之间切换。

## 概述

`vpx` 从本地或远程 npm 包执行命令。它可以运行本地已有的包，按需下载包，或指定精确的包版本。

当你需要更严格的控制时，使用其他二进制命令：

- `vpx` 优先从本地解析包二进制文件，需要时可以下载
- `vp exec` 从当前项目的 `node_modules/.bin` 运行二进制文件
- `vp dlx` 运行包二进制文件而不添加为依赖

## `vpx`

使用 `vpx` 运行任何本地或远程二进制文件：

```bash
vpx [args...]
```

### 选项

- `-p, --package <pkg>` 在运行命令前安装一个或多个包
- `-c, --shell-mode` 在 shell 中执行命令
- `-s, --silent` 抑制 Vite+ 输出，只显示命令输出

### 示例

```bash
vpx eslint .
vpx create-vue my-app
vpx typescript@5.5.4 tsc --version
vpx -p cowsay -c 'echo "hi" | cowsay'
```

## `vp exec`

当二进制文件必须来自当前项目时使用 `vp exec`，例如从 `node_modules/.bin` 中安装的依赖的二进制文件。

```bash
vp exec <binary> [args...]
```

示例：

```bash
vp exec eslint .
vp exec tsc --noEmit
```

## `vp dlx`

使用 `vp dlx` 一次性执行包而不将其添加到项目依赖中。

```bash
vp dlx <package> [args...]
```

示例：

```bash
vp dlx create-vite
vp dlx typescript tsc --version
```
