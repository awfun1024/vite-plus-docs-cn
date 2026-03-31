# 为什么选择 Vite+？

在当今的 JavaScript 生态系统中工作，开发者需要运行时（如 Node.js）、包管理器（如 pnpm）、开发服务器、代码检查工具、格式化工具、测试运行器、打包工具、任务运行器，以及越来越多的配置文件。

Vite 证明了通过重新思考架构而不是接受现状，前端工具可以变得极为快速。Vite+ 将同样的理念应用于本地开发工作流的其余部分，并将所有工具统一到一个包中，加速并简化开发。

## Vite+ 解决的问题

JavaScript 工具生态系统经历了相当多的碎片化和变动。

Web 应用不断增大，因此随着项目增长，工具性能、复杂性和不一致性已成为真正的瓶颈。在拥有多个团队的组织中，这些瓶颈会被放大，每个团队使用不同的工具栈。

依赖管理、构建基础设施和代码质量成为碎片化的责任，由各团队分别处理，通常没有人将其作为优先事项。结果是依赖失去同步，构建变慢，代码质量下降。后续修复这些问题需要更多的工作量，拖慢所有人的进度，并使团队偏离产品交付。

## Vite+ 包含什么

Vite+ 将现代 Web 开发所需的工具整合为一个统一的工具链。Vite+ 提供一个一致的入口来管理运行时、依赖、开发服务器、代码质量检查、测试和构建，而不是组装和维护自定义工具链。

- **[Vite](https://vite.dev/)** 和 **[Rolldown](https://rolldown.rs/)** 用于开发和应用构建
- **[Vitest](https://vitest.dev/)** 用于测试
- **[Oxlint](https://oxc.rs/docs/guide/usage/linter.html)** 和 **[Oxfmt](https://oxc.rs/docs/guide/usage/formatter.html)** 用于代码检查和格式化
- **[tsdown](https://tsdown.dev/)** 用于库构建或独立可执行文件
- **[Vite Task](https://github.com/voidzero-dev/vite-task)** 用于任务编排

实际上，这意味着开发者使用一个一致的工作流：`vp dev`、`vp check`、`vp test` 和 `vp build`。这个统一工具链减少了配置开销，提高了性能，并使团队更容易跨项目维护一致的工具。

## 默认快速且可扩展

Vite+ 构建在 Vite、Rolldown、Oxc、Vitest 和 Vite Task 等现代工具之上，随着代码库增长保持项目快速和可扩展。

通过使用 Rust，我们可以将常见任务加速 [10 倍甚至 100 倍](https://voidzero.dev/posts/announcing-vite-plus-alpha#performance-scale)。然而，许多基于 Rust 的工具链与现有工具不兼容，或者无法使用 JavaScript 进行扩展。

Vite+ 通过 [NAPI-RS](https://napi.rs/) 将 Rust 桥接到 JavaScript，提供了熟悉的、易于配置且可扩展的 JavaScript 接口，拥有良好的生态系统兼容开发者体验。

统一工具链的性能优势不仅仅是使用更快的独立工具。例如，许多开发者设置"类型感知"的代码检查工具，需要在检查阶段运行完整的类型检查。使用 `vp check`，你可以在一次执行中完成格式化、代码检查和类型检查，比分别运行类型感知 lint 规则和类型检查快 2 倍。

## 完全开源

Vite+ 是完全开源的，不是新的框架或封闭平台。

Vite+ 与现有的 Vite 生态系统及其之上构建的框架集成，包括 React、Vue、Svelte 等。它可以使用 pnpm、npm 或 Yarn，并为你管理 Node.js 运行时。

我们始终欢迎社区贡献。查看我们的[贡献指南](https://github.com/voidzero-dev/vite-plus/blob/main/CONTRIBUTING.md)参与其中。
