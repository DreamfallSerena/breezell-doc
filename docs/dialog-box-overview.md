---
title: Dialog Box Overview
description: A complete tour of the Breezell chat panel — writing and sending, modes, models, @ and / menus, the tray buttons, context usage and compression, queued messages and rolling back.
---

# Dialog Box Overview

The chat panel of Breezell, on the **Agents** and **IDE** pages, is where you talk to the AI: you write the request, pick how the AI works and which model it uses, attach context, and follow its progress. This page goes through every part of it.

::: tip About the screens on this page
The Breezell pictures below are screenshots of the real interface (version 1.4.777). They follow the language of this page and the light or dark look of this site.
:::

## The parts of the chat panel

<BzJietu ming="ui-chat-parts" />

| | Part | What it does |
| --- | --- | --- |
| 1 | Header buttons | **New Chat** (+), **Rules & Skills & Memory** (notebook) and **Chat History** (clock). Rules & Skills & Memory opens [Rules, Memories & Skills](./prompt-settings). |
| 2 | Input box | Where you write. It shows <BzWenben jian="chat.input.placeholder" /> while empty. |
| 3 | Mode | How the AI works on this message: chat only, plan, read-only analysis, edit files, and more. See [Choose a mode](#mode). |
| 4 | Model | The model that answers, followed by its context window and reasoning effort, for example `200K Medium`. See [Choose a model](#model). |
| 5 | Context ring | How full the context window is. Click it for the details and for manual compression. See [Context usage](#context). |
| 6 | **@** | Adds files, folders or past chats to the message. See [Add context with @](#mention). |
| 7 | Send | Sends the message. While the AI is answering it becomes a stop button. |
| 8 | Tray | The row of buttons under the input box: Breezell Browser, attach, image mode, Quick Phrases, Optimize prompt, MCP and Skills. See [The tray](#tray). |

## Write and send a message {#send}

1. Click the input box and write your request. Say what you want and where, for example the file or the page.
2. Press `Enter` to send. `Shift+Enter` starts a new line instead.

As soon as there is text, the send button turns from grey to white:

<BzJietu ming="ui-chat-typed" />

To add an image, paste it into the input box or drag it in. To add other files, use the paperclip in the tray. In the editor, select code and press `Ctrl+L` (`Cmd+L` on macOS) to add the selection to the chat. The same keys in an image or PDF tab add that file to the input box.

To dictate instead of typing, first turn on <BzWenben jian="experimental.voiceInput.title" /> in Box ▸ <BzWenben jian="experimental.title" />, then click the microphone in the input box. See [Voice](./computer-control#voice).

### While the AI is answering

The send button turns into a white stop button with a square. Click it to stop the answer.

You can keep writing in the meantime. Messages you send while an answer is running are not lost: they wait above the input box, under <BzWenben jian="chat.queue.queued" canshu="2" />, and are sent one after another when the AI is free.

<BzJietu ming="ui-chat-queue" />

Each queued message has these buttons: <BzWenben jian="chat.queue.moveUp" /> and <BzWenben jian="chat.queue.moveDown" /> (when there is more than one), <BzWenben jian="common.edit" /> (back into the input box), <BzWenben jian="chat.queue.sendNow" /> (stops the current answer and sends this one) and <BzWenben jian="common.delete" />. You can also drag them into a new order. If a queued message cannot be sent, the reason appears under it, for example <BzWenben jian="chat.queue.notSent.turnError" />

## Choose a mode {#mode}

Click the mode capsule at the bottom left of the input box. Hover a mode to read what it does:

<BzJietu ming="ui-mode-menu" />

| Mode | In short |
| --- | --- |
| [Chat](./mode-selection#chat) | <BzWenben jian="chatMode.normalDetail" />: <BzWenben jian="chatMode.normalExplain" /> |
| [Plan](./mode-selection#plan) | <BzWenben jian="chatMode.planDetail" /> |
| [Analyze](./mode-selection#analyze) | <BzWenben jian="chatMode.analyzeDetail" /> |
| [Entanglement](./mode-selection#entanglement) | <BzWenben jian="chatMode.entanglementDetail" /> |
| [Agent](./mode-selection#agent) | <BzWenben jian="chatMode.agentDetail" /> |
| [Myth](./mode-selection#myth) | <BzWenben jian="chatMode.mythDetail" /> |
| [Teams](./mode-selection#teams) | <BzWenben jian="chatMode.agentTeamsDetail" /> |
| DarkSelene | <BzWenben jian="chatMode.darkSeleneDetail" /> |

Agent is the default and suits most tasks. The mode you pick applies from your next message on; when you send in a different mode, a <BzWenben jian="chatMode.switchedTo" canshujian="chatMode.planLabel" /> line marks the change in the conversation.

Entanglement and Teams are locked until five friends have helped you unlock them, or until you buy any plan. A locked mode shows a lock in the menu, and its description shows your progress:

<BzJietu ming="ui-mode-locked" />

## Choose a model {#model}

Click the model name next to the mode. The model picker has a search box, the model sources and the per-model settings (context window, reasoning effort, Fast). It is described step by step in [Custom API (BYOK)](./custom-api#use-claude-in-chat).

<BzJietu ming="chat-picker-api" />

The text after the model name is a short summary of those settings: `200K Medium` means a 200K context window and medium reasoning effort; `1M High Fast` means the 1M window, high effort and Fast. See [Context, reasoning and Fast](./custom-api#context-reasoning-and-fast).

## Add context with @ {#mention}

Type `@` in the input box, or click the **@** button. The menu opens right above the input box:

<BzJietu ming="ui-at" />

| Entry | Adds |
| --- | --- |
| apps | An app you connected to Breezell. |
| files | A file from the workspace. |
| folders | A whole folder. |
| chats | An earlier conversation. The AI gets a pointer to its transcript and reads it when it needs to, so several chats can come along without filling the context. |

You do not have to open a category first: type right after `@` and Breezell searches files and folders together. Open files come first and are marked `Recent`. Use the arrow keys and `Enter`, or click.

<BzJietu ming="ui-at-search" />

Inside files and folders, a chip in the menu header switches between <BzWenben jian="inputToolbar.filterOn" /> and <BzWenben jian="inputToolbar.filterOff" />: <BzWenben jian="inputToolbar.toggleWorkspaceNoiseFilter" />. If nothing matches, Breezell offers files with uncommitted changes, marked `Changed`.

Each pick becomes a tag in your message, so the AI knows exactly which file, folder or chat you mean.

## Skills and quick phrases with / {#slash}

Type `/` at the start of the input box to see your [quick phrases](#quick-phrases) and skills in one list:

<BzJietu ming="ui-slash" />

- Picking a quick phrase does what the phrase is set to do: insert its text, send it, or run it in the terminal.
- Picking a skill adds it to the message, so the AI uses that skill for this request.
- Skills that are off are greyed out with a switch on the row; switch one on right here to use it.

## The tray under the input box {#tray}

The dashed tray under the input box holds seven buttons. Hover a button to see its name.

| Button | What it does |
| --- | --- |
| Breezell Browser (globe) | Opens the panel of Breezell's built-in browser. |
| <BzWenben jian="inputToolbar.attach" /> (paperclip) | Attaches files from your computer to the message. |
| Image mode (brush icon) | Sends the message straight to an image model. See [Image Studio](./image-studio). |
| <BzWenben jian="inputToolbar.quickPhrases" /> | Your saved phrases and commands. |
| <BzWenben jian="inputToolbar.optimizePrompt" /> (wand) | Rewrites what you have written into a clearer prompt. |
| MCP | Switches MCP servers on or off. |
| <BzWenben jian="inputToolbar.skills" /> (layers) | Switches skills on or off. |

A small green dot on MCP or Skills means at least one is on. When the chat panel is narrow, Breezell Browser moves into a **⋯** (<BzWenben jian="inputToolbar.more" />) menu. When you have referenced a conversation from Chat History, a blue <BzWenben jian="inputToolbar.referenced" /> button appears in the tray; click it to remove the reference.

### Breezell Browser {#browser}

Breezell Browser is the browser built into Breezell. Pages open in editor tabs, right next to your code.

<BzJietu ming="ui-browser" />

- Type a URL, a `:port` or the path of a local HTML file into the field at the top, then press `Enter` or <BzWenben jian="browserPanel.open" />. Ordinary words are searched for on the web. You can also click the folder button (<BzWenben jian="browserPanel.pickLocalHtml" />), or drag a file into the panel.
- <BzWenben jian="browserPanel.openBlank" /> opens an empty tab. HTML files and local servers that can be previewed are listed under <BzWenben jian="browserPanel.quickSection" />, and pages you visited recently under <BzWenben jian="browserPanel.recentSection" />.
- Once pages are open, the panel lists them as tabs: click one to switch to it, and use the buttons on a row to mute or close it. The header button mutes all tabs.

Whether you see the browser the AI uses itself is set by <BzWenben jian="featureOptions.codeBehavior.browserDisplay" /> in [Feature Options](./feature-options-overview):

| Option | Effect |
| --- | --- |
| <BzWenben jian="featureOptions.codeBehavior.browserAuto" /> | Shows a preview, or lets you take over, when needed. |
| <BzWenben jian="featureOptions.codeBehavior.browserBackground" /> | Runs in the background; you can open the page from the chat. |
| <BzWenben jian="featureOptions.codeBehavior.browserFollow" /> | Shows the Agent's dedicated tab automatically. |

### Quick Phrases {#quick-phrases}

Quick Phrases are texts and commands you use often. The button opens your favorites; click one to use it.

<BzJietu ming="ui-phrases" />

Click <BzWenben jian="quickPhrases.manage" /> to open the manager. The left side lists all phrases, the right side your favorites, which are the ones the button shows.

<BzJietu ming="ui-phrases-manage" />

- Click the star on a phrase, or select it and click the arrow in the middle, to add it to <BzWenben jian="quickPhrases.favorites" />. You can also drag it to the right. The **×** on a favorite removes it from the favorites only.
- The pencil on a favorite edits it; the bin on the left deletes the phrase.
- <BzWenben jian="common.add" /> at the top opens the editor for a new phrase:

<BzJietu ming="ui-phrase-edit" />

Every phrase has a name, content and an action type:

| Type | When you pick the phrase |
| --- | --- |
| <BzWenben jian="quickPhrases.insert" /> | The content is put into the input box, so you can still edit it before sending. |
| <BzWenben jian="quickPhrases.send" /> | The content is sent as a message right away. |
| <BzWenben jian="quickPhrases.terminal" /> | The content runs as a command in a terminal. An optional <BzWenben jian="quickPhrases.workingDirectory" /> sets the folder it runs in. |

Quick phrases also appear in the [`/` menu](#slash).

### Optimize prompt {#optimize}

Write a rough request, then click the wand. Breezell rewrites it into a clearer prompt and shows the result first; nothing is sent.

<BzJietu ming="ui-optimize" />

- <BzWenben jian="promptOptimize.replace" /> puts the new text into the input box. Until you change the text, clicking the wand again is <BzWenben jian="promptOptimize.undo" /> and brings your original back.
- <BzWenben jian="promptOptimize.retrySame" /> writes another version; <BzWenben jian="promptOptimize.dismiss" /> closes the panel.
- With an empty input box, the wand only shows <BzWenben jian="inputToolbar.optimizePromptEmpty" />.

The rewrite uses the Chat model unless you give it a dedicated one in [Feature Options](./feature-options-overview) (<BzWenben jian="models.promptOptimizeModel.title" />).

### MCP {#mcp}

The MCP panel lists your MCP servers with their status: green is connected, red has an error, grey is off or not started.

<BzJietu ming="ui-mcp" />

- The switch turns a server on or off for the AI. The header shows how many are on, for example `2/3`.
- The arrow (<BzWenben jian="inputToolbar.referenceMcpServer" />) adds the server to your message, so the AI uses its tools for this request.
- **+** (<BzWenben jian="mcp.addServer" />) opens `mcp.json`, where servers are added.

### Skills {#skills}

The Skills button works the same way for skills, with the tabs <BzWenben jian="skills.builtinTab" /> and <BzWenben jian="skills.myTab" />. See [Use skills in a chat](./prompt-settings#use-skills-in-a-chat).

::: warning Switch MCP servers and skills before a long conversation
<BzWenben jian="inputToolbar.toolsCacheTip" />
:::

## Context usage and compression {#context}

The ring next to **@** fills up as the conversation uses the model's context window. Hover it to see the numbers, for example `69.3% - 94.2K / 136.0K context used`, and click it to open the **Context** panel:

<BzJietu ming="ui-context" />

The bar and the list split the used tokens by kind. Hover a row to pick out its part of the bar.

| Category | What it counts |
| --- | --- |
| System prompt | Breezell's instructions for the current mode |
| Tools | The descriptions of the tools the AI can call |
| Rules | Your workspace or global rules |
| Memories | Memories sent with the request |
| Skills | The list of skills that are on |
| MCP | The tools of the MCP servers that are on |
| Subagents | Work done by subagents |
| Conversation | Your messages, the answers and the tool results |

### Automatic and manual compression

When a conversation reaches about 90% of the usable context window, Breezell compresses it automatically: older messages are replaced by a summary, and the conversation goes on. You do not need to do anything.

To make room earlier, click <BzWenben jian="contextUsage.compress" /> in the Context panel (<BzWenben jian="contextUsage.compressTooltip" />). While it runs, the button shows <BzWenben jian="contextUsage.compressing" /> and a percentage. Afterwards the panel shows one of:

| Message | Meaning |
| --- | --- |
| <BzWenben jian="contextUsage.compressed" /> | Done. |
| <BzWenben jian="contextUsage.nothingToCompress" /> | The conversation is too short to compress. |
| <BzWenben jian="contextUsage.errorBusy" /> | Stop the answer first, then compress. |
| <BzWenben jian="contextUsage.errorNoModel" /> | Choose a model under the input box first. |

After you switch to a model with a smaller context window, the ring may show <BzWenben jian="contextUsage.converting" /> while Breezell fits the conversation into the new window.

## Edit or roll back a sent message {#edit}

Hover one of your sent messages. A pencil appears at its top left and a return arrow on its right:

<BzJietu ming="ui-message-hover" />

- **Edit**: click the message or the pencil, change the text and send it again.
- **Roll back** (<BzWenben jian="editor.revertToThisPoint" />): click the arrow and confirm. The later messages are removed, and the files they changed go back to how they were at that message.

<BzJietu ming="ui-revert" />

A rollback cannot be undone from the editor, so check the dialog before you click <BzWenben jian="editor.revertConfirmDo" />. While the AI is still answering in this conversation, the arrow is dimmed; stop the answer first.

### When something fails or is interrupted {#retry}

When the connection drops or the service has a temporary error, Breezell retries automatically and shows the progress. If it still fails, click <BzWenben jian="errorDisplay.retryButton" />. When a reply fails partway, what is already shown is kept, and <BzWenben jian="errorDisplay.continueReply" /> carries on writing. If a queued message was not sent automatically, click <BzWenben jian="chat.queue.sendNow" />.

## Keep or discard the AI's changes {#changes}

After the AI has changed files, you can decide all at once with <BzWenben jian="fileChanges.acceptAll" /> or <BzWenben jian="fileChanges.rejectAll" />, or go through them one by one in the code review.

- <BzWenben jian="fileChanges.rejectAll" /> only puts back the changes you have not decided on yet; what you kept earlier stays.
- A file that cannot be restored does not stop the others from being restored.

## Review changes {#review}

In [Analyze](./mode-selection#analyze) mode, you can ask the AI to review your changes directly:

1. Switch the mode to Analyze.
2. Click <BzWenben jian="review.entry.button" /> next to the mode menu.
3. Choose the scope: <BzWenben jian="review.scope.uncommitted" />, <BzWenben jian="review.scope.branch" />, a particular commit, or <BzWenben jian="review.scope.conversation" />.

The AI lists each problem with its severity and location, then checks them a second time. This works in old conversations too.

- **<BzWenben jian="review.deep.label" />**: turn it on in the same menu; later reviews keep it. <BzWenben jian="review.deep.hint" />
- **Hand fixes to another mode**: tick the problems to deal with, then choose Agent, Entanglement or Myth next to <BzWenben jian="review.report.handTo" />. A mode with a lock has to be unlocked first or needs the matching plan (Myth usually needs a paid plan; what the app shows applies).
- **<BzWenben jian="review.report.checkAgain" />**: each problem is checked a second time, and the card shows how far that is. If it fails, it is tried once more by itself; if it fails again, the card says why, and this button repeats only the second check, not the whole review.
- **<BzWenben jian="review.again" />**: takes into account the problems reported before and those already handed to Agent. When no serious problems are left, the report tells you that you can stop once these are fixed.
- Binary, generated, lock and oversized files are not read; the report says so.

You can review changes on the phone too; see the [Phone guide](./phone-guide).

## Keyboard shortcuts {#shortcuts}

| Keys | Action |
| --- | --- |
| `Enter` | Send the message |
| `Shift+Enter` | New line |
| `@` | Open the mention menu |
| `/` at the start | Open skills and quick phrases |
| `↑` `↓` then `Enter` | Move through an open menu and pick |
| `Esc` | Close the open panel or menu |
| `Ctrl+L` / `Cmd+L` | Add the editor selection, or the current image or PDF tab, to the chat |
| `Ctrl+Shift+L` / `Cmd+Shift+L` | Start a new chat |

## Tips

- Agent is the right mode for most work. Switch only when you want a specific workflow, such as a plan first or an analysis without edits.
- Point the AI at the right place with `@`: a file or folder is better than a long description of where something is.
- Keep long-running conversations healthy with the Context ring; compression is automatic, and manual compression is there when you want to make room yourself.
- Save requests you type again and again as Quick Phrases, and run project commands with the Terminal type.
- Set MCP servers and skills before a long conversation rather than in the middle of it.
