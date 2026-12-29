---
title: Mode Selection
description: What each Breezell mode — Chat, Plan, Analyze, Entanglement, Agent, Myth, Teams and DarkSelene — may read, change and run, how Plan cards and mode switches work, and which mode to pick.
---

# Mode Selection

The mode decides how the AI works on your next message: what it may read, what it may change and what it may run. Pick it in the mode capsule at the bottom left of the input box. **Agent** is the default and the right choice for most work.

::: tip About the screens on this page
The Breezell pictures below are screenshots of the real interface (version 1.4.777). They follow the language of this page and the light or dark look of this site.
:::

<BzJietu ming="ui-mode-menu" />

The menu shows the mode names in English in every language. The mode you pick applies from your next message; when you send in a different mode, a <BzWenben jian="chatMode.switchedTo" canshujian="chatMode.planLabel" /> line marks the change in the conversation. See [Choose a mode](./dialog-box-overview#mode) for the menu itself.

## What each mode can do {#compare}

| Mode | Reads the project | Changes files | Runs commands | MCP tools |
| --- | --- | --- | --- | --- |
| [Chat](#chat) | — | — | — | — |
| [Plan](#plan) | Yes | Only its own plan | — | — |
| [Analyze](#analyze) | Yes | — | — | Yes |
| [Entanglement](#entanglement) | Yes | Yes | Yes | Yes |
| [Agent](#agent) | Yes | Yes | Yes | Yes |
| [Myth](#myth) | Yes | Yes | Yes | Yes |
| [Teams](#teams) | Yes | Yes | Yes | Yes |
| [DarkSelene](#darkselene) | Yes | Yes (step two, reviewed) | Yes (step two) | step two |

The AI can use your skills in every mode. Whether file edits and commands need your approval is set under Tool Permissions in [Feature Options](./feature-options-overview).

## Chat {#chat}

<BzWenben jian="chatMode.normalDetail" />: <BzWenben jian="chatMode.normalExplain" />.

Use Chat for questions, explanations, comparing ideas or drafting text. The AI answers from the conversation and the context you attach; it does not open project files on its own or run anything. It can still save a memory when you ask it to remember something.

<BzJietu ming="ui-answer" />

## Plan {#plan}

<BzWenben jian="chatMode.planDetail" />. <BzWenben jian="chatMode.planExplain" />.

1. The AI reads the code it needs, but does not change any of it.
2. It writes the plan as a card in the chat: a title, a short overview and a list of to-dos. The plan is a `.plan.md` file that Breezell keeps outside your project.
3. Click <BzWenben jian="planCard.actions.viewPlan" /> to read and edit the plan. Ask for changes in the chat and the AI revises the same plan.
4. Click <BzWenben jian="planCard.actions.execute" /> (`Ctrl+Enter`) to carry it out. The card then shows <BzWenben jian="planCard.actions.executed" />, and the to-dos are ticked off as the work progresses.

<BzJietu ming="ui-plan-card" />

<BzWenben jian="planCard.actions.skip" /> dismisses the plan. The <BzWenben jian="planCard.actions.auto" /> switch on the card is the same setting as <BzWenben jian="featureOptions.contextManagement.autoPlanExecution" /> in Feature Options: when it is on, new plans run without a click.

### When Agent suggests Plan {#plan-switch}

In Agent mode, the AI may decide that a task needs a plan first. It then stops and shows a card with its reason:

<BzJietu ming="ui-plan-switch" />

- <BzWenben jian="planSwitch.switch" /> (`Ctrl+Enter`) moves the conversation to Plan mode; <BzWenben jian="planSwitch.skip" /> lets the AI continue in Agent mode.
- The menu at the bottom left sets what happens next time: <BzWenben jian="planSwitch.alwaysAsk" />, <BzWenben jian="planSwitch.never" /> or <BzWenben jian="planSwitch.alwaysRun" />. It is the same setting as <BzWenben jian="featureOptions.contextManagement.planSwitchPref" /> in Feature Options.
- With <BzWenben jian="planSwitch.alwaysAsk" />, the bar under the card runs twice for 30 seconds. If you do not answer, the switch is skipped and the AI continues.

In Plan mode, the AI can offer the reverse switch with the same kind of card, back to the mode you came from.

## Analyze {#analyze}

<BzWenben jian="chatMode.analyzeDetail" />. <BzWenben jian="chatMode.analyzeExplain" />.

Use Analyze to find the cause of a bug, review a design or understand unfamiliar code before you decide what to change. The AI searches and reads until it can answer, then stops; it can use MCP tools for information. If something needs fixing, it describes the fix in its answer instead of applying it.

<BzJietu ming="ui-analyze" />

## Agent {#agent}

<BzWenben jian="chatMode.agentDetail" />. <BzWenben jian="chatMode.agentExplain" />.

Agent is the default. It gathers the context it needs, edits files, runs commands and checks the result before it reports back. It can suggest a [switch to Plan](#plan-switch) when a task is large, and it can use MCP tools, the browser and your skills.

When [computer control](./computer-control) is enabled, Agent, Entanglement and Myth are the only modes that may operate apps on your computer.

## Entanglement {#entanglement}

<BzWenben jian="chatMode.breezellOriginalMode" />. <BzWenben jian="chatMode.entanglementDetail" />: <BzWenben jian="chatMode.entanglementExplain" />

Entanglement has all of Agent's abilities and adds explicit, structured causal reasoning. The AI keeps track of its hypotheses, uses each tool call to confirm or rule one out, and can stop to confirm a step with you before it continues. A panel above the chat shows this state as it develops (<BzWenben jian="featureOptions.entanglement.enable" /> in Feature Options).

Use it for hard bugs, architecture decisions, refactors, performance or security work. It uses more tokens than Agent. How it works in detail: [Entanglement Mode](./entanglement-mode-overview).

## Myth {#myth}

<BzWenben jian="chatMode.mythDetail" />.

Myth uses the same tools as Agent, and also looks for reusable code in the project before writing and checks the changes before answering. It suits requests that touch several business flows and are finished over several turns. It usually needs a paid plan (for a while now it has been open to everyone; what the app shows applies), and takes more time and model requests than Agent. See [Myth mode](./myth-mode).

## Teams {#teams}

<BzWenben jian="chatMode.agentTeamsDetail" />. <BzWenben jian="chatMode.agentTeamsExplain" />.

- The lead decides whether a team is worth it. Simple requests are answered directly.
- For large work, the lead splits the task and starts teammates that work in parallel, then collects and checks their results.
- Before a team starts, Breezell asks you to approve it, unless <BzWenben jian="featureOptions.toolPermissions.teams" /> is on in Feature Options. Teammates for design and for bug fixing can run on their own models (<BzWenben jian="models.teamDesignModel.title" />, <BzWenben jian="models.teamBugfixModel.title" />).
- <BzWenben jian="chatMode.agentTeamsTokenWarning" />. Parallel teammates can also get in each other's way when they work on the same files, so give them clearly separate parts.

## DarkSelene {#darkselene}

<BzWenben jian="chatMode.breezellOriginalMode" />. <BzWenben jian="chatMode.darkSeleneDetail" />.

DarkSelene works in two steps:

1. **Take the question apart.** Read-only, like Analyze: the AI studies the request and the code and writes a brief of what must be done and what to expect.

   Questions that the code or your request can answer, it answers itself; only what you have to decide is listed under <BzWenben jian="darkSelene.stage.ask" /> and asked. You can answer one by one, or click <BzWenben jian="darkSelene.proceedRecommended" />.

2. **Carry it out under review.** The brief goes to Agent. While it works, independent model calls review its reads outside the expected files and every edit, and their findings come back to it as evidence. Risky edits are checked by three reviewers in parallel.

During step two the AI does not switch modes, write plan cards or stop to ask questions. <BzWenben jian="chatMode.darkSeleneTokenWarning" />

## Locked modes {#locked}

Entanglement and Teams are available once five friends have helped you unlock them, or with any plan. Until then they show a lock in the menu, and hovering them shows your progress, for example <BzWenben jian="chatMode.entanglementUnlockProgress" canshu="2|5" />. You can also <BzWenben jian="chatMode.invite" /> from the menu. See [Invite New Users](./invite-new-users).

The lock on Myth depends on your plan, not on friend assists: without access, the menu shows <BzWenben jian="chatMode.mythLocked" />.

<BzJietu ming="ui-mode-locked" />

## Choosing a mode {#choosing}

| You want to… | Mode |
| --- | --- |
| Ask a question or think something through | Chat |
| Agree on the approach before anything changes | Plan |
| Understand code or find a cause, without changes | Analyze |
| Get a task done: edit, run, verify | Agent |
| Solve a hard problem step by step, with evidence | Entanglement |
| Handle a complex request across modules without reimplementing things | Myth |
| Move several independent parts of a large job forward at once | Teams |
| Have the request taken apart first and every change reviewed | DarkSelene |

When in doubt, stay in Agent: it switches to Plan by itself when a task needs it.
