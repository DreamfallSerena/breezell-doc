---
title: Account Pool
description: Put API keys and signed-in accounts into an account pool, let other agents and programs use them, and hand out keys with limits and expiry dates.
---

# Account Pool

The account pool gathers your API keys and subscription sign-ins in one place. When the same model has several sources and one fails or is used up, the next one takes over. It can also open a gateway on this computer for Claude Code, Codex or other apps to use, and it can hand out keys to other people or other computers.

Open Box ▸ <BzWenben jian="tab.models" /> ▸ <BzWenben jian="settings.accountPool" />. No plugin is needed.

| Tab | What it is for |
| --- | --- |
| <BzWenben jian="box.accountPool.tab.start" /> | Put keys and subscriptions into the pool in a few steps; each step can be skipped. |
| <BzWenben jian="box.accountPool.tab.routes" /> | Manage channels, keys and routes. |
| <BzWenben jian="box.accountPool.groups" /> | Let several sources share the work or take over from each other according to a strategy. |
| <BzWenben jian="box.accountPool.tab.connect" /> | Start the gateway and connect agents. |
| <BzWenben jian="box.accountPool.tab.share" /> | Hand out keys to other people, other computers or tools. |
| <BzWenben jian="box.models.tab.monitor" /> / <BzWenben jian="box.models.tab.logs" /> | Check the status and the request log. |

## Put in keys and accounts {#add}

- Click <BzWenben jian="box.accountPool.newChannel" /> and paste the service's address and key. For the basics of adding a custom service, see [Custom API](./custom-api).
- Several keys of the same service can be pasted at once, one per line.
- Click <BzWenben jian="box.accountPool.import.open" /> to list the services set up in Claude Code, Codex, CC Switch or Magpie on this computer. Nothing is added until you tick them and add them.
- For signed-in accounts, first sign in as described in [Accounts and Usage](./accounts-and-usage#add). Claude sign-in accounts cannot be put into the account pool.

## Routing groups {#groups}

A routing group makes several sources of the same model work by a strategy you choose, for example in order, taking turns, least load or fastest first token. You can also give a model an alias and set a default group. After a change, use <BzWenben jian="box.accountPool.preview" /> to try it out; it makes no connection and uses no quota.

## Connect agents or programs {#connect}

1. Open <BzWenben jian="box.accountPool.tab.connect" /> and click <BzWenben jian="box.accountPool.connect.save" />.
2. Choose your tool: Claude Code, Codex, OpenCode, Gemini CLI, or any other app that lets you enter an OpenAI or Anthropic base address and key.
3. Let Breezell change the settings file for you (it asks before writing and keeps the original file; you can click <BzWenben jian="box.accountPool.agentFiles.restore" />), or copy what is on screen and set it up yourself.

Things to note:

- The gateway runs while Breezell is open. To keep serving after Breezell is closed, you can install the "Breezell Model Gateway" plugin.
- For agents running through WSL or SSH, you have to copy the content over and set them up yourself.
- To have the gateway also offer the models you signed in to in Breezell, additionally turn on "<BzWenben jian="box.accountPool.connect.signIns" />".

## Hand out keys {#share}

Under <BzWenben jian="box.accountPool.tab.share" />, create a separate key for each person, computer or tool. A key is shown only once, when it is created, so copy it right away. Each key can be set up with:

| Item | Description |
| --- | --- |
| <BzWenben jian="box.accountPool.share.models" /> | All models, or only the ones you tick. |
| <BzWenben jian="box.accountPool.share.limits" /> | Requests per minute and per day, tokens per day and per month, and total requests and tokens. Empty means no limit. |
| <BzWenben jian="box.accountPool.share.expires" /> | The expiry date. Empty means valid until revoked. |
| <BzWenben jian="box.accountPool.share.account" /> | Always use one particular signed-in account. When it cannot be used, the key receives an error and no other account is used instead. |

Daily counts start over at midnight and monthly counts on the 1st, by this computer's time. A key can be paused, or removed with <BzWenben jian="box.accountPool.sharing.revoke" />; revoking takes effect at once, and answers in progress are cut off too.

The keys always work on this computer. To let other computers connect, you have to additionally turn on one of the following:

- **Local network:** <BzWenben jian="box.accountPool.sharing.title" />. The traffic is not encrypted, so turn it on only on a network you trust.
- **Tunnel or reverse proxy:** point Cloudflare Tunnel, ngrok, frp or nginx at the gateway. Use an HTTPS address.

## Risks to know before using it {#risks}

::: warning Whoever has a key is using your account
- Their usage and charges fall on your keys and subscriptions. Set limits and an expiry date, and revoke keys when not in use.
- Some services do not allow other people to use your account. Before sharing the models of a sign-in, read that service's terms and turn it on only where allowed, for example only for your own devices.
- The keys and account files put into the account pool are sensitive data; do not send them to others.
:::

With <BzWenben jian="box.accountPool.redact" /> on, recognized keys and email addresses are replaced before sending, but there is no guarantee that all of them are recognized.
