---
title: 手机端与自建服务器
description: 从 Box 开启手机连接，使用局域网、Breezell 远程、自建服务器或自己的隧道，并了解手机操作、网页版、专属主机与故障排除。
outline: [2, 3]
---

# 手机端与自建服务器

Breezell 手机端让你在手机上操作主机里的项目。连接到电脑时，文件、终端和 Agent 仍在那台电脑上运行；手机负责查看内容、发送消息及操作。你可以添加多台电脑，分别管理各台的项目和对话。

如果你想用自己的 VPS，请先看[自建服务器](#own-server)：它会将手机连接转发到现有电脑。若希望关闭自己的电脑后仍能管理远程文件与 Git，则请看[专属主机](#dedicated-host)。这两种用途需要的设置不同。

## 手机设置在 Box 的哪里？ {#box}

电脑端的完整路径是：**Box ▸ <BzWenben jian="box.title" /> ▸ <BzWenben jian="tab.phone" />**。

1. 点击标题栏左侧的「Box」，或从命令面板运行 `Breezell: Open Settings`。
2. 在 Box 左侧展开 <BzWenben jian="box.title" />，点击 <BzWenben jian="tab.phone" />。
3. 先开启最上方的 <BzWenben jian="box.phone.allow" />。默认关闭，开启后状态应变成 <BzWenben jian="box.phone.status.on" />。

同一页面向下可找到以下设置；启用手机连接或账号提供对应服务时，卡片才会显示。

| 设置 | 用途 |
| --- | --- |
| <BzWenben jian="box.phone.addresses" /> | 局域网地址与连接二维码 |
| <BzWenben jian="box.phone.remote" /> | 通过 Breezell 远程节点连回这台电脑 |
| <BzWenben jian="box.phone.servers.title" /> | 部署及管理自己的远程中转服务器 |
| <BzWenben jian="box.phone.web" /> | 在浏览器使用手机界面，查看可打开的网址 |
| <BzWenben jian="box.phone.secrets" /> | 决定手机是否能请求显示及复制电脑上保存的密钥 |
| <BzWenben jian="box.phone.account.title" /> | 远程时数、余额、时数套餐与用量 |
| <BzWenben jian="box.phone.dedicated.title" /> | 查看及租用平台提供的专属主机 |
| <BzWenben jian="box.phone.devices" /> | 当前连接的手机、版本及断开连接按钮 |
| <BzWenben jian="box.phone.port" />、<BzWenben jian="box.phone.external" /> | 更改本地端口，或填入自己的 VPN／隧道地址 |

## 安装、登录与选择模式 {#install}

### Android App 与 iPhone 浏览器

Android 请安装 Breezell 官方提供、适用于当前电脑版本的 APK。首次安装或更新时，如果 Android 询问是否允许 Breezell 安装应用，请按系统指示授权后继续安装。

iPhone、iPad 或不方便安装 App 的设备，可以使用电脑提供的[网页版](#web)。请先在电脑开启网页版，再打开卡片列出的网址。本指南不提供尚未确认公开供应的 App Store 下载入口；网页版也不是离线 App。

手机界面目前支持 English、繁體中文、简体中文、日本語及 한국어。其他语言的读者可以先选 English；文档提供八种语言，不代表手机界面也有八种语言。

### 第一次登录

1. 第一次打开时，选择外观与语言，再按「继续」。
2. 按「使用浏览器登录」，在打开的 Breezell 网站完成登录，再返回手机 App。
3. 如果浏览器没有自动返回，可选择重新打开登录页，或改为输入网站提供的登录码。登录码是 8 个英文字母或数字，格式为 `XXXX-XXXX`，不是电脑配对 PIN；过期后重新开始登录。
4. 登录成功后按「开始使用」，选择「远程设备模式」，再按「继续」。勾选「记住我的选择」可以跳过下次的模式选择。

另一个「GitHub 模式」可用自己的 GitHub token 浏览及修改仓库，并操作 GitHub Actions。它不会连接到你的电脑，也不提供电脑终端或本地 Agent。接下来的电脑连接教程请选择「远程设备模式」。

### 更新 Android App

连接后，从手机侧栏打开「电脑设置 ▸ 版本更新」，在「这台手机」检查更新，按提示下载 APK 并完成 Android 安装程序。如果新手机版要求更新电脑，请先更新电脑。原生权限被拒绝时可到系统设置调整。

不同签名的测试版与正式版不能直接覆盖安装；不要为了重试下载就先卸载，卸载会清除手机登录与设置。正式可用版本及安装文件以当前官方提供的内容为准。

## 第一次连接：先在同一个网络测试连通 {#first-connection}

### 准备电脑与手机

- 电脑保持 Breezell 运行中，登录你的 Breezell 账号，并开启 <BzWenben jian="box.phone.allow" />。
- 手机使用 Breezell 手机 App，或使用下方介绍的[网页版](#web)。两端登录同一个 Breezell 账号，账号套餐须开放手机端功能。
- 初次设置时，让手机与电脑在同一个局域网。电脑可以接网线，手机连接到同一台路由器的 Wi-Fi。
- 如果 Windows 询问是否允许 Breezell 使用网络，请允许专用网络。访客 Wi-Fi 的设备隔离可能阻止手机连接到电脑。

### 扫码或输入地址

1. 在电脑的 <BzWenben jian="box.phone.addresses" /> 查看地址，例如 `192.168.1.20:7421`。
2. 在手机的电脑列表添加电脑，选择扫描二维码，或手动输入画面上的地址。
3. 选择这台电脑并登录同一账号，连接成功后进入它的项目。
4. 回到电脑的 <BzWenben jian="box.phone.devices" />，确认手机显示为 <BzWenben jian="box.phone.signedIn" />。

`7421` 是电脑手机连接的默认端口。如果你在 Box 改过它，请使用新的地址；`localhost` 或 `127.0.0.1` 在手机上代表手机本身，不能用来指向你的电脑。

::: tip 局域网也需要账号登录
局域网连接让项目操作直接到达电脑，但登录仍需 Breezell 的账号服务。局域网传输本身没有加密，请在可信任的网络上使用。
:::

## 不在同一个 Wi-Fi 时，选哪种方式？ {#connection-options}

| 方式 | 适合情况 | 原电脑须保持运行 | 费用与条件 |
| --- | --- | --- | --- |
| 局域网 | 手机与电脑在同一网络 | 是 | 不消耗 Breezell 远程时数 |
| Breezell 远程 | 想直接从外面连回电脑 | 是 | 取决于账号当前资格、价格与远程时数 |
| 自己的服务器 | 已有 Linux VPS，想自行管理中转节点 | 是 | 不消耗 Breezell 远程时数；VPS 费用另计 |
| 自己的 VPN／隧道 | 已有 Tailscale、frp 或 HTTPS 隧道 | 是 | 取决于你使用的网络服务；不消耗 Breezell 远程时数 |
| 专属主机 | 希望不依赖自己的电脑管理文件与 Git | 否 | 按画面所列租期收费；不提供 Agent 对话 |

### 使用 Breezell 远程 {#breezell-remote}

1. 在电脑同一个手机设置页开启 <BzWenben jian="box.phone.remote" />。
2. 等待画面显示已连接到远程节点。如果被拒绝，先看账号资格及拒绝原因，修正后关闭再开启即可重试。
3. 手机登录同一账号，在电脑列表选择这台电脑及 Breezell 远程线路。

在 <BzWenben jian="box.phone.account.title" /> 查看当前计价方式、剩余时数与余额；<BzWenben jian="box.phone.account.packs" /> 可购买画面提供的时数套餐，<BzWenben jian="box.phone.account.detail" /> 可查看用量与计费记录。

需要计费的远程连接按正在连接的手机数累计：两台手机同时连接会以两倍速度使用时数。电脑只是在线、没有手机连接时不计时。网页版经 Breezell 远程连接也使用同一份远程时数。实际价格、有效期与套餐资格以账号画面为准。

## 用自己的 VPS 搭建中转服务器 {#own-server}

### 它会创建什么？

<BzWenben jian="box.phone.servers.title" /> 会通过 SSH 在你自己的 Linux 服务器上部署远程桥接端，让外面的手机连回这台电脑。项目、模型调用与终端仍在电脑运行；部署好 VPS 后，原电脑仍须保持开机、Breezell 运行中，并允许手机连接。

目前这个表单没有把自有 VPS 安装成独立 Agent 主机的选项。它也不是完全离线的账号系统：登录、服务器绑定、线路选择与连接授权仍使用 Breezell 服务。

### 部署前准备

- 一台可 SSH 登录的 Linux 服务器，架构为 x64 或 arm64。
- 服务器地址、SSH 端口与可用的密码或私钥。
- 若要自动安装系统服务及调整系统防火墙，建议使用 `root` 或具备免密 `sudo` 的账号。只有 SSH 登录密码不代表具备 sudo 权限。
- 服务器需要能下载程序并连回 Breezell。无法直接下载时，部署程序会尝试由电脑下载后上传。
- 在云安全组及防火墙开放画面指示的流量端口。自动调整系统防火墙不会替你修改云安全组。
- 如使用域名，先将 DNS 指向该服务器，并准备可从外网连接的 TCP 443，用于加密连接与证书验证。

不需要事先手动安装 Node：部署程序会准备所需的运行环境。没有可用的系统服务权限时，可能改用后台进程；请留意部署结果是否提示重启后需要重新启动。

### 填写添加服务器表单 {#server-form}

在 **Box ▸ <BzWenben jian="box.title" /> ▸ <BzWenben jian="tab.phone" /> ▸ <BzWenben jian="box.phone.servers.title" />** 点击 <BzWenben jian="box.phone.servers.add" />。

| 字段 | 填写方式 |
| --- | --- |
| <BzWenben jian="box.phone.servers.host" /> | 主机名或 IP，例如 `server.example.com`；不要填网站路径或完整 `https://` 网址 |
| <BzWenben jian="box.phone.servers.sshPort" /> | 默认 `22`；填服务器实际的 SSH 端口 |
| <BzWenben jian="box.phone.servers.username" /> | 默认 `root`；也可填其他具有所需权限的 Linux 账号 |
| <BzWenben jian="box.phone.servers.auth" /> | 选择密码或私钥 |
| <BzWenben jian="box.phone.servers.password" /> | 密码方式的 SSH 登录密码 |
| <BzWenben jian="box.phone.servers.privateKey" /> | 粘贴完整 PEM 或 OpenSSH 私钥；不是 `.pub` 公钥，也不是文件路径 |
| <BzWenben jian="box.phone.servers.passphrase" /> | 私钥本身有加密时才填 |
| <BzWenben jian="box.phone.servers.name" /> | 选填，用于在列表中识别这台服务器 |
| <BzWenben jian="box.phone.servers.domain" /> | 选填，例如 `relay.example.com`，只填域名 |
| <BzWenben jian="box.phone.servers.remember" /> | 默认开启；关闭后，之后更新、改域名或卸载时需要重新输入登录信息 |

::: tip 三种端口不要混用
SSH 通常是 `22`；电脑等待手机连接默认是 `7421`；VPS 上的中转节点会从 `9100` 起自动寻找空闲端口。请按部署结果开放实际使用的端口，不要把 `7421` 填成 SSH 端口。
:::

### 部署、确认与从手机连接 {#server-connect}

1. 填妥后按 <BzWenben jian="box.phone.servers.deploy" />，保持电脑与网络连接。
2. 查看部署卡片：程序会 SSH 登录、检查已有安装、选择端口、绑定账号、下载并启动服务，最后检查连通性与首次上报。
3. 若提示端口、DNS 或上报有问题，请按画面列出的地址及端口修正。不要只看到进程已启动，就认定外面的手机一定能连接。
4. 完成后确认 <BzWenben jian="box.phone.servers.use" /> 已开启，服务器状态允许手机通过它连接。
5. 手机登录同一账号，在电脑列表选原本那台电脑，再选「自己的服务器」线路。

中转服务器是原电脑的连接线路。请从账号的电脑列表选择，不要把 `server.example.com:9100` 当作普通电脑直连地址输入。

同时有自建与 Breezell 远程线路时，手机会让你选择，并记住选择。选定线路失效时会要求你改选，不会悄悄切到另一台电脑或开始使用需计费的官方远程。

手机连接到具有服务器管理能力的桌面电脑后，也可从「电脑设置 ▸ 手机端 ▸ 自己的服务器」打开相同表单。实际执行 SSH 部署的是那台电脑，因此它仍须在线。手机没有另外修改 Breezell 账号登录服务器的通用「Server URL」字段；自建中转地址也不是登录服务地址。

### 已有安装与后续维护 {#server-maintenance}

| 操作或情况 | 结果 |
| --- | --- |
| 当前账号已有正常运行的节点 | 复用现有安装；若要更改域名，部署后另外操作域名设置 |
| 其他账号已有自有节点 | 可读取已有配置时加入共享；没有权限读取时会停止，请改用有权限的 SSH 账号 |
| 发现官方远程节点 | 先询问接管或卸载后改装；改装会移除旧服务，请确认对原用户的影响 |
| <BzWenben jian="box.phone.servers.pause" />／<BzWenben jian="box.phone.servers.resume" /> | 暂停或恢复此账号使用，不卸载 |
| <BzWenben jian="box.phone.servers.update" /> | 更新并重启节点服务，也可在排除故障后重试修复 |
| <BzWenben jian="box.phone.servers.setDomain" /> | 修改域名并重新启动服务；证书尚未就绪时，请看实际连接状态 |
| <BzWenben jian="box.phone.servers.rename" /> | 只更改账号列表中的显示名称 |
| <BzWenben jian="box.phone.servers.remove" /> | 移除账号绑定；确认画面的 <BzWenben jian="box.phone.servers.uninstall" /> 默认开启，请先确认是否也要删除远程服务 |

节点由多个账号共享时，移除只解除自己的绑定，不能顺便替其他人卸载。更新与改域名则可能影响共享节点上的其他连接。添加多台后，可在 <BzWenben jian="box.phone.servers.strategy" /> 选择延迟较低、连接数较少或按列表顺序的调度方式。

## 使用自己的 VPN 或 HTTPS 隧道 {#tunnel}

如果已经有 VPN 或内网穿透，不一定需要另外部署中转节点。

1. 让 VPN／隧道连接到运行 Breezell 的电脑，目标是 Box 显示的手机端口，默认 `7421`。
2. 回到 **Box ▸ <BzWenben jian="tab.phone" /> ▸ <BzWenben jian="box.phone.external" />**，填入手机能访问的地址。
3. 按 <BzWenben jian="box.phone.apply" />，再扫描更新后的二维码，或在手机手动添加该地址。

| 网络方式 | 对外地址示例 |
| --- | --- |
| Tailscale 等 VPN | `100.88.1.2:7421` |
| frp 或 TCP 隧道 | `frp.example.com:6000` |
| HTTPS 隧道 | `https://phone.example.com` |

隧道需要支持 WebSocket，并把网页和连接流量转发到同一个手机端口。填入根地址即可，不要另外附加 `/host` 或其他路径。二维码会包含局域网与对外地址，让手机在家先尝试局域网，在外则使用对外地址。

`host:port` 本身不提供加密；使用 VPN 时由 VPN 保护连接。HTTPS 地址使用加密传输。这些连接不消耗 Breezell 远程时数，但你的 VPN／隧道服务可能另行收费。留空并应用即可移除对外地址。

## 不想让自己的电脑一直开着：专属主机 {#dedicated-host}

<BzWenben jian="box.phone.dedicated.title" /> 是平台提供、按租期收费的独立服务器。它可以自行提供项目、文件、Git、GitHub 登录、终端与设置备份；连接到它时，原本的电脑不必保持运行。

**目前专属主机不提供 Agent 或对话功能。** 如果要从手机继续原电脑上的 AI 对话，请使用前面的电脑连接方式。

1. 在电脑的 **Box ▸ <BzWenben jian="box.title" /> ▸ <BzWenben jian="tab.phone" />** 找到 <BzWenben jian="box.phone.dedicated.title" />。
2. 查看当前可购主机的地区、系统、CPU、内存、硬盘及价格，选择画面提供的月、季或年租期。
3. 再次确认购买及扣款，等待设置完成。
4. 手机登录同一账号，在电脑列表选择新主机。
5. 日后回到主机卡片选择租期并确认续费；目前没有自动续费开关。

没有可购主机、也没有已购主机时，这张卡片可能不显示。价格与供应情况以画面为准。若显示设置失败，请联系 Breezell 客服，不要假定系统已自动退款。

到期后会停止连接，并保留 7 天供续费；超过保留期会收回主机并清除项目、状态与 GitHub 登录等数据。请在画面显示的期限前续费，或先把需要的数据保存到其他位置。

## 在浏览器使用网页版 {#web}

1. 在电脑开启 <BzWenben jian="box.phone.allow" /> 后，再开启 <BzWenben jian="box.phone.web" />。
2. 等待下载及启动完成。网页版由这台电脑下载并运行，不需要另外安装 Docker。
3. 使用卡片列出的网址，在手机、平板或另一台电脑的浏览器打开。局域网网址可能像 `http://192.168.1.20:7421/`。
4. 若要从外网打开，使用卡片显示的远程／自有服务器网址，或把自己的 HTTPS 隧道指向相同端口。
5. 需要检查新版本时按 <BzWenben jian="box.phone.web.check" />；网址旁的 <BzWenben jian="box.phone.web.open" /> 可在当前电脑打开页面。

网页版仍需要原电脑运行。从 HTTPS 页面连接时，也需要可用的加密服务器线路；浏览器不能让安全页面改为连接未加密的 WebSocket。证书尚未完成时，请看卡片的具体原因，例如 DNS、443 被占用或外网无法连接。

## 手机上可以做什么？ {#using-phone}

| 工作 | 操作与运行位置 |
| --- | --- |
| 管理项目 | 选择连接主机上的项目，浏览及打开主机文件夹；切换电脑后内容按主机分开 |
| 对话与 Agent | 连接到桌面 Breezell 时使用它的模型、模式与工具；工作在电脑运行，专属主机不提供此功能 |
| 文件与代码 | 浏览主机文件、打开代码及支持的预览；修改的是主机上的文件 |
| Git | 查看变更、diff，以及主机可用的 Git 操作；Git 登录与仓库都属于该主机 |
| 终端 | 打开并操作主机的终端，命令在主机运行 |
| 电脑设置 | 在手机侧栏打开「电脑设置」，修改所连主机提供的 Box 设置；可用选项会根据主机能力与版本调整 |
| 插件与预览 | 使用手机支持的插件及查看器；例如安装手机版 PDF 阅读器后打开 PDF |

### 选项目、对话与模型

连接后先选项目。侧栏可切换已有项目，也可按「打开文件夹」，在主机上找到文件夹后确认打开。第一次连接这台主机会要求选择项目；之后会恢复该主机先前记住且仍存在的项目与对话。

在「对话」创建新对话，或打开已有对话继续。输入框的模式及模型入口使用电脑提供的选项，支持的参数与插件模式也取决于电脑版本。Agent 要求批准工具或回答问题时，可直接在手机的卡片操作；需要停止时使用对话的停止按钮。

回形针可添加照片、拍照或文件，也可提及项目文件。选取附件后会先上传到电脑，完成后才能发送消息；目前每条消息最多 10 个附件，单个文件上限 20 MiB。

### 编辑文件、Git 与终端

在文件页浏览或搜索，长按文件可显示新建、重命名、删除、复制路径或加入对话等操作。打开代码后按「编辑」，修改后按「完成」保存，或按「还原」放弃草稿。文件若已被电脑改过，请重新打开最新版本再编辑，不要强行覆盖；非 UTF-8 文件不能直接编辑。

在 Git 页查看变更与 diff，再使用主机提供的提交、推送、历史记录及分支操作。手机使用的是那台主机的 Git 环境与登录状态，不会自动把仓库搬到手机。

侧栏「终端机」可以添加标签页、选择可用的 shell，输入命令后按「运行」。离开终端页时命令仍可继续，但该手机连接结束时，手机创建的终端也会关闭。它适合运行命令及查看输出，不应当成完整的远程桌面 TTY。

### 分清楚电脑设置与这台手机

「电脑设置」修改所连电脑的 Box，例如模型、功能选项、记忆与手机连接。「这台手机」则管理手机自己的外观、语言、通知、连接、权限与插件，设置保存在手机。

「这台手机 ▸ 插件」可查看已安装与市场中的手机插件；手机插件负责手机的外观及文件显示，与电脑插件分开。电脑的超级记忆则从「电脑设置」进入，可按提供的能力搜索、查看或编辑记忆。主机有提供时，侧栏也可打开电脑浏览器，操作在电脑上运行。

侧栏「电脑」可切换、扫码或添加电脑地址。多台电脑可同时保留在列表中；添加电脑不会覆盖原本的电脑。连接与重新连接会针对你选定的主机，离线时请自行改选其他主机。

### 通知、后台连接与权限

在「这台手机 ▸ 通知」设置 Agent 完成通知及提示音，两项默认开启。Android 的「这台手机 ▸ 连接 ▸ 背景保持连接」默认「连接期间一直保持」，另可选择「Agent 工作时」或「不保持」；启用时会有常驻通知。

在「这台手机 ▸ 权限中心」检查通知、相机，以及 Android 的后台运行权限。扫码需要相机；选照片与文件使用系统选择器，只访问你选取的内容。权限已被拒绝时，请按画面前往系统设置。

完成通知依赖仍在接收主机事件，不能保证手机离线、App 被强制关闭或电脑关机时仍收到通知。iPhone 与浏览器也没有 Android 相同的后台保活服务。

关闭手机屏幕、切到其他 App、切换网络或电脑睡眠，都可能让连接中断。重新打开手机后先确认所选主机与连接状态；手机断线不代表主机上的 Agent 已经停止。

## 常用设置与停止连接 {#settings}

| 设置 | 默认值 | 说明 |
| --- | --- | --- |
| <BzWenben jian="box.phone.allow" /> | 关闭 | 电脑是否启动手机连接服务 |
| <BzWenben jian="box.phone.remote" /> | 关闭 | 是否通过 Breezell 官方远程等待手机连接 |
| <BzWenben jian="box.phone.web" /> | 关闭 | 是否在同一端口提供网页版 |
| <BzWenben jian="box.phone.port" /> | `7421` | 可改为 `1024–65535` 的整数，按 <BzWenben jian="box.phone.apply" /> 保存 |
| <BzWenben jian="box.phone.external" /> | 空白 | 自己的 VPN／隧道地址，不是模型 API 地址 |
| <BzWenben jian="box.phone.secrets" /> | 关闭 | 开启后手机可逐次请求显示或复制电脑保存的密钥；每次传送电脑都会通知 |

在 <BzWenben jian="box.phone.devices" /> 可查看手机登录状态、版本，并按 <BzWenben jian="box.phone.disconnect" /> 断开指定设备。

关闭 <BzWenben jian="box.phone.allow" /> 会停止手机连接服务，也会立即停止手机在这台电脑启动的终端与为手机打开的窗口。不需要手机功能时可以关闭，但请先保存工作。

选择保存 SSH 登录信息时，会在电脑加密保存。自建线路的账号绑定、地址、状态与机器统计仍由 Breezell 账号服务管理；加密传输不等于端到端加密。开启 <BzWenben jian="box.phone.secrets" /> 前，也请考虑局域网连接本身没有加密。

## 故障排除 {#troubleshooting}

| 情况 | 检查方式 |
| --- | --- |
| 找不到手机端设置 | 先开启 Box，再展开 <BzWenben jian="box.title" />，寻找 <BzWenben jian="tab.phone" />；必要时更新电脑版 |
| 找不到局域网地址 | 确认电脑连接到 Wi-Fi 或网线，并查看网络接口是否正常 |
| 扫码后无法连接 | 先手动测试画面上的局域网地址，检查专用网络防火墙、访客网络隔离，以及两台设备是否真的在同一局域网 |
| 无法使用相机 | 在手机权限中心或系统设置允许相机，或改为手动输入电脑地址 |
| 登录后浏览器没有返回 | 回到 App 重新打开登录页，或输入网站提供的 8 码登录码；过期后重新开始 |
| 切到后台就断线或没有通知 | Android 检查背景保持连接、通知及后台运行权限；iPhone／浏览器的后台限制不同 |
| 端口已被使用 | 在 <BzWenben jian="box.phone.port" /> 改成空闲端口，应用后重新扫码或更新手机保存的地址 |
| 可连接但登录失败 | 确认两端是同一账号、登录服务可访问，且账号资格包含手机端 |
| 官方远程拒绝连接 | 读取拒绝原因，查看远程资格、剩余时数与余额，修正后重新开启远程开关 |
| VPS 的 SSH 连不上 | 检查主机、SSH 端口、用户、私钥／密码与安全组；不要把手机端口当 SSH 端口 |
| VPS 运行中但手机连不到 | 按部署结果开放实际节点 TCP 端口；节点有上报不代表流量端口可从外面连接 |
| 域名或加密未就绪 | 检查 DNS、外网 TCP 443、已有服务占用及部署提示，再更新节点或重新应用域名 |
| 显示 SSH 主机密钥改变 | 先确认是否重装或更换服务器，确认后重新输入登录信息 |
| 网页版没有网址 | 等待下载与证书完成；按卡片提示检查版本、DNS、443 与远程节点状态 |
| 关闭电脑后不能用 | 自建中转与隧道仍依赖原电脑；需要独立文件／Git 环境时，使用专属主机 |
| 手机看不到某项设置 | 主机类型、手机版本、电脑版本及主机提供的能力不同；先查看版本更新 |
| 部署失败后不知道怎么重试 | 新服务器修正原因后重新添加；已有节点可按 <BzWenben jian="box.phone.servers.update" />，不要把关闭结果卡片当作卸载 |

模型与 API 密钥的设置方式请参阅[自定义 API](./custom-api)；工具批准、通知及 Agent 行为则请参阅[功能选项总览](./feature-options-overview)。
