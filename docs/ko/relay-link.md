---
title: 중계 서버 원클릭 연결
description: 중계 서버 운영자를 위한 안내입니다. 사이트에 Breezell 버튼을 두면 사용자가 한 번만 클릭해도 주소, 키, 모델이 자동으로 채워집니다. new-api와 one-hub는 한 줄만 붙여넣으면 됩니다.
---

# 중계 서버 원클릭 연결

이 페이지는 **중계 서버를 운영하는 분**을 위한 안내입니다.

Breezell에서 중계 서버를 쓰려면 원래 사용자가 주소, 키, 모델을 직접 입력해야 하고, 잘못 입력하기 쉽습니다. 사이트에 Breezell 버튼을 두면 한 번의 클릭으로 모두 자동으로 채워집니다.

이 버튼은 그저 링크일 뿐입니다. 무료이고, 신청할 필요도, 설치할 것도 없습니다.

| 내 사이트 | 볼 곳 |
| --- | --- |
| new-api로 만든 사이트 | [한 줄 붙여넣기](#new-api) |
| one-hub로 만든 사이트 | [한 줄 붙여넣기](#one-hub) |
| 다른 패널이나 직접 만든 사이트 | [버튼 추가하기](#own-site) |

::: tip 운영자가 아니라 사용자인가요?
먼저 쓰고 있는 중계 서버 사이트에 Breezell 버튼이 있는지 찾아보세요. 없다면 [사용자 지정 API](./custom-api#relay)를 보고 직접 입력하거나, 이 페이지를 운영자에게 보내 주세요.
:::

## 사용자에게 보이는 화면 {#what-users-see}

1. 버튼을 클릭하면 브라우저가 Breezell을 열지 묻습니다. 열기를 선택합니다.
2. Breezell이 이름, 주소, 프로토콜, 키(앞뒤 일부만), 모델을 보여 주고 추가할지 묻습니다.
3. **<BzWenben jian="customApiLink.add" />**를 누르면 모델이 채팅의 모델 메뉴에 나타납니다.

사용자가 동의하기 전에는 Breezell이 아무것도 저장하지 않습니다. 이 기능은 무료이며, 사용자는 Breezell 계정에 로그인하기만 하면 됩니다.

먼저 시험해 보고 싶다면 Breezell이 설치된 컴퓨터에서 <a href="breezell://custom-api/add?name=Demo%20Relay&amp;baseUrl=https%3A%2F%2Frelay.example.com&amp;apiKey=sk-demo-0000000000&amp;protocol=anthropic&amp;models=claude-opus-5-6" target="_self">이 예시 링크</a>를 클릭해 보세요. 안에 든 내용은 가짜이므로 확인한 뒤 취소를 누르면 됩니다.

## new-api {#new-api}

아래는 1.0 버전의 화면입니다. new-api에는 한국어가 없어서 메뉴 이름은 영어로 적었습니다. 아직 0.x를 쓴다면 [이전 버전](#new-api-old)을 보세요.

### 1. 서버 주소 입력하기 {#new-api-address}

1. **System Settings ▸ Site & Branding ▸ System Information**(그림의 1)을 엽니다.
2. **Server Address**(그림의 2)에 사이트의 공개 주소를 입력합니다. 예: `https://relay.example.com`
3. **Save Changes**(그림의 3)를 클릭합니다.

<BzJietu ming="panel-address" />

::: warning 가장 자주 빠뜨리는 단계입니다
new-api를 막 설치했을 때 이 값은 `http://localhost:3000`입니다. 바꾸지 않으면 사용자에게 이 주소가 전달되고, 절대 연결되지 않습니다.
:::

### 2. 채팅 프리셋 추가하기 {#new-api-preset}

1. **System Settings ▸ Console Content ▸ Chat Presets**(그림의 1)를 엽니다.
2. **Add chat preset**(그림의 2)을 클릭하고, 열린 작은 창을 아래 설명대로 채웁니다.
3. 이 페이지로 돌아와 **Save chat settings**(그림의 3)를 클릭합니다. 누르지 않으면 적용되지 않습니다.

<BzJietu ming="panel-presets" />

작은 창에는 입력란이 두 개뿐입니다.

- **Chat Client Name**(그림의 1): `Breezell`을 입력합니다.
- **URL**(그림의 2): 아래 한 줄을 붙여넣고 **Add**(그림의 3)를 클릭합니다.

```text:no-line-numbers
breezell://custom-api/add?name=My%20Relay&baseUrl={address}&apiKey={key}&autoModels=1
```

<BzJietu ming="panel-add" />

이 줄에서 바꿀 곳은 하나뿐입니다. `My%20Relay`를 사이트 이름으로 바꾸세요. 한글을 그대로 써도 되고, 띄어쓰기는 `%20`으로 씁니다.

`{address}`와 `{key}`는 그대로 두세요. new-api가 사이트 주소와 사용자 자신의 키로 자동으로 바꿉니다.

### 3. 사용자에게 클릭할 곳 알려 주기 {#new-api-users}

**API Keys** 페이지에서 키 오른쪽의 **⋯**(그림의 1)을 클릭하고 **Chat**(그림의 2) ▸ **Breezell**(그림의 3)을 선택합니다. 왼쪽 메뉴의 **Chat**에도 있습니다.

<BzJietu ming="panel-key" />

### Claude와 GPT를 고유 형식으로 쓰기(선택) {#native}

위의 한 줄은 OpenAI 형식이며 모든 모델에 쓸 수 있습니다. 사이트가 Claude와 GPT의 고유 형식도 지원한다면 채팅 프리셋을 두 개 더 추가할 수 있습니다.

Claude용:

```text:no-line-numbers
breezell://custom-api/add?name=My%20Relay%20Claude&baseUrl={address}&apiKey={key}&protocol=anthropic&models=claude-opus-5-6,claude-sonnet-5-6
```

GPT용:

```text:no-line-numbers
breezell://custom-api/add?name=My%20Relay%20GPT&baseUrl={address}&apiKey={key}&protocol=openai-responses&models=gpt-6-astra
```

`models=` 뒤는 사이트에 있는 모델 이름으로 바꾸고 쉼표로 구분합니다. 사이트에 적힌 이름과 한 글자도 다르면 안 됩니다.

### 이전 버전(0.x) {#new-api-old}

붙여넣는 한 줄은 같고 메뉴 이름만 다릅니다.

1. **System**을 열고 **System** 탭의 **Server Address**에 사이트의 공개 주소를 입력한 뒤 **Update Server Address**를 클릭합니다.
2. **Chat** 탭으로 가서 **Add chat configuration**을 클릭합니다.
3. **Chat Application Name**에 `Breezell`을 입력하고 **URL Link**에 위의 한 줄을 붙여넣습니다. **OK**를 클릭한 다음 **Save chat settings**를 클릭합니다.

사용자는 **Token Management**에서 **Chat** 옆의 화살표를 클릭하고 **Breezell**을 선택합니다.

## one-hub {#one-hub}

1. **Setting ▸ System Settings**를 열고 **Server Address**에 사이트의 공개 주소를 `https://`부터 입력한 뒤 **Update Server Address**를 클릭합니다. 여기도 기본값이 `http://localhost:3000`이므로 반드시 바꿔야 합니다.
2. **Setting ▸ Operation Settings**를 열고 **Chat Link Settings**를 찾아 **新增**(추가)을 클릭합니다.
3. **名称**(이름)에 `Breezell`, **链接**(링크)에 아래 한 줄을 넣고 **是否显示在playground**(playground에 표시)의 체크를 해제합니다.
4. 그 줄의 오른쪽 끝에 있는 저장 아이콘을 클릭한 다음 **Save Chat Link Settings**를 클릭합니다.

```text:no-line-numbers
breezell://custom-api/add?name=My%20Relay&baseUrl={server}&apiKey={key}&autoModels=1
```

사용자는 **Token** 페이지에서 **Chat** 옆의 화살표를 클릭하고 **Breezell**을 선택합니다.

::: warning 주의할 점 두 가지
- one-hub는 `{server}`를, new-api는 `{address}`를 씁니다. 서로 바꿔 쓰지 마세요.
- 직접 링크를 추가하면 one-hub에 기본으로 들어 있던 링크 네 개는 더 이상 보이지 않습니다. 남기고 싶다면 함께 추가하세요.
:::

## 다른 패널이나 직접 만든 사이트 {#own-site}

다른 패널 중에도 채팅 링크를 직접 추가할 수 있고 주소와 키를 넣어 주는 것이 있습니다. 이때는 new-api용 한 줄을 쓰되 `{address}`와 `{key}`를 그 패널의 표기로 바꾸세요.

직접 만든 사이트라면 사용자의 키 옆에 버튼을 둡니다.

```html
<button id="add-to-breezell">Breezell에 추가</button>
```

```js
document.getElementById("add-to-breezell").onclick = () => {
  const query = new URLSearchParams({
    name: "My Relay",
    baseUrl: "https://relay.example.com",
    apiKey: userKey, // 이 사용자의 키
    autoModels: "1",
  });
  location.href = `breezell://custom-api/add?${query}`;
};
```

띄어쓰기, 한글, 특수 문자는 `URLSearchParams`가 알아서 처리합니다. 이것을 쓰지 않고 링크를 직접 만든다면 각 값을 먼저 URL 인코딩하세요.

## 링크에 넣을 수 있는 항목 {#fields}

| 항목 | 넣을 내용 |
| --- | --- |
| `baseUrl` | **필수.** API 주소. `https://` 또는 `http://`로 시작해야 합니다. 끝에 `/v1`이 있어도 되고 없어도 됩니다. |
| `apiKey` | **필수.** 사용자의 키. |
| `name` | **권장.** Breezell에 표시할 이름. 최대 60자입니다. 없으면 주소의 도메인이 표시됩니다. |
| `protocol` | **선택.** API 형식: `openai`(기본값), `openai-responses`, `anthropic`, `gemini`. |
| `models` | **선택.** 추가할 모델 이름. 쉼표로 구분합니다. |
| `autoModels` | **선택.** `1`로 하면 모델 목록을 읽어 모든 모델을 추가합니다. |

`autoModels`와 `models` 중 무엇을 쓸까요?

- **`autoModels=1`이 가장 간단합니다.** 추가할 때 사용자의 키로 `/v1/models`를 한 번 읽고, 그 키로 쓸 수 있는 모델을 모두 추가합니다.
- **`models=`는 적은 모델만 추가합니다.** 사이트가 `/v1/models`를 제공하지 않거나 몇 개의 모델만 추천하고 싶을 때 쓰세요.

둘 다 없으면 주소와 키만 추가되고 모델은 사용자가 직접 추가해야 합니다. 나중에 새 모델을 내놓으면 사용자가 카드에서 <BzWenben jian="box.models.fetch" />를 클릭해 추가할 수 있습니다.

## 알아 두세요 {#notes}

- **링크에는 키가 들어 있습니다.** 로그인한 사용자 본인의 페이지에서만 만드세요. 공지, 단체방, 공개 페이지에는 올리지 마세요.
- **주소는 `https://`를 쓰세요.** `http://`를 쓰면 전송 중에 키가 노출될 수 있다고 Breezell이 사용자에게 알립니다.
- **한 번 클릭할 때마다 카드가 한 장 추가됩니다.** 사용자의 기존 설정은 바뀌지 않습니다. 다시 클릭하면 한 장이 더 생기니 필요 없는 것은 삭제하면 됩니다.
- **컴퓨터에서만 됩니다.** Windows, macOS, Linux에서 모두 쓸 수 있습니다. 모바일 앱은 지원하지 않습니다.

## 잘 안 되나요? {#not-working}

| 보이는 상황 | 해결 방법 |
| --- | --- |
| 클릭해도 반응이 없음 | 컴퓨터에 Breezell 1.4.750 이상을 설치하고 한 번 열어 두어야 합니다. 브라우저가 열지 물으면 허용하세요. |
| <BzWenben jian="customApiLink.address" />가 `localhost`로 나옴 | 패널의 서버 주소를 아직 바꾸지 않았습니다. [new-api 1단계](#new-api-address)를 보세요. |
| "<BzWenben jian="customApiLink.problem.baseUrl" />"라고 나옴 | 서버 주소가 비어 있거나, `https://`가 빠졌거나, 다른 패널용 줄을 붙여넣었습니다. new-api는 `{address}`, one-hub는 `{server}`입니다. |
| "<BzWenben jian="customApiLink.problem.apiKey" />"라고 나옴 | 링크에 키가 없습니다. 사용자가 먼저 사이트에서 키를 만들어야 합니다. |
| 추가되었지만 모델이 하나도 없음 | Breezell이 `/v1/models`를 읽지 못합니다. `models=`로 모델을 직접 적으세요. |
| 모델은 있지만 채팅이 실패함 | 모델 이름이나 형식이 맞지 않습니다. 다른 `protocol`로 바꿔 보거나 [사용자 지정 API의 문제 해결](./custom-api#not-working)을 보세요. |
