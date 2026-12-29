---
title: 계정과 사용량
description: 한 공급자에 여러 계정으로 로그인하고, 전환하거나 자동으로 바꾸고, 계정별 사용량을 확인하며, 로그인 계정을 내보내고 가져오는 방법입니다.
---

# 계정과 사용량

계정으로 로그인해서 쓰는 공급자(예: OpenAI Codex, GitHub Copilot)에는 여러 계정으로 동시에 로그인할 수 있습니다. 하나를 다 쓰면 다음 계정으로 바꾸고, 계정마다 얼마나 썼는지도 볼 수 있습니다. API 키로 본인의 서비스를 연결하는 방법은 [사용자 지정 API](./custom-api)를 참고하세요.

계정으로 로그인할 수 있는 모든 공급자는 여러 계정을 지원합니다. 목록은 [사용자 지정 API](./custom-api#account-sign-in)를 참고하세요.

## 계정 추가 {#add}

1. Box ▸ <BzWenben jian="tab.models" /> ▸ <BzWenben jian="box.models.nav.providers" />를 열고, 사용할 로그인 공급자를 클릭합니다.
2. "<BzWenben jian="box.accounts.title" />" 목록에서 <BzWenben jian="box.accounts.add" />를 누릅니다.
3. 화면 안내에 따라 로그인합니다. 브라우저에서 로그인하거나, 열린 페이지에 코드를 입력합니다. 일부 공급자는 먼저 <BzWenben jian="box.accounts.region" />을 선택해야 합니다.

기존 계정은 그대로 남습니다. 목록에 이미 있는 계정으로 로그인하면 새 항목이 생기지 않습니다. 같은 이메일이라도 ChatGPT 워크스페이스가 다르면 다른 계정으로 봅니다.

휴대폰 앱과 웹 버전의 Box ▸ 모델에서도 계정을 나열, 전환, 제거, 추가할 수 있습니다.

## 전환과 관리 {#switch}

- 계정의 <BzWenben jian="box.accounts.switch" />을 누르면 그 계정이 "<BzWenben jian="box.accounts.inUse" />"이 됩니다. 모든 대화의 다음 요청부터 이 계정을 사용합니다.
- 필요 없는 계정은 <BzWenben jian="box.accounts.remove" />할 수 있고, 사용 중인 계정은 <BzWenben jian="box.accounts.signOut" />합니다.
- 여러 개를 한 번에 처리하려면 <BzWenben jian="box.accountManage.selectMany" />으로 체크한 다음 <BzWenben jian="box.accountManage.removeSelected" />를 누릅니다. 제거하면 Breezell에 있는 로그인 정보가 삭제됩니다.

<BzWenben jian="box.accountManage.edit" />을 누르면 계정마다 따로 설정할 수 있습니다.

| 설정 | 역할 |
| --- | --- |
| <BzWenben jian="box.accountManage.name" /> | 목록에서 이메일 대신 표시합니다. 비워 두면 이메일이 표시됩니다. |
| <BzWenben jian="box.accountManage.network" /> | 이 계정이 사용할 네트워크 경로입니다. 구독과 동일, 직접 연결, 컴퓨터의 프록시, 전용 프록시 주소 중에서 고릅니다. |
| <BzWenben jian="box.accountManage.models" /> | 체크를 해제한 모델은 이 계정에서 제공하지 않습니다. 이 계정에만 있는 모델 ID를 추가할 수도 있습니다. |

로그인이 만료된 계정은 남아 있지만 사용되지 않으며, <BzWenben jian="box.accountManage.signInAgain" />를 누르면 됩니다. <BzWenben jian="box.accountManage.alerts" />이 켜져 있으면 사용 중인 계정이 로그아웃될 때 알려 주며, 계정마다 한 번만 알립니다.

## 다 쓰면 자동으로 계정 전환 {#auto-switch}

사용 중인 계정의 사용량이 다 되었거나 속도 제한에 걸리면, 요청은 자동으로 다음 계정으로 바뀌어 계속되고, 어느 계정으로 바뀌었는지 알려 주는 안내가 나타납니다.

계정 목록 아래의 "<BzWenben jian="settings.accountPool" />" 영역에는 몇 가지 옵션이 더 있습니다.

- 켜면 요청을 활성화된 계정들에 나눠 보내며, 분배 전략을 고를 수 있습니다. 이때 <BzWenben jian="box.accounts.switch" />을 누르면 기본 계정만 바뀝니다.
- 끄면 기본 계정만 사용합니다.
- <BzWenben jian="box.accountManage.atOnce" />: 동시에 요청을 처리하는 계정 수를 제한합니다. 비워 두거나 0이면 제한이 없습니다.

계정 풀과 배포용 키의 전체 기능은 [계정 풀](./account-pool)을 참고하세요.

## 사용량 확인 {#usage}

- **Box에서:** 공급자 페이지의 계정 표에 계정마다 얼마나 썼는지, 언제 초기화되는지가 나열되며, 바로 전환할 수도 있습니다.
- **대화에서:** 입력창 옆의 사용량을 누르면 모든 계정이 나열됩니다. 현재 계정이 거의 소진되면 어느 계정으로 바꾸면 좋을지 제안합니다.

| 화면의 글자 | 의미 |
| --- | --- |
| <BzWenben jian="box.accounts.usedShare" canshu="…" /> | 이 시간대의 한도를 얼마나 썼는지 나타냅니다. |
| <BzWenben jian="box.accounts.resetsIn" canshu="…" /> | 이 한도가 다시 계산되기까지 남은 시간입니다. |
| <BzWenben jian="box.accounts.usedUp" /> | 이 한도는 남은 것이 없습니다. 그래도 이 계정으로 직접 전환할 수 있습니다. |
| <BzWenben jian="box.accounts.waitsFor" canshu="…" /> | 이 계정을 다시 쓰려면 어느 한도가 회복되어야 하는지 나타냅니다. |
| <BzWenben jian="box.accounts.suggested" /> | 바꿔 쓰기를 권장하는 계정입니다. |

어떤 숫자를 보여 줄 수 있는지는 공급자가 무엇을 알려 주느냐에 달려 있습니다. 목록의 업데이트 시간이 숫자가 얼마나 최신인지 알려 주며, 필요하면 새로 고칠 수 있습니다. 로그인한 계정의 사용량이 다 되면 대략 몇 시에 회복되는지 표시하며, 2분 안에 회복되는 경우에는 자동으로 기다렸다가 계속합니다.

::: tip 공유 룸
공유 룸에서 구성원이 내 로그인 계정의 모델을 쓰면, 사용량은 내 계정에 기록됩니다.
:::

## 내보내기와 가져오기 {#export-import}

로그인 계정을 다른 컴퓨터로 옮기거나 다른 도구에서 옮겨 올 때 사용합니다. 버튼은 공급자 페이지의 "<BzWenben jian="settings.accountPool" />" 영역에 있습니다.

::: warning Claude 계정은 내보내거나 가져올 수 없습니다
Claude의 로그인 계정은 내보내기와 가져오기를 지원하지 않으며, 계정 풀에도 넣을 수 없습니다.
:::

### 내보내기 {#export}

1. <BzWenben jian="box.accountPort.export" />를 누르고 계정을 체크합니다.
2. 파일 형식을 고릅니다. Breezell 자체 형식은 모든 종류의 계정에 쓸 수 있고, ChatGPT 계정은 Sub2API와 CLIProxyAPI 형식도 있습니다.
3. 필요하면 <BzWenben jian="box.accountPort.passphrase" />를 입력합니다. 가져올 때 같은 암호문을 입력해야 합니다.
4. <BzWenben jian="box.accountPort.doExport" />를 눌러 저장합니다.

파일에는 유효한 로그인이 들어 있습니다. 이 파일을 얻은 사람은 누구든 내 계정으로 로그인한 것과 같습니다. 잘 보관하고, 가져온 뒤에는 삭제하세요.

### 가져오기 {#import}

<BzWenben jian="box.accountPort.import" />를 누른 다음 <BzWenben jian="box.accountPort.chooseFiles" />를 누릅니다. 여러 파일을 한 번에 선택할 수 있습니다.

- ChatGPT 로그인은 Codex의 auth.json, codexbar, Sub2API, CLIProxyAPI, Cockpit Tools의 파일과 Breezell에서 내보낸 파일을 읽을 수 있습니다.
- 다른 종류는 같은 종류의 로그인에서 Breezell이 내보낸 파일만 읽습니다.
- API 키는 로그인이 아니므로 키 방식으로 추가하세요.

::: warning ChatGPT 계정을 가져오면 원래 도구에서 로그아웃됩니다
가져올 때 ChatGPT에 갱신을 요청하며, 이후에는 Breezell만 이 로그인을 갖습니다. 파일을 가져온 원래 도구(예: 다른 컴퓨터의 Codex)는 로그아웃됩니다. 이를 원하지 않으면 "<BzWenben jian="box.accountPort.accessOnlyOption" />"를 체크하세요. 액세스 토큰이 만료되면 이 계정은 더 이상 쓸 수 없습니다.
:::

### 계정을 Codex에서 쓰기 {#use-in-codex}

OpenAI Codex의 계정에서 <BzWenben jian="box.accountPort.codex" />를 누르고 계정을 고르면, Codex 명령줄과 확장이 그 계정을 사용합니다. 기존 로그인 파일은 먼저 백업합니다. ChatGPT 로그인은 한 곳에서만 갱신할 수 있습니다. 이후 Breezell과 Codex 중 먼저 갱신하는 쪽이 있으면 다른 쪽은 그 계정에서 로그아웃됩니다.
