---
title: 사용자 지정 API (BYOK)
description: 내가 가진 AI 키를 Breezell에 연결합니다. 공식 키, 중계 서버, ChatGPT나 Copilot 계정 로그인을 모두 쓸 수 있습니다. 그림을 보며 차근차근 따라 하세요.
---

# 사용자 지정 API (BYOK)

다른 곳에서 산 AI 서비스를 Breezell에서 쓰고 싶으신가요? 이 페이지에서 연결하는 방법을 알려 드립니다.

할 일은 세 가지뿐입니다. **키 붙여 넣기, 모델 고르기, 대화 시작하기**. 연결한 뒤의 요금은 그 서비스에서 청구합니다. Breezell 사용 한도는 쓰지 않습니다. 이 기능은 무료이며, Breezell 계정에 로그인만 하면 됩니다.

BYOK는 Bring Your Own Key의 줄임말로, "내 키를 직접 가져와서 쓴다"는 뜻입니다.

## 지금 무엇을 가지고 있나요? {#which-way}

먼저 내가 가진 것이 무엇인지 보고, 해당하는 부분으로 바로 가세요.

| 가지고 있는 것 | 예 | 볼 곳 |
| --- | --- | --- |
| 공식 웹사이트에서 만든 키 | Anthropic, OpenAI, DeepSeek, Gemini | [방법 1](#official-key) |
| 웹 주소 하나와 키 하나 | 중계 서버, 회사 게이트웨이, 직접 운영하는 서버 | [방법 2](#relay) |
| 계정만 있고 키는 없음 | ChatGPT Plus, GitHub Copilot | [방법 3](#account-sign-in) |
| 아무것도 없음 | 아직 어떤 서비스도 사지 않음 | Breezell 자체 모델을 고르면 바로 쓸 수 있습니다. 이 페이지는 읽지 않아도 됩니다 |

::: tip 다른 도구에서 이미 설정했다면 다시 입력하지 않아도 됩니다
이 컴퓨터의 Claude Code, Codex, CC Switch, Magpie에 이미 서비스를 설정해 두었나요? 그렇다면 <BzWenben jian="tab.models" /> ▸ <BzWenben jian="settings.accountPool" />을 열고 <BzWenben jian="box.accountPool.import.open" />를 누르세요. 쓸 항목에 체크하고 추가하면 끝입니다.

어떤 중계 서버 웹사이트에는 "Breezell에 추가" 같은 링크가 있습니다. 링크를 클릭하면 Breezell이 먼저 물어봅니다. 동의하면 웹 주소, 키, 모델이 한 번에 채워집니다.

중계 서버를 직접 운영한다면 [중계 서버 원클릭 연결](./relay-link)을 보고 사이트에 이 링크를 두세요.
:::

## 자주 나오는 말 여섯 가지 {#words}

뒤에서 계속 나오므로 한 번만 읽어 두세요.

| 말 | 쉬운 설명 | 생김새 |
| --- | --- | --- |
| <BzWenben jian="settings.apiKey" /> | 서비스가 발급해 주는, 비밀번호 같은 문자열입니다. 이 키를 손에 넣은 사람은 내 돈을 쓸 수 있습니다. 다른 사람에게 보내지 마세요. | `sk-ant-api03-...` |
| <BzWenben jian="settings.baseUrl" />(Base URL) | 서비스의 웹 주소입니다. Breezell은 내 메시지를 이곳으로 보냅니다. 공식 키를 쓸 때는 입력하지 않아도 됩니다. | `https://relay.example.com` |
| 모델 ID | 그 서비스에서 부르는 모델의 이름입니다. 한 글자라도 다르면 안 됩니다. | `claude-opus-5-5` |
| <BzWenben jian="settings.sectionProtocol" /> | 서비스가 알아듣는 형식으로, 언어와 비슷합니다. 잘못 고르면 상대가 알아듣지 못해 요청이 실패합니다. 공식 키를 쓸 때는 고르지 않아도 됩니다. | OpenAI, Anthropic |
| 중계 서버 | 내 요청을 Anthropic, OpenAI 같은 회사에 대신 전달해 주는 외부 서비스입니다. | 보통 웹 주소 하나와 키 하나를 받습니다 |
| 토큰 | 모델이 글의 길이를 세는 단위입니다. 요금도 이 단위로 계산합니다. | 200K는 20만, 1M은 100만 |

## 먼저 설정 페이지 열기 {#open-settings}

세 가지 방법 모두 여기에서 시작합니다.

**1. 제목 표시줄 왼쪽의 Box를 클릭합니다.**

<BzJietu ming="win-box" />

**2. 위쪽의 <BzWenben jian="tab.models" />(그림의 1)을 클릭한 다음, 왼쪽의 <BzWenben jian="box.models.nav.providers" />(그림의 2)를 클릭합니다.**

<BzJietu ming="step2-models" />

이 페이지에는 탭이 네 개 있고, 탭마다 쓰는 방법이 다릅니다.

| 탭 | 무엇에 쓰나 |
| --- | --- |
| <BzWenben jian="box.models.group.breezell" /> | Breezell 자체 모델입니다. 설정할 것이 없습니다. |
| <BzWenben jian="box.models.group.signin" /> | [방법 3](#account-sign-in): 계정으로 로그인합니다. |
| <BzWenben jian="box.models.group.api" /> | [방법 1](#official-key): 공식 키를 씁니다. |
| <BzWenben jian="box.models.group.compat" /> | [방법 2](#relay): 중계 서버를 씁니다. 이름에 OpenAI가 있지만 Claude, Gemini, DeepSeek 같은 모델도 여기에서 연결합니다. |

페이지에 <BzWenben jian="box.models.gate.signIn" />라고 나오면, 먼저 로그인한 뒤 계속하세요.

::: details Box를 못 찾거나 왼쪽에 글자가 안 보이나요?
- 오른쪽 위의 톱니바퀴를 클릭하고 **Breezell Settings**를 선택해도 같은 페이지가 열립니다.
- 또는 명령 팔레트를 열고 `Breezell: Open Settings`를 실행합니다.
- 창이 좁으면 왼쪽 목록에 아이콘만 보입니다. 창을 옆으로 넓히면 글자가 나타납니다.

<BzJietu ming="win-gear" />
:::

## 방법 1: 공식 키 {#official-key}

여기서는 Anthropic(Claude)을 예로 듭니다. OpenAI, DeepSeek, Gemini 등 다른 회사도 방법은 같고, 클릭하는 카드만 다릅니다.

### 1. 서비스를 제공하는 회사 찾기

1. <BzWenben jian="box.models.group.api" />(그림의 1)를 클릭합니다.
2. 검색창에 회사 이름을 입력합니다. 예를 들면 `Anthropic`입니다(그림의 2).
3. 그 회사의 카드(그림의 3)를 클릭하면, 옆에서 그 회사의 화면이 밀려 나옵니다.

<BzJietu ming="a1-anthropic" />

### 2. 키 붙여 넣기

1. 오른쪽 위의 <BzWenben jian="box.models.editConfig" />을 클릭합니다.
2. 입력 칸에 키를 붙여 넣습니다(그림의 1).
3. 아직 키가 없나요? **Get your API Key**(그림의 2)를 클릭하면 브라우저에서 공식 웹사이트가 열립니다. 거기에서 키를 하나 만들어 복사한 뒤, 돌아와서 붙여 넣으세요.

<BzJietu ming="a2-key" />

저장 버튼은 없습니다. 붙여 넣으면 자동으로 저장되고, 이름 옆의 상태가 <BzWenben jian="box.models.configured" />으로 바뀝니다. 복사할 때 빈칸이나 따옴표가 섞여 들어가도 Breezell이 알아서 지웁니다.

어떤 회사는 요금제를 고르는 항목이 더 있습니다. 예를 들면 Zhipu AI, Moonshot AI, Qwen, OpenCode입니다. 내가 산 요금제를 고르면 됩니다.

### 3. 쓰고 싶은 모델 켜기 {#a3}

아래 목록은 이 회사의 모델입니다. 오른쪽 스위치를 켜면 그 모델이 대화의 모델 메뉴에 나타나고, 끄면 나타나지 않습니다. 처음에는 최신 모델 몇 개만 켜져 있습니다.

<BzJietu ming="a3-models" />

모델 이름 아래의 작은 글씨에는 다음 내용이 차례로 적혀 있습니다.

- **컨텍스트**: 한 번에 읽을 수 있는 글의 길이입니다. 예를 들면 1M입니다.
- **가격**: 100만 토큰당 미국 달러 가격입니다. 입력(내가 보내는 것)과 출력(모델이 답하는 것)으로 나뉩니다. 실제 요금은 그 회사의 청구서를 기준으로 합니다.
- **아이콘**: 이 모델이 할 수 있는 일입니다. <BzWenben jian="box.models.filter.vision" />, <BzWenben jian="box.models.filter.tools" />, <BzWenben jian="box.models.filter.reasoning" />, <BzWenben jian="box.models.filter.web" />이 있습니다.

원하는 모델이 목록에 없나요? <BzWenben jian="box.models.fetch" />를 클릭하면 Breezell이 그 회사에서 최신 목록을 받아 옵니다.

이제 설정이 끝났습니다. 이어서 [대화에서 사용하기](#use-claude-in-chat)를 보세요.

## 방법 2: 중계 서버, 게이트웨이, 직접 운영하는 서버 {#relay}

중계 서버 사이트에 Breezell 버튼이 있다면 클릭만 해도 자동으로 채워지므로 이 부분은 건너뛰어도 됩니다.

시작하기 전에 다음 세 가지를 준비하세요. 보통 서비스의 설명서나 키 페이지에 적혀 있습니다.

- **웹 주소**. 예: `https://relay.example.com`
- **키**. 예: `sk-...`
- **쓸 수 있는 모델**. 예: Claude, GPT, DeepSeek

### 1. 카드 추가하기

1. <BzWenben jian="box.models.group.compat" />(그림의 1)을 클릭합니다.
2. <BzWenben jian="box.models.addCompat" />(그림의 2)를 클릭하면 입력 양식이 바로 열립니다.

<BzJietu ming="b1-compat" />

추가한 서비스는 카드 한 장이 됩니다(그림의 3). 나중에 고치려면 카드를 클릭한 다음 <BzWenben jian="box.models.editConfig" />을 클릭합니다. 서비스 하나에 카드 한 장이며, 원하는 만큼 만들 수 있습니다.

### 2. 그림의 번호대로 입력하기

<BzJietu ming="b2-form" />

| 그림의 번호 | 항목 | 무엇을 입력하나 |
| --- | --- | --- |
| 1 | <BzWenben jian="settings.nickname" /> | 내가 알아볼 수 있는 이름을 붙입니다. 예를 들면 `Claude Relay`입니다. 최대 30자입니다. |
| 2 | <BzWenben jian="settings.baseUrl" /> | 서비스가 알려 준 웹 주소입니다. 앞에 `https://` 또는 `http://`가 있어야 합니다. |
| 3 | <BzWenben jian="settings.apiKey" /> | 서비스에서 받은 키입니다. |
| 4 | <BzWenben jian="settings.sectionProtocol" /> | 쓰려는 모델에 맞춰 고릅니다. 아래 표를 보세요. |
| 5 | <BzWenben jian="settings.requestUrl" /> | 입력하지 않습니다. Breezell이 실제로 접속하는 전체 주소이며, 다음 단계에서 확인할 때 씁니다. |

여기에도 저장 버튼은 없으며, 입력하면 자동으로 저장됩니다. <BzWenben jian="settings.endpointPreset" />은 그대로 두면 됩니다.

**<BzWenben jian="settings.sectionProtocol" />은 무엇을 고를까요?** 쓰려는 모델을 보고 정합니다.

| 쓰려는 모델 | 먼저 이것을 고르기 | 안 되면 바꿀 것 |
| --- | --- | --- |
| Claude | **Anthropic** | OpenAI |
| GPT | **Responses** | OpenAI |
| Gemini | **Gemini** | OpenAI |
| DeepSeek, Kimi, GLM, Qwen 및 그 밖의 모델 | **OpenAI** | 서비스 설명서에 적힌 것 |

그래도 잘 모르겠다면 **OpenAI**를 고르세요. 이 형식을 지원하는 서비스가 가장 많습니다.

::: tip 같은 서비스에서 Claude와 GPT를 함께 쓰고 싶다면?
카드를 두 장 추가하세요. 웹 주소와 키는 똑같이 입력하고, <BzWenben jian="settings.sectionProtocol" />만 각각 맞게 고릅니다.
:::

### 3. 접속 주소 확인하기

그림의 5를 보세요. 서비스 설명서에 적힌 주소와 같아야 합니다. 웹 주소 끝에 `/v1`은 있어도 되고 없어도 됩니다. Breezell이 알아서 맞게 이어 붙입니다.

| 내가 입력한 웹 주소 | 접속 주소(Anthropic을 고른 경우) |
| --- | --- |
| `https://relay.example.com` | `https://relay.example.com/v1/messages` |
| `https://relay.example.com/v1` | `https://relay.example.com/v1/messages` |
| `https://relay.example.com/claude` | `https://relay.example.com/claude/v1/messages` |

**OpenAI**를 고른 경우도 원리는 같고, 끝부분만 `/v1/chat/completions`가 됩니다.

설명서와 다르면, 같아질 때까지 <BzWenben jian="settings.baseUrl" />을 고치세요.

### 4. 모델 추가하기

새 카드에는 아직 모델이 없으므로 직접 추가해야 합니다.

1. <BzWenben jian="box.models.fetch" />(그림의 1)를 클릭합니다. Breezell이 서비스에 어떤 모델이 있는지 물어봅니다.
2. 쓸 모델에 체크합니다.
3. <BzWenben jian="box.models.addSelected" />(그림의 2)를 클릭합니다.

<BzJietu ming="b5-fetch" />

어떤 서비스는 모델 목록을 알려 주지 않습니다. 이때는 왼쪽 검색창에 모델 ID를 입력하고 <BzWenben jian="box.models.add" />를 클릭합니다. ID는 서비스에 적힌 것과 완전히 같아야 합니다. `anthropic/claude-opus-5-5`처럼 앞에 회사 이름을 붙이는 서비스도 있습니다.

### 5. 잘 되는지 시험하기

<BzWenben jian="box.models.health.checkSlot" />(그림의 1)를 클릭합니다. Breezell이 이 카드의 모든 모델에 아주 짧은 요청을 하나씩 보냅니다.

<BzJietu ming="b6-check" />

- **표시가 없음**: 쓸 수 있습니다.
- **<BzWenben jian="box.models.health.ribbonFail" />**: 쓸 수 없습니다. 표시에 마우스를 올리면 이유가 보입니다. 그런 다음 [잘 안 되나요?](#not-working)와 비교해 보세요.
- **<BzWenben jian="box.models.health.ribbonTimeout" />**: 60초를 기다려도 답이 없었습니다.

서비스가 모델 목록을 알려 주지 않으면, 실제로는 쓸 수 있는 모델도 검사에서 모두 실패로 표시됩니다. 이때는 대화에서 한마디 보내 보는 것이 가장 정확합니다.

이제 설정이 끝났습니다. 이어서 [대화에서 사용하기](#use-claude-in-chat)를 보세요.

## 방법 3: 계정으로 로그인하기(키 필요 없음) {#account-sign-in}

ChatGPT Plus / Pro나 GitHub Copilot 같은 구독이 있다면, 계정에 로그인만 하면 쓸 수 있습니다. 사용한 양은 그 구독이나 계정 잔액에서 빠집니다.

### 1. 서비스 고르기

<BzWenben jian="box.models.group.signin" />(그림의 1)을 클릭한 다음, 계정을 가진 서비스의 카드를 클릭합니다.

<BzJietu ming="signin-tiles" />

### 2. 로그인하기

카드를 클릭했으면 먼저 오른쪽 위의 <BzWenben jian="box.models.editConfig" />을 클릭하고, 이어서 <BzWenben jian="box.models.group.signin" />을 클릭합니다. 그러면 다음 두 가지 중 하나가 나옵니다.

**웹페이지가 열려 로그인하는 경우(예: OpenAI Codex).** 브라우저에서 OpenAI 로그인 페이지가 열립니다. ChatGPT Plus 또는 Pro 계정으로 로그인하고 Breezell로 돌아오면 끝입니다. 무료 ChatGPT 계정으로는 Codex를 쓸 수 없습니다.

<BzJietu ming="signin-codex" />

**인증 코드를 입력하는 경우(예: GitHub Copilot).** Breezell이 GitHub 웹페이지를 열고 인증 코드를 보여 줍니다. 그 코드를 웹페이지에 입력하고 사용을 허용하면 됩니다. 브라우저가 자동으로 열리지 않으면 <BzWenben jian="box.subscription.reopen" />를 클릭하거나, 코드 아래의 웹 주소를 브라우저에 붙여 넣으세요.

<BzJietu ming="signin-copilot-code" />

로그인에 성공하면 카드에 내 계정과 사용량이 표시됩니다. 로그아웃하려면 계정 오른쪽의 아이콘을 클릭하고, 계정을 더 추가하려면 <BzWenben jian="box.accounts.add" />를 클릭합니다.

<BzJietu ming="signin-copilot-done" />

다른 서비스도 방법은 같습니다. 계정이 여러 개라면 [계정과 사용량](./accounts-and-usage)과 [계정 풀](./account-pool)을 보세요.

### 3. 쓰고 싶은 모델 켜기

[방법 1의 3단계](#a3)처럼, 모델 목록에서 스위치를 켭니다.

## 대화에서 사용하기 {#use-claude-in-chat}

### 모델 고르기

1. 제목 표시줄의 **Agents**나 **IDE**를 클릭해 대화로 돌아갑니다.
2. 입력 칸 아래의 모델 이름을 클릭해 모델 메뉴를 엽니다.
3. 내 모델을 찾아 클릭합니다.

| 사용한 방법 | 메뉴에서의 위치 |
| --- | --- |
| 방법 1: 공식 키 | 위쪽의 <BzWenben jian="box.models.group.api" /> 탭 |
| 방법 2: 중계 서버 | 맨 아래의 **OpenAI-Compatible**을 먼저 클릭한 다음, 내가 붙인 이름을 찾기 |
| 방법 3: 계정 로그인 | 위쪽의 <BzWenben jian="settings.providersTabSignIn" /> 탭 |

공식 키의 모델은 여기에 있습니다.

<BzJietu ming="chat-picker-api" />

중계 서버의 모델은 맨 아래의 **OpenAI-Compatible**을 먼저 클릭해야 합니다.

<BzJietu ming="chat-picker-compat" />

계정으로 로그인한 모델은 여기에 있습니다.

<BzJietu ming="signin-picker" />

### 첫 메시지 보내기

"안녕하세요"를 입력해 보냅니다. 답이 오면 설정이 모두 끝난 것입니다.

<BzJietu ming="chat-reply" />

### Context, Reasoning, Fast {#context-reasoning-and-fast}

메뉴의 모델에 마우스를 올리면 옆에 몇 가지 옵션이 나타납니다. **잘 모르겠으면 바꾸지 않아도 됩니다**. 대부분은 기본값이면 충분합니다.

<BzJietu ming="chat-options" />

| 옵션 | 쉬운 설명 | 언제 바꾸나 |
| --- | --- | --- |
| **Context** | 한 번에 읽을 수 있는 글의 길이입니다. Claude의 기본값은 `200K`이고 `1M`으로 바꿀 수 있습니다. | 대화가 아주 길거나 파일을 많이 읽어야 할 때 `1M`을 고릅니다. |
| **Reasoning** | 답하기 전에 먼저 생각합니다. | 더 빠른 답을 원할 때 끕니다. 항상 생각하는 모델은 끌 수 없습니다. |
| **Effort** | 얼마나 깊이 생각할지 정합니다. **Faster**에 가까울수록 빠르고, **Smarter**에 가까울수록 꼼꼼합니다. | 어려운 문제는 **Smarter** 쪽으로, 간단한 일은 **Faster** 쪽으로 옮깁니다. |
| **Fast** | 답이 더 빨라지지만 요금이 더 비쌉니다. Claude는 약 2.5배 빨라지고 요금은 2배입니다. | 급할 때. |

옵션은 모델마다 다릅니다. 보이지 않는 항목은 그 모델에 없는 기능입니다. 고른 값은 `claude-opus-5-5 200K Medium`처럼 모델 이름 뒤에 표시되며, 모델마다 따로 기억됩니다.

## 잘 안 되나요? {#not-working}

먼저 다음 세 가지를 차례로 확인하세요. 문제는 대부분 여기에 있습니다.

1. **주소가 맞나요?** <BzWenben jian="settings.requestUrl" />이 서비스 설명서에 적힌 것과 같아야 합니다.
2. **키가 맞나요?** 다시 복사해 붙여 넣으세요. 키가 만료되지 않았는지, 계정에 잔액이 남아 있는지도 확인하세요.
3. **<BzWenben jian="settings.sectionProtocol" />과 모델 ID가 맞나요?** 다른 <BzWenben jian="settings.sectionProtocol" />로 바꾼 뒤 <BzWenben jian="box.models.health.checkSlot" />를 다시 누르세요.

그래도 안 되면, 화면에 나온 메시지를 아래 표에서 찾아보세요.

| 화면에 보이는 것 | 뜻 | 해결 방법 |
| --- | --- | --- |
| <BzWenben jian="box.models.fetchNeedsEndpoint" /> | 웹 주소를 아직 입력하지 않았습니다. | <BzWenben jian="settings.baseUrl" />을 입력합니다. |
| <BzWenben jian="box.models.fetchNeedsKey" /> | 키를 아직 입력하지 않았습니다. | 키를 붙여 넣습니다. |
| <BzWenben jian="box.models.fetchAuthFailed" /> | 서비스가 이 키를 받아 주지 않습니다(401 또는 403). | 키를 다시 복사하고, 이 서비스에서 발급한 키인지 확인합니다. 요금제나 IP 주소를 제한하는 서비스도 있습니다. |
| <BzWenben jian="box.models.fetchFailed" /> … | 웹 주소가 틀렸거나, 서비스가 모델 목록을 알려 주지 않습니다. | 먼저 <BzWenben jian="settings.requestUrl" />을 확인합니다. 주소가 맞다면 모델 ID를 직접 입력합니다. |
| <BzWenben jian="box.models.fetchAlreadyHaveAll" /> | 모든 모델이 이미 추가되어 있습니다. | 할 일이 없습니다. |
| <BzWenben jian="box.models.health.errTimeout" /> | 오래 기다려도 답이 없습니다. | 웹 주소, 인터넷 연결, 프록시를 확인합니다. |
| <BzWenben jian="box.models.health.errConnect" /> | 이 웹 주소에 연결할 수 없습니다. | 주소를 잘못 입력하지 않았는지 보고, 인터넷 연결과 프록시를 확인합니다. |
| <BzWenben jian="box.models.health.errHttp" /> | 연결은 되었지만 서비스가 오류를 보냈습니다. | 대부분 <BzWenben jian="settings.sectionProtocol" />을 잘못 골랐거나 웹 주소가 틀린 경우입니다. |
| 한참 기다린 뒤에야 답이 한꺼번에 나타남 | 서비스가 답을 조금씩 보내 주지 않습니다. | [스트리밍 검사](#streaming)로 확인하거나 **Effort**를 낮춥니다. |
| 내용이 200K를 넘으면 실패함 | 서비스가 1M을 지원하지 않거나, 특별한 헤더가 필요합니다. | **Context**를 `200K`로 되돌리거나 [사용자 정의 요청 헤더](#headers)를 봅니다. |

## 고급: 필요할 때 보기 {#advanced}

보통은 위의 단계만으로 충분합니다. 아래 내용은 필요할 때 다시 와서 보세요.

### 모델 메뉴 {#model-menu}

모델마다 오른쪽에 **⋯** 버튼이 있습니다. 중계 서버 카드에서는 <BzWenben jian="box.models.useInChat" />, <BzWenben jian="box.models.pin" />, <BzWenben jian="box.models.copyName" />, <BzWenben jian="box.models.advanced" /> 열기, <BzWenben jian="box.models.remove" />를 할 수 있습니다.

<BzJietu ming="menu" />

### 가격 정하기 {#price}

Breezell이 보여 주는 값은 내장된 참고 가격이라, 내 중계 서버의 요금과 다를 수 있습니다. 모델 이름 아래의 가격을 클릭하세요(가격이 없으면 <BzWenben jian="box.models.editPrice" />이라고 나옵니다). 그리고 중계 서버의 100만 토큰당 미국 달러 가격을 입력합니다. 그 뒤로 <BzWenben jian="tab.models" /> ▸ <BzWenben jian="box.usage.tab.tokens" />의 비용은 이 가격으로 계산됩니다.

### 사용자 정의 요청 헤더와 Claude 1M {#headers}

서비스에서 헤더를 추가로 보내라고 할 때만 입력합니다. 그렇지 않으면 <BzWenben jian="settings.customHeaders" />는 `{}` 그대로 두면 됩니다.

<BzJietu ming="b4-headers" />

어떤 중계 서버는 아래 헤더를 먼저 받아야만 200K가 넘는 내용을 받아 줍니다. 그림의 **Claude 1M**을 클릭하면 자동으로 채워집니다.

```json
{
  "anthropic-beta": "context-1m-2025-08-07"
}
```

직접 입력할 때는 이름과 내용을 모두 큰따옴표 `"`로 감싸고, 마지막 줄 뒤에는 쉼표를 넣지 마세요. 입력한 뒤에는 대화의 모델 메뉴에서 **Context**도 `1M`으로 바꿔야 합니다.

### 답이 조금씩 오는지 확인하기 {#streaming}

<BzWenben jian="box.models.group.compat" /> 탭에서 <BzWenben jian="box.models.checkConnectivity" />를 클릭하면 여러 카드를 한 번에 검사할 수 있습니다. 그 안의 <BzWenben jian="box.models.health.checkStreaming" />는 다음 결과를 알려 줍니다.

| 결과 | 뜻 |
| --- | --- |
| <BzWenben jian="box.models.health.stream.streaming" /> | 답이 조금씩 나타납니다. |
| <BzWenben jian="box.models.health.stream.heldThinking" /> | 생각하는 동안에는 아무것도 보이지 않다가, 그 뒤에 나타나기 시작합니다. **Effort**를 낮추면 기다리는 시간이 줄어듭니다. |
| <BzWenben jian="box.models.health.stream.buffered" /> | 답 전체가 마지막에 한 번에 나타납니다. 이것은 서비스 쪽에서 고쳐야 합니다. |

### 모델의 고급 설정 {#model-settings}

Breezell은 널리 쓰이는 모델을 알고 있어 한도를 자동으로 채워 줍니다. 대부분은 바꿀 필요가 없습니다. 다음 세 가지 경우에만 열어 보면 됩니다.

- 중계 서버가 모델 이름을 바꾼 경우. 예: `my-claude`.
- Breezell이 이 모델을 모른다고 표시하는 경우.
- 중계 서버가 허용하는 길이가 공식보다 짧은 경우.

모델의 **⋯** 메뉴에서 <BzWenben jian="box.models.advanced" />을 엽니다. 먼저 <BzWenben jian="models.enableCustomSettings" />를 켜야 아래 설정을 바꿀 수 있습니다.

<BzJietu ming="advanced" />

이름이 바뀐 Claude 모델을 설정할 때는 다음 표를 그대로 따라 입력하세요.

| 설정 | `claude-fable-5-1` | `claude-opus-5-5` | `claude-sonnet-5-5` | `claude-haiku-5-5` |
| --- | --- | --- | --- | --- |
| 컨텍스트 길이(짧은 쪽／긴 쪽) | 200K / 1M | 200K / 1M | 200K / 1M | 200K / 1M |
| <BzWenben jian="models.outputTokenSpace" /> | 16384 | 16384 | 16384 | 16384 |
| <BzWenben jian="models.reasoningOutputReserve" /> | 64000 | 64000 | 64000 | 64000 |
| <BzWenben jian="models.canTurnOff" /> | 끔 | 끔 | 끔 | **켬** |
| <BzWenben jian="models.reasoningEffortDefault" /> | High | Medium | High | Medium |
| <BzWenben jian="models.supportsFast" /> | 끔 | **켬** | 끔 | 끔 |
| <BzWenben jian="models.systemMessage" /> | system-role | system-role | system-role | system-role |
| <BzWenben jian="models.toolFormat" /> | Anthropic Style | Anthropic Style | Anthropic Style | Anthropic Style |

이 표는 <BzWenben jian="settings.sectionProtocol" />에서 **Anthropic**을 고른 카드에 적용됩니다. **OpenAI**를 골랐다면 <BzWenben jian="models.toolFormat" />은 `OpenAI Style`로 두세요. 이 경우에는 **Fast**가 없습니다.

숫자는 `128k`나 `1m`처럼 써도 됩니다. 중계 서버가 허용하는 것보다 크게 입력하지 마세요. 그러면 요청이 실패합니다.

## 자주 묻는 질문

**공식 키와 중계 서버를 함께 쓸 수 있나요?**
네. 서로 영향을 주지 않습니다. 둘 다 모델 메뉴에 나오며, 대화마다 다른 모델을 고를 수 있습니다.

**중계 서버를 여러 개 추가할 수 있나요?**
네. 중계 서버 하나에 카드 한 장이며, 원하는 만큼 추가할 수 있습니다. 같은 중계 서버의 키가 여러 개이고 번갈아 쓰고 싶다면 [계정 풀](./account-pool)을 보세요.

**돈은 누구에게 내나요?**
나에게 키를 발급한 서비스에 냅니다. Breezell 사용 한도는 줄어들지 않습니다. 토큰을 얼마나 썼는지는 <BzWenben jian="tab.models" /> ▸ <BzWenben jian="box.usage.tab.tokens" />에서 볼 수 있습니다.

**키를 안전한 곳에 보관하고 싶다면?**
<BzWenben jian="box.tabs.box" /> 탭 왼쪽의 <BzWenben jian="box.vault.group" />를 쓰세요. 웹 주소와 키를 컴퓨터의 비밀번호 보관 기능(키체인)에 저장합니다. 나중에 카드에 자동으로 채워 넣을 수도 있습니다.
