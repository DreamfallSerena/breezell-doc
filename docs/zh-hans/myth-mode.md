---
title: 神话模式
description: Breezell 的 Myth 模式在动手前先查找项目里可复用的代码，回答前审查改动；本页说明如何选用、设置、Skynet，以及它在项目中保存的文件与 Git 分支。
---

# 神话模式

**Myth**（<BzWenben jian="chatMode.mythLabel" />）是用于复杂项目开发的模式。它能做 Agent 做的事（读取、编辑、运行命令），另外多做两件事：动手写之前，先查项目里有没有现成的代码；回答之前，检查改动。

::: info 套餐
Myth 模式通常需要付费套餐。目前有一段时间开放给所有人使用，实际以应用显示的为准。使用前需要登录 Breezell。
:::

## 何时使用 {#when}

| 情况 | 建议模式 |
| --- | --- |
| 一般任务：改一处、修一个错误、跑测试 | [Agent](./mode-selection#agent) |
| 原因不明的问题，需要依据证据找出根因 | [Entanglement](./entanglement-mode-overview) |
| 需求牵动多个业务流程、分几轮完成，怕重复实现或改坏现有行为 | Myth |

## 开始使用 {#start}

1. 打开项目文件夹。没有项目文件夹的对话不会做复用检查。
2. 在输入框下方的模式菜单选择 **Myth**。需要套餐时，菜单会显示 <BzWenben jian="chatMode.mythLocked" />。
3. 描述需求，包括哪些行为必须保留，然后发送。

手机 App 和网页版也能选 Myth。使用 Claude Code、Antigravity CLI 这两个插件代理时，回答前的复用审查和 Cross-Check 同样会进行。

## 工作时你会看到什么 {#flow}

### 动手前：<BzWenben jian="reuseCheck.title" /> {#reuse-check}

1. Breezell 先读你的消息，列出需要的功能。提问、修错、重构或不需要写新功能时，会直接跳过检查。
2. 依据复用文档和代码查找可复用的实现。一条消息有几个功能时，最多同时开 3 个分析，每个可以分别点开查看。
3. 决定复用、扩展还是新写。需要你决定时，对话中会出现提问卡片，例如直接使用某个现有实现、扩展它，或 <BzWenben jian="reuseCheck.ask.writeNew" />。卡片也可能请你定一条以后沿用的规则。

点 <BzWenben jian="reuseCheck.steps.show" /> 可以看每一步。不想等时，可以跳过这一轮的检查。

### 回答前：审查 {#review}

- **复用审查：** 对照计划检查这一轮写的代码。和现有代码重复的部分，会交回给 AI 修正一次。
- **Cross-Check：** 由独立的模型对照需求检查改动，并能读取项目。它不受 Cross-Check 本身开关的影响。

回合下方的卡片列出计划、检查结果和用到的复用文档。点 <BzWenben jian="mythTurn.showDetails" /> 展开。卡片上可以 <BzWenben jian="mythTurn.openAnalysis" /> 或 <BzWenben jian="mythTurn.showInSkynet" />；仍有重复时，<BzWenben jian="mythTurn.fix" /> 会把它们作为下一条消息交给模型处理。

## 设置 {#settings}

位置：Box ▸ <BzWenben jian="box.title" /> ▸ <BzWenben jian="tab.featureOptions" /> ▸ <BzWenben jian="featureOptions.myth.title" />。

| 设置 | 作用 |
| --- | --- |
| <BzWenben jian="featureOptions.myth.decisionMode" /> | <BzWenben jian="featureOptions.myth.decisionProject" />：按项目规则，规则没写才问你。<BzWenben jian="featureOptions.myth.decisionAsk" />：每次由你选。<BzWenben jian="featureOptions.myth.decisionAuto" />：不询问；还没有规则时，AI 先写规则 |
| <BzWenben jian="featureOptions.myth.reuseCheck" /> | 开关动手前的检查 |
| <BzWenben jian="featureOptions.myth.analysisSharesCache" /> | 分析沿用对话缓存，更快也更省，分析只能用只读工具 |
| <BzWenben jian="featureOptions.myth.memory" /> | 把这段对话中值得记住的事存成笔记，对话折叠后再交给 AI |
| <BzWenben jian="featureOptions.myth.reuseAudit" /> | 开关回答前的复用审查 |
| <BzWenben jian="featureOptions.myth.reuseDocs" /> | 依据每次改动更新复用文档，并为新功能写文档 |
| <BzWenben jian="featureOptions.myth.crossCheck" /> | 开关回答前的独立模型检查 |
| <BzWenben jian="featureOptions.myth.crossCheckTools" /> | 让检查者读取项目；能发现更多问题，但审查更久 |
| <BzWenben jian="featureOptions.myth.ownBranch" /> | 把神话的文档与规则存到独立分支，见[下方](#git) |

## 项目里的文件 {#files}

| 路径 | 内容 |
| --- | --- |
| `.breezell/myth/reuse-rules.yaml` | 复用规则 |
| `.breezell/myth/reuse-docs/` | 复用文档：每个能力用哪一份实现，代码改了会跟着更新 |
| `.breezell/myth/memory/` | 这段对话的记忆笔记 |

### Git 独立分支 {#git}

项目使用 Git 时，神话写的文档与规则默认提交到独立分支 `breezell-myth`，不再出现在你的更改里。

- 不会自动推送。要推送时，到 Skynet 的文档页面操作。
- 如果 Git 历史里已经有神话文件，Breezell 会问你一次：<BzWenben jian="mythBranch.move" /> 或 <BzWenben jian="mythBranch.keep" />。没有你同意不会移动。
- 选择移出后，文件仍留在这台电脑上，并暂存移除操作，由你提交。**提交并推送后，队友拉取时，他们的项目文件夹里也会移除这些文件。**
- 神话的分支正被检出时会暂停保存；切换到其他分支后继续。

## Skynet {#skynet}

Box ▸ <BzWenben jian="box.skynet.group" /> 把神话记下的可复用能力整理给你看：

- <BzWenben jian="box.skynet.graph" />：每个能力指向哪段代码、谁在用、彼此的关联。可以搜索、筛选，也能 <BzWenben jian="box.skynet.reference" />。
- <BzWenben jian="box.skynet.issues" />：列出重复的文档、没做完的合并和代码已改的文档。
- <BzWenben jian="box.skynet.docs" />：查看、修正或删除复用文档。

## 时间与用量 {#cost}

Myth 比 Agent 多做分析、审查和文档维护，所以一条消息会多发一些模型请求，也要多等一些时间。用不到的步骤可以在[设置](#settings)中关闭。只有可能修改代码的消息才会附带复用信息。

另请参阅：[模式选择](./mode-selection)。
