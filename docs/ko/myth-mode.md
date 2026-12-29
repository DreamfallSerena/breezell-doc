---
title: 신화 모드(Myth)
description: Breezell의 Myth 모드는 손대기 전에 프로젝트에서 재사용할 수 있는 코드를 먼저 찾고, 답하기 전에 변경을 검토합니다. 이 페이지에서는 선택 방법, 설정, Skynet, 그리고 프로젝트에 저장하는 파일과 Git 브랜치를 설명합니다.
---

# 신화 모드(Myth)

**Myth**(<BzWenben jian="chatMode.mythLabel" />)는 복잡한 프로젝트 개발을 위한 모드입니다. Agent가 할 수 있는 일(읽기, 편집, 명령 실행)을 하고, 추가로 두 가지를 더 합니다. 코드를 쓰기 전에 프로젝트에 이미 있는 코드가 있는지 먼저 찾고, 답하기 전에 변경을 검토합니다.

::: info 요금제
Myth 모드는 보통 유료 플랜이 필요합니다. 현재는 일정 기간 모든 사용자에게 열려 있으며, 실제로는 앱에 표시되는 내용을 따릅니다. 사용하려면 Breezell에 로그인해야 합니다.
:::

## 언제 사용하나요 {#when}

| 상황 | 권장 모드 |
| --- | --- |
| 일반 작업: 한 곳 수정, 오류 하나 고치기, 테스트 실행 | [Agent](./mode-selection#agent) |
| 원인이 불분명해 증거를 바탕으로 근본 원인을 찾아야 하는 문제 | [Entanglement](./entanglement-mode-overview) |
| 여러 업무 흐름에 걸쳐 몇 차례에 나눠 완성하는 요구로, 중복 구현이나 기존 동작 손상이 걱정될 때 | Myth |

## 시작하기 {#start}

1. 프로젝트 폴더를 엽니다. 프로젝트 폴더가 없는 대화에서는 재사용 점검을 하지 않습니다.
2. 입력창 아래의 모드 메뉴에서 **Myth**를 선택합니다. 요금제가 필요하면 메뉴에 <BzWenben jian="chatMode.mythLocked" />이 표시됩니다.
3. 유지해야 하는 동작을 포함해 요구 사항을 설명하고 전송합니다.

휴대폰 앱과 웹 버전에서도 Myth를 선택할 수 있습니다. 플러그인 에이전트인 Claude Code, Antigravity CLI를 사용할 때도 답하기 전의 재사용 검토와 Cross-Check가 똑같이 실행됩니다.

## 작업 중에 보이는 것 {#flow}

### 손대기 전: <BzWenben jian="reuseCheck.title" /> {#reuse-check}

1. Breezell이 먼저 메시지를 읽고 필요한 기능을 나열합니다. 질문, 오류 수정, 리팩터링이거나 새 기능을 쓸 필요가 없으면 점검을 바로 건너뜁니다.
2. 재사용 문서와 코드를 바탕으로 재사용할 수 있는 구현을 찾습니다. 한 메시지에 기능이 여러 개면 분석을 최대 3개까지 동시에 실행하며, 각각 따로 열어 볼 수 있습니다.
3. 재사용할지, 확장할지, 새로 작성할지 결정합니다. 사용자의 결정이 필요하면 대화에 질문 카드가 나타납니다. 예를 들어 기존 구현 하나를 그대로 쓰기, 확장하기, 또는 <BzWenben jian="reuseCheck.ask.writeNew" />입니다. 카드에서 앞으로 계속 적용할 규칙을 정해 달라고 할 수도 있습니다.

<BzWenben jian="reuseCheck.steps.show" />을 누르면 단계별로 볼 수 있습니다. 기다리고 싶지 않으면 이번 턴의 점검을 건너뛸 수 있습니다.

### 답하기 전: 검토 {#review}

- **재사용 검토:** 이번 턴에서 쓴 코드를 계획과 대조합니다. 기존 코드와 중복되는 부분은 AI에게 돌려보내 한 번 수정하게 합니다.
- **Cross-Check:** 독립적인 모델이 요구 사항에 비추어 변경을 검토하며, 프로젝트를 읽을 수 있습니다. Cross-Check 자체의 스위치와는 관계없이 실행됩니다.

턴 아래의 카드에는 계획, 점검 결과, 사용한 재사용 문서가 나열됩니다. <BzWenben jian="mythTurn.showDetails" />를 눌러 펼치세요. 카드에서 <BzWenben jian="mythTurn.openAnalysis" />나 <BzWenben jian="mythTurn.showInSkynet" />를 할 수 있고, 중복이 남아 있으면 <BzWenben jian="mythTurn.fix" />를 눌러 다음 메시지로 모델에게 처리하게 합니다.

## 설정 {#settings}

위치: Box ▸ <BzWenben jian="box.title" /> ▸ <BzWenben jian="tab.featureOptions" /> ▸ <BzWenben jian="featureOptions.myth.title" />.

| 설정 | 역할 |
| --- | --- |
| <BzWenben jian="featureOptions.myth.decisionMode" /> | <BzWenben jian="featureOptions.myth.decisionProject" />: 프로젝트 규칙을 따르고, 규칙에 없을 때만 묻습니다. <BzWenben jian="featureOptions.myth.decisionAsk" />: 매번 사용자가 고릅니다. <BzWenben jian="featureOptions.myth.decisionAuto" />: 묻지 않으며, 규칙이 아직 없으면 AI가 먼저 규칙을 씁니다 |
| <BzWenben jian="featureOptions.myth.reuseCheck" /> | 손대기 전 점검을 켜고 끕니다 |
| <BzWenben jian="featureOptions.myth.analysisSharesCache" /> | 분석이 대화 캐시를 이어 써서 더 빠르고 비용도 덜 들며, 분석은 읽기 전용 도구만 쓸 수 있습니다 |
| <BzWenben jian="featureOptions.myth.memory" /> | 이 대화에서 기억해 둘 만한 내용을 노트로 저장하고, 대화가 접힌 뒤에 AI에게 다시 전달합니다 |
| <BzWenben jian="featureOptions.myth.reuseAudit" /> | 답하기 전 재사용 검토를 켜고 끕니다 |
| <BzWenben jian="featureOptions.myth.reuseDocs" /> | 변경할 때마다 재사용 문서를 갱신하고, 새 기능의 문서를 작성합니다 |
| <BzWenben jian="featureOptions.myth.crossCheck" /> | 답하기 전 독립 모델 점검을 켜고 끕니다 |
| <BzWenben jian="featureOptions.myth.crossCheckTools" /> | 검토자가 프로젝트를 읽게 합니다. 더 많은 문제를 찾지만 검토가 더 오래 걸립니다 |
| <BzWenben jian="featureOptions.myth.ownBranch" /> | 신화의 문서와 규칙을 별도 브랜치에 저장합니다. [아래](#git)를 참고하세요 |

## 프로젝트 안의 파일 {#files}

| 경로 | 내용 |
| --- | --- |
| `.breezell/myth/reuse-rules.yaml` | 재사용 규칙 |
| `.breezell/myth/reuse-docs/` | 재사용 문서: 각 능력에 어떤 구현을 쓰는지 기록하며, 코드가 바뀌면 함께 갱신됩니다 |
| `.breezell/myth/memory/` | 이 대화의 메모리 노트 |

### Git 별도 브랜치 {#git}

프로젝트가 Git을 사용하면, 신화가 작성하는 문서와 규칙은 기본적으로 별도 브랜치 `breezell-myth`에 커밋되어 변경 사항에 나타나지 않습니다.

- 자동으로 푸시되지 않습니다. 푸시하려면 Skynet의 문서 페이지에서 하세요.
- Git 기록에 이미 신화 파일이 있으면 Breezell이 한 번 묻습니다: <BzWenben jian="mythBranch.move" /> 또는 <BzWenben jian="mythBranch.keep" />. 동의 없이는 옮기지 않습니다.
- 옮겨 내기를 선택해도 파일은 이 컴퓨터에 남고, 삭제 작업이 스테이징되어 사용자가 커밋합니다. **커밋하고 푸시한 뒤 팀원이 풀하면, 팀원의 프로젝트 폴더에서도 이 파일들이 삭제됩니다.**
- 신화의 브랜치가 체크아웃되어 있는 동안에는 저장을 잠시 멈추며, 다른 브랜치로 바꾸면 계속합니다.

## Skynet {#skynet}

Box ▸ <BzWenben jian="box.skynet.group" />은 신화가 기록한 재사용 가능한 능력을 정리해 보여 줍니다.

- <BzWenben jian="box.skynet.graph" />: 각 능력이 어느 코드를 가리키는지, 누가 쓰는지, 서로 어떻게 연결되는지를 보여 줍니다. 검색, 필터링이 가능하며 <BzWenben jian="box.skynet.reference" />도 할 수 있습니다.
- <BzWenben jian="box.skynet.issues" />: 중복된 문서, 끝나지 않은 병합, 코드가 바뀐 문서를 나열합니다.
- <BzWenben jian="box.skynet.docs" />: 재사용 문서를 보고, 고치고, 삭제합니다.

## 시간과 사용량 {#cost}

Myth는 Agent보다 분석, 검토, 문서 관리를 더 하므로, 메시지 하나에 모델 요청이 더 많이 발생하고 시간도 더 걸립니다. 필요 없는 단계는 [설정](#settings)에서 끌 수 있습니다. 코드를 수정할 가능성이 있는 메시지에만 재사용 정보가 함께 전달됩니다.

함께 보기: [모드 선택](./mode-selection).
