---
title: Custom API (BYOK)
description: "Connect your own AI key to Breezell: an official key, a relay, or simply sign in with your ChatGPT or Copilot account. Follow the pictures step by step."
---

# Custom API (BYOK)

Have you already bought an AI service somewhere else and want to use it in Breezell? This page shows you how to connect it.

There are only three steps: **paste the key, choose a model, start chatting**. Once it is connected, that service charges you, and your Breezell quota is not used. This feature is free. You only need to sign in to your Breezell account first.

BYOK is short for Bring Your Own Key. It means just that: you bring your own key.

## What do you have? {#which-way}

First see which of these you have, then jump to that section:

| What you have | Examples | Go here |
| --- | --- | --- |
| A key you got on the official website | Anthropic, OpenAI, DeepSeek, Gemini | [Method 1](#official-key) |
| A web address and a key | A relay, your company's gateway, a service you host yourself | [Method 2](#relay) |
| Only an account, no key | ChatGPT Plus, GitHub Copilot | [Method 3](#account-sign-in) |
| None of these | You have not bought any service yet | Just choose one of Breezell's own models. You do not need this page |

::: tip Already set it up in another tool? No need to type it again
If Claude Code, Codex, CC Switch or Magpie on this computer already has providers set up, open <BzWenben jian="tab.models" /> ▸ <BzWenben jian="settings.accountPool" />, click <BzWenben jian="box.accountPool.import.open" />, tick the ones you want and add them.

Some relay websites also have an "Add to Breezell" link. When you click it, Breezell asks you first. Only after you agree does it fill in the address, the key and the models for you, all at once.

Do you run a relay yourself? [One-Click Setup for Relays](./relay-link) shows how to put this link on your site.
:::

## Six words you will see often {#words}

They come up again and again below. Read them once:

| Word | In plain words | What it looks like |
| --- | --- | --- |
| <BzWenben jian="settings.apiKey" /> | A kind of password that the service gives you. Anyone who has it can spend your money, so do not send it to other people. | `sk-ant-api03-...` |
| <BzWenben jian="settings.baseUrl" /> (Base URL) | The web address of the service. Breezell sends your messages there. You do not need it with an official key. | `https://relay.example.com` |
| Model ID | The name of the model in that service. It has to match exactly, down to the last character. | `claude-opus-5-5` |
| <BzWenben jian="settings.sectionProtocol" /> | The format the service understands, like a language. If you choose the wrong one, the service does not understand you and the request fails. You do not need to choose it with an official key. | OpenAI, Anthropic |
| Relay | A third-party service that passes your requests on to companies such as Anthropic and OpenAI. | It usually gives you a web address and a key |
| token | The unit a model uses to measure how long a text is. You are also charged by it. | 200K is 200,000 and 1M is 1,000,000 |

## First, open the settings page {#open-settings}

All three methods start here.

**1. Click Box at the left of the title bar.**

<BzJietu ming="win-box" />

**2. Click <BzWenben jian="tab.models" /> at the top (1 in the picture), then <BzWenben jian="box.models.nav.providers" /> on the left (2 in the picture).**

<BzJietu ming="step2-models" />

This page has four tabs, for different methods:

| Tab | What it is for |
| --- | --- |
| <BzWenben jian="box.models.group.breezell" /> | Breezell's own models. Nothing to set up. |
| <BzWenben jian="box.models.group.signin" /> | [Method 3](#account-sign-in): sign in with an account. |
| <BzWenben jian="box.models.group.api" /> | [Method 1](#official-key): official keys. |
| <BzWenben jian="box.models.group.compat" /> | [Method 2](#relay): relays. Its name says OpenAI, but you also connect Claude, Gemini, DeepSeek and other models here. |

If the page shows <BzWenben jian="box.models.gate.signIn" />, sign in first, then go on.

::: details Cannot find Box, or there is no text on the left?
- Click the gear icon at the top right and choose **Breezell Settings**. This opens the same page.
- Or open the Command Palette and run `Breezell: Open Settings`.
- When the window is too narrow, the list on the left shows only icons. Make the window wider and the text appears.

<BzJietu ming="win-gear" />
:::

## Method 1: An official key {#official-key}

The example here is Anthropic (Claude). OpenAI, DeepSeek, Gemini and other providers work the same way. You just click a different card.

### 1. Find the provider

1. Click <BzWenben jian="box.models.group.api" /> (1 in the picture).
2. Type the provider's name in the search box, for example `Anthropic` (2 in the picture).
3. Click its card (3 in the picture). Its page slides out from the side.

<BzJietu ming="a1-anthropic" />

### 2. Paste the key

1. Click <BzWenben jian="box.models.editConfig" /> at the top right.
2. Paste your key into the field (1 in the picture).
3. No key yet? Click **Get your API Key** (2 in the picture). Your browser opens the official website. Create a key there, copy it, come back and paste it.

<BzJietu ming="a2-key" />

There is no Save button here. The key is saved as soon as you paste it, and the status next to the name changes to <BzWenben jian="box.models.configured" />. If you copied extra spaces or quotation marks along with it, Breezell removes them for you.

Some providers also ask you to choose a plan, for example Zhipu AI, Moonshot AI, Qwen and OpenCode. Just choose the one you bought.

### 3. Turn on the models you want {#a3}

The list below shows this provider's models. Turn on the switch on the right, and the model appears in the model menu of your chat. Turn it off, and it does not. At first, only a few of the newest models are on.

<BzJietu ming="a3-models" />

Under each model's name there is a line of small text. In order, it shows:

- **Context**: how much text the model can read at one time, for example 1M.
- **Price**: the price in US dollars per million tokens, split into input (what you send) and output (what the model answers). The provider's bill shows what you really pay.
- **Icons**: what the model can do, including <BzWenben jian="box.models.filter.vision" />, <BzWenben jian="box.models.filter.tools" />, <BzWenben jian="box.models.filter.reasoning" /> and <BzWenben jian="box.models.filter.web" />.

The model you want is not in the list? Click <BzWenben jian="box.models.fetch" />, and Breezell asks the provider for the newest list.

The setup is done. Go on to [Use it in chat](#use-claude-in-chat).

## Method 2: A relay, a gateway or your own service {#relay}

Does your relay's site have a Breezell button? Click it and everything is filled in for you, so you can skip this section.

Before you start, get these three things ready. You can usually find them in the service's instructions or on its key page:

- **The web address**, for example `https://relay.example.com`
- **The key**, for example `sk-...`
- **Which models it has**, for example Claude, GPT or DeepSeek

### 1. Add a card

1. Click <BzWenben jian="box.models.group.compat" /> (1 in the picture).
2. Click <BzWenben jian="box.models.addCompat" /> (2 in the picture). The form to fill in opens right away.

<BzJietu ming="b1-compat" />

A service you have added becomes a card (3 in the picture). To change it later, click the card, then <BzWenben jian="box.models.editConfig" />. Each service gets one card, and you can add as many as you need.

### 2. Fill in the form, following the numbers in the picture

<BzJietu ming="b2-form" />

| Number | Field | What to fill in |
| --- | --- | --- |
| 1 | <BzWenben jian="settings.nickname" /> | A name you will recognize, for example `Claude Relay`. Up to 30 characters. |
| 2 | <BzWenben jian="settings.baseUrl" /> | The web address the service gave you. It must begin with `https://` or `http://`. |
| 3 | <BzWenben jian="settings.apiKey" /> | The key the service gave you. |
| 4 | <BzWenben jian="settings.sectionProtocol" /> | This depends on the kind of model you want to use. See the table below. |
| 5 | <BzWenben jian="settings.requestUrl" /> | Nothing to fill in. This is the full address Breezell will really connect to. You check it in the next step. |

There is no Save button here either. What you fill in is saved automatically. Leave <BzWenben jian="settings.endpointPreset" /> as it is.

**Which <BzWenben jian="settings.sectionProtocol" /> should you choose?** It depends on the model you want to use:

| The model you want to use | Choose this first | If it does not work, try |
| --- | --- | --- |
| Claude | **Anthropic** | OpenAI |
| GPT | **Responses** | OpenAI |
| Gemini | **Gemini** | OpenAI |
| DeepSeek, Kimi, GLM, Qwen and other models | **OpenAI** | The one named in the service's instructions |

If you are still not sure, choose **OpenAI**. More services support it than any other.

::: tip Want to use both Claude and GPT from the same service?
Add two cards. Give both the same address and key, and choose a different <BzWenben jian="settings.sectionProtocol" /> on each.
:::

### 3. Check the request address

Look at number 5 in the picture. It should be the same as the address written in the service's instructions. It does not matter whether your web address ends with `/v1` or not. Breezell joins the parts correctly:

| The address you type | Request address (with Anthropic chosen) |
| --- | --- |
| `https://relay.example.com` | `https://relay.example.com/v1/messages` |
| `https://relay.example.com/v1` | `https://relay.example.com/v1/messages` |
| `https://relay.example.com/claude` | `https://relay.example.com/claude/v1/messages` |

With **OpenAI** it works the same way. Only the ending changes to `/v1/chat/completions`.

If it differs from the instructions, change <BzWenben jian="settings.baseUrl" /> until the two are the same.

### 4. Add models

A new card has no models yet. You add them yourself:

1. Click <BzWenben jian="box.models.fetch" /> (1 in the picture). Breezell asks the service which models it has.
2. Tick the models you want.
3. Click <BzWenben jian="box.models.addSelected" /> (2 in the picture).

<BzJietu ming="b5-fetch" />

Some services do not give a list. In that case, type the model ID in the search box on the left, then click <BzWenben jian="box.models.add" />. The ID must be exactly as the service writes it. Some services put the company name in front, for example `anthropic/claude-opus-5-5`.

### 5. Test that it works

Click <BzWenben jian="box.models.health.checkSlot" /> (1 in the picture). Breezell sends a very short request to every model on this card.

<BzJietu ming="b6-check" />

- **No mark**: the model works.
- **<BzWenben jian="box.models.health.ribbonFail" />**: it does not work. Hold the mouse over the mark to see why, then look at [Not working?](#not-working)
- **<BzWenben jian="box.models.health.ribbonTimeout" />**: there was no answer after 60 seconds.

If the service does not give a model list, the test marks all models as failed, even if they actually work. In that case, the surest way is to send a message in the chat and see.

The setup is done. Go on to [Use it in chat](#use-claude-in-chat).

## Method 3: Sign in with an account, no key needed {#account-sign-in}

If you already have a subscription such as ChatGPT Plus / Pro or GitHub Copilot, just sign in to that account. What you use counts against that subscription or your account balance.

### 1. Choose the service

Click <BzWenben jian="box.models.group.signin" /> (1 in the picture), then click the card of the service where you have an account.

<BzJietu ming="signin-tiles" />

### 2. Sign in

After clicking the card, first click <BzWenben jian="box.models.editConfig" /> at the top right, then click <BzWenben jian="box.models.group.signin" />. Then one of these two things happens:

**A web page opens for you to sign in (for example, OpenAI Codex).** Your browser opens OpenAI's sign-in page. Sign in with a ChatGPT Plus or Pro account, then return to Breezell, and you are done. A free ChatGPT account cannot use Codex.

<BzJietu ming="signin-codex" />

**You type in a code (for example, GitHub Copilot).** Breezell opens a GitHub web page and shows you a code. Type the code into the web page and approve. If the browser did not open by itself, click <BzWenben jian="box.subscription.reopen" />, or paste the web address shown under the code into your browser.

<BzJietu ming="signin-copilot-code" />

After you have signed in, the card shows your account and how much you have used. To sign out, click the icon to the right of the account. To sign in to one more account, click <BzWenben jian="box.accounts.add" />.

<BzJietu ming="signin-copilot-done" />

Other services work the same way. If you have several accounts, see [Accounts and Usage](./accounts-and-usage) and [Account Pool](./account-pool).

### 3. Turn on the models you want

Just as in [step 3 of Method 1](#a3), turn on the switches in the model list.

## Use it in chat {#use-claude-in-chat}

### Choose a model

1. Click **Agents** or **IDE** in the title bar to go back to your chat.
2. Click the model name under the input box. The model menu opens.
3. Find your model and click it:

| The method you used | Where it is in the menu |
| --- | --- |
| Method 1: official key | The <BzWenben jian="box.models.group.api" /> tab at the top |
| Method 2: relay | First click **OpenAI-Compatible** at the very bottom, then look for the name you gave |
| Method 3: account sign-in | The <BzWenben jian="settings.providersTabSignIn" /> tab at the top |

Models that use an official key are here:

<BzJietu ming="chat-picker-api" />

For a relay's models, first click **OpenAI-Compatible** at the very bottom:

<BzJietu ming="chat-picker-compat" />

Models from an account you signed in to are here:

<BzJietu ming="signin-picker" />

### Send your first message

Type "Hello" and send it. If you get an answer, everything is set up.

<BzJietu ming="chat-reply" />

### Context, Reasoning and Fast {#context-reasoning-and-fast}

Hold the mouse over a model in the menu, and a few options appear beside it. **If you are not sure, do not change them.** The default values suit most cases.

<BzJietu ming="chat-options" />

| Option | In plain words | When to change it |
| --- | --- | --- |
| **Context** | How much text the model can read at one time. Claude starts at `200K`, and you can change it to `1M`. | Choose `1M` when the conversation is very long or many files have to be read. |
| **Reasoning** | The model thinks before it answers. | Turn it off when you want faster answers. Some models always think, and you cannot turn thinking off for them. |
| **Effort** | How deeply it thinks. The closer to **Faster**, the quicker. The closer to **Smarter**, the more careful. | Drag toward **Smarter** for hard problems and toward **Faster** for small things. |
| **Fast** | Answers come faster, but cost more. Claude is about 2.5 times as fast and costs 2 times as much. | When you are in a hurry. |

Each model has different options. If you do not see one, that model does not have it. Your choice is shown after the model name, for example `claude-opus-5-5 200K Medium`, and it is remembered for each model separately.

## Not working? {#not-working}

First check these three things, in order. Most problems are here:

1. **Is the address right?** <BzWenben jian="settings.requestUrl" /> must be the same as in the service's instructions.
2. **Is the key right?** Copy it again and paste it. Make sure it has not expired and your account still has money in it.
3. **Are <BzWenben jian="settings.sectionProtocol" /> and the model ID right?** Try a different <BzWenben jian="settings.sectionProtocol" />, then click <BzWenben jian="box.models.health.checkSlot" /> again.

If it still does not work, find the message you see:

| What you see | What it means | What to do |
| --- | --- | --- |
| <BzWenben jian="box.models.fetchNeedsEndpoint" /> | There is no web address yet. | Fill in <BzWenben jian="settings.baseUrl" />. |
| <BzWenben jian="box.models.fetchNeedsKey" /> | There is no key yet. | Paste the key. |
| <BzWenben jian="box.models.fetchAuthFailed" /> | The service does not accept this key (401 or 403). | Copy the key again, and make sure this service gave it to you. Some services also limit which plan or IP address can use it. |
| <BzWenben jian="box.models.fetchFailed" /> … | The web address is wrong, or the service does not give a model list. | First check <BzWenben jian="settings.requestUrl" />. If the address is right, type the model ID yourself. |
| <BzWenben jian="box.models.fetchAlreadyHaveAll" /> | All the models have already been added. | Nothing to do. |
| <BzWenben jian="box.models.health.errTimeout" /> | No answer came, even after a long wait. | Check the web address, your network and your proxy. |
| <BzWenben jian="box.models.health.errConnect" /> | This address cannot be reached. | Check the address for typing mistakes, then check your network and proxy. |
| <BzWenben jian="box.models.health.errHttp" /> | The connection worked, but the service reported an error. | Usually the wrong <BzWenben jian="settings.sectionProtocol" /> is chosen, or the web address is wrong. |
| After a long wait, the whole answer appears at once | The service does not send the answer bit by bit. | Confirm it with the [streaming check](#streaming), or turn **Effort** down. |
| It fails when the content is over 200K | The service does not support 1M, or it needs a special header. | Change **Context** back to `200K`, or see [Custom request headers](#headers). |

## Advanced: read it when you need it {#advanced}

The steps above are enough for normal use. Come back to the rest when you need it.

### The model menu {#model-menu}

Each model has a **⋯** button on the right. On a relay's card, it lets you choose <BzWenben jian="box.models.useInChat" />, <BzWenben jian="box.models.pin" /> or <BzWenben jian="box.models.copyName" />, open <BzWenben jian="box.models.advanced" />, or choose <BzWenben jian="box.models.remove" />.

<BzJietu ming="menu" />

### Set the price {#price}

Breezell shows a built-in price for reference. Your relay may charge a different price. Click the price under the model name (if there is no price, it shows <BzWenben jian="box.models.editPrice" />) and fill in the relay's price in US dollars per million tokens. From then on, <BzWenben jian="tab.models" /> ▸ <BzWenben jian="box.usage.tab.tokens" /> uses this price to work out what you spent.

### Custom request headers and Claude 1M {#headers}

You only need to fill this in if the service asks you to send an extra header. Otherwise, leave <BzWenben jian="settings.customHeaders" /> as `{}`.

<BzJietu ming="b4-headers" />

Some relays accept content over 200K only when they receive the header below. Click **Claude 1M** (shown in the picture), and it is filled in for you:

```json
{
  "anthropic-beta": "context-1m-2025-08-07"
}
```

If you type it yourself, put double quotation marks around both the name and the value, and put no comma after the last line. After filling it in, you also have to change **Context** to `1M` in the model menu of your chat.

### Check whether answers arrive bit by bit {#streaming}

On the <BzWenben jian="box.models.group.compat" /> tab, click <BzWenben jian="box.models.checkConnectivity" />. You can check several cards at once. There, <BzWenben jian="box.models.health.checkStreaming" /> tells you:

| Result | What it means |
| --- | --- |
| <BzWenben jian="box.models.health.stream.streaming" /> | The answer appears piece by piece. |
| <BzWenben jian="box.models.health.stream.heldThinking" /> | Nothing happens while the model thinks, and only then does the answer start to appear. Turning **Effort** down shortens the wait. |
| <BzWenben jian="box.models.health.stream.buffered" /> | The whole answer appears only at the very end, all at once. Only the service can fix this. |

### Advanced model settings {#model-settings}

Breezell knows the common models and fills in their limits for you, so most people do not need to change anything. You only need to open these settings in three cases:

- The relay gave the model a different name, for example `my-claude`.
- Breezell shows that it does not recognize the model.
- The relay allows less length than the official service.

Open <BzWenben jian="box.models.advanced" /> from the model's **⋯** menu. Turn on <BzWenben jian="models.enableCustomSettings" /> first. Only then can you change the settings below it.

<BzJietu ming="advanced" />

When you fill these in for a Claude model that was renamed, you can copy from this table:

| Setting | `claude-fable-5-1` | `claude-opus-5-5` | `claude-sonnet-5-5` | `claude-haiku-5-5` |
| --- | --- | --- | --- | --- |
| Context window (short / long) | 200K / 1M | 200K / 1M | 200K / 1M | 200K / 1M |
| <BzWenben jian="models.outputTokenSpace" /> | 16384 | 16384 | 16384 | 16384 |
| <BzWenben jian="models.reasoningOutputReserve" /> | 64000 | 64000 | 64000 | 64000 |
| <BzWenben jian="models.canTurnOff" /> | Off | Off | Off | **On** |
| <BzWenben jian="models.reasoningEffortDefault" /> | High | Medium | High | Medium |
| <BzWenben jian="models.supportsFast" /> | Off | **On** | Off | Off |
| <BzWenben jian="models.systemMessage" /> | system-role | system-role | system-role | system-role |
| <BzWenben jian="models.toolFormat" /> | Anthropic Style | Anthropic Style | Anthropic Style | Anthropic Style |

This table is for cards where <BzWenben jian="settings.sectionProtocol" /> is set to **Anthropic**. If you chose **OpenAI**, keep <BzWenben jian="models.toolFormat" /> at `OpenAI Style`, and there is no **Fast**.

You can write numbers as `128k` or `1m`. Do not enter a number larger than the relay allows, or requests will fail.

## Frequently asked questions

**Can I use an official key and a relay at the same time?**
Yes. They do not affect each other. Both appear in the model menu, and each conversation can use a different model.

**Can I add several relays?**
Yes. Each relay gets one card, and you can add as many as you need. If you have several keys for one relay and want them used in turn, see [Account Pool](./account-pool).

**Who do I pay?**
You pay the service that gave you the key. Your Breezell quota is not charged. You can see how many tokens you used under <BzWenben jian="tab.models" /> ▸ <BzWenben jian="box.usage.tab.tokens" />.

**Want to keep your keys somewhere safe?**
<BzWenben jian="box.vault.group" />, on the left of the <BzWenben jian="box.tabs.box" /> tab, stores web addresses and keys in your system's keychain. Later it can also fill them into a card for you.
