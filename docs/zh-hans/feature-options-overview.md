---
title: 功能选项概览
description: "按当前 Breezell 代码介绍功能选项，包括子代理模型、对话标题、Cross-Check、工具审批、浏览器行为、通知、搜索、插件设置及默认值。"
---

# 功能选项概览

**功能选项**是 Box 中的一个页面，用来决定各项辅助功能使用哪个模型，以及 Agent 可以在多大程度上自主行动。页面分为五组：<BzWenben jian="featureOptions.group.models" />、<BzWenben jian="featureOptions.group.execution" />、<BzWenben jian="featureOptions.group.editor" />、<BzWenben jian="featureOptions.group.intelligence" /> 和 <BzWenben jian="featureOptions.group.system" />。

以上是五个内置分组。插件提供功能设置时，页面底部还会出现 <BzWenben jian="featureOptions.group.plugins" /> 分组。

::: tip 关于本页的界面示意
下方示例对应当前的设置项，文字随本页语言切换。除了明确展示独立提交信息模型的示例外，初始值均采用 Breezell 的默认值。你可以操作开关和菜单；这些操作不会更改软件设置。
:::

## 打开功能选项

1. 打开 Box（点击标题栏切换按钮中的 **Box** 一侧，或在命令面板中运行 **Breezell: Open Settings**）。
2. 在左侧的 <BzWenben jian="box.title" /> 分组中，点击 <BzWenben jian="tab.featureOptions" />。

<BzJietu ming="ui-box-features" />

大部分内置选项会立即保存，并应用于所有工作区。命令允许列表按项目分开。Windows 精准模式在辅助程序安装成功后才保存；插件字段可能在确认输入、失焦或松开滑块时保存。在 Box 侧栏顶部搜索选项名称的一部分，即可跳到对应设置。

自动补全不在本页。它的开关、模型和协议有单独的页面：<BzWenben jian="box.title" /> ▸ <BzWenben jian="tab.fim" />。

## 模型

Teams、提交信息、对话标题、后续建议、Cross-Check、提示词优化与翻译，默认都跟随对话模型。这些模型行可以打开独立模型开关，再选择专用模型。子代理模型则使用下表说明的自动选择方式。

- 开关**关闭**（默认）：该行显示 <BzWenben jian="models.scmModel.followChat" />，功能使用对话输入框下方选中的模型。
- 开关**开启**：该行显示 <BzWenben jian="models.scmModel.custom" />，下方会出现一个模型选择器。无论对话使用哪个模型，该功能始终使用你在这里选的模型。

专用模型被删除或禁用时，Breezell 会尝试选择其他可用模型，优先使用同一提供商。请重新检查选择结果：它不一定回到对话模型，独立模型开关也不会自动关闭。

### 专用模型

<BzJietu ming="ui-features-commit" />

| 选项 | 默认值 | 作用 |
| --- | --- | --- |
| <BzWenben jian="models.analysisModel.title" /> | 开启：自动选择 | <BzWenben jian="models.analysisModel.desc" /> |
| <BzWenben jian="models.teamDesignModel.title" /> | <BzWenben jian="models.scmModel.followChat" /> | Teams 模式中负责 UI、视觉和页面打磨的团队成员 |
| <BzWenben jian="models.teamBugfixModel.title" /> | <BzWenben jian="models.scmModel.followChat" /> | Teams 模式中负责定位、复现和修复 Bug 的团队成员 |
| <BzWenben jian="models.scmModel.title" /> | <BzWenben jian="models.scmModel.followChat" /> | 在源代码管理中生成的提交信息 |

