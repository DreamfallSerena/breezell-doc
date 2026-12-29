---
title: Screen Control and Voice
description: Let Breezell's AI watch this computer's screen and operate programs with mouse and keyboard, dictate to it and have it read aloud. Covers turning it on, system permissions, taking over and stopping, and limits.
---

# Screen Control and Voice

**Computer Use** lets the Agent see this computer's screen and operate other apps with the mouse and keyboard. It is an experimental feature that you have to turn on yourself. It does not touch a phone; to let the AI operate a phone screen, see [Let the AI operate the phone screen](./phone-guide#screen-control).

## Turn it on {#enable}

1. Open Box and go to <BzWenben jian="experimental.title" />.
2. Turn on the switch of the Computer Use card (the card title names your system).
3. In a conversation, use the Agent, Entanglement or Myth mode and just say what you want done.

The options in the card:

| Option | What it does |
| --- | --- |
| <BzWenben jian="experimental.computerUse.frame" /> | An orange frame lights up around the screen while it operates. It does not block clicks and is not visible in the AI's screenshots. |
| <BzWenben jian="experimental.computerUse.yield" /> | How long the AI waits at most while you use the mouse, see [Taking over and stopping](#take-over). |
| <BzWenben jian="experimental.computerUse.nativeTool" /> | Makes Claude models use the computer operation tool Anthropic trained them for; each request uses a few more tokens. |
| <BzWenben jian="experimental.computerUse.live" /> | A faster way of controlling, see [Live screen control](#live). |

## System permissions {#permissions}

| System | What you need to do |
| --- | --- |
| Windows | The card asks for no extra system permissions. |
| macOS | <BzWenben jian="experimental.computerUse.macPermissions" /> |
| Linux | <BzWenben jian="experimental.computerUse.linuxPermissions" /> |

## Confirmation before acting {#approval}

- Desktop actions are approved automatically by default. To be asked first, turn it off in Box ▸ Feature Options ▸ <BzWenben jian="featureOptions.toolPermissions.title" />.
- You are asked when a delete action is detected.
- Type passwords yourself.

::: warning Think before turning it on
The AI operates your real desktop and programs. Save important work first, and keep an eye on what it is doing.
:::

## Live screen control {#live}

With <BzWenben jian="experimental.computerUse.live" /> on, the AI can do several actions at once; it can also keep up in real time with screens that keep moving, such as games. It only looks at the screen image and only uses ordinary mouse and keyboard input, so it works with any software. When on, it replaces the step-by-step way, and Claude's computer operation tool is no longer used.

During live control there is a panel on the screen where you can:

- See which step it is doing.
- Type instructions into <BzWenben jian="desktopPanel.input" />, then click <BzWenben jian="desktopPanel.send" />.
- Click <BzWenben jian="desktopPanel.talk" /> to give instructions by voice; you can keep talking while it works.
- Answer its questions, or click <BzWenben jian="desktopPanel.open" /> to go back to the conversation.
- <BzWenben jian="desktopPanel.fold" /> or <BzWenben jian="desktopPanel.close" /> the panel.

## Taking over and stopping {#take-over}

You can use the mouse and keyboard at any time. The AI waits for you first and carries on by itself when you are done. If you keep using them for longer than the set time, the desktop is handed to you completely, and it waits until you hand it back.

- The waiting time is 10 seconds by default; you can choose 5, 10 or 30 seconds, up to 120 seconds. Set to 0, one touch hands the desktop to you.
- To take over yourself, click <BzWenben jian="chat.control.take" /> on the screen or in the conversation (the screen says **Take over**).
- When you are done, click <BzWenben jian="chat.control.return" /> (the screen says **Return to Breezell**). It checks the window again and keeps the changes you made.
- To end everything, click <BzWenben jian="chat.control.stop" /> (the screen says **Stop**).

## Game anti-cheat {#anti-cheat}

On Windows, whenever a game with anti-cheat is detected running, Breezell sends no clicks or key presses at all and explains why in the reply. Anti-cheat may discard simulated input, and input sent by other programs may also affect your game account. Close the game and try again. Breezell does not try to get around it.

## Voice {#voice}

### Dictate messages {#dictation}

1. Turn on <BzWenben jian="experimental.voiceInput.title" /> in Box ▸ <BzWenben jian="experimental.title" />.
2. Click the microphone in the input box and start talking; the text is typed into the input box.
3. To send when you finish speaking and pause, turn on <BzWenben jian="experimental.voiceInput.autoSend" />. When you have edited the content by hand, you still send it yourself.

Speech is recognized on this computer only, unless you choose the online service. The voice model is downloaded automatically the first time you speak.

| Setting | Description |
| --- | --- |
| <BzWenben jian="experimental.computerUse.voiceEngine" /> | <BzWenben jian="experimental.computerUse.voiceEngine.fast" /> shows text as you speak and supports Mandarin, Cantonese, English, Japanese and Korean; <BzWenben jian="experimental.computerUse.voiceEngine.wide" /> supports 30 languages and is a bit slower; <BzWenben jian="experimental.computerUse.voiceEngine.auto" /> chooses by your language. You can also use <BzWenben jian="experimental.computerUse.voiceEngine.online" />. |
| <BzWenben jian="experimental.computerUse.voiceLanguage" /> | If you speak only one language, select it for more accurate recognition. |
| <BzWenben jian="voice.source" /> | Microphone, system audio or both. System audio on Windows includes the sound of all programs; with online recognition, the audio is sent to that service. |
| <BzWenben jian="experimental.computerUse.voiceShortcut" /> | `Ctrl+Alt+M` by default (`Control+Option+M` on macOS); you can change it. |

If Windows says a component is missing, install the Microsoft Visual C++ Redistributable (x64), then click the microphone again. If the microphone cannot be used, allow it in the system's privacy settings.

### Talk to the AI and hear replies {#replies}

While live screen control is on, pressing the shortcut in any software or full-screen game talks to the AI directly. With <BzWenben jian="experimental.computerUse.voiceReplies" /> on, when you talk to the desktop panel, the system voice reads out what the AI writes; it stops as soon as you start speaking.
