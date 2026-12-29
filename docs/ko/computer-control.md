---
title: 컴퓨터 조작과 음성
description: Breezell의 AI가 이 컴퓨터의 화면을 보고 마우스와 키보드로 프로그램을 조작하게 하고, 말로 입력하며, 읽어 주는 것을 듣는 방법입니다. 켜는 방법, 시스템 권한, 넘겨받기와 중지, 제한을 다룹니다.
---

# 컴퓨터 조작과 음성

**Computer Use**는 Agent가 이 컴퓨터의 화면을 보고 마우스와 키보드로 다른 앱을 조작하게 합니다. 실험적 기능이며 직접 켜야 합니다. 휴대폰은 건드리지 않습니다. AI가 휴대폰 화면을 조작하게 하려면 [AI에게 휴대폰 화면 조작 맡기기](./phone-guide#screen-control)를 참고하세요.

## 켜기 {#enable}

1. Box를 열고 <BzWenben jian="experimental.title" />으로 들어갑니다.
2. Computer Use 카드의 스위치를 켭니다(카드 제목에 사용 중인 시스템이 적혀 있습니다).
3. 대화에서 Agent, Entanglement 또는 Myth 모드로 할 일을 바로 말합니다.

카드의 옵션:

| 옵션 | 역할 |
| --- | --- |
| <BzWenben jian="experimental.computerUse.frame" /> | 조작하는 동안 화면 가장자리에 주황색 테두리가 켜집니다. 클릭을 막지 않으며, AI의 스크린샷에도 보이지 않습니다. |
| <BzWenben jian="experimental.computerUse.yield" /> | 사용자가 마우스를 쓰면 AI가 최대 얼마나 기다리는지 정합니다. [넘겨받기와 중지](#take-over)를 참고하세요. |
| <BzWenben jian="experimental.computerUse.nativeTool" /> | Claude 모델이 Anthropic이 Claude용으로 훈련한 컴퓨터 조작 도구를 쓰게 합니다. 요청마다 토큰을 조금 더 사용합니다. |
| <BzWenben jian="experimental.computerUse.live" /> | 더 빠른 조작 방식입니다. [실시간 화면 조작](#live)을 참고하세요. |

## 시스템 권한 {#permissions}

| 시스템 | 해야 할 일 |
| --- | --- |
| Windows | 카드에서 따로 시스템 권한 설정을 요구하지 않습니다. |
| macOS | <BzWenben jian="experimental.computerUse.macPermissions" /> |
| Linux | <BzWenben jian="experimental.computerUse.linuxPermissions" /> |

## 조작 전 확인 {#approval}

- 데스크톱 조작은 기본적으로 자동 승인됩니다. 먼저 묻게 하려면 Box ▸ 기능 옵션 ▸ <BzWenben jian="featureOptions.toolPermissions.title" />에서 끄세요.
- 삭제 작업이 감지되면 묻습니다.
- 비밀번호는 직접 입력하세요.

::: warning 켜기 전에 잘 생각하세요
AI가 조작하는 것은 실제 데스크톱과 프로그램입니다. 중요한 작업은 먼저 저장하고, AI가 무엇을 하는지 지켜보세요.
:::

## 실시간 화면 조작 {#live}

<BzWenben jian="experimental.computerUse.live" />을 켜면 AI가 한 번에 여러 동작을 할 수 있으며, 게임처럼 계속 움직이는 화면도 실시간으로 따라갑니다. 화면만 보고 일반적인 마우스와 키보드만 사용하므로 어떤 소프트웨어에도 쓸 수 있습니다. 켜면 한 단계씩 진행하는 방식을 대신하며, Claude의 컴퓨터 조작 도구도 더 이상 사용하지 않습니다.

실시간 조작 중에는 화면에 패널이 있으며 다음을 할 수 있습니다.

- 지금 어떤 단계를 하는지 보기.
- <BzWenben jian="desktopPanel.input" />에 지시를 입력한 다음 <BzWenben jian="desktopPanel.send" />를 누르기.
- <BzWenben jian="desktopPanel.talk" />를 눌러 말로 지시하기. AI가 조작하는 동안에도 계속 말할 수 있습니다.
- AI의 질문에 답하거나, <BzWenben jian="desktopPanel.open" />를 눌러 대화로 돌아가기.
- 패널을 <BzWenben jian="desktopPanel.fold" />하거나 <BzWenben jian="desktopPanel.close" />하기.

## 넘겨받기와 중지 {#take-over}

언제든 마우스와 키보드를 쓸 수 있습니다. AI는 먼저 기다리며, 사용이 끝나면 스스로 계속합니다. 설정한 시간보다 오래 계속 사용하면 데스크톱은 완전히 사용자에게 넘어가며, 다시 넘겨줄 때까지 계속하지 않습니다.

- 대기 시간은 기본 10초이며, 5, 10, 30초에서 고를 수 있고 최대 120초입니다. 0으로 설정하면 손대는 즉시 넘어갑니다.
- 직접 넘겨받으려면 화면이나 대화의 <BzWenben jian="chat.control.take" />을 누르세요(화면에는 **직접 조작**이라고 쓰여 있습니다).
- 끝나면 <BzWenben jian="chat.control.return" />을 누르세요(화면에는 **Breezell에 넘기기**라고 쓰여 있습니다). 창을 다시 확인하며, 사용자가 바꾼 내용은 유지합니다.
- 완전히 끝내려면 <BzWenben jian="chat.control.stop" />를 누르세요(화면에는 **종료**라고 쓰여 있습니다).

## 게임의 안티 치트 {#anti-cheat}

Windows에서는 안티 치트가 있는 게임이 실행 중인 것을 감지하면, Breezell은 어떤 클릭이나 키 입력도 보내지 않고 답변에서 이유를 알려 줍니다. 안티 치트는 시뮬레이션한 입력을 버릴 수 있고, 다른 프로그램이 보낸 입력은 게임 계정에도 영향을 줄 수 있습니다. 게임을 종료한 뒤 다시 시도하세요. Breezell은 이를 우회하려 하지 않습니다.

## 음성 {#voice}

### 말로 메시지 입력하기 {#dictation}

1. Box ▸ <BzWenben jian="experimental.title" />에서 <BzWenben jian="experimental.voiceInput.title" />을 켭니다.
2. 입력창의 마이크를 누르고 말하면 텍스트가 입력창에 입력됩니다.
3. 말을 멈추면 바로 전송하려면 <BzWenben jian="experimental.voiceInput.autoSend" />를 켭니다. 내용을 직접 고친 경우에는 여전히 직접 보내야 합니다.

온라인 서비스를 선택하지 않는 한 음성은 이 컴퓨터에서만 인식합니다. 처음 말할 때 음성 모델을 자동으로 내려받습니다.

| 설정 | 설명 |
| --- | --- |
| <BzWenben jian="experimental.computerUse.voiceEngine" /> | <BzWenben jian="experimental.computerUse.voiceEngine.fast" />은 말하는 즉시 글자가 나오며 표준 중국어, 광둥어, 영어, 일본어, 한국어를 지원합니다. <BzWenben jian="experimental.computerUse.voiceEngine.wide" />은 30개 언어를 지원하며 조금 느립니다. <BzWenben jian="experimental.computerUse.voiceEngine.auto" />은 사용하는 언어에 따라 고릅니다. <BzWenben jian="experimental.computerUse.voiceEngine.online" />도 쓸 수 있습니다. |
| <BzWenben jian="experimental.computerUse.voiceLanguage" /> | 한 가지 언어만 말한다면 그 언어를 지정하면 인식이 더 정확합니다. |
| <BzWenben jian="voice.source" /> | 마이크, 시스템 오디오, 또는 둘 다입니다. Windows의 시스템 오디오에는 모든 프로그램의 소리가 포함되며, 온라인 인식을 쓰면 오디오가 해당 서비스로 전송됩니다. |
| <BzWenben jian="experimental.computerUse.voiceShortcut" /> | 기본값은 `Ctrl+Alt+M`(macOS는 `Control+Option+M`)이며 바꿀 수 있습니다. |

Windows에서 구성 요소가 없다고 표시되면 Microsoft Visual C++ 재배포 가능 패키지(x64)를 설치한 뒤 마이크를 다시 누르세요. 마이크를 쓸 수 없으면 시스템의 개인 정보 설정에서 허용하세요.

### AI에게 말하기와 답변 읽어 주기 {#replies}

실시간 화면 조작이 켜져 있으면, 어떤 소프트웨어나 전체 화면 게임에서든 단축키를 누르면 AI에게 바로 말할 수 있습니다. <BzWenben jian="experimental.computerUse.voiceReplies" />를 켜면 데스크톱 패널에 대고 말할 때 시스템 음성이 AI가 쓴 말을 읽어 주며, 사용자가 말을 시작하면 바로 멈춥니다.
