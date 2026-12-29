---
title: 屏幕操控与语音
description: 让 Breezell 的 AI 看着这台电脑的屏幕、用鼠标键盘操作程序，并用说话输入、听它朗读。包含开启方式、系统权限、接管与停止，以及限制。
---

# 屏幕操控与语音

**Computer Use** 让 Agent 看到这台电脑的屏幕，并用鼠标和键盘操作其他应用。它是实验性功能，需要你自己开启。它不会动手机；让 AI 操作手机屏幕，请看[让 AI 操控手机屏幕](./phone-guide#screen-control)。

## 开启 {#enable}

1. 打开 Box，进入 <BzWenben jian="experimental.title" />。
2. 打开 Computer Use 卡片的开关（卡片标题会写出你的系统）。
3. 在对话中使用 Agent、Entanglement 或 Myth 模式，直接说要做什么。

卡片里的选项：

| 选项 | 作用 |
| --- | --- |
| <BzWenben jian="experimental.computerUse.frame" /> | 操作时屏幕边缘亮橙色边框。不挡点击，AI 的截图里也看不到。 |
| <BzWenben jian="experimental.computerUse.yield" /> | 你用鼠标时，AI 最多等多久，见[接管与停止](#take-over)。 |
| <BzWenben jian="experimental.computerUse.nativeTool" /> | 让 Claude 模型改用 Anthropic 为它训练的电脑操作工具，每次请求多用一些 token。 |
| <BzWenben jian="experimental.computerUse.live" /> | 更快的操控方式，见[实时屏幕操控](#live)。 |

## 系统权限 {#permissions}

| 系统 | 需要做什么 |
| --- | --- |
| Windows | 卡片没有要求另外设置系统权限。 |
| macOS | <BzWenben jian="experimental.computerUse.macPermissions" /> |
| Linux | <BzWenben jian="experimental.computerUse.linuxPermissions" /> |

## 操作前的确认 {#approval}

- 桌面操作默认自动批准。想要先问你，请到 Box ▸ 功能选项 ▸ <BzWenben jian="featureOptions.toolPermissions.title" /> 关闭。
- 检测到删除操作时会询问你。
- 密码请亲自输入。

::: warning 开启前想清楚
AI 操作的是你真实的桌面和程序。重要的工作先保存，并留意它在做什么。
:::

## 实时屏幕操控 {#live}

开启 <BzWenben jian="experimental.computerUse.live" /> 后，AI 一次可以做好几个动作；游戏这类一直在动的画面也能实时跟上。它只看屏幕画面，只用普通的鼠标键盘，任何软件都适用。开启后会取代一步一步的做法，Claude 的电脑操作工具也不再使用。

实时操控时，屏幕上有一个面板，可以：

- 看它正在做哪一步。
- 在 <BzWenben jian="desktopPanel.input" /> 里打字下指示，再点 <BzWenben jian="desktopPanel.send" />。
- 点 <BzWenben jian="desktopPanel.talk" /> 用语音下指示，它操作时你也可以继续说。
- 回答它的问题，或点 <BzWenben jian="desktopPanel.open" /> 回到对话。
- <BzWenben jian="desktopPanel.fold" /> 或 <BzWenben jian="desktopPanel.close" /> 面板。

## 接管与停止 {#take-over}

你随时可以用鼠标和键盘。AI 会先等你，你用完它就自己继续。如果你连续使用超过设定的时间，桌面就完全交给你，要等你交还才继续。

- 等待时间默认为 10 秒，可以选 5、10、30 秒，最长 120 秒。设为 0 表示一碰就交给你。
- 想主动接手，点屏幕上或对话中的 <BzWenben jian="chat.control.take" />（屏幕上写**暂停并接管**）。
- 做完后点 <BzWenben jian="chat.control.return" />（屏幕上写**交还给 Breezell**）。它会重新核对窗口，保留你做的改动。
- 要整个结束，点 <BzWenben jian="chat.control.stop" />（屏幕上写**结束操作**）。

## 游戏的反作弊 {#anti-cheat}

在 Windows 上，只要检测到有带反作弊的游戏正在运行，Breezell 就不发出任何点击和按键，并在回复中说明原因。反作弊可能丢弃模拟的输入，其他程序发出的输入也可能影响你的游戏账号。请关掉游戏后再试。Breezell 不会尝试绕过它。

## 语音 {#voice}

### 用语音输入消息 {#dictation}

1. 在 Box ▸ <BzWenben jian="experimental.title" /> 开启 <BzWenben jian="experimental.voiceInput.title" />。
2. 点输入框的麦克风开始说，文字会输入到输入框。
3. 想说完停顿就发送，开启 <BzWenben jian="experimental.voiceInput.autoSend" />。你动手改过内容时，仍由你自己发送。

声音只在这台电脑上识别，除非你选择在线服务。第一次说话时会自动下载语音模型。

| 设置 | 说明 |
| --- | --- |
| <BzWenben jian="experimental.computerUse.voiceEngine" /> | <BzWenben jian="experimental.computerUse.voiceEngine.fast" />边说边出字，支持普通话、粤语、英语、日语和韩语；<BzWenben jian="experimental.computerUse.voiceEngine.wide" />支持 30 种语言，稍慢；<BzWenben jian="experimental.computerUse.voiceEngine.auto" />按你的语言选择。也可以用<BzWenben jian="experimental.computerUse.voiceEngine.online" />。 |
| <BzWenben jian="experimental.computerUse.voiceLanguage" /> | 只说一种语言时选定它，识别更准。 |
| <BzWenben jian="voice.source" /> | 麦克风、系统音频或两者。Windows 的系统音频包含所有程序的声音；用在线识别时，音频会传给该服务。 |
| <BzWenben jian="experimental.computerUse.voiceShortcut" /> | 默认 `Ctrl+Alt+M`（macOS 为 `Control+Option+M`），可以更改。 |

Windows 如果提示缺少组件，请安装 Microsoft Visual C++ 可再发行组件包（x64），再点一次麦克风。无法使用麦克风时，到系统的隐私设置里允许它。

### 对 AI 说话与朗读回复 {#replies}

实时屏幕操控开启时，在任何软件或全屏游戏里按快捷键，就是直接对 AI 说话。开启 <BzWenben jian="experimental.computerUse.voiceReplies" /> 后，你对桌面面板说话时，系统语音会把 AI 写下的话念出来；你一开口它就停下。
