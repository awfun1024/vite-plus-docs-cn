# IDE 集成

Vite+ 通过 [Vite Plus Extension Pack](https://marketplace.visualstudio.com/items?itemName=VoidZero.vite-plus-extension-pack) 支持 VS Code，以及 `vp create` 和 `vp migrate` 可以自动写入项目的 VS Code 设置。

## VS Code

为获得 VS Code 中最佳的 Vite+ 体验，安装 [Vite Plus Extension Pack](https://marketplace.visualstudio.com/items?itemName=VoidZero.vite-plus-extension-pack)。它目前包含：

- `Oxc` 用于通过 `vp check` 进行格式化和代码检查
- `Vitest` 用于通过 `vp test` 运行测试

当你创建或迁移项目时，Vite+ 会提示是否要为 VS Code 写入编辑器配置。你也可以手动设置 VS Code 配置：

`.vscode/extensions.json`

```json
{
  "recommendations": ["VoidZero.vite-plus-extension-pack"]
}
```

`.vscode/settings.json`

```json
{
  "editor.defaultFormatter": "oxc.oxc-vscode",
  "editor.formatOnSave": true,
  "editor.formatOnSaveMode": "file",
  "editor.codeActionsOnSave": {
    "source.fixAll.oxc": "explicit"
  }
}
```

这为项目提供了共享的默认格式化程序，并在保存时启用 Oxc 驱动的修复操作。Vite+ 使用 `formatOnSaveMode: "file"` 是因为 Oxfmt 不支持部分格式化。
