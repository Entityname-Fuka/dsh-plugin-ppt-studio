# dsh-plugin-ppt-studio

面向 **DSH Desktop（DeepSeek Harness）** 的原生 PPT 生成、交互式编辑与精准空间上下文引用插件。支持直接挂载至 DSH Cordis 运行时，在右侧停靠栏无缝预览与编辑 `.pptx` 演示文稿，并与 Agent 进行元素级、框选区域级和整页级协作修改。

![DSH PPT Studio 预览](./shots/preview.png)

---

## 核心功能

- **`.pptx` 自动拦截与多标签工作区**
  - 对话流中生成的 `.pptx` 产物卡片或本地 `.pptx` 文件可直接拦截并在 DSH 右侧独立工作区打开，支持多文档并行切换、一键新建标准 16:9 演示文稿或导入本地文件。
- **50 个原生 `slide_*` Agent 工具**
  - 基于 Cordis 微内核注入服务端工具，覆盖 `DESIGN.md` 视觉契约（`slide_set_design`）、声明式 JSX-like 整页编排、文本/形状/表格/图表/图片增删改查、主题与动画配置，以及独立的 `slide_undo_ai_edit` AI 编辑回滚。
- **DSH 原生输入框引用芯片（元素 / 框选 / 整页三合一）**
  - 支持点选单个元素、开启「自由框选模式」拖拽任意区域，或在画布右上角 / 缩略图一键 **「引用整页」**。
  - 通过 DSH 原生 `inputActions.insertQuote(text, summary)` 直接在聊天输入框内生成紧凑、可整体删除的 **「PPT 引用」芯片**（无多余悬浮遮挡条），发送时自动携带 0-based 与 `pt` 严格零换算的空间结构化上下文。
- **双通道人工 Undo/Redo 与顶部操作历史下拉跳转**
  - 人工编辑历史与 AI 编辑历史双通道独立管理，最多记录 100 步人工操作，支持从顶部历史下拉菜单跨步回溯与跨页自动跳转。
  - 拖拽移动/缩放仅在松手提交 1 条记录，演讲者备注按输入法提交与粘贴智能分段，避免冗余刷屏。
- **传统 PPT 专业交互画布与真全屏放映**
  - 7 大 Ribbon 选项卡（开始 / 插入 / 美化 / 切换 / 动画 / 放映 / 视图）、左侧缩略图拖拽重排、8 向缩放、智能对齐参考线、双击就地编辑文字、矢量图表与表格渲染。
  - 基于 Fullscreen API 的系统级真全屏放映与演讲者视图。
- **本地图片自动代理与标准 `.pptx` OOXML 往返**
  - 内置 `GET /dsh-ppt-studio/api/asset` 资源端点，自动代理幻灯片中的本地绝对路径与相对路径插图，确保本地图片正常显示。
  - 纯 JS `jszip` 生成符合标准 16:9 尺寸（`12192000 × 6858000 EMU`，`1 pt = 12700 EMU`）的 `.pptx` 文件，并附带 `ppt/dshStudio/index.json` 侧边元数据实现无损往返导入。
- **严格样式作用域隔离**
  - 所有插件样式收窄在 `.dsh-plugin-root` 作用域内，激活后不会影响 DSH 宿主的其他界面与控件样式。

---

## 安装方式

### 方式 1：直接从 GitHub 安装（推荐，零构建开箱即用）

仓库已内置 4 个最小插件运行时产物（详见 [ADR 0003](./docs/adr/0003-prebuilt-plugin-dist-for-github-install.md)），**无需本机 Node/npm 现场编译，也不受 pnpm 10 拦截构建脚本影响**，直接贴 GitHub 仓库链接即可激活：

```bash
# 在 DSH Desktop 插件安装框中直接粘贴仓库链接，或使用命令安装：
dsh plugin --profile desktop add github:Entityname-Fuka/dsh-plugin-ppt-studio

# 或安装到 DSH Web 档案
dsh plugin --profile web add github:Entityname-Fuka/dsh-plugin-ppt-studio
```

安装完成后**重启 DSH Desktop**（或重启 `dsh web` 并刷新浏览器）即可生效。

### 方式 2：从 Release 永久直链或安装包（`.tgz`）安装

