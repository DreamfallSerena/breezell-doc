---
title: Entanglement 模式
description: Breezell 的 Entanglement 模式如何借助持续跟踪的假设和证据调查棘手的问题，如何读懂它的因果面板，以及它如何判断问题已经修好。
---

# Entanglement 模式

**Entanglement** 是一种 <BzWenben jian="chatMode.breezellOriginalMode" />：<BzWenben jian="chatMode.entanglementDetail" />。它具备 Agent 的全部能力——读取、编辑、运行命令——并加入了明确、结构化的因果推理。AI 会提出假设，用每一次工具调用来证实或排除其中一个，并且只有在原因得到证据支持之后才修改代码。

::: tip 关于本页的界面示意
下面的 Breezell 图片是真实界面的截图（版本 1.4.777），会跟随本页的语言和本站的深浅色外观。因果面板的标签在 Breezell 中同样是英文；其中的调查只是示例。在 Breezell 中，展开的详情会在面板内滚动；图片则显示完整内容。
:::

## 什么时候使用 {#when}

当原因并不明显、直接给出的答案只能算是猜测时，请使用 Entanglement：

- 原因不明的 Bug 或回归问题；
- 横跨多个文件、模块或系统的问题；
- 需要在几种可能的解释或设计之间做出选择；
- 结果必须经过验证的性能、安全或架构工作。

对于明确、范围有限的修改，Agent 速度更快，消耗的 token 也更少。即使是同一个请求，Entanglement 消耗的 token 也比 Agent 多。

## 开始一次调查 {#start}

1. 在输入框下方的模式菜单中选择 **Entanglement**。如果它显示一把锁，请参见[锁定的模式](./mode-selection#locked)。
2. 描述症状、你预期的结果，以及各种限制（不能改动的文件、必须通过的测试）。
3. 发送。因果面板会出现在对话上方，并全程跟进这次调查。

<BzJietu ming="ui-causal" />

在回答中，调查每更新一次，就会出现一行 **Tracing Causal Pathways**；点击它可以查看背后的推理。调查完成后，这一行会显示为 **Causal Trace Complete**。

## 读懂因果面板 {#panel}

面板的第一行显示调查进行到了哪一步：

<BzJietu ming="ui-causal-steps" />

| 部分 | 含义 |
| --- | --- |
| **Locate → Verify → Fix** | 各个阶段：找到原因、证明它，然后修改代码。对勾表示已完成的阶段，闪动的圆点表示当前阶段。如果证据推翻了当前的解释，第一个阶段会变成琥珀色，并显示 **Relocate**。 |
| 状态 | 原因尚未查明时显示 **Investigating**；做了修改但尚未检查时显示 **Modified · unverified**；检查通过后显示 **Verified**；工作完成时显示 **Resolved**。 |
| **Confidence** | Low、Medium 或 High，以信号强度条的形式显示。它基于目前收集到的证据。 |

下面一行每隔几秒轮流显示当前的状态：当前的判断、正在检验的假设、最新的发现。将鼠标悬停在上面即可暂停轮播。

### 详情 {#details}

点击右侧的箭头即可展开详情：

<BzJietu ming="ui-causal-open" />

| 区块 | 内容 |
| --- | --- |
| Completion contract | 任务是什么（**Target**），以及达到什么条件才算完成（**Done**）；还有改动过的文件中有多少已经验证（**Coverage**）。 |
| Root cause | 当前的解释，包括 **Mechanism**（原因如何导致症状）和 **Counterfactual**（如果没有这个原因会怎样）。 |
| Hypotheses | 每个假设及其编号和状态——testing、confirmed 或 rejected。处于 testing 状态的假设带有一条 **Kill** 标准：能够排除它的观察结果。状态为 rejected 的假设会保留从中得到的 **Lesson**，并列在 **Resolved** 下方。 |
| Evidence | 按轮次（t2、t3……）列出的最新发现及其权重：双上箭头表示直接观察，上箭头表示支持，波浪线表示未经验证的推理，下箭头表示反对。徽标标明产生这条证据的工具。 |
| Open prediction | 如果 AI 的解释正确，它预期会看到的结果，正等待检验。 |
| Fix | 所做的修改，以及将如何验证它（**Verify**）。 |
| Causal graph | 从原因到症状的链条。 |

修复落实并通过验证后，面板会这样显示：

<BzJietu ming="ui-causal-resolved" />

要隐藏面板，请关闭 <BzWenben jian="featureOptions.entanglement.enable" />，它位于 Box ▸ <BzWenben jian="box.title" /> ▸ <BzWenben jian="tab.featureOptions" />。调查本身不受影响。

## 怎样算修好了 {#strict}

由模型根据情况判断什么能证明修好了，例如诊断、测试，或你的确认。因此：

- 给它能重现问题的命令或步骤，结果最可靠。
- 只能由你亲眼确认的症状（画面、手感），请实际试过后把结果告诉它。
- 说“还是坏的”不会悄悄撤销上一次的更改；由模型决定保留、调整或撤销。
- 只是请它解释或确认时，不需要先做一次因果追踪。

::: info 旧版的严格验证
从 1.4.53 起，“实验性”页面不再有“纠缠模式严格验证”、“严格模式模型”和“人机互动模式”。原来开着它们的对话照常进行，不需要做任何事。
:::

### 中途和你核对 {#human-in-the-loop}

AI 可以在任务进行中向你提问，例如先确认某个步骤再继续。回答提问面板中的问题即可，回答内容会保留在对话中。

## 使用建议 {#tips}

- 准确描述症状：你做了什么、看到了什么、预期的是什么。能够重现问题的命令是最好的起点。
- 在要求修复之前，先让 AI 完成 Verify 阶段；原因得到确认后，修改会更小、更安全。
- 在依赖一项重要的修改之前，请检查面板的结论和验证结果。面板用于辅助你做决定，而不能代替你的审查。
- 遇到一个新的、无关的问题时，请开始新的对话，以免旧的调查与新的调查混在一起。

另请参阅：[模式选择](./mode-selection#entanglement)，了解 Entanglement 与其他模式的比较。
