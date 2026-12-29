---
title: Feature Options Overview
description: "Current Breezell Feature Options, including subagent models, conversation titles, Cross-Check, tool approvals, browser behavior, notifications, search and plugin settings, with their defaults."
---

# Feature Options Overview

**Feature Options** is the page in Box where you decide which model each side feature runs on and how far the agent may act on its own. It has five groups: <BzWenben jian="featureOptions.group.models" />, <BzWenben jian="featureOptions.group.execution" />, <BzWenben jian="featureOptions.group.editor" />, <BzWenben jian="featureOptions.group.intelligence" /> and <BzWenben jian="featureOptions.group.system" />.

These are the five built-in groups. When a plugin provides feature settings, an additional <BzWenben jian="featureOptions.group.plugins" /> group appears at the bottom.

::: tip About the screens on this page
The examples below follow the current settings and use the language of this page. They start at Breezell's defaults, except for the dedicated commit-message model explicitly shown in the example. You can try the switches and menus here; they do not change your app settings.
:::

## Open Feature Options

1. Open Box (the **Box** side of the switch in the title bar, or **Breezell: Open Settings** from the Command Palette).
2. In the <BzWenben jian="box.title" /> group on the left, click <BzWenben jian="tab.featureOptions" />.

<BzJietu ming="ui-box-features" />

Most built-in options save immediately and apply to all workspaces. The command allowlist is separate for each project. Windows precise mode saves after its helper is installed successfully; plugin inputs may save on confirmation, blur or slider release. Search for part of an option's name at the top of the Box sidebar to jump to it.

Autocomplete is not on this page. Its switch, model and protocol have their own page: <BzWenben jian="box.title" /> ▸ <BzWenben jian="tab.fim" />.

## Models

Teams, commit messages, titles, follow-up suggestions, Cross-Check, prompt optimization and translation follow the chat model by default. Their switches let you choose dedicated models. The subagent model uses the separate automatic-selection behavior described below.

- Switch **off** (default): the row shows <BzWenben jian="models.scmModel.followChat" />, and the feature uses the model selected under the chat input.
- Switch **on**: the row shows <BzWenben jian="models.scmModel.custom" />, and a model picker appears under it. The feature always uses the model you pick there, whatever the chat uses.

If a dedicated model is removed or disabled, Breezell tries another available model, preferring the same provider. Check the selection again: it does not necessarily return to the chat model, and the dedicated-model switch stays on.

### Dedicated models

<BzJietu ming="ui-features-commit" />

| Option | Default | What it does |
| --- | --- | --- |
| <BzWenben jian="models.analysisModel.title" /> | On: automatic selection | <BzWenben jian="models.analysisModel.desc" /> |
| <BzWenben jian="models.teamDesignModel.title" /> | <BzWenben jian="models.scmModel.followChat" /> | Team members doing UI, visual and page polish in Teams mode |
| <BzWenben jian="models.teamBugfixModel.title" /> | <BzWenben jian="models.scmModel.followChat" /> | Team members locating, reproducing and fixing bugs in Teams mode |
| <BzWenben jian="models.scmModel.title" /> | <BzWenben jian="models.scmModel.followChat" /> | The commit message generated in Source Control |

