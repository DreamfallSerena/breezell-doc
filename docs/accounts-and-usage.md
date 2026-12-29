---
title: Accounts and Usage
description: Sign in to several accounts of one provider, switch between them or let Breezell switch automatically, see each account's usage, and export and import signed-in accounts.
---

# Accounts and Usage

With providers you sign in to with an account (for example OpenAI Codex and GitHub Copilot), you can be signed in to several accounts at once. When one is used up, the next takes over, and you can see how much each account has used. To connect your own service with an API key, see [Custom API](./custom-api).

Every provider you can sign in to with an account supports several accounts; the list is in [Custom API](./custom-api#account-sign-in).

## Add an account {#add}

1. Open Box ▸ <BzWenben jian="tab.models" /> ▸ <BzWenben jian="box.models.nav.providers" /> and open the sign-in provider you want.
2. In the "<BzWenben jian="box.accounts.title" />" list, click <BzWenben jian="box.accounts.add" />.
3. Complete the sign-in as shown: sign in in the browser, or enter a code on the page that opens. With some providers you first have to choose the <BzWenben jian="box.accounts.region" />.

The accounts you already had are kept. If you sign in to an account that is already in the list, no new entry is added. Different ChatGPT workspaces under the same email count as different accounts.

On the phone app and the web version, Box ▸ Models can also list, switch, remove and add accounts.

## Switch and manage {#switch}

- Click <BzWenben jian="box.accounts.switch" /> on an account and it becomes "<BzWenben jian="box.accounts.inUse" />". The next request of every conversation uses it.
- An account you do not want can be removed with <BzWenben jian="box.accounts.remove" />; for the account in use it is <BzWenben jian="box.accounts.signOut" />.
- To deal with several at once, tick them with <BzWenben jian="box.accountManage.selectMany" />, then click <BzWenben jian="box.accountManage.removeSelected" />. Removing deletes the sign-in data kept in Breezell.

Click <BzWenben jian="box.accountManage.edit" /> to set up each account on its own:

| Setting | What it does |
| --- | --- |
| <BzWenben jian="box.accountManage.name" /> | Shown in the list instead of the email. Leave it empty to show the email. |
| <BzWenben jian="box.accountManage.network" /> | Which network this account uses: the same as the subscription, a direct connection, the computer's proxy, or its own proxy address. |
| <BzWenben jian="box.accountManage.models" /> | Unticked models are not served by this account. You can also add model IDs that only this account has. |

An account whose sign-in has expired is kept but not used; click <BzWenben jian="box.accountManage.signInAgain" />. With <BzWenben jian="box.accountManage.alerts" /> on, you are notified when the account in use is signed out, once for each account.

## Switching automatically when one is used up {#auto-switch}

When the account in use has used up its quota or is rate limited, the request carries on with the next account automatically, and a notice says which one it switched to.

The "<BzWenben jian="settings.accountPool" />" section below the account list has a few more options:

- When it is on, requests are shared among the enabled accounts, and you can choose the sharing strategy. <BzWenben jian="box.accounts.switch" /> then only changes the default account.
- When it is off, only the default account is used.
- <BzWenben jian="box.accountManage.atOnce" />: limits the number of accounts carrying requests at the same time. Empty or 0 means no limit.

For the full account pool and handing out keys, see [Account Pool](./account-pool).

## See your usage {#usage}

- **In Box:** the account table on the provider page lists how much each account has used and when it resets, and you can switch there too.
- **In a conversation:** click the usage next to the input box to list all accounts. When the current account is almost used up, it suggests which one to switch to.

| Text on screen | Meaning |
| --- | --- |
| <BzWenben jian="box.accounts.usedShare" canshu="…" /> | How much of this period's quota has been used. |
| <BzWenben jian="box.accounts.resetsIn" canshu="…" /> | How long until this quota starts over. |
| <BzWenben jian="box.accounts.usedUp" /> | Nothing is left of this quota. You can still switch to this account by hand. |
| <BzWenben jian="box.accounts.waitsFor" canshu="…" /> | Which quota has to recover before this account can be used again. |
| <BzWenben jian="box.accounts.suggested" /> | The account it is suggested you switch to. |

Which numbers can be shown depends on what the provider reports. The update time in the list tells you how fresh the numbers are, and you can refresh them when needed. When a signed-in account runs out of quota, the approximate time it recovers is shown; if that is within two minutes, Breezell waits and then carries on by itself.

::: tip Shared rooms
When members of a shared room use the models of your signed-in account, the usage counts against your account.
:::

## Export and import {#export-import}

Use this to move signed-in accounts to another computer, or to bring them over from other tools. The buttons are in the "<BzWenben jian="settings.accountPool" />" section of the provider page.

::: warning Claude accounts cannot be exported or imported
Claude sign-in accounts cannot be exported or imported, and cannot be put into the account pool either.
:::

### Export {#export}

1. Click <BzWenben jian="box.accountPort.export" /> and tick the accounts.
2. Choose a file format. Breezell's own format works for every kind of account; ChatGPT accounts also have the Sub2API and CLIProxyAPI formats.
3. Fill in a <BzWenben jian="box.accountPort.passphrase" /> if you need one. You have to enter the same passphrase when importing.
4. Click <BzWenben jian="box.accountPort.doExport" /> to save.

The file contains working sign-ins. Anyone who gets it is effectively signed in to your account. Keep it safe and delete it after importing.

### Import {#import}

Click <BzWenben jian="box.accountPort.import" />, then <BzWenben jian="box.accountPort.chooseFiles" />. You can choose several files at once.

- For ChatGPT sign-ins it reads files from Codex's auth.json, codexbar, Sub2API, CLIProxyAPI and Cockpit Tools, as well as files exported by Breezell.
- For other kinds it only reads files that Breezell exported from the same kind of sign-in.
- An API key is not a sign-in; add it the way keys are added.

::: warning Importing a ChatGPT account signs out the original tool
Importing renews the sign-in with ChatGPT, and after that only Breezell holds it. The tool the file came from (for example Codex on another computer) is signed out. If you do not want that, tick "<BzWenben jian="box.accountPort.accessOnlyOption" />"; once the access token expires, the account can no longer be used.
:::

### Hand an account to Codex {#use-in-codex}

On the OpenAI Codex accounts, click <BzWenben jian="box.accountPort.codex" /> and choose an account, and the Codex command line and extension will use it. The original sign-in file is backed up first. A ChatGPT sign-in can only be renewed in one place: whichever of Breezell and Codex renews first, the other is signed out of that account.
