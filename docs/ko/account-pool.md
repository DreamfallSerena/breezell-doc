---
title: 계정 풀
description: API 키와 로그인 계정을 계정 풀에 넣어 다른 에이전트와 프로그램이 쓰게 하고, 한도와 만료일이 있는 키를 발급합니다.
---

# 계정 풀

계정 풀은 API 키와 구독 로그인을 한곳에 모아 줍니다. 같은 모델에 여러 소스가 있으면, 하나가 실패하거나 다 쓰였을 때 다음 것으로 바꿉니다. 또한 이 컴퓨터에 게이트웨이를 열어 Claude Code, Codex 또는 다른 앱이 쓰게 할 수 있고, 다른 사람이나 다른 컴퓨터에 키를 발급할 수도 있습니다.

Box ▸ <BzWenben jian="tab.models" /> ▸ <BzWenben jian="settings.accountPool" />을 엽니다. 플러그인을 설치하지 않아도 바로 사용할 수 있습니다.

| 탭 | 하는 일 |
| --- | --- |
| <BzWenben jian="box.accountPool.tab.start" /> | 몇 단계로 키와 구독을 계정 풀에 넣습니다. 각 단계는 건너뛸 수 있습니다. |
| <BzWenben jian="box.accountPool.tab.routes" /> | 채널, 키, 경로를 관리합니다. |
| <BzWenben jian="box.accountPool.groups" /> | 여러 소스가 전략에 따라 역할을 나누거나 서로 이어받게 합니다. |
| <BzWenben jian="box.accountPool.tab.connect" /> | 게이트웨이를 시작하고 에이전트를 연결합니다. |
| <BzWenben jian="box.accountPool.tab.share" /> | 다른 사람, 다른 컴퓨터, 도구에 키를 발급합니다. |
| <BzWenben jian="box.models.tab.monitor" /> / <BzWenben jian="box.models.tab.logs" /> | 상태와 요청 기록을 확인합니다. |

## 키와 계정 넣기 {#add}

- <BzWenben jian="box.accountPool.newChannel" />를 누르고 서비스의 주소와 키를 붙여넣습니다. 사용자 지정 서비스를 추가하는 기본 방법은 [사용자 지정 API](./custom-api)를 참고하세요.
- 같은 서비스의 키 여러 개는 한 줄에 하나씩 한 번에 붙여넣을 수 있습니다.
- <BzWenben jian="box.accountPool.import.open" />를 누르면 이 컴퓨터의 Claude Code, Codex, CC Switch 또는 Magpie에 설정된 공급자를 나열할 수 있습니다. 체크해서 추가하기 전에는 아무것도 추가되지 않습니다.
- 로그인 계정은 먼저 [계정과 사용량](./accounts-and-usage#add)에 따라 로그인하세요. Claude 로그인 계정은 계정 풀에 넣을 수 없습니다.

## 라우팅 그룹 {#groups}

라우팅 그룹은 같은 모델의 여러 소스를 선택한 전략대로 사용하게 합니다. 예를 들어 순서대로, 돌아가며, 부하가 가장 낮은 쪽, 첫 글자가 가장 빠른 쪽 등이 있습니다. 모델에 별칭을 붙이거나 기본 그룹을 지정할 수도 있습니다. 수정한 뒤에는 <BzWenben jian="box.accountPool.preview" />로 시뮬레이션해 보세요. 연결하지 않으며 사용량도 소모하지 않습니다.

## 에이전트나 프로그램 연결 {#connect}

1. <BzWenben jian="box.accountPool.tab.connect" />을 열고 <BzWenben jian="box.accountPool.connect.save" />을 누릅니다.
2. 사용하는 도구를 고릅니다: Claude Code, Codex, OpenCode, Gemini CLI, 또는 OpenAI나 Anthropic 기본 주소와 키를 입력할 수 있는 다른 앱.
3. Breezell이 설정 파일을 대신 수정하게 하거나(쓰기 전에 먼저 묻고 원본 파일을 보관하며, <BzWenben jian="box.accountPool.agentFiles.restore" />를 누를 수 있습니다), 화면의 내용을 복사해 직접 설정합니다.

주의할 점:

- 게이트웨이는 Breezell이 켜져 있는 동안 실행됩니다. Breezell을 끈 뒤에도 계속 서비스하려면 "Breezell Model Gateway" 플러그인을 설치하세요.
- WSL이나 SSH에서 실행하는 에이전트는 내용을 직접 복사해 설정해야 합니다.
- Breezell에서 로그인한 모델도 게이트웨이에서 제공하려면 "<BzWenben jian="box.accountPool.connect.signIns" />"을 따로 켜야 합니다.

## 다른 사람에게 키 발급 {#share}

<BzWenben jian="box.accountPool.tab.share" />에서 사람, 컴퓨터, 도구마다 키를 하나씩 만듭니다. 키는 만들 때 한 번만 표시되므로 그 자리에서 복사하세요. 키마다 다음을 설정할 수 있습니다.

| 항목 | 설명 |
| --- | --- |
| <BzWenben jian="box.accountPool.share.models" /> | 모든 모델, 또는 체크한 몇 개만 허용합니다. |
| <BzWenben jian="box.accountPool.share.limits" /> | 분당·일일 요청 수, 일일·월간 토큰, 요청과 토큰의 총량입니다. 비워 두면 제한이 없습니다. |
| <BzWenben jian="box.accountPool.share.expires" /> | 만료일입니다. 비워 두면 취소할 때까지 계속 유효합니다. |
| <BzWenben jian="box.accountPool.share.account" /> | 특정 로그인 계정만 고정해서 사용합니다. 그 계정을 쓸 수 없으면 키에 오류가 반환되며, 다른 계정으로 바뀌지 않습니다. |

일일 집계는 자정에, 월간 집계는 1일에 다시 시작하며, 이 컴퓨터의 시간을 기준으로 합니다. 키는 일시 중지할 수 있고 <BzWenben jian="box.accountPool.sharing.revoke" />할 수도 있습니다. 취소는 즉시 적용되며 진행 중인 답변도 중단됩니다.

키는 이 컴퓨터에서는 항상 쓸 수 있습니다. 다른 컴퓨터에서 접속하게 하려면 다음 중 하나를 따로 열어야 합니다.

- **로컬 네트워크**: <BzWenben jian="box.accountPool.sharing.title" />. 트래픽이 암호화되지 않으므로 신뢰하는 네트워크에서만 켜세요.
- **터널 또는 리버스 프록시**: Cloudflare Tunnel, ngrok, frp 또는 nginx가 게이트웨이를 가리키게 합니다. HTTPS 주소를 사용하세요.

## 사용 전에 알아야 할 위험 {#risks}

::: warning 키를 가진 사람은 내 계정을 쓰는 것입니다
- 상대방의 사용량과 비용은 내 키와 구독에 부과됩니다. 한도와 만료일을 설정하고, 쓰지 않으면 취소하세요.
- 일부 서비스는 다른 사람이 내 계정을 사용하는 것을 허용하지 않습니다. 로그인한 모델을 공유하기 전에 해당 서비스의 약관을 확인하고, 허용되는 경우에만 켜세요. 예를 들어 본인의 기기에만 제공합니다.
- 계정 풀에 넣은 키와 계정 파일은 모두 민감한 자료이므로 다른 사람에게 보내지 마세요.
:::

<BzWenben jian="box.accountPool.redact" />를 켜면 보내기 전에 인식한 키와 이메일 주소를 바꿔 주지만, 모두 인식한다고 보장할 수는 없습니다.
