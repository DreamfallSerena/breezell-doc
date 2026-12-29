---
title: Phone app and self-hosted servers
description: Enable phone connections in Box, connect over a local network, Breezell remote, a self-hosted server or your own tunnel, work directly on the phone, let the AI operate the phone, and learn about the web version and troubleshooting.
outline: [2, 3]
---

# Phone app and self-hosted servers

The Breezell phone app can be used in two ways:

- **Work on projects on a computer:** files, terminals and the Agent run on that computer; the phone lets you view content, send messages and control it. You can add multiple computers and manage each one's projects and conversations separately.
- **[Work directly on the phone](#on-phone) (Android app):** projects, files and conversations are stored on the phone, the Agent does its work on the phone, and the models come from your computer.

If you want to use your own VPS, start with [self-hosted servers](#own-server): a VPS relays your phone's connection to an existing computer, so the original computer must stay on with Breezell running.

## Where are the phone settings in Box? {#box}

The full path on the computer is **Box ▸ <BzWenben jian="box.title" /> ▸ <BzWenben jian="tab.phone" />**.

1. Click “Box” on the left of the title bar, or run `Breezell: Open Settings` from the Command Palette.
2. Expand <BzWenben jian="box.title" /> on the left of Box and click <BzWenben jian="tab.phone" />.
3. First, turn on <BzWenben jian="box.phone.allow" /> at the top. It is off by default. Once enabled, the status should change to <BzWenben jian="box.phone.status.on" />.

Further down the same page, you can find the following settings. Cards appear when phone connections are enabled or the corresponding service is available to your account.

| Setting | Purpose |
| --- | --- |
| <BzWenben jian="box.phone.addresses" /> | Local network addresses and connection QR codes |
| <BzWenben jian="box.phone.remote" /> | Connect back to this computer through a Breezell remote node |
| <BzWenben jian="box.phone.servers.title" /> | Deploy and manage your own remote relay servers |
| <BzWenben jian="box.phone.web" /> | Use the phone interface in a browser and see the URLs you can open |
| <BzWenben jian="box.phone.secrets" /> | Decide whether the phone can request to show and copy keys stored on the computer |
| <BzWenben jian="box.phone.account.title" /> | Remote hours, balance, hour packs and usage |
| <BzWenben jian="box.phone.devices" /> | Currently connected phones, their versions and disconnect buttons |
| <BzWenben jian="box.phone.port" /> and <BzWenben jian="box.phone.external" /> | Change the local port or enter your own VPN or tunnel address |

## Install, sign in and choose a mode {#install}

### Android app and iPhone browser

On Android, install the APK officially provided by Breezell for your current computer version. During the first installation or an update, if Android asks whether Breezell may install apps, grant permission as instructed by the system and continue installing.

On iPhone, iPad or devices where installing an app is inconvenient, use the [web version](#web) provided by your computer. Enable the web version on the computer first, then open a URL listed on its card. This guide does not provide an App Store download link whose public availability has not been confirmed; the web version is not an offline app.

The phone interface currently supports English, 繁體中文, 简体中文, 日本語 and 한국어. Readers of other languages can choose English for now. Documentation in eight languages does not mean the phone interface also has eight languages.

### First sign-in

1. When you first open the app, choose an appearance and language, then tap “Continue”.
2. Tap “Sign in with browser”, sign in on the Breezell website that opens, then return to the phone app.
3. If the browser does not return automatically, reopen the sign-in page or enter the sign-in code provided by the website. The code contains 8 letters or digits in the format `XXXX-XXXX`. It is not a computer pairing PIN. If it expires, start the sign-in process again.
4. After signing in, tap “Get started”, choose a mode on the mode page (in the Android app it is titled “Where do you want to work?”), then tap “Continue”. Select “Remember my choice” to skip the mode selection next time.

To connect to a computer, choose “Remote device mode”; to keep projects on the phone, choose “[This phone](#on-phone)”.

The other option, “GitHub mode”, lets you use your own GitHub token to browse and edit repositories and operate GitHub Actions. It does not connect to your computer or provide a computer terminal or local Agent.

### Update the Android app

After connecting, open “Computer settings ▸ Updates” from the phone sidebar. Check for updates under “This phone”, then follow the prompts to download the APK and complete the Android installer. If the new phone version requires a computer update, update the computer first. If a native permission has been denied, change it in the system settings.

Test and release builds signed with different keys cannot be installed over each other. Do not uninstall just to retry a download: uninstalling clears the phone's sign-in and settings. Available release versions and installers are those currently provided officially.

## Work directly on the phone {#on-phone}

The phone itself becomes the workspace: you can view files, change code, use the terminal and Git, and also ask the Agent to do the work for you. Projects, files and conversations are all stored on the phone.

| You need | Requirement |
| --- | --- |
| Phone | The Breezell app on Android 8 or later (from 1.0.30). The web version and iPhone do not have this feature |
| Computer | Breezell 1.4.777 or later, to provide the models |
| Switch | **Box ▸ <BzWenben jian="tab.phone" /> ▸ <BzWenben jian="box.phone.models" />** on the computer, on by default |

### Get started {#on-phone-start}

1. After signing in, choose **This phone** under “Where do you want to work?”. If you are already working on a computer, pick **This phone** from the computer list in the sidebar.
2. Create a project, or open an existing folder.
3. Tell the Agent in the conversation what to do.

The Agent uses the models set up on the computer, including your API keys, the accounts you are signed in to and Breezell's models. The requests go out from the computer and the usage is counted on the computer; keys are not sent to the phone. So the computer has to be online when you ask the Agent to work.

From phone app 1.0.31, you do not have to switch to the computer first: when you send a message, the app connects to the computer by itself, over Breezell remote too. When the phone has no models yet, it also connects by itself the first time to get them, and shows **Connecting to the computer…**. A Breezell remote connection made this way ends after about a minute without use, so it does not keep counting time.

In these cases you still need to act:

- You have never chosen a computer: connect to the computer once first.
- The computer is offline: start the computer and Breezell.
- Your remote hours have run out: see [Use Breezell remote](#breezell-remote).
- Another phone is connected at the moment: follow the on-screen instructions.

### Where are the projects kept? {#on-phone-files}

| Option | Description |
| --- | --- |
| Created inside Breezell | Other apps cannot see it. Uninstalling Breezell deletes it too |
| **Phone storage** | Open or create a project in folders such as Downloads or Documents and read and write the original files directly. You have to allow Breezell to access all files in the Android settings |
| **Import a folder…** / **Import files…** | You work on the copied files; the originals do not change |

::: warning Before uninstalling
Projects kept inside Breezell exist only on this phone. Before uninstalling, copy them to a computer first, or save them out with **Save a copy…** in the file menu.
:::

### Copy between the phone and a computer {#on-phone-copy}

- In the file menu you can choose **Copy to this phone**, or **Copy to** a particular computer.
- In the conversation menu you can choose **Continue on this phone**, or continue on a particular computer.
- Files over 20 MB, files that cannot be read and files that were just changed at the destination are not copied; the screen lists their names.

In **Box ▸ This phone ▸ Phone workspace** you can check the models and the space used, get back files you have just deleted, and delete all projects and conversations. **Work while the app is out of view** decides whether the Agent carries on after you switch to another app; a notification is shown while it works.

## First connection: check it on the same network {#first-connection}

### Prepare the computer and phone

- Keep Breezell running on the computer, sign in to your Breezell account and enable <BzWenben jian="box.phone.allow" />.
- Use the Breezell phone app or the [web version](#web) described below. Sign in to the same Breezell account on both devices. Your account plan must include phone access.
- For the initial setup, keep the phone and computer on the same local network. The computer can use Ethernet while the phone connects to the same router's Wi-Fi.
- If Windows asks whether Breezell may use the network, allow private networks. Device isolation on guest Wi-Fi may prevent the phone from reaching the computer.

### Scan a code or enter an address

1. On the computer, find the address under <BzWenben jian="box.phone.addresses" />, for example `192.168.1.20:7421`.
2. Add a computer in the phone's computer list, then scan the QR code or manually enter the address shown.
3. Select that computer and sign in to the same account. Once connected, open its projects.
4. Return to <BzWenben jian="box.phone.devices" /> on the computer and confirm that the phone appears as <BzWenben jian="box.phone.signedIn" />.

`7421` is the default port for phone connections on the computer. If you changed it in Box, use the new address. On a phone, `localhost` and `127.0.0.1` refer to the phone itself and cannot point to your computer.

::: tip Local network connections still require account sign-in
A local network connection sends project operations directly to the computer, but sign-in still requires Breezell's account service. Local network traffic itself is not encrypted, so use a trusted network.
:::

## Which method should you use away from the same Wi-Fi? {#connection-options}

| Method | Best suited to | Original computer must keep running | Cost and requirements |
| --- | --- | --- | --- |
| Local network | The phone and computer are on the same network | Yes | Does not use Breezell remote hours |
| Breezell remote | Connecting directly back to your computer while away | Yes | Subject to your account's current eligibility, prices and remote hours |
| Your own server | You have a Linux VPS and want to manage your own relay node | Yes | Does not use Breezell remote hours; VPS costs are separate |
| Your own VPN or tunnel | You already have Tailscale, frp or an HTTPS tunnel | Yes | Depends on your network service; does not use Breezell remote hours |

### Use Breezell remote {#breezell-remote}

1. On the computer's same phone settings page, enable <BzWenben jian="box.phone.remote" />.
2. Wait for the page to show that it has connected to a remote node. If the connection is refused, check your account eligibility and the reason given. After correcting it, turn the switch off and back on to retry.
3. Sign in to the same account on the phone, then select this computer and the Breezell remote route in the computer list.

Check <BzWenben jian="box.phone.account.title" /> for the current billing method, remaining hours and balance. Use <BzWenben jian="box.phone.account.packs" /> to buy the hour packs offered on screen and <BzWenben jian="box.phone.account.detail" /> to view usage and billing records.

Billable remote connections accrue time for each connected phone: two phones connected at the same time use hours twice as fast. A computer that is simply online, with no phone connected, does not accrue time. The web version also uses the same remote hours when connected through Breezell remote. Actual prices, validity periods and plan eligibility are those shown in your account.

## Set up a relay server on your own VPS {#own-server}

### What does it set up?

<BzWenben jian="box.phone.servers.title" /> deploys a remote bridge on your own Linux server over SSH, allowing a phone on another network to connect back to this computer. Projects, model calls and terminals still run on the computer. After deploying the VPS, the original computer must stay on with Breezell running and phone connections allowed.

This form currently has no option to install an independent Agent host on your own VPS. It is also not a fully offline account system: sign-in, server binding, route selection and connection authorization still use Breezell services.

### Before deploying

- A Linux server you can sign in to over SSH, with an x64 or arm64 architecture.
- The server address, SSH port and a working password or private key.
- To install a system service and adjust the system firewall automatically, use `root` or an account with passwordless `sudo` where possible. Having an SSH sign-in password does not imply sudo privileges.
- The server must be able to download the software and connect back to Breezell. If a direct download is unavailable, the deployment process tries downloading on the computer and uploading it instead.
- Open the traffic ports shown on screen in the cloud security group and firewall. Automatic system firewall changes do not update your cloud security group.
- If you use a domain, point its DNS to the server first and ensure TCP port 443 is reachable from the internet for encrypted connections and certificate validation.

You do not need to install Node manually beforehand: the deployment process prepares the required runtime. If system service privileges are unavailable, it may use a background process instead. Check whether the deployment result says you need to restart it after a reboot.

### Fill in the new server form {#server-form}

In **Box ▸ <BzWenben jian="box.title" /> ▸ <BzWenben jian="tab.phone" /> ▸ <BzWenben jian="box.phone.servers.title" />**, click <BzWenben jian="box.phone.servers.add" />.

| Field | What to enter |
| --- | --- |
| <BzWenben jian="box.phone.servers.host" /> | A hostname or IP, such as `server.example.com`; do not enter a website path or a full `https://` URL |
| <BzWenben jian="box.phone.servers.sshPort" /> | Defaults to `22`; enter the server's actual SSH port |
| <BzWenben jian="box.phone.servers.username" /> | Defaults to `root`; another Linux account with the required privileges also works |
| <BzWenben jian="box.phone.servers.auth" /> | Choose a password or private key |
| <BzWenben jian="box.phone.servers.password" /> | The SSH sign-in password for password authentication |
| <BzWenben jian="box.phone.servers.privateKey" /> | Paste the complete PEM or OpenSSH private key, not a `.pub` public key or a file path |
| <BzWenben jian="box.phone.servers.passphrase" /> | Fill this in only if the private key itself is encrypted |
| <BzWenben jian="box.phone.servers.name" /> | Optional; helps you identify the server in the list |
| <BzWenben jian="box.phone.servers.domain" /> | Optional, for example `relay.example.com`; enter only the domain name |
| <BzWenben jian="box.phone.servers.remember" /> | On by default; if turned off, you must re-enter the sign-in details for later updates, domain changes or uninstallation |

::: tip Keep the three kinds of ports separate
SSH usually uses `22`. The computer listens for phone connections on `7421` by default. A relay node on the VPS automatically looks for an available port starting at `9100`. Open the actual ports listed in the deployment result; do not enter `7421` as the SSH port.
:::

### Deploy, verify and connect from your phone {#server-connect}

1. Fill in the form and click <BzWenben jian="box.phone.servers.deploy" />. Keep the computer and its network connection active.
2. Watch the deployment card: the process signs in over SSH, checks for existing installations, chooses a port, binds the account, downloads and starts the service, then checks connectivity and the first status report.
3. If a port, DNS or reporting problem is shown, correct it using the addresses and ports listed on screen. A running process alone does not mean a phone on another network can reach it.
4. When finished, confirm that <BzWenben jian="box.phone.servers.use" /> is enabled and the server status allows phones to connect through it.
5. Sign in to the same account on the phone, select the original computer in the computer list, then choose the “Your server” route.

The relay server is a connection route to the original computer. Select it through your account's computer list; do not enter `server.example.com:9100` as an ordinary direct computer address.

When both a self-hosted route and Breezell remote are available, the phone asks you to choose and remembers the choice. If the selected route stops working, it asks you to choose again. It does not silently switch to another computer or start using billable official remote access.

After connecting the phone to a desktop computer that supports server management, you can also open the same form under “Computer settings ▸ Phone ▸ Your own servers”. That computer performs the SSH deployment, so it must remain online. The phone does not have a generic “Server URL” field for changing the Breezell account sign-in server; a self-hosted relay address is not a sign-in service address.

### Existing installations and ongoing maintenance {#server-maintenance}

| Action or situation | Result |
| --- | --- |
| A working node already belongs to the current account | Reuses the existing installation; to change its domain, use the domain settings separately after deployment |
| Another account already has its own node | Joins the shared node if its existing configuration can be read; stops if permission is denied, so use an SSH account with the required access |
| An official remote node is found | Asks whether to take it over or uninstall and replace it; replacement removes the old service, so check the impact on its existing users |
| <BzWenben jian="box.phone.servers.pause" /> / <BzWenben jian="box.phone.servers.resume" /> | Pauses or resumes this account's access without uninstalling |
| <BzWenben jian="box.phone.servers.update" /> | Updates and restarts the node service; also lets you retry repair after resolving a problem |
| <BzWenben jian="box.phone.servers.setDomain" /> | Changes the domain and restarts the service; check the actual connection status if the certificate is not ready yet |
| <BzWenben jian="box.phone.servers.rename" /> | Changes only the display name in the account's list |
| <BzWenben jian="box.phone.servers.remove" /> | Removes the account binding; <BzWenben jian="box.phone.servers.uninstall" /> is on by default in the confirmation screen, so decide first whether to delete the remote service too |

When multiple accounts share a node, removal only unbinds your own account and cannot also uninstall it for other users. Updates and domain changes may affect other connections on that shared node. After adding multiple servers, use <BzWenben jian="box.phone.servers.strategy" /> to choose routing by lower latency, fewer connections or list order.

## Use your own VPN or HTTPS tunnel {#tunnel}

If you already have a VPN or a way to reach your private network, you may not need to deploy a separate relay node.

1. Point the VPN or tunnel to the computer running Breezell, targeting the phone port shown in Box, which defaults to `7421`.
2. Return to **Box ▸ <BzWenben jian="tab.phone" /> ▸ <BzWenben jian="box.phone.external" />** and enter an address the phone can reach.
3. Click <BzWenben jian="box.phone.apply" />, then scan the updated QR code or add the address manually on the phone.

| Network method | Example external address |
| --- | --- |
| A VPN such as Tailscale | `100.88.1.2:7421` |
| frp or a TCP tunnel | `frp.example.com:6000` |
| HTTPS tunnel | `https://phone.example.com` |

The tunnel must support WebSocket and forward both web and connection traffic to the same phone port. Enter the root address without appending `/host` or another path. The QR code includes both local and external addresses so the phone can try the local network at home and use the external address when away.

`host:port` does not provide encryption by itself. A VPN protects the connection when you use one. HTTPS addresses use encrypted transport. These connections do not use Breezell remote hours, but your VPN or tunnel service may charge separately. To remove the external address, leave it blank and apply.

## Use the web version in a browser {#web}

1. On the computer, enable <BzWenben jian="box.phone.allow" />, then enable <BzWenben jian="box.phone.web" />.
2. Wait for the download and startup to finish. This computer downloads and runs the web version; no separate Docker installation is needed.
3. Open a URL listed on the card in a browser on your phone, tablet or another computer. A local network URL might look like `http://192.168.1.20:7421/`.
4. To open it from another network, use the remote or self-hosted server URL shown on the card, or point your own HTTPS tunnel to the same port.
5. Click <BzWenben jian="box.phone.web.check" /> when you want to check for a new version. Use <BzWenben jian="box.phone.web.open" /> beside a URL to open it on the current computer.

The web version still requires the original computer to be running. Connecting from an HTTPS page also requires a working encrypted server route: browsers cannot connect a secure page to an unencrypted WebSocket. If the certificate is not ready, read the specific reason on the card, such as DNS, port 443 being in use or the server being unreachable from the internet.

## What can you do on the phone? {#using-phone}

The table below describes what happens when connected to a computer. In the phone's own workspace, the work takes place on the phone; see [Work directly on the phone](#on-phone).

| Task | How it works and where it runs |
| --- | --- |
| Manage projects | Choose projects on the connected host and browse or open host folders; each host's content stays separate when you switch computers |
| Chat and Agent | Use the desktop Breezell's models, modes and tools when connected to it; work runs on the computer |
| Files and code | Browse host files, open code and supported previews; edits change the files on the host |
| Git | View changes, diffs and the Git operations available on the host; Git sign-in and repositories belong to that host |
| Terminal | Open and use the host's terminal; commands run on the host |
| Computer settings | Open “Computer settings” in the phone sidebar to change the Box settings offered by the connected host; available items depend on its capabilities and version |
| Plugins and previews | Use phone-supported plugins and viewers; for example, open PDFs after installing the phone PDF reader |

### Choose projects, conversations and models

Choose a project after connecting. Use the sidebar to switch between existing projects, or tap “Open folder”, find a folder on the host and confirm opening it. The first connection to a host asks you to choose a project. Later connections restore the project and conversation remembered for that host, provided they still exist.

Create a new conversation in “Chat” or open an existing one to continue. The mode and model selectors in the input area use options provided by the computer. Supported parameters and plugin modes also depend on the computer version. When the Agent requests tool approval or an answer to a question, respond directly using the cards on the phone. Use the conversation's stop button when you need to stop it.

Use the paperclip to add photos, take a photo or attach files. You can also mention project files. Selected attachments are uploaded to the computer first; you can send the message once uploading finishes. The current limit is 10 attachments per message and 20 MiB per file.

### Voice input and accounts {#voice-accounts}

Tap the microphone in the input box (**Voice input**) to type by speaking; your computer turns the speech into text. The first time, you may have to wait while the computer downloads the voice model. In a browser, only pages opened over `https` can use the microphone.

The provider page under “Computer settings ▸ Models” can list the several accounts signed in on the computer; tap **Use**, **Remove** or **Add account**, and you can also set each account's name, network and models. Accounts whose sign-in has expired are marked.

### Office files, PDF and pictures {#office-files}

The phone app and the web version (from 1.0.28) can open, edit and save Excel, Word, PowerPoint, PDF and picture files directly, whether they are on the computer or on GitHub. For the same kind of feature on the computer, see Breezell Office in the plugin market.

### Edit files, use Git and run terminal commands

Browse or search the Files page. Long-press a file for actions such as creating, renaming, deleting, copying its path or adding it to a conversation. After opening code, tap “Edit”, make your changes and tap “Done” to save, or “Revert” to discard the draft. If the file has changed on the computer, reopen the latest version before editing instead of forcing an overwrite. Non-UTF-8 files cannot be edited directly.

On the Git page, review changes and diffs, then use the commit, push, history and branch operations offered by the host. The phone uses that host's Git environment and sign-in state; it does not automatically move repositories to the phone.

In the sidebar's “Terminal”, you can add tabs, choose an available shell, enter a command and tap “Run”. Commands can continue when you leave the terminal page, but terminals created by the phone close when that phone connection ends. It is intended for running commands and viewing output, rather than serving as a full remote desktop TTY.

### Computer settings and This phone

“Computer settings” changes the connected computer's Box settings, such as models, feature options, memory and phone connections. “This phone” manages the phone's own appearance, language, notifications, connections, permissions and plugins. These settings are saved on the phone.

“This phone ▸ Plugins” shows installed phone plugins and those in the marketplace. Phone plugins control the phone's appearance and file display and are separate from computer plugins. Access the computer's Super Memory through “Computer settings” to search, view or edit memories as supported. When the host offers it, you can also open the computer browser from the sidebar; its operations run on the computer.

Use “Computers” in the sidebar to switch computers, scan a code or add a computer address. Multiple computers can stay in the list at once, and adding a computer does not replace an existing one. Connections and reconnections target the host you selected. If it is offline, select another host yourself.

### Notifications, background connections and permissions

Under “This phone ▸ Notifications”, configure notifications and sounds when the Agent finishes. Both are on by default. On Android, “This phone ▸ Connection ▸ Stay connected in the background” defaults to “Whenever connected”; you can also choose “While the Agent works” or “Never”. An ongoing notification appears while it is enabled.

Under “This phone ▸ Permission center”, check notification, camera and Android background-running permissions. Scanning codes requires the camera. Photos and files use the system picker, which accesses only the content you select. If a permission has been denied, follow the on-screen instructions to open the system settings.

Completion notifications depend on still receiving events from the host. Delivery is not guaranteed when the phone is offline, the app has been force-closed or the computer is shut down. iPhone and browsers also do not have the same background keep-alive service as Android.

Turning off the phone's screen, switching to another app, changing networks or letting the computer sleep can interrupt the connection. When you reopen the phone app, check the selected host and connection status first. A disconnected phone does not mean the Agent on the host has stopped.

## Let the AI operate the phone screen {#screen-control}

Just say in the conversation what you want done, and the AI can open apps, tap, swipe and type on your phone for you.

### Versions and permissions {#screen-control-setup}

- **Android:** needs the Breezell app on Android 11 or later. It does not work in a browser.
- **iPhone:** it can only open apps for you; you take it from there.
- When a permission is needed, the phone asks by itself. You can also go to **This phone ▸ Screen control** to see which steps are still left.
- The main step is turning on **Breezell screen control** in the Android settings. If the app was not installed from an app store, you may first have to **Allow restricted settings**. Some Android versions also need the **Breezell typing** keyboard turned on.

### Choose which screen it operates {#screen-target}

Choose beside the input box on the phone; the AI touches only the one you pick:

| Option | Result |
| --- | --- |
| **This phone** | Operates apps on the phone and leaves the computer alone |
| **The computer** | Operates with the computer's mouse and keyboard and leaves the phone alone; “Computer control” on the computer is turned on with it |
| **No screen** | Answers and works on projects as usual |

For opening apps, choose **Full screen** or **Small window** under **How apps open**. Where a small window is not supported, full screen is used.

### Live control {#live-control}

From phone app 1.0.30 and computer 1.4.777, the Agent can keep up with things that move on the screen, such as a small game. This needs Android 11 or later, and the phone asks before it starts whether to allow screen capture. Touch the screen or tap stop and it lets go.

::: warning Take care while using it
- It asks you first before paying, deleting or sending (including swipe to pay or swipe to confirm).
- While it works, the screen image and the names of buttons and fields are sent to the model you chose; a notice stays at the top of the screen, and you can tap **Stop** at any time.
- You always type passwords yourself.
:::

## Common settings and stopping connections {#settings}

| Setting | Default | Description |
| --- | --- | --- |
| <BzWenben jian="box.phone.allow" /> | Off | Whether the computer starts the phone connection service |
| <BzWenben jian="box.phone.remote" /> | Off | Whether to wait for phone connections through Breezell's official remote service |
| <BzWenben jian="box.phone.web" /> | Off | Whether to serve the web version on the same port |
| <BzWenben jian="box.phone.port" /> | `7421` | Change it to an integer from `1024–65535` and click <BzWenben jian="box.phone.apply" /> to save |
| <BzWenben jian="box.phone.external" /> | Blank | Your own VPN or tunnel address, not a model API address |
| <BzWenben jian="box.phone.secrets" /> | Off | When enabled, the phone can request to show or copy keys stored on the computer one at a time; the computer notifies you for every transfer |
| <BzWenben jian="box.phone.models" /> | On | Whether projects on the phone can use this computer's models; turning it off does not affect working on the computer's projects from the phone |

While <BzWenben jian="box.phone.secrets" /> is off, changing a model service address from the phone requires typing the key again, so the saved key is not sent to the new address; backing up settings from the phone also needs it turned on first.

Use <BzWenben jian="box.phone.devices" /> to view each phone's sign-in status and version, and click <BzWenben jian="box.phone.disconnect" /> to disconnect a specific device. When the phone's sign-in ends, or the computer signs out or changes accounts, connected phones are disconnected automatically.

Turning off <BzWenben jian="box.phone.allow" /> stops the phone connection service and immediately stops terminals started on this computer by the phone and windows opened for it. You can turn it off when you do not need phone features, but save your work first.

If you choose to save SSH sign-in details, they are stored encrypted on the computer. Account bindings, addresses, status and machine statistics for self-hosted routes are still managed by Breezell's account service. Encrypted transport does not mean end-to-end encryption. Before enabling <BzWenben jian="box.phone.secrets" />, also consider that local network connections themselves are not encrypted.

## Troubleshooting {#troubleshooting}

| Situation | What to check |
| --- | --- |
| Cannot find phone settings | Open Box, expand <BzWenben jian="box.title" /> and look for <BzWenben jian="tab.phone" />; update the computer version if needed |
| No local network address appears | Confirm that the computer is connected to Wi-Fi or Ethernet and that its network interfaces are working |
| Cannot connect after scanning a code | First try the local address shown on screen manually; check the private network firewall, guest network isolation and whether both devices really are on the same local network |
| Cannot use the camera | Allow camera access in the phone's Permission center or system settings, or enter the computer address manually |
| Browser does not return after sign-in | Return to the app and reopen the sign-in page, or enter the website's 8-character sign-in code; start again if it has expired |
| Connection drops or notifications stop in the background | On Android, check background keep-alive, notifications and background-running permissions; iPhone and browsers have different background limits |
| Port is already in use | Choose an available port in <BzWenben jian="box.phone.port" />, apply it, then scan again or update the saved address on the phone |
| Connection works but sign-in fails | Confirm that both devices use the same account, the sign-in service is reachable and the account includes phone access |
| Official remote connection is refused | Read the reason given and check remote eligibility, remaining hours and balance; after correcting it, turn the remote switch back on |
| Cannot connect to the VPS over SSH | Check the host, SSH port, user, private key or password and security group; do not use the phone port as the SSH port |
| VPS is running but the phone cannot reach it | Open the actual node TCP port listed in the deployment result; a node reporting its status does not prove its traffic port is reachable from outside |
| Domain or encryption is not ready | Check DNS, public TCP port 443, conflicts with existing services and deployment messages, then update the node or reapply its domain |
| SSH host key has changed | First verify whether the server was reinstalled or replaced, then re-enter the sign-in details once confirmed |
| No URL appears for the web version | Wait for the download and certificate to finish; follow the card's instructions to check the version, DNS, port 443 and remote node status |
| Cannot use it after shutting down the computer | Local network, Breezell remote, self-hosted relays and tunnels all depend on the original computer staying on with Breezell running; you cannot connect when the computer is off or Breezell is closed. In the [phone workspace](#on-phone) you can still view files and change code, but the Agent needs the computer to provide models |
| The phone workspace has no models | Update the computer to 1.4.777 or later and keep it online, check that <BzWenben jian="box.phone.models" /> is on, and sign in to the same account on both |
| A setting is missing on the phone | Host type, phone version, computer version and host capabilities differ; check for updates first |
| Unsure how to retry after deployment fails | For a new server, correct the cause and add it again; for an existing node, click <BzWenben jian="box.phone.servers.update" />. Closing the result card does not uninstall it |

For model and API key setup, see [Custom API](./custom-api). For tool approvals, notifications and Agent behavior, see the [Feature options overview](./feature-options-overview).