一种常见的配置是：用 `claude-opus-5` 对话，把这些辅助任务交给更小的模型。在上面的示例中，<BzWenben jian="models.scmModel.title" /> 已切换为 <BzWenben jian="models.scmModel.custom" />，并运行在 `claude-haiku-5-5` 上，这样生成提交信息更快，也更省钱。这些提交信息的风格由[提示词和技能设置](./prompt-settings#commit-message)中的 Commit 页面决定。

### 对话标题

<BzWenben jian="featureOptions.chatTitle.desc" />

| 选项 | 默认值 | 作用 |
| --- | --- | --- |
| <BzWenben jian="featureOptions.chatTitle.autoUpdate" /> | 开启 | <BzWenben jian="featureOptions.chatTitle.autoUpdateDesc" /> |
| <BzWenben jian="models.chatTitleModel.title" /> | <BzWenben jian="models.chatTitleModel.followChat" /> | <BzWenben jian="models.chatTitleModel.desc" /> |

### 后续建议

<BzWenben jian="featureOptions.followUp.desc" />此功能默认关闭。

| 选项 | 默认值 | 作用 |
| --- | --- | --- |
| <BzWenben jian="featureOptions.followUp.enable" /> | 关闭 | <BzWenben jian="featureOptions.followUp.enableDesc" /> |
| <BzWenben jian="featureOptions.followUp.count" /> | 4 | 每条回复下方显示 2、3 或 4 张建议卡片。 |
| <BzWenben jian="featureOptions.followUp.clickAction" /> | <BzWenben jian="featureOptions.followUp.clickSend" /> | 选择 <BzWenben jian="featureOptions.followUp.clickSend" /> 会立即发出建议；选择 <BzWenben jian="featureOptions.followUp.clickInsert" /> 则可以先编辑。<BzWenben jian="featureOptions.followUp.clickActionDesc" /> |
| <BzWenben jian="models.followUpModel.title" /> | <BzWenben jian="models.followUpModel.followChat" /> | 这里用 `claude-haiku-5-5` 这类小而快的模型就够了。 |

### Cross-Check

交卷前，Cross-Check 会将较大幅度的修改与需求、计划逐项比较，再把缺项交回 Agent 修正。小型单文件修改会跳过；每轮最多一次检查与一轮修正，等待时可以跳过。

| 选项 | 默认值 | 作用 |
| --- | --- | --- |
| <BzWenben jian="featureOptions.crossCheck.enable" /> | 关闭 | <BzWenben jian="featureOptions.crossCheck.enableDesc" /> |
| <BzWenben jian="models.crossCheckModel.title" /> | <BzWenben jian="models.crossCheckModel.followChat" /> | <BzWenben jian="models.crossCheckModel.desc" /> |

### 神话

神话的回合可以设置复用检查、审查和复用文档等步骤，模型和“<BzWenben jian="featureOptions.myth.decisionMode" />”也在这张卡片上。各项说明参见[神话模式](./myth-mode)。神话模式通常需要付费套餐，实际以软件显示为准。

### 优化提示词

<BzWenben jian="featureOptions.promptOptimize.desc" />这张卡片只有一个模型行：<BzWenben jian="models.promptOptimizeModel.title" />。

### 划词助手

在对话回复中选中文字时，会弹出一个带有“引用”和“复制”的小浮条。划词助手会在其中加入“翻译”和“搜索”。

| 选项 | 默认值 | 作用 |
| --- | --- | --- |
| <BzWenben jian="featureOptions.selectionAssist.pill" /> | 开启 | <BzWenben jian="featureOptions.selectionAssist.pillDesc" /> |
| <BzWenben jian="featureOptions.selectionAssist.pillPlacement" /> | <BzWenben jian="featureOptions.selectionAssist.pillBelow" /> | 浮条显示在选中文字的 <BzWenben jian="featureOptions.selectionAssist.pillBelow" /> 或 <BzWenben jian="featureOptions.selectionAssist.pillAbove" />。<BzWenben jian="featureOptions.selectionAssist.pillPlacementDesc" /> |
| <BzWenben jian="featureOptions.selectionAssist.translate" /> | 开启 | <BzWenben jian="featureOptions.selectionAssist.translateDesc" /> |
| <BzWenben jian="featureOptions.selectionAssist.reasoningTranslate" /> | 开启 | <BzWenben jian="featureOptions.selectionAssist.reasoningTranslateDesc" /> |
| <BzWenben jian="featureOptions.selectionAssist.search" /> | 开启 | <BzWenben jian="featureOptions.selectionAssist.searchDesc" /> |
| <BzWenben jian="models.selectionAssistModel.title" /> | <BzWenben jian="models.selectionAssistModel.followChat" /> | 负责翻译的模型。 |

## 执行

<BzWenben jian="featureOptions.toolPermissions.desc" />开关关闭时，Agent 在执行这类操作前会停下来，等你在对话中批准或拒绝。只读的工具（例如读取文件、搜索代码或联网搜索）从不需要等待批准。

<BzJietu ming="ui-features-execution" />

| 开关 | 默认值 | 涵盖范围 |
| --- | --- | --- |
| <BzWenben jian="featureOptions.toolPermissions.edits" /> | 开启 | 编辑、写入、重命名、删除文件和文件夹，以及会写入文件的批量工具脚本 |
| <BzWenben jian="featureOptions.toolPermissions.terminal" /> | 开启 | 终端命令及其临时 shell 脚本；只读的工具批次不使用此项审批 |
| <BzWenben jian="featureOptions.toolPermissions.database" /> | 开启 | 使用 Breezell 的数据库工具执行语句、创建连接或数据库 |
| <BzWenben jian="featureOptions.toolPermissions.media" /> | 关闭 | 生成图片 |
| <BzWenben jian="featureOptions.toolPermissions.desktop" /> | 开启 | Computer Use 的点击、输入、按键、拖拽及打开应用程序；仅观察画面的工具不属于此类。参见[电脑操控](./computer-control) |
| <BzWenben jian="featureOptions.toolPermissions.externalBrowser" /> | 开启 | 在你已分享给 Agent 的外部浏览器标签页中输入、按键、切换网站等 |
| <BzWenben jian="featureOptions.toolPermissions.mcpTools" /> | 开启 | 来自你添加的 MCP 服务器的工具 |
| <BzWenben jian="featureOptions.toolPermissions.teams" /> | 关闭 | 在 Teams 模式下，<BzWenben jian="featureOptions.toolPermissions.teamsDesc" /> |

::: warning 自动批准终端
此选项默认开启。 开启 <BzWenben jian="featureOptions.toolPermissions.terminal" /> 后，Agent 会直接运行它决定执行的任何命令，例如安装、构建或删除文件，不会先询问你。只在这样做安全的项目中开启它，例如 Git 状态干净、可以随时回退的项目。
:::

即使开启了 <BzWenben jian="featureOptions.toolPermissions.edits" />，修改仍会以可审阅的更改形式显示，除非你同时开启下方的 <BzWenben jian="featureOptions.codeBehavior.autoAcceptChanges" />。

### 这个项目里总是允许的命令

列表默认为空，作用范围是当前项目。关闭终端自动批准后，在命令确认卡片上点击「Always allow」即可添加。匹配列表的命令之后可以直接运行；可能删除整个文件夹的命令仍需确认。在这里移除条目即可撤销允许。未打开项目的窗口会列出各项目的列表。

| 选项 | 默认值 | 作用 |
| --- | --- | --- |
| <BzWenben jian="featureOptions.toolPermissions.allowedCommands" /> | 空列表 | <BzWenben jian="featureOptions.toolPermissions.allowedCommandsDesc" /> |

### 子代理

<BzWenben jian="featureOptions.subagents.desc" />

| 选项 | 默认值 | 作用 |
| --- | --- | --- |
| <BzWenben jian="featureOptions.subagents.stopWithLead" /> | 关闭 | <BzWenben jian="featureOptions.subagents.stopWithLeadDesc" /> |
| <BzWenben jian="featureOptions.subagents.maxRunning" /> | 5 | <BzWenben jian="featureOptions.subagents.maxRunningDesc" /> 可以选 5、10、20，也可以自己填 1 到 50 的任意数字。 |

## 编辑器

<BzJietu ming="ui-features-editor" />

### 代码行为

| 开关 | 默认值 | 作用 |
| --- | --- | --- |
| <BzWenben jian="featureOptions.codeBehavior.autoFixLint" /> | 开启 | 每次编辑后，这次编辑引入的 Lint 错误会随结果一并发回给 AI，让它在同一轮中修复。 |
| <BzWenben jian="featureOptions.codeBehavior.autoAcceptChanges" /> | 关闭 | AI 的修改会立即保留，编辑器中不再有接受 / 拒绝这一步。 |
| <BzWenben jian="featureOptions.codeBehavior.autoOpenFile" /> | 关闭 | AI 编辑某个文件时，在编辑器中打开该文件。 |
| <BzWenben jian="featureOptions.codeBehavior.markdownPreviewByDefault" /> | 开启 | <BzWenben jian="featureOptions.codeBehavior.markdownPreviewByDefaultDesc" /> |
| <BzWenben jian="featureOptions.codeBehavior.browserDisplay" /> | <BzWenben jian="featureOptions.codeBehavior.browserAuto" /> | Agent 浏览网页时页面如何显示，见下表。 |
| <BzWenben jian="featureOptions.codeBehavior.expandEditOnComplete" /> | 关闭 | <BzWenben jian="featureOptions.codeBehavior.expandEditOnCompleteDesc" /> |
| <BzWenben jian="featureOptions.codeBehavior.pathCardEveryPath" /> | 关闭 | <BzWenben jian="featureOptions.codeBehavior.pathCardEveryPathDesc" /> |
| <BzWenben jian="featureOptions.codeBehavior.showInlineSuggestions" /> | 开启 | 在编辑器中选中代码时，旁边会出现几个小按钮，用于把代码添加到对话或编辑这段代码。 |

| <BzWenben jian="featureOptions.codeBehavior.browserDisplay" /> | 效果 |
| --- | --- |
| <BzWenben jian="featureOptions.codeBehavior.browserAuto" /> | 需要时才显示预览，或让你接手。 |
| <BzWenben jian="featureOptions.codeBehavior.browserBackground" /> | 页面留在后台，可以从对话打开。 |
| <BzWenben jian="featureOptions.codeBehavior.browserFollow" /> | 自动显示 Agent 专用标签页。 |

### 通知

| 选项 | 默认值 | 作用 |
| --- | --- | --- |
| <BzWenben jian="featureOptions.notifications.systemNotifications" /> | 开启 | <BzWenben jian="featureOptions.notifications.systemNotificationsDesc" /> |
| <BzWenben jian="featureOptions.notifications.sound" /> | <BzWenben jian="featureOptions.notifications.sound.glass" /> | <BzWenben jian="featureOptions.notifications.soundDesc" /> |
| <BzWenben jian="featureOptions.notifications.soundBackground" /> | 关闭 | <BzWenben jian="featureOptions.notifications.soundBackgroundDesc" /> |
| <BzWenben jian="featureOptions.notifications.soundForeground" /> | 关闭 | <BzWenben jian="featureOptions.notifications.soundForegroundDesc" /> |
| <BzWenben jian="featureOptions.notifications.errorSound" /> | <BzWenben jian="featureOptions.notifications.errorSound.disconnect" /> | <BzWenben jian="featureOptions.notifications.errorSoundDesc" /> |
| <BzWenben jian="featureOptions.notifications.errorSoundBackground" /> | 关闭 | <BzWenben jian="featureOptions.notifications.errorSoundBackgroundDesc" /> |
| <BzWenben jian="featureOptions.notifications.errorSoundForeground" /> | 关闭 | <BzWenben jian="featureOptions.notifications.errorSoundForegroundDesc" /> |

选择一种声音时会播放一次，开启任一声音开关时也会播放一次。在你至少开启一个后台或当前页开关之前，这些声音都不会响起。

## 智能

<BzJietu ming="ui-features-intelligence" />

### 上下文管理

| 选项 | 默认值 | 作用 |
| --- | --- | --- |
| <BzWenben jian="featureOptions.contextManagement.autoPlanExecution" /> | 关闭 | <BzWenben jian="featureOptions.contextManagement.autoPlanExecutionDesc" /> |
| <BzWenben jian="featureOptions.contextManagement.planSwitchPref" /> | <BzWenben jian="planSwitch.alwaysAsk" /> | <BzWenben jian="featureOptions.contextManagement.planSwitchPrefDesc" /> |
| <BzWenben jian="featureOptions.nativeWebSearch.title" /> | <BzWenben jian="featureOptions.nativeWebSearch.auto" /> | 允许模型使用其提供商内置的联网搜索，详见下文。 |

此选项决定是否为支持的文本模型附加提供商内置搜索。「后备」会在发送请求前判断工具是否可用；某次搜索失败不会自动触发提供商的第二次搜索。

| 选择 | 结果 |
| --- | --- |
| <BzWenben jian="featureOptions.nativeWebSearch.auto" /> | 发送请求前，只有 Breezell 的联网工具不可用时，才附加提供商搜索，例如尚未登录时。 |
| <BzWenben jian="featureOptions.nativeWebSearch.always" /> | 每次请求都附加支持的提供商搜索，与 Breezell 的工具同时提供。 |
| <BzWenben jian="featureOptions.nativeWebSearch.off" /> | 不附加由 Breezell 控制的原生搜索。这不会关闭 Perplexity 本身内置的搜索。 |

支持的模型来自 Anthropic、OpenAI（含 Codex）、Gemini API、xAI、Perplexity、OpenRouter（含账号登录）、Qwen 和 Zhipu。xAI code-fast、名称含 open 的 Qwen，以及媒体生成模型不适用；Qwen 使用 Anthropic 格式接入时也不会附加原生搜索。

### 模式面板

| 开关 | 默认值 | 作用 |
| --- | --- | --- |
| <BzWenben jian="featureOptions.entanglement.enable" /> | 开启 | <BzWenben jian="featureOptions.entanglement.enableDesc" />参见 [Entanglement 模式](./entanglement-mode-overview)。 |

技能的开关不在这个页面上，请在对话的 Skills 面板中逐一开启或关闭，参见[在对话中使用技能](./prompt-settings#use-skills-in-a-chat)。

## 系统

<BzJietu ming="ui-features-system" />

### 外部文件访问

| 开关 | 默认值 | 作用 |
| --- | --- | --- |
| <BzWenben jian="featureOptions.externalFileAccess.allowRead" /> | 开启 | 工具可以读取已打开工作区之外的文件，例如某个库的源码或主目录中的配置文件。 |
| <BzWenben jian="featureOptions.externalFileAccess.allowWrite" /> | 开启 | 工具可以修改已打开工作区之外的文件。如果希望 Agent 只操作当前项目，请关闭此项。 |

### 终端网络速度

| 开关 | 默认值 | 作用 |
| --- | --- | --- |
| <BzWenben jian="featureOptions.netActivity.enable" /> | 开启 | <BzWenben jian="featureOptions.netActivity.enableDesc" /> |
| <BzWenben jian="featureOptions.netActivity.precise" /> | 关闭 | 仅限 Windows，且必须先开启终端网络速度。 <BzWenben jian="featureOptions.netActivity.preciseDesc" /> |

## 插件

只有启用的插件提供功能设置时，才会显示这个分组。卡片可以包含开关、菜单、滑块、文本或颜色字段；名称、可选值与默认值由插件定义，没有统一的 Breezell 默认值。

## 小结

- Box ▸ <BzWenben jian="box.title" /> ▸ <BzWenben jian="tab.featureOptions" />: 大部分内置设置会立即保存，例外见上文。
- <BzWenben jian="featureOptions.group.models" />: 辅助功能默认跟随对话模型；子代理另有自动选择开关。
- <BzWenben jian="featureOptions.group.execution" />: Agent 无需询问就能做哪些事。终端自动批准默认开启；关闭后可以逐条审核命令。
- <BzWenben jian="featureOptions.group.editor" />、<BzWenben jian="featureOptions.group.intelligence" />、<BzWenben jian="featureOptions.group.system" />：Lint 修复、通知、计划卡片、联网搜索，以及工作区之外的文件访问。
