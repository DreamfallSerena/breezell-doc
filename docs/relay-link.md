---
title: One-Click Setup for Relays
description: "For people who run a relay: put a Breezell button on your site, and one click fills in the address, the key and the models for your users. With new-api and one-hub you only paste one line."
---

# One-Click Setup for Relays

This page is for **people who run a relay**.

To use your service in Breezell, your users normally type in the address, the key and the models themselves, and that is easy to get wrong. With a Breezell button on your site, one click fills in all of it.

The button is simply a link. It is free, you do not need to apply for anything, and there is nothing to install.

| Your site | Go here |
| --- | --- |
| Runs on new-api | [Paste one line](#new-api) |
| Runs on one-hub | [Paste one line](#one-hub) |
| Runs on another panel, or is your own code | [Add a button](#own-site) |

::: tip You use a relay, but do not run one?
Look for a Breezell button on your relay's site. If there is none, fill in the details yourself as shown in [Custom API](./custom-api#relay), or send this page to the people who run the relay.
:::

## What your users see {#what-users-see}

1. They click the button. The browser asks whether to open Breezell, and they agree.
2. Breezell lists the name, the address, the protocol, the key (only its beginning and end) and the models, and asks whether to add them.
3. They click **<BzWenben jian="customApiLink.add" />**, and your models appear in the chat's model menu.

Breezell saves nothing before they agree. The feature is free. Your users only need to sign in to a Breezell account.

Want to try it first? If Breezell is installed on this computer, click <a href="breezell://custom-api/add?name=Demo%20Relay&amp;baseUrl=https%3A%2F%2Frelay.example.com&amp;apiKey=sk-demo-0000000000&amp;protocol=anthropic&amp;models=claude-opus-5-6" target="_self">this sample link</a>. The details in it are made up, so click Cancel when you have seen enough.

## new-api {#new-api}

The pictures show version 1.0. If you still use 0.x, see [Older versions](#new-api-old).

### 1. Set the server address {#new-api-address}

1. Open **System Settings ▸ Site & Branding ▸ System Information** (1 in the picture).
2. In **Server Address** (2), enter the public address of your site, for example `https://relay.example.com`.
3. Click **Save Changes** (3).

<BzJietu ming="panel-address" />

::: warning This is the step people miss most often
On a new installation of new-api this is `http://localhost:3000`. If you leave it, that is the address your users get, and it can never work for them.
:::

### 2. Add a chat preset {#new-api-preset}

1. Open **System Settings ▸ Console Content ▸ Chat Presets** (1 in the picture).
2. Click **Add chat preset** (2) and fill in the small window that opens, as shown below.
3. Back on this page, click **Save chat settings** (3). Without this, nothing changes.

<BzJietu ming="panel-presets" />

The small window has only two fields:

- **Chat Client Name** (1 in the picture): enter `Breezell`.
- **URL** (2): paste the line below, then click **Add** (3).

```text:no-line-numbers
breezell://custom-api/add?name=My%20Relay&baseUrl={address}&apiKey={key}&autoModels=1
```

<BzJietu ming="panel-add" />

You only need to change one thing in this line: replace `My%20Relay` with the name of your site. Write a space as `%20`.

Copy `{address}` and `{key}` exactly as they are. new-api replaces them with your address and the user's own key.

### 3. Tell your users where to click {#new-api-users}

On the **API Keys** page, click **⋯** to the right of a key (1 in the picture), then **Chat** (2) ▸ **Breezell** (3). It is also under **Chat** in the menu on the left.

<BzJietu ming="panel-key" />

### Native formats for Claude and GPT (optional) {#native}

The line above uses the OpenAI format, which works for every model. If your site also supports the native formats of Claude and GPT, you can add two more chat presets.

For Claude:

```text:no-line-numbers
breezell://custom-api/add?name=My%20Relay%20Claude&baseUrl={address}&apiKey={key}&protocol=anthropic&models=claude-opus-5-6,claude-sonnet-5-6
```

For GPT:

```text:no-line-numbers
breezell://custom-api/add?name=My%20Relay%20GPT&baseUrl={address}&apiKey={key}&protocol=openai-responses&models=gpt-6-astra
```

After `models=`, put the names of the models on your site, separated by commas. They must match exactly.

### Older versions (0.x) {#new-api-old}

The line you paste is the same. Only the menus have other names:

1. Open **System**. On its **System** tab, enter the public address of your site in **Server Address** and click **Update Server Address**.
2. Go to the **Chat** tab and click **Add chat configuration**.
3. Enter `Breezell` in **Chat Application Name**, paste the line into **URL Link**, click **OK**, then click **Save chat settings**.

Your users open **Token Management**, click the arrow beside **Chat** and choose **Breezell**.

## one-hub {#one-hub}

1. Open **Setting ▸ System Settings**. In **Server Address**, enter the public address of your site, including `https://`, and click **Update Server Address**. Here too, the default is `http://localhost:3000`, so you have to change it.
2. Open **Setting ▸ Operation Settings**, find **Chat Link Settings** and click **新增** (add).
3. Enter `Breezell` under **名称** (name), paste the line below under **链接** (link), and clear the box under **是否显示在playground** (show in playground).
4. Click the save icon at the right end of the row, then click **Save Chat Link Settings**.

```text:no-line-numbers
breezell://custom-api/add?name=My%20Relay&baseUrl={server}&apiKey={key}&autoModels=1
```

Your users open the **Token** page, click the arrow beside **Chat** and choose **Breezell**.

::: warning Two things to watch
- one-hub uses `{server}` and new-api uses `{address}`. Do not mix them up.
- Once you add a link of your own, the four links built into one-hub are no longer shown. If you want to keep them, add them as well.
:::

## Another panel, or your own site {#own-site}

Some other panels also let you add your own chat links and put the address and the key into them. In that case use the new-api line, and replace `{address}` and `{key}` with what that panel uses.

If you write the site yourself, put a button next to the user's key:

```html
<button id="add-to-breezell">Add to Breezell</button>
```

```js
document.getElementById("add-to-breezell").onclick = () => {
  const query = new URLSearchParams({
    name: "My Relay",
    baseUrl: "https://relay.example.com",
    apiKey: userKey, // this user's own key
    autoModels: "1",
  });
  location.href = `breezell://custom-api/add?${query}`;
};
```

`URLSearchParams` takes care of spaces and special characters. If you put the link together in another way, URL-encode every value first.

## What a link can hold {#fields}

| Field | What to put in |
| --- | --- |
| `baseUrl` | **Required.** Your API address, starting with `https://` or `http://`. It works with or without `/v1` at the end. |
| `apiKey` | **Required.** The user's key. |
| `name` | **Recommended.** The name shown in Breezell, up to 60 characters. Without it, the domain of the address is shown. |
| `protocol` | **Optional.** The API format: `openai` (the default), `openai-responses`, `anthropic` or `gemini`. |
| `models` | **Optional.** The names of the models to add, separated by commas. |
| `autoModels` | **Optional.** With `1`, Breezell reads your model list and adds every model in it. |

`autoModels` or `models`?

- **`autoModels=1` is the easiest.** When the link is added, Breezell reads `/v1/models` once with the user's key and adds every model that key can use.
- **`models=` adds only the models you list.** Use it if your site does not offer `/v1/models`, or if you only want to suggest a few models.

With neither of them, only the address and the key are added, and the user adds the models. When you offer new models later, users click <BzWenben jian="box.models.fetch" /> on the card to add them.

## Good to know {#notes}

- **The link contains a key.** Create it only for a user who is signed in, on that user's own page. Do not put it in announcements, groups or public pages.
- **Use an `https://` address.** With `http://`, Breezell warns the user that the key could be read on the way.
- **Each click adds one card.** What the user already has is never changed. Clicking again adds another card, and the extra one can simply be deleted.
- **It works on computers only.** Windows, macOS and Linux are all fine. The phone app does not support it.

## Not working? {#not-working}

| What you see | What to do |
| --- | --- |
| Nothing happens after the click | The computer needs Breezell 1.4.750 or later, opened at least once. When the browser asks whether to open it, allow it. |
| <BzWenben jian="customApiLink.address" /> shows `localhost` | The server address of your panel has not been changed yet. See [step 1 for new-api](#new-api-address). |
| The message "<BzWenben jian="customApiLink.problem.baseUrl" />" | The server address is empty, `https://` is missing, or the line is for the other panel: new-api uses `{address}`, one-hub uses `{server}`. |
| The message "<BzWenben jian="customApiLink.problem.apiKey" />" | The link holds no key. Ask the user to create one on your site first. |
| It was added, but without any models | Breezell cannot read `/v1/models`. List the models with `models=` instead. |
| The models are there, but chats fail | A model name or the format is wrong. Try another `protocol`, or see [Custom API: Not working?](./custom-api#not-working). |
