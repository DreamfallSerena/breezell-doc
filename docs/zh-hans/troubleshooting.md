---
title: 问题解决
description: 为 macOS、Windows 或 Linux 选择合适的 Breezell 下载版本，并解决 macOS 上的“Breezell.app 已损坏”和“身份不明的开发者”警告；也说明回到旧版本、对话打不开、Gemini 登录与代理网络问题。
---

# 问题解决

本页汇总了常见安装、启动与使用问题的解决方法。遇到新的情况时，我们会继续补充。

::: tip 关于本页的界面示意
下载页面的图片是 breezell.com 的截图，官网为英文。macOS 对话框和终端（Terminal）窗口则是按照你在 Mac 上会看到的样子绘制的。
:::

## 选择合适的下载版本 {#download}

打开下载页面 [breezell.com/download](https://breezell.com/download)。页面顶部会推荐适合你电脑的版本；在下方选择你的平台，即可看到全部版本。

<BzJietu ming="web-download" />

| 平台 | 版本 | 适用于 |
| --- | --- | --- |
| macOS | Apple Silicon | 搭载 M1、M2、M3、M4 或更新芯片的 Mac |
| macOS | Intel | 较旧的 Intel 芯片 Mac |
| macOS | Universal | 两者通用，属于旧版构建 |
| Windows | x64 · System / ARM64 · System | 为这台电脑的所有用户安装；需要管理员权限 |
| Windows | x64 · User / ARM64 · User | 仅为你自己的用户账户安装；无需管理员权限 |
| Linux | .deb | Ubuntu、Debian 及其衍生发行版（x64、ARM64） |
| Linux | .rpm | Fedora、RHEL、CentOS 及其衍生发行版（x64、ARM64） |

要查看 Mac 使用的芯片，请打开苹果菜单 ▸ **关于本机（About This Mac）**。较早的版本列在下载页面底部的 **View past versions** 中。

## 在 macOS 上安装 Breezell {#install-macos}

1. 从下载页面下载适合你 Mac 的版本。
2. 打开下载好的磁盘映像，将 **Breezell.app** 拖入 **应用程序（Applications）**。等待复制完成。
3. 从 **访达（Finder） ▸ 应用程序** 启动 Breezell。

## 提示“Breezell.app 已损坏”或“身份不明的开发者” {#damaged}

macOS 会给从 App Store 以外下载的应用加上隔离属性。在某些 Mac 上，这会导致 macOS 拒绝打开 Breezell，并显示类似下面的警告，尽管应用本身并没有损坏：

<BzXiazai ye="jinggao" />

请点击 **取消（Cancel）**，而不是 **移到废纸篓（Move to Trash）**，然后按照下面的步骤操作一次。在下载页面选择 macOS 时，也会显示同样的步骤：

<BzJietu ming="web-download-mac" />

### 1. 打开终端 {#open-terminal}

按下 **Command（⌘）+ 空格键** 打开聚焦（Spotlight），输入 **终端**，然后按下 **Return** 键。你也可以在 **应用程序 ▸ 实用工具（Utilities） ▸ 终端** 中找到它。

### 2. 移除 Breezell 的隔离属性 {#remove-quarantine}

粘贴这条命令，然后按下 **Return** 键：

```bash
sudo xattr -rd com.apple.quarantine "/Applications/Breezell.app"
```

终端会要求输入 Mac 的管理员密码。输入密码后按下 **Return** 键；输入时字符不会显示出来。

<BzXiazai ye="zhongduan" />

没有任何输出通常表示命令执行成功。它只会移除 **Breezell.app** 的隔离属性；Gatekeeper 以及其他应用的安全检查都保持不变。

### 3. 再次打开 Breezell {#reopen}

回到 **应用程序**，启动 Breezell。

::: warning 安全提示
仅对从官方网站下载的 Breezell 执行此操作。不要为来源不可信的应用移除隔离属性。
:::

## 提示“No such file or directory” {#no-such-file}

命令在 `/Applications/Breezell.app` 找不到应用。请把 Breezell 移入 **应用程序**，并确认它的名称正好是 **Breezell.app**。如果你把它放在其他位置，请将命令中的 `/Applications/Breezell.app` 替换为它的实际路径。

## 更新后出问题，想回到旧版本 {#rollback}

1. 打开 Box 侧栏底部的 <BzWenben jian="box.updates.title" />。
2. 点 <BzWenben jian="perf.version.check" />。
3. 在“<BzWenben jian="perf.version.versions" />”中找到要用的版本，点 <BzWenben jian="perf.version.switch" />。
4. 重启 Breezell 后生效。

要回到安装程序原本的版本，点 <BzWenben jian="perf.version.revert" />。退回后如果再出现更新提示，点 <BzWenben jian="box.updates.card.later" /> 即可。也请反馈你遇到的问题。

## 对话打不开或内容不见了 {#conversations}

先更新到最新版本。新版修复了对话很多、图片很多或很大时的崩溃与一直加载中。

打不开的对话会说明是哪一种情况：

| 画面提示 | 意思 | 怎么办 |
| --- | --- | --- |
| <BzWenben jian="chat.loadFailed.title" /> | 消息还在这台电脑上，只是这次没读出来。 | 点 <BzWenben jian="chat.loadFailed.retry" />。 |
| <BzWenben jian="chat.gone.title" /> | 多半是保存前 Breezell 意外关闭，消息无法找回。改过的文件不受影响。 | 直接发消息继续，或点 <BzWenben jian="chat.gone.remove" />。 |

如果提醒你好几分钟都存不进去，先不要关闭 Breezell，把重要内容复制出来，再与我们联系。

## Gemini 的 Google 账号登录不见了 {#gemini}

用 Google 账号登录 Gemini 的两种方式已经移除。请改用 Gemini 的 API 密钥（见[自定义 API](./custom-api)）。原来用 Google 账号登录的对话，请重新选一次模型。原本就用 API 密钥的不受影响。

## 代理或网络挡住了提供商 {#network}

先诊断卡在哪一层：

1. 打开 Box ▸ <BzWenben jian="box.perf.group" /> ▸ <BzWenben jian="box.perf.network" />。
2. 点 <BzWenben jian="netDiag.run" />。它会依次检查 DNS、代理、连接、TLS 和 HTTP。诊断不带密钥，不消耗额度。
3. 需要反馈时，点 <BzWenben jian="netDiag.copy" />。

再调整那个提供商的线路：在提供商上点 <BzWenben jian="providerNetwork.title" />。

| 模式 | 走法 |
| --- | --- |
| <BzWenben jian="providerNetwork.mode.direct" /> | 不经过代理。 |
| <BzWenben jian="providerNetwork.mode.system" /> | 跟随电脑当前的代理设置。 |
| <BzWenben jian="providerNetwork.mode.global" /> | 一律走系统代理。没开系统代理时请求会报错。 |
| <BzWenben jian="providerNetwork.mode.custom" /> | 自己填写 HTTP 或 SOCKS5 代理。 |

不确定选哪个，点 <BzWenben jian="providerNetwork.autoDetect" />。自定义代理可以点 <BzWenben jian="providerNetwork.probe.test" />。聊天需要 HTTPS 隧道；只有 HTTP 能通时，改试 SOCKS5，或换支持 HTTPS 隧道的代理。

## 仍然无法解决？ {#contact}

请通过[联系页面](https://breezell.com/contact)联系我们，并附上你的操作系统、Breezell 版本以及你看到的确切提示信息。