A common setup: chat with `claude-opus-5`, and give the side jobs a smaller model. In the example above, <BzWenben jian="models.scmModel.title" /> is switched to <BzWenben jian="models.scmModel.custom" /> and runs on `claude-haiku-5-5`, which writes commit messages faster and for less. The style of those messages comes from the Commit page in [Prompt & Skill Settings](./prompt-settings#commit-message).

### Conversation title

<BzWenben jian="featureOptions.chatTitle.desc" />

| Option | Default | What it does |
| --- | --- | --- |
| <BzWenben jian="featureOptions.chatTitle.autoUpdate" /> | On | <BzWenben jian="featureOptions.chatTitle.autoUpdateDesc" /> |
| <BzWenben jian="models.chatTitleModel.title" /> | <BzWenben jian="models.chatTitleModel.followChat" /> | <BzWenben jian="models.chatTitleModel.desc" /> |

### Follow-up suggestions

<BzWenben jian="featureOptions.followUp.desc" /> This is off by default.

| Option | Default | What it does |
| --- | --- | --- |
| <BzWenben jian="featureOptions.followUp.enable" /> | Off | <BzWenben jian="featureOptions.followUp.enableDesc" /> |
| <BzWenben jian="featureOptions.followUp.count" /> | 4 | 2, 3 or 4 suggestion cards under each reply. |
| <BzWenben jian="featureOptions.followUp.clickAction" /> | <BzWenben jian="featureOptions.followUp.clickSend" /> | <BzWenben jian="featureOptions.followUp.clickSend" /> sends the suggestion right away; <BzWenben jian="featureOptions.followUp.clickInsert" /> lets you edit it first. <BzWenben jian="featureOptions.followUp.clickActionDesc" /> |
| <BzWenben jian="models.followUpModel.title" /> | <BzWenben jian="models.followUpModel.followChat" /> | A small, fast model such as `claude-haiku-5-5` is enough here. |

### Cross-Check

Before a final answer, Cross-Check compares larger changes against the request and plan, then sends missing work back to the agent. Small single-file changes are skipped. Each turn allows at most one check and one correction round; you can skip a running check.

| Option | Default | What it does |
| --- | --- | --- |
| <BzWenben jian="featureOptions.crossCheck.enable" /> | Off | <BzWenben jian="featureOptions.crossCheck.enableDesc" /> |
| <BzWenben jian="models.crossCheckModel.title" /> | <BzWenben jian="models.crossCheckModel.followChat" /> | <BzWenben jian="models.crossCheckModel.desc" /> |

### Myth

Myth turns can be set up with steps such as the reuse check, review and reuse docs; the models and "<BzWenben jian="featureOptions.myth.decisionMode" />" are on this card too. Each item is explained in [Myth Mode](./myth-mode). Myth mode usually needs a paid plan; what the app shows applies.

### Optimize prompt

<BzWenben jian="featureOptions.promptOptimize.desc" /> The card only has the model row: <BzWenben jian="models.promptOptimizeModel.title" />.

### Selection assist

When you highlight text in a chat reply, a small pill appears with Quote and Copy. Selection assist adds Translate and Search to it.

| Option | Default | What it does |
| --- | --- | --- |
| <BzWenben jian="featureOptions.selectionAssist.pill" /> | On | <BzWenben jian="featureOptions.selectionAssist.pillDesc" /> |
| <BzWenben jian="featureOptions.selectionAssist.pillPlacement" /> | <BzWenben jian="featureOptions.selectionAssist.pillBelow" /> | <BzWenben jian="featureOptions.selectionAssist.pillBelow" /> or <BzWenben jian="featureOptions.selectionAssist.pillAbove" /> the selection. <BzWenben jian="featureOptions.selectionAssist.pillPlacementDesc" /> |
| <BzWenben jian="featureOptions.selectionAssist.translate" /> | On | <BzWenben jian="featureOptions.selectionAssist.translateDesc" /> |
| <BzWenben jian="featureOptions.selectionAssist.reasoningTranslate" /> | On | <BzWenben jian="featureOptions.selectionAssist.reasoningTranslateDesc" /> |
| <BzWenben jian="featureOptions.selectionAssist.search" /> | On | <BzWenben jian="featureOptions.selectionAssist.searchDesc" /> |
| <BzWenben jian="models.selectionAssistModel.title" /> | <BzWenben jian="models.selectionAssistModel.followChat" /> | The model that translates. |

## Execution

<BzWenben jian="featureOptions.toolPermissions.desc" /> When a switch is off, the agent stops before that kind of action and waits for you to approve or reject it in the chat. Tools that only read, such as reading files, searching the code or web search, never wait for approval.

<BzJietu ming="ui-features-execution" />

| Switch | Default | Covers |
| --- | --- | --- |
| <BzWenben jian="featureOptions.toolPermissions.edits" /> | On | Editing, writing, renaming and deleting files and folders, including batch tool scripts that write files |
| <BzWenben jian="featureOptions.toolPermissions.terminal" /> | On | Terminal commands and their temporary shell scripts; read-only batches of tool calls do not use this approval |
| <BzWenben jian="featureOptions.toolPermissions.database" /> | On | Running statements and creating connections or databases with Breezell's database tools |
| <BzWenben jian="featureOptions.toolPermissions.media" /> | Off | Generating images |
| <BzWenben jian="featureOptions.toolPermissions.desktop" /> | On | Computer Use clicks, typing, key presses, dragging and opening applications; observation-only tools are excluded. See [Computer control](./computer-control) |
| <BzWenben jian="featureOptions.toolPermissions.externalBrowser" /> | On | Typing, key presses, navigating to other sites and so on in external browser tabs you have shared with the Agent |
| <BzWenben jian="featureOptions.toolPermissions.mcpTools" /> | On | Tools from the MCP servers you added |
| <BzWenben jian="featureOptions.toolPermissions.teams" /> | Off | <BzWenben jian="featureOptions.toolPermissions.teamsDesc" /> in Teams mode |

::: warning Auto-approve terminal
This switch is on by default. With <BzWenben jian="featureOptions.toolPermissions.terminal" /> on, the agent runs any command it decides on, such as installs, builds or deleting files, without asking. Turn it on only in projects where that is safe, for example with a clean Git state you can return to.
:::

Even with <BzWenben jian="featureOptions.toolPermissions.edits" /> on, edits still appear as changes you can review, unless you also turn on <BzWenben jian="featureOptions.codeBehavior.autoAcceptChanges" /> below.

### Commands always allowed in this project

The list is empty by default and belongs to the current project. With terminal auto-approve off, choose 「Always allow」 on a command's confirmation card to add it here. Matching commands can then run without asking; commands that may delete a whole folder still need confirmation. Remove an entry here to revoke it. In a window without a project, lists from all projects are shown.

| Option | Default | What it does |
| --- | --- | --- |
| <BzWenben jian="featureOptions.toolPermissions.allowedCommands" /> | Empty list | <BzWenben jian="featureOptions.toolPermissions.allowedCommandsDesc" /> |

### Subagents

<BzWenben jian="featureOptions.subagents.desc" />

| Option | Default | What it does |
| --- | --- | --- |
| <BzWenben jian="featureOptions.subagents.stopWithLead" /> | Off | <BzWenben jian="featureOptions.subagents.stopWithLeadDesc" /> |
| <BzWenben jian="featureOptions.subagents.maxRunning" /> | 5 | <BzWenben jian="featureOptions.subagents.maxRunningDesc" /> Choose 5, 10 or 20, or type any number from 1 to 50. |

## Editor

<BzJietu ming="ui-features-editor" />

### Code Behavior

| Switch | Default | What it does |
| --- | --- | --- |
| <BzWenben jian="featureOptions.codeBehavior.autoFixLint" /> | On | After each edit, the lint errors that the edit introduced are sent back to the AI with the result, so it fixes them in the same turn. |
| <BzWenben jian="featureOptions.codeBehavior.autoAcceptChanges" /> | Off | AI edits are kept right away, with no accept / reject step in the editor. |
| <BzWenben jian="featureOptions.codeBehavior.autoOpenFile" /> | Off | Opens each file in the editor when the AI edits it. |
| <BzWenben jian="featureOptions.codeBehavior.markdownPreviewByDefault" /> | On | <BzWenben jian="featureOptions.codeBehavior.markdownPreviewByDefaultDesc" /> |
| <BzWenben jian="featureOptions.codeBehavior.browserDisplay" /> | <BzWenben jian="featureOptions.codeBehavior.browserAuto" /> | How pages are shown while the Agent browses, see the table below. |
| <BzWenben jian="featureOptions.codeBehavior.expandEditOnComplete" /> | Off | <BzWenben jian="featureOptions.codeBehavior.expandEditOnCompleteDesc" /> |
| <BzWenben jian="featureOptions.codeBehavior.pathCardEveryPath" /> | Off | <BzWenben jian="featureOptions.codeBehavior.pathCardEveryPathDesc" /> |
| <BzWenben jian="featureOptions.codeBehavior.showInlineSuggestions" /> | On | When you select code in the editor, small buttons appear next to it for adding the code to the chat or editing it. |

| <BzWenben jian="featureOptions.codeBehavior.browserDisplay" /> | Effect |
| --- | --- |
| <BzWenben jian="featureOptions.codeBehavior.browserAuto" /> | Shows a preview, or lets you take over, only when needed. |
| <BzWenben jian="featureOptions.codeBehavior.browserBackground" /> | The page stays in the background; you can open it from the chat. |
| <BzWenben jian="featureOptions.codeBehavior.browserFollow" /> | Shows the Agent's dedicated tab automatically. |

### Notifications

| Option | Default | What it does |
| --- | --- | --- |
| <BzWenben jian="featureOptions.notifications.systemNotifications" /> | On | <BzWenben jian="featureOptions.notifications.systemNotificationsDesc" /> |
| <BzWenben jian="featureOptions.notifications.sound" /> | <BzWenben jian="featureOptions.notifications.sound.glass" /> | <BzWenben jian="featureOptions.notifications.soundDesc" /> |
| <BzWenben jian="featureOptions.notifications.soundBackground" /> | Off | <BzWenben jian="featureOptions.notifications.soundBackgroundDesc" /> |
| <BzWenben jian="featureOptions.notifications.soundForeground" /> | Off | <BzWenben jian="featureOptions.notifications.soundForegroundDesc" /> |
| <BzWenben jian="featureOptions.notifications.errorSound" /> | <BzWenben jian="featureOptions.notifications.errorSound.disconnect" /> | <BzWenben jian="featureOptions.notifications.errorSoundDesc" /> |
| <BzWenben jian="featureOptions.notifications.errorSoundBackground" /> | Off | <BzWenben jian="featureOptions.notifications.errorSoundBackgroundDesc" /> |
| <BzWenben jian="featureOptions.notifications.errorSoundForeground" /> | Off | <BzWenben jian="featureOptions.notifications.errorSoundForegroundDesc" /> |

Choosing a sound plays it once, and so does turning on one of the sound switches. The sounds stay silent until you turn on at least one of the background or current-chat switches.

## Intelligence

<BzJietu ming="ui-features-intelligence" />

### Context Management

| Option | Default | What it does |
| --- | --- | --- |
| <BzWenben jian="featureOptions.contextManagement.autoPlanExecution" /> | Off | <BzWenben jian="featureOptions.contextManagement.autoPlanExecutionDesc" /> |
| <BzWenben jian="featureOptions.contextManagement.planSwitchPref" /> | <BzWenben jian="planSwitch.alwaysAsk" /> | <BzWenben jian="featureOptions.contextManagement.planSwitchPrefDesc" /> |
| <BzWenben jian="featureOptions.nativeWebSearch.title" /> | <BzWenben jian="featureOptions.nativeWebSearch.auto" /> | Lets the model use its provider's built-in web search. See below. |

For supported text models, this setting controls whether Breezell adds the provider's built-in search to a request. Fallback availability is checked before sending; a failed search does not automatically trigger a second search through the provider.

| Choice | What happens |
| --- | --- |
| <BzWenben jian="featureOptions.nativeWebSearch.auto" /> | Add provider search only when Breezell's web tools are unavailable before the request is sent, for example when you are not signed in. |
| <BzWenben jian="featureOptions.nativeWebSearch.always" /> | Add supported provider search to every request alongside Breezell's tools. |
| <BzWenben jian="featureOptions.nativeWebSearch.off" /> | Do not add the native search controlled by Breezell. This does not turn off search built into Perplexity itself. |

Supported models include Anthropic, OpenAI (including Codex), Gemini with an API key, xAI, Perplexity, OpenRouter (including account sign-in), Qwen and Zhipu. This excludes xAI code-fast, Qwen models whose names contain open, and media-generation models. Qwen connections using the Anthropic format do not receive native search either.

### Modes panel

| Switch | Default | What it does |
| --- | --- | --- |
| <BzWenben jian="featureOptions.entanglement.enable" /> | On | <BzWenben jian="featureOptions.entanglement.enableDesc" /> See [Entanglement Mode](./entanglement-mode-overview). |

Skills are not switched on or off on this page; turn each one on or off in the Skills panel of the chat, see [Use skills in a chat](./prompt-settings#use-skills-in-a-chat).

## System

<BzJietu ming="ui-features-system" />

### External File Access

| Switch | Default | What it does |
| --- | --- | --- |
| <BzWenben jian="featureOptions.externalFileAccess.allowRead" /> | On | Tools may read files outside the open workspace, for example a library's source or a config file in your home folder. |
| <BzWenben jian="featureOptions.externalFileAccess.allowWrite" /> | On | Tools may change files outside the open workspace. Turn this off if the agent should only ever touch the project. |

### Terminal network speed

| Switch | Default | What it does |
| --- | --- | --- |
| <BzWenben jian="featureOptions.netActivity.enable" /> | On | <BzWenben jian="featureOptions.netActivity.enableDesc" /> |
| <BzWenben jian="featureOptions.netActivity.precise" /> | Off | Available only on Windows, with terminal network speed enabled. <BzWenben jian="featureOptions.netActivity.preciseDesc" /> |

## Plugins

This group appears only when an enabled plugin provides feature settings. Cards may contain switches, choices, sliders, text or color inputs. Their names, available values and defaults come from the plugin; there is no single Breezell default for them.

## Summary

- Box ▸ <BzWenben jian="box.title" /> ▸ <BzWenben jian="tab.featureOptions" />: Most built-in settings save immediately; the exceptions are noted above.
- <BzWenben jian="featureOptions.group.models" />: Side features follow the chat model by default. Subagent selection has its own automatic switch.
- <BzWenben jian="featureOptions.group.execution" />: What the agent may do without asking. Terminal auto-approve is on by default; turn it off to review commands individually.
- <BzWenben jian="featureOptions.group.editor" />, <BzWenben jian="featureOptions.group.intelligence" />, <BzWenben jian="featureOptions.group.system" />: lint fixes, notifications, plan cards, web search, and file access outside the workspace.