可直接在 DSH Desktop 插件框粘贴最新版永久直链，或前往 [Releases 页面](https://github.com/Entityname-Fuka/dsh-plugin-ppt-studio/releases) 下载 `.tgz`：

```bash
dsh plugin --profile desktop add https://github.com/Entityname-Fuka/dsh-plugin-ppt-studio/releases/latest/download/dsh-plugin-ppt-studio.tgz
```

### 方式 3：本地源码开发与调试

```bash
git clone https://github.com/Entityname-Fuka/dsh-plugin-ppt-studio.git
cd dsh-plugin-ppt-studio
npm install
npm run build

# 挂载本地开发目录到 DSH Desktop
dsh plugin --profile desktop add <path-to-repo>
```

---

## 快速上手

1. **对话流 `.pptx` 产物卡片**：让 Agent 生成或修改 PPT 后，点击对话流中的橙色 `P` 卡片即可在右侧工作区打开并实时同步预览。
2. **右侧多标签栏新建与导入**：点击编辑器顶部标签栏的 `+` 可一键新建空白 16:9 `.pptx`，或导入本地 `.pptx` 继续编辑。
3. **精准引用给 Agent 协作修改**：
   - 在画布点选元素、点击右上角 **「自由框选模式」** 框选局部区域，或点击 **「引用整页」**（画布右上角 / 缩略图悬浮按钮）；
   - 引用会以原生 **「PPT 引用」芯片** 写入聊天输入框，补充修改指令后直接发送即可。

---

## 空间上下文索引协议

插件在向 Agent 传递选区或整页上下文时遵循严格对齐规范：

- **0-based 与 `pt` 零换算**：`page_index`、`shape_index`、表格 `row` / `col` 均为 **0-based**；坐标与尺寸统一采用 **`pt`**（`960 × 540` 16:9 画布），与后端 50 个 `slide_*` 工具入参 1:1 对齐。
- **精细相交快照**：框选时自动计算选区矩形 `bbox_pt` 与页面元素的交集面积比 `overlap_ratio`，提取 `shape_id`、`shape_index`、`role`、`text_preview`、`table_cells`、`chart_summary` 与 `recommended_tools`。
- **原生引用注入**：通过 DSH `InputActions.insertQuote(text, summary)` 渲染紧凑引用芯片，并在提交时自动携带结构化文本供 Agent 精准定位修改。

---

## 开发、测试与离线预览

```bash
# 类型检查
npm run typecheck

# 运行全套 Vitest 自动化测试（7 个测试文件，38 项用例）
npm test

# 构建插件包 (dist/core, dist/server, dist/client) 与独立预览宿主 (dist/)
npm run build

# 启动离线三栏桌面预览窗口
python main.py

# 无头静默渲染 1440x900 验收截图（不抢占桌面焦点）
python main.py --screenshot shots/preview.png
```

---

## 更新日志

- **v1.1.0**
  - **零构建 GitHub 直装**：仓库内置 4 个最小插件运行时产物（详见 [ADR 0003](./docs/adr/0003-prebuilt-plugin-dist-for-github-install.md)），移除强制 `prepare` 钩子，解决 DSH Desktop（pnpm 10）贴 GitHub 链接安装缺 `dist/` 报错问题，并同步提供固定文件名 Release 直链；
  - **安全加固**：SVG 渲染新增严格 XSS 消毒（`sanitizeSvgMarkup`）；`open-file` / `save-file` / `open-external` / `/asset` 统一收口至「文件信任边界」（目录白名单 + 格式白名单），Windows 外部打开改用无 shell 注入风险的 PowerShell `-LiteralPath` 调用；
  - **长会话性能瘦身**：`AI 编辑历史` 限制最多 30 条滚动保留，SSE 实时推送剥离快照本体，`.pptx` 侧边元数据导出不再携带会话级 `ai_edits`；
  - **开源卫生**：补充 MIT `LICENSE`，清理历史测试硬编码路径与冗余笔误，解耦单测对预构建 `dist/` 的顺序依赖。
- **v1.0.1（合并 [PR #1](https://github.com/Entityname-Fuka/dsh-plugin-ppt-studio/pull/1)，感谢 `@zenthos-z`）**
  - 新增 `prepare` 钩子并将 `scripts/build-plugin.mjs` 加入 `files`，修复 `github:` 依赖安装后缺少 `dist/` 导致无法激活的问题；
  - 将 `ppt-studio.css` 全局选择器收窄至 `.dsh-plugin-root`，彻底隔离宿主样式；
  - 移除输入框上方多余悬浮选区条，改用 DSH 原生 `insertQuote` 引用芯片（`QuoteSummary`）；
  - 新增 `GET /dsh-ppt-studio/api/asset` 本地图片代理端点与 `resolveImageSrc()`，修复幻灯片本地图片显示空白问题。
- **v1.0.0**
  - 首个完整版本：`.pptx` 自动拦截、50 个 `slide_*` 工具、系统级真全屏放映、双通道人工 Undo/Redo 与顶部历史下拉跳转、整页与框选引用。
