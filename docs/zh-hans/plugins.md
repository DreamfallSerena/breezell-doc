---
title: 插件
description: 从 Breezell 市场安装插件，或用 Breezell API 自己写一个。
---

# 插件

Breezell 插件是一种 VS Code 扩展，额外带有 `vscode.breezell`，因此能与 Breezell 本身交互：对话、Agent、模型选择器，以及编辑器自己的界面。插件只在你登录 Breezell 时运行；退出登录后就会停用。

## 安装与管理

打开 **Box ▸ 插件**。市场会列出所有已上架的插件：可以搜索、按分类筛选、切换开源与闭源，也能一页一页浏览。每张卡片都有「安装」、「打开」、启用开关与「卸载」。

- **已安装**：每个插件一行，显示状态、版本、来源、许可、标识符，以及「窗口」、「添加的内容」、「权限」三张卡片。
- **开发**：从模板创建插件，并列出从代码到上架的步骤。
- **安装本地 .vsix**：安装你自己打包的包；校验和与已上架版本不一致的包不会安装。
- **更新**：在 **已安装** 中更新到新版本。插件可以标明需要的 Breezell 版本；需要较新版本时不会下载或安装，更新提示会请你先更新 Breezell。
- **图标**：插件页面显示已安装插件自己的图标。

添加面板或窗口的插件，也会出现在 Box 侧边栏的「插件」下面。

## Breezell Office {#office}

Breezell Office 是市场里的插件，让你在 Breezell 里打开和编辑办公文件。需要 Breezell 1.4.775 或更新版本。

1. 打开 **Box ▸ 插件**，在市场搜索 **Breezell Office**。
2. 点「安装」。
3. 在 Breezell 里打开文件，就能直接查看和编辑。

| 种类 | 文件 |
|---|---|
| 电子表格 | xlsx、xlsm、xltx、xltm、csv、tsv，以及 xls、xlsb、ods、et |
| 文档 | docx、docm、dotx、dotm，以及 doc、rtf、odt、wps |
| 演示文稿 | pptx、pptm、ppsx、potx，以及 ppt、pps、dps |
| PDF | pdf（阅读、搜索、批注、签名、填写表单、修改文字与图片等） |
| 图片 | png、jpg、gif、webp、bmp、avif、ico、tif、svg |

旧格式或其他格式的文件会另存为新的 xlsx、docx、pptx 或 png，原文件保持不变。新建文件可以在命令面板运行 **新建工作簿**、**新建 Word 文档** 或 **新建演示文稿**。

### 询问与让 Agent 修改

- 选中内容后点 **到对话中询问**（`Ctrl+L`，Mac 为 `Cmd+L`），文件或选中的位置就会放进输入框。
- Agent 可以读取、创建和修改这些文件。已打开的文件会立刻显示并标出改动，可以一步撤销。Agent 第一次使用这些工具时会先询问你。

### 从电脑直接打开

1. 先在 Breezell 里打开一个这类文件。
2. 打开它的菜单（三条横线图标），选 **从系统直接打开这类文件…**，勾选文件种类。
3. 之后双击这类文件，就会在独立的小窗口中打开，不需要先打开 Breezell。

随时可以在同一个地方取消。有些种类（例如照片）Windows 会再问一次：选 Breezell Office，再点 **始终**。

### 注意事项

- 保存只改你编辑过的部分；宏保留在文件里，但不会运行。有内容保不住时，文件不会保存，并告诉你原因。
- 数据透视表会保留但不会刷新；演示文稿里的 SmartArt 只能看不能改；PDF 改过的文字不会自动换到下一行，扫描内容无法修改或搜索。
- 图片不支持 HEIC 和相机 RAW 文件。

## Agent Bridge {#agent-bridge}

Agent Bridge 是市场里的插件，让你在 Breezell 里使用 Claude Code、Antigravity CLI 这类其他公司的代理程序。

- 安装并连接后，它们的模型会出现在各个模型菜单里。
- 它们可以使用 Breezell 的工具（例如运行脚本、内置浏览器），改动和 Breezell 自己的编辑一样进入审查。
- 可以直接开启 Breezell 的子代理，由你决定用哪个模型（需要 Agent Bridge 1.2.14 或更新版本）。
- 在 Claude Code、Antigravity CLI 的页面可以开启 **消息之间保持运行**，下一则回复开始得更快，但会多占内存；默认关闭。

## 插件的种类

