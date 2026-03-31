# 升级 Vite+

使用 `vp upgrade` 更新全局 `vp` 二进制文件，使用 Vite+ 的包管理命令更新项目中的本地 `vite-plus` 包。

## 概述

升级 Vite+ 包含两个部分：

- 安装在你机器上的全局 `vp` 命令
- 各个项目使用的本地 `vite-plus` 包

你可以独立升级它们。

## 全局 `vp`

```bash
vp upgrade
```

## 本地 `vite-plus`

使用 Vite+ 的包管理命令更新项目依赖：

```bash
vp update vite-plus
```

如果你想将依赖显式移动到最新版本，也可以使用 `vp add vite-plus@latest`。
