# 疑难解答

当 Vite+ 的行为不符合你的预期时，请参考此页面。

::: warning
Vite+ 仍处于 alpha 阶段。我们正在频繁更改，快速添加功能，希望收到反馈以帮助改进。
:::

## 支持的工具版本

Vite+ 需要现代的上游工具版本。

- Vite 8 或更新版本
- Vitest 4.1 或更新版本

如果你正在迁移现有项目，且仍依赖于旧版本的 Vite 或 Vitest，请在采用 Vite+ 之前先升级它们。

## `vp check` 不运行类型感知 lint 规则或类型检查

- 确认 `vite.config.ts` 中已启用 `lint.options.typeAware` 和 `lint.options.typeCheck`
- 检查你的 `tsconfig.json` 是否使用了 `compilerOptions.baseUrl`

由 `tsgolint` 驱动的 Oxlint 类型检查路径不支持 `baseUrl`，因此当存在该设置时，Vite+ 会跳过 `typeAware` 和 `typeCheck`。

## `vp build` 不运行我的构建脚本

与包管理器不同，内置命令不能被覆盖。如果你想运行 `package.json` 脚本，请使用 `vp run build`。例如：

- `vp build` 始终运行内置的 Vite 构建
- `vp test` 始终运行内置的 Vitest 命令
- `vp run build` 和 `vp run test` 运行 `package.json` 脚本

::: info
你也可以在 `vite.config.ts` 中定义自定义任务，完全迁移离开 `package.json` 脚本。
:::

## 暂存检查和提交钩子

如果 `vp staged` 失败或你的 pre-commit 钩子没有运行：

- 确保 `vite.config.ts` 包含 `staged` 块
- 运行 `vp config` 安装钩子
- 检查是否通过 `VITE_GIT_HOOKS=0` 故意跳过了钩子安装

最小的 staged 配置如下：

```ts
import { defineConfig } from 'vite-plus';

export default defineConfig({
  staged: {
    '*': 'vp check --fix',
  },
});
```

## 寻求帮助

如果你遇到困难，请联系我们：

- [Discord](https://discord.gg/cAnsqHh5PX) 用于实时讨论和问题排查
- [GitHub](https://github.com/voidzero-dev/vite-plus) 用于问题、讨论和 bug 报告

报告问题时，请提供：

- `vp env current` 和 `vp --version` 的完整输出
- 项目使用的包管理器
- 重现问题所需的确切步骤和你的 `vite.config.ts`
- 最小复现仓库或可运行的沙箱
