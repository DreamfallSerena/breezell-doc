---
title: Troubleshooting
description: Pick the right Breezell download for macOS, Windows or Linux, and fix the macOS “Breezell.app is damaged” and “unidentified developer” warnings; also covers going back to an older version, conversations that do not open, Gemini sign-in and proxy and network problems.
---

# Troubleshooting

This page collects solutions for common installation, startup and usage problems. More cases will be added as they come up.

::: tip About the screens on this page
The pictures of the download page are screenshots of breezell.com, which is in English. The macOS dialog and the Terminal window are drawn to show what you will see on a Mac.
:::

## Choose the right download {#download}

Open the download page at [breezell.com/download](https://breezell.com/download). It recommends the build for your computer at the top; below, pick your platform to see all builds.

<BzJietu ming="web-download" />

| Platform | Build | For |
| --- | --- | --- |
| macOS | Apple Silicon | Macs with an M1, M2, M3, M4 or newer chip |
| macOS | Intel | Older Intel-based Macs |
| macOS | Universal | Both, as a legacy build |
| Windows | x64 · System / ARM64 · System | Installs for all users of the computer; needs administrator rights |
| Windows | x64 · User / ARM64 · User | Installs for your user only; no administrator rights needed |
| Linux | .deb | Ubuntu, Debian and derivatives (x64, ARM64) |
| Linux | .rpm | Fedora, RHEL, CentOS and derivatives (x64, ARM64) |

To check your Mac's chip, open the Apple menu ▸ **About This Mac**. Older releases are listed under **View past versions** at the bottom of the download page.

## Install Breezell on macOS {#install-macos}

1. Download the build for your Mac from the download page.
2. Open the downloaded image and drag **Breezell.app** into **Applications**. Wait until the copy has finished.
3. Start Breezell from **Finder ▸ Applications**.

## “Breezell.app is damaged” or “unidentified developer” {#damaged}

macOS marks apps downloaded outside the App Store with a quarantine flag. On some Macs this makes macOS refuse to open Breezell with a warning like this one, even though the app is not damaged:

<BzXiazai ye="jinggao" />

Click **Cancel**, not **Move to Trash**, and follow the steps below once. The same steps are shown on the download page when macOS is selected:

<BzJietu ming="web-download-mac" />

### 1. Open Terminal {#open-terminal}

Press **Command (⌘) + Space** to open Spotlight, type **Terminal** and press **Return**. You can also find it in **Applications ▸ Utilities ▸ Terminal**.

### 2. Remove Breezell's quarantine flag {#remove-quarantine}

Paste this command and press **Return**:

```bash
sudo xattr -rd com.apple.quarantine "/Applications/Breezell.app"
```

Terminal asks for your Mac administrator password. Type it and press **Return**; the characters are not shown while you type.

<BzXiazai ye="zhongduan" />

No output usually means the command worked. It removes the quarantine flag from **Breezell.app** only; Gatekeeper and the security checks for other apps stay as they are.

### 3. Open Breezell again {#reopen}

Go back to **Applications** and start Breezell.

::: warning Security
Do this only for Breezell downloaded from the official website. Do not remove the quarantine flag from apps whose source you do not trust.
:::

## “No such file or directory” {#no-such-file}

The command could not find the app at `/Applications/Breezell.app`. Move Breezell into **Applications** and check that it is named exactly **Breezell.app**. If you keep it somewhere else, replace `/Applications/Breezell.app` in the command with its actual path.

## Problems after an update: going back to an older version {#rollback}

1. Open <BzWenben jian="box.updates.title" /> at the bottom of the Box sidebar.
2. Click <BzWenben jian="perf.version.check" />.
3. Under "<BzWenben jian="perf.version.versions" />", find the version you want and click <BzWenben jian="perf.version.switch" />.
4. It takes effect after you restart Breezell.

To go back to the version that came with the installer, click <BzWenben jian="perf.version.revert" />. If an update notice appears again after going back, just click <BzWenben jian="box.updates.card.later" />. Please also report the problem you ran into.

## A conversation does not open or content is missing {#conversations}

Update to the latest version first. Newer versions fix crashes and endless loading with many conversations, or many or large pictures.

A conversation that does not open says which case it is:

| On-screen message | What it means | What to do |
| --- | --- | --- |
| <BzWenben jian="chat.loadFailed.title" /> | The messages are still on this computer; they just could not be read this time. | Click <BzWenben jian="chat.loadFailed.retry" />. |
| <BzWenben jian="chat.gone.title" /> | Most likely Breezell closed unexpectedly before saving, and the messages cannot be recovered. Changed files are not affected. | Just send a message to carry on, or click <BzWenben jian="chat.gone.remove" />. |

If you are warned that saving has failed for several minutes, do not close Breezell yet; copy out the important content, then contact us.

## The Google account sign-in for Gemini is gone {#gemini}

The two ways of signing in to Gemini with a Google account have been removed. Use a Gemini API key instead (see [Custom API](./custom-api)). For conversations that used the Google account sign-in, choose the model again. Those that already used an API key are not affected.

## A proxy or network blocks a provider {#network}

First find out which layer is stuck:

1. Open Box ▸ <BzWenben jian="box.perf.group" /> ▸ <BzWenben jian="box.perf.network" />.
2. Click <BzWenben jian="netDiag.run" />. It checks DNS, proxy, connection, TLS and HTTP in turn. The diagnosis carries no key and uses no quota.
3. When you need to report it, click <BzWenben jian="netDiag.copy" />.

Then adjust the route of that provider: on the provider, click <BzWenben jian="providerNetwork.title" />.

| Mode | Route |
| --- | --- |
| <BzWenben jian="providerNetwork.mode.direct" /> | Does not go through a proxy. |
| <BzWenben jian="providerNetwork.mode.system" /> | Follows the computer's current proxy settings. |
| <BzWenben jian="providerNetwork.mode.global" /> | Always goes through the system proxy. Requests fail when no system proxy is on. |
| <BzWenben jian="providerNetwork.mode.custom" /> | Enter your own HTTP or SOCKS5 proxy. |

If you are not sure which to pick, click <BzWenben jian="providerNetwork.autoDetect" />. For a custom proxy you can click <BzWenben jian="providerNetwork.probe.test" />. Chat needs an HTTPS tunnel; if only HTTP gets through, try SOCKS5 instead, or a proxy that supports HTTPS tunnels.

## Still stuck? {#contact}

Contact us through the [contact page](https://breezell.com/contact) with your operating system, the Breezell version and the exact message you see.
