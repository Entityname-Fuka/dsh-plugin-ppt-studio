# ADR 0003：在 Git 仓库中提交最小插件运行时产物以支持 GitHub 直装

- **状态**：已采纳（2026-12-02）
- **关联版本**：v1.1.0

## 背景

`dsh-plugin-ppt-studio` 作为 DSH Desktop（DeepSeek Harness）双面插件，运行时由宿主直接加载 `package.json` 指向的编译产物：

- `dist/core/index.js`
- `dist/server/index.js`
- `dist/client/index.js`
- `dist/client/ppt-studio.css`

在 `v1.0.0` 中，`dist/` 被完全忽略。当用户在 DSH Desktop 插件界面直接粘贴 GitHub 仓库链接安装时，会直接触发 `ERR_MODULE_NOT_FOUND`。即使在 `v1.0.1` 中增加了 `"prepare": "npm run build"` 钩子，在真实 DSH Desktop 环境下仍面临两个结构性障碍：

1. **pnpm 10+ 默认拦截外部依赖的构建脚本**：除非用户手动编辑 profile 的 `pnpm-workspace.yaml` 放行 `onlyBuiltDependencies`，否则 `prepare` 不会执行。
2. **宿主内置运行时无全局 `npm`**：Windows 端 DSH Desktop 通过 Electron 内置 Node 与 pnpm 运行，普通用户机器未必安装全局 `npm` 或前端编译链（`vite`/`esbuild`）。

## 决策

1. 在 `.gitignore` 中保持忽略 `dist/` 下的独立预览产物与可执行文件（如 `dist/assets/`、`dist/preview/`、`dist/*.exe`），**显式放行并提交上述 4 个最小插件运行时文件**（合计约 1.1 MB）。
2. 移除 `package.json` 中的强制 `"prepare": "npm run build"` 钩子，避免 pnpm 10 安装时触发脚本拦截或因缺少全局 `npm` 失败。
3. 发版时在 GitHub Release 同时附带带版本号的 `.tgz` 与固定文件名的 `dsh-plugin-ppt-studio.tgz`，兼顾 GitHub 仓库直装与 Release 永久直链安装。

## 权衡与后果

- **优点**：用户在 DSH Desktop 中直接粘贴 GitHub 仓库链接即可零构建、零外部依赖开箱激活，不再受 pnpm 10 生命周期策略或本机 Node/npm 环境限制。
- **代价**：每次修改 `src/` 并准备合入主分支或发版时，维护者需运行 `npm run build` 并一并提交这 4 个最小产物文件的变更。
- **未来调整条件**：若后续发布至公共 npm registry 且不再强调 GitHub 仓库链接直装，可重新评估将 `dist/` 移出 Git。