| 种类 | 内容 | 示例 |
|---|---|---|
| Pack | 没有代码：在 `package.json` 中声明技能、AI 规则、MCP 服务器和主题 | Starter Pack |
| Panel | 在 Breezell 内打开自己的页面，并跟随对话 | Focus Player |
| AI | 使用你的对话模型的命令 | Doc Writer |
| Window | 自己的窗口，也可以不打开编辑器单独启动 | Focus Timer |
| Conversation | 读取对话、发送消息、批准工具调用，以及开启子代理、给它发消息、关闭它 | Chat Mirror |
| Screens | 在 Breezell 自己的界面上添加按钮、页面、替换区块、代码块和模式 | Desk Pet |
| Companion | 浮在输入框上、跟随 AI 动作的小伙伴 | Desk Pet |
| Long-running | 让对话持续进行到完成，有次数限制和自己的页面 | Persistent（原“目标”） |

这些种类可以组合：同一个插件可以同时提供技能、面板、AI 命令和窗口。若想看包含设置页面、从 GitHub Release 下载数据以及在系统中安装组件的较大插件，请参考 Breezell IME。

## 开发插件

在 Breezell 中打开 **Box ▸ 插件 ▸ 开发**，填入标识符和名称，选择模板（Pack、Panel、AI command、Window 或 Minimal）以及开源或闭源，再选择文件夹并在新窗口中打开。按 **F5** 即可运行。

从命令行创建（需要 Node.js 18 或更高版本）：

```bash
curl -O https://raw.githubusercontent.com/BreezellCode/BreezellCode/main/plugins/devkit/breezell-plugin.mjs
node breezell-plugin.mjs init my-plugin --id my-name.my-plugin --display-name "My Plugin" --template webview
cd my-plugin
npm install
```

| 命令 | 作用 |
|---|---|
| `npm run build` / `npm run watch` | 用 esbuild 把 `src/extension.ts` 打包成 `dist/extension.js` |
| `npm run typecheck` | TypeScript 类型检查 |
| `npm run validate` | 检查 `package.json` |
| `npm run package:open` | 以开源方式打包：源码和 source map 一并放进包内 |
| `npm run package:closed` | 以闭源方式打包：只放压缩后的代码，没有源码和 source map |
| `npm run submit -- --market` | 把包加入市场 |

## 插件能做什么

插件要在 `package.json` 中声明它需要的权限；没有声明的一律不能用。日常权限（例如知道对话何时开始、结束）默认开启。有风险的权限（例如使用你的对话模型、读取对话、发送消息、批准工具调用、读取你的代码或输入框、在消息发送前修改它、读取自定义 API 密钥）会在插件第一次用到时询问，并记住你的回答。

插件碰不到你的账号、方案、额度、计费、自定义 API 设置、权限对话框、工具批准和插件管理界面。需要你处理的提示一律显示在插件界面之上；插件加进 Breezell 的按钮会标注「来自插件：名称」。插件可以在聊天框上方显示状态栏（例如 Persistent 的进度），插件自动发送的消息会标明是谁发送的。

### 子代理

从比 1.4.56 新的 Breezell 开始，插件也能操作子代理：子代理是「代理」或「纠缠」模式的对话开出的独立对话，沿用那段对话的模式，做完会向它汇报。有 `chat.read` 的插件可以列出一段对话的子代理，看出哪些对话是子代理、各自在做什么；有 `chat.send` 的插件可以用一项任务开启子代理、给它发消息、关闭它。插件这样发出的内容一律标为插件的，不会当成你或主 agent 说的话；插件开启或关闭子代理时，主 agent 也会收到通知。详见开发者指南的 [Subagents](https://github.com/BreezellCode/BreezellCode/blob/main/plugins/docs/chat.md#subagents-chatread-chatsend)。

## 发布

Fork [BreezellCode 仓库](https://github.com/BreezellCode/BreezellCode)，打包插件（`npm run package:open` 或 `npm run package:closed`），运行 `npm run submit -- --market`，再开一个 pull request。市场检查会先跑，接着由维护者审核。闭源插件只包含压缩后的代码。

## 完整开发者指南

完整的指南（`package.json`、每一项权限、API 的每个调用、错误、限制、对话、模型与提供商、Agent、Breezell 的界面、窗口、重启、翻译、安全性、发布和示例）位于仓库中：

- [插件总览](https://github.com/BreezellCode/BreezellCode/blob/main/plugins/README.md)
- [开始开发](https://github.com/BreezellCode/BreezellCode/blob/main/plugins/docs/getting-started.md)
- [API 参考](https://github.com/BreezellCode/BreezellCode/blob/main/plugins/docs/api.md)
- [权限](https://github.com/BreezellCode/BreezellCode/blob/main/plugins/docs/permissions.md)
- [对话与子代理](https://github.com/BreezellCode/BreezellCode/blob/main/plugins/docs/chat.md)
- [发布](https://github.com/BreezellCode/BreezellCode/blob/main/plugins/docs/publishing.md)

从模板创建的插件也会附带 AI 技能（`.agents/skills/breezell-plugin/`），并以这些页面作为参考资料，因此 AI 助手也能照着同一份指南开发。
