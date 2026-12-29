---
title: Myth Mode
description: Breezell's Myth mode looks for reusable code in the project before writing and reviews the changes before answering. This page explains how to choose it, its settings, Skynet, and the files and Git branch it keeps in the project.
---

# Myth Mode

**Myth** is the mode for developing complex projects. It can do what Agent does (read, edit, run commands) and does two more things: before writing, it looks for existing code in the project; before answering, it checks the changes.

::: info Plan
Myth mode usually needs a paid plan. For a while now it has been open to everyone; what the app shows applies. You have to be signed in to Breezell to use it.
:::

## When to use it {#when}

| Situation | Suggested mode |
| --- | --- |
| An ordinary task: change one place, fix a bug, run tests | [Agent](./mode-selection#agent) |
| A problem of unknown cause that needs evidence to find the root cause | [Entanglement](./entanglement-mode-overview) |
| A request that touches several business flows and takes several turns, where you fear reimplementing things or breaking existing behavior | Myth |

## Get started {#start}

1. Open a project folder. Conversations without a project folder do no reuse check.
2. Choose **Myth** in the mode menu under the input box. When a plan is needed, the menu shows <BzWenben jian="chatMode.mythLocked" />.
3. Describe the request, including which behavior must be kept, then send.

The phone app and the web version can choose Myth too. With the two plugin agents Claude Code and Antigravity CLI, the reuse audit and Cross-Check before answering run just the same.

## What you see while it works {#flow}

### Before writing: <BzWenben jian="reuseCheck.title" /> {#reuse-check}

1. Breezell first reads your message and lists the features needed. Questions, bug fixes, refactors and requests that need no new feature skip the check.
2. It looks for reusable implementations using the reuse docs and the code. When a message has several features, up to 3 analyses run at once, and each can be opened separately.
3. It decides whether to reuse, extend or write new code. When you have to decide, a question card appears in the conversation, for example to use an existing implementation as it is, to extend it, or <BzWenben jian="reuseCheck.ask.writeNew" />. The card may also ask you to set a rule to follow from then on.

Click <BzWenben jian="reuseCheck.steps.show" /> to see each step. If you do not want to wait, you can skip the check for this turn.

### Before answering: review {#review}

- **Reuse audit:** checks the code written this turn against the plan. Parts that duplicate existing code are handed back to the AI to correct once.
- **Cross-Check:** an independent model checks the changes against the request and can read the project. It is not affected by the switch of Cross-Check itself.

The card under the turn lists the plan, the check results and the reuse docs used. Click <BzWenben jian="mythTurn.showDetails" /> to expand it. On the card you can use <BzWenben jian="mythTurn.openAnalysis" /> or <BzWenben jian="mythTurn.showInSkynet" />; when duplication remains, <BzWenben jian="mythTurn.fix" /> hands it to the model as your next message.

## Settings {#settings}

Where: Box ▸ <BzWenben jian="box.title" /> ▸ <BzWenben jian="tab.featureOptions" /> ▸ <BzWenben jian="featureOptions.myth.title" />.

| Setting | What it does |
| --- | --- |
| <BzWenben jian="featureOptions.myth.decisionMode" /> | <BzWenben jian="featureOptions.myth.decisionProject" />: follows the project's rules and asks you only when the rules say nothing. <BzWenben jian="featureOptions.myth.decisionAsk" />: you choose every time. <BzWenben jian="featureOptions.myth.decisionAuto" />: does not ask; when there is no rule yet, the AI writes one first |
| <BzWenben jian="featureOptions.myth.reuseCheck" /> | Turns the check before writing on or off |
| <BzWenben jian="featureOptions.myth.analysisSharesCache" /> | The analyses reuse the conversation's cache, which is faster and cheaper; analyses can only use read-only tools |
| <BzWenben jian="featureOptions.myth.memory" /> | Saves what is worth remembering from this conversation as notes, and gives them to the AI after the conversation is folded |
| <BzWenben jian="featureOptions.myth.reuseAudit" /> | Turns the reuse audit before answering on or off |
| <BzWenben jian="featureOptions.myth.reuseDocs" /> | Updates the reuse docs with every change, and writes docs for new features |
| <BzWenben jian="featureOptions.myth.crossCheck" /> | Turns the independent model check before answering on or off |
| <BzWenben jian="featureOptions.myth.crossCheckTools" /> | Lets the checker read the project; it catches more problems, but the review takes longer |
| <BzWenben jian="featureOptions.myth.ownBranch" /> | Myth's documents and rules are saved to a separate branch, see [below](#git) |

## Files in the project {#files}

| Path | Content |
| --- | --- |
| `.breezell/myth/reuse-rules.yaml` | Reuse rules |
| `.breezell/myth/reuse-docs/` | Reuse docs: which implementation each capability uses; they are updated when the code changes |
| `.breezell/myth/memory/` | The memory notes of this conversation |

### A separate Git branch {#git}

When the project uses Git, the documents and rules Myth writes are by default committed to a separate branch, `breezell-myth`, and no longer appear in your changes.

- They are not pushed automatically. To push them, use the Documents page of Skynet.
- If the Git history already contains Myth files, Breezell asks you once: <BzWenben jian="mythBranch.move" /> or <BzWenben jian="mythBranch.keep" />. Nothing is moved without your consent.
- If you choose to move them out, the files stay on this computer and the removal is staged for you to commit. **After you commit and push, the files are also removed from your teammates' project folders when they pull.**
- Saving pauses while Myth's branch is checked out, and resumes after you switch to another branch.

## Skynet {#skynet}

Box ▸ <BzWenben jian="box.skynet.group" /> presents the reusable capabilities Myth has noted down:

- <BzWenben jian="box.skynet.graph" />: which code each capability points to, who uses it, and how they relate. You can search, filter, and also <BzWenben jian="box.skynet.reference" />.
- <BzWenben jian="box.skynet.issues" />: lists duplicate documents, merges that were not finished and documents whose code has changed.
- <BzWenben jian="box.skynet.docs" />: view, correct or delete reuse docs.

## Time and usage {#cost}

Myth does more analysis, review and document upkeep than Agent, so one message sends more model requests and takes somewhat longer. Steps you do not need can be turned off in the [settings](#settings). Only messages that may change code carry reuse information.

See also: [Mode Selection](./mode-selection).
