---
title: 神話モード（Myth）
description: Breezell の Myth モードは、着手前にプロジェクト内の再利用できるコードを探し、回答前に変更をレビューします。このページでは、使い方、設定、Skynet、プロジェクトに保存するファイルと Git ブランチを説明します。
---

# 神話モード（Myth）

**Myth**（<BzWenben jian="chatMode.mythLabel" />）は、複雑なプロジェクト開発向けのモードです。Agent ができること（読み取り、編集、コマンドの実行）に加えて、2 つのことを行います。書き始める前にプロジェクト内の既存のコードを探すことと、回答する前に変更を確認することです。

::: info プラン
Myth モードは通常、有料プランが必要です。現在は期間限定ですべてのユーザーに開放されていますが、実際にはアプリの表示に従ってください。使うには Breezell へのサインインが必要です。
:::

## 使う場面 {#when}

| 状況 | おすすめのモード |
| --- | --- |
| 一般的な作業：1 か所の修正、エラーの修正、テストの実行 | [Agent](./mode-selection#agent) |
| 原因がわからない問題で、証拠に基づいて根本原因を突き止める必要がある | [Entanglement](./entanglement-mode-overview) |
| 要件が複数の業務フローに影響し、何回かに分けて進め、重複実装や既存の動作の破壊が心配 | Myth |

## 使い始める {#start}

1. プロジェクトフォルダーを開きます。プロジェクトフォルダーのない会話では、再利用チェックは行われません。
2. 入力欄の下のモードメニューで **Myth** を選びます。プランが必要な場合、メニューに <BzWenben jian="chatMode.mythLocked" /> と表示されます。
3. 残しておくべき動作も含めて要件を書き、送信します。

スマートフォンアプリと Web 版でも Myth を選べます。Claude Code と Antigravity CLI のプラグインエージェントを使う場合も、回答前の再利用レビューと Cross-Check は同じように実行されます。

## 作業中に表示されるもの {#flow}

### 着手前：<BzWenben jian="reuseCheck.title" /> {#reuse-check}

1. Breezell はまずメッセージを読み、必要な機能を一覧にします。質問、バグ修正、リファクタリング、新しい機能を書く必要がない場合は、チェックをそのまま省略します。
2. 再利用ドキュメントとコードから、再利用できる実装を探します。1 つのメッセージに複数の機能がある場合は、分析を最大 3 つ同時に開き、それぞれ個別に開いて見られます。
3. 再利用するか、拡張するか、新しく書くかを決めます。あなたの判断が必要なときは、会話に質問カードが表示されます。たとえば、既存の実装をそのまま使う、拡張する、または <BzWenben jian="reuseCheck.ask.writeNew" /> などです。今後も使うルールを決めるよう求められることもあります。

<BzWenben jian="reuseCheck.steps.show" /> をクリックすると、各ステップを確認できます。待ちたくないときは、このターンのチェックをスキップできます。

### 回答前：レビュー {#review}

- **再利用レビュー：** このターンで書いたコードを計画と照らし合わせて確認します。既存のコードと重複する部分は、AI に戻して一度修正させます。
- **Cross-Check：** 独立したモデルが要件と照らして変更を確認し、プロジェクトを読むこともできます。Cross-Check 本体のスイッチの影響は受けません。

ターンの下のカードには、計画、チェックの結果、使った再利用ドキュメントが一覧表示されます。<BzWenben jian="mythTurn.showDetails" /> をクリックすると展開します。カードでは <BzWenben jian="mythTurn.openAnalysis" /> や <BzWenben jian="mythTurn.showInSkynet" /> ができます。重複が残っている場合、<BzWenben jian="mythTurn.fix" /> を押すと、次のメッセージとしてモデルに渡して処理させます。

## 設定 {#settings}

場所：Box ▸ <BzWenben jian="box.title" /> ▸ <BzWenben jian="tab.featureOptions" /> ▸ <BzWenben jian="featureOptions.myth.title" />。

| 設定 | 内容 |
| --- | --- |
| <BzWenben jian="featureOptions.myth.decisionMode" /> | <BzWenben jian="featureOptions.myth.decisionProject" />：プロジェクトのルールに従い、ルールにないときだけ尋ねます。<BzWenben jian="featureOptions.myth.decisionAsk" />：毎回あなたが選びます。<BzWenben jian="featureOptions.myth.decisionAuto" />：尋ねません。ルールがまだなければ、AI が先にルールを書きます |
| <BzWenben jian="featureOptions.myth.reuseCheck" /> | 着手前のチェックのオン・オフ |
| <BzWenben jian="featureOptions.myth.analysisSharesCache" /> | 分析が会話のキャッシュを引き継ぎ、速く安くなります。分析は読み取り専用ツールしか使えません |
| <BzWenben jian="featureOptions.myth.memory" /> | この会話で覚えておく価値のあることをメモに保存し、会話が折りたたまれたあとで AI に渡します |
| <BzWenben jian="featureOptions.myth.reuseAudit" /> | 回答前の再利用レビューのオン・オフ |
| <BzWenben jian="featureOptions.myth.reuseDocs" /> | 変更のたびに再利用ドキュメントを更新し、新しい機能のドキュメントを書きます |
| <BzWenben jian="featureOptions.myth.crossCheck" /> | 回答前の独立したモデルによる確認のオン・オフ |
| <BzWenben jian="featureOptions.myth.crossCheckTools" /> | 確認役にプロジェクトを読ませます。より多くの問題を見つけられますが、レビューに時間がかかります |
| <BzWenben jian="featureOptions.myth.ownBranch" /> | 神話のドキュメントとルールを独立したブランチに保存します。[下記](#git)を参照してください |

## プロジェクト内のファイル {#files}

| パス | 内容 |
| --- | --- |
| `.breezell/myth/reuse-rules.yaml` | 再利用ルール |
| `.breezell/myth/reuse-docs/` | 再利用ドキュメント：各機能にどの実装を使うかを記し、コードが変わると更新されます |
| `.breezell/myth/memory/` | この会話の記憶メモ |

### 独立した Git ブランチ {#git}

プロジェクトで Git を使っている場合、神話が書くドキュメントとルールは既定で独立したブランチ `breezell-myth` にコミットされ、あなたの変更には現れません。

- 自動でプッシュされることはありません。プッシュするときは、Skynet のドキュメントページで操作します。
- Git の履歴にすでに神話のファイルがある場合、Breezell は一度だけ尋ねます：<BzWenben jian="mythBranch.move" /> か <BzWenben jian="mythBranch.keep" />。同意がなければ移動しません。
- 移すことを選ぶと、ファイルはこのコンピューターに残ったまま、削除の操作がステージされ、コミットはあなたが行います。**コミットしてプッシュしたあと、チームメイトがプルすると、そのプロジェクトフォルダーからもこれらのファイルが削除されます。**
- 神話のブランチがチェックアウトされている間は保存が一時停止し、別のブランチに切り替えると再開します。

## Skynet {#skynet}

Box ▸ <BzWenben jian="box.skynet.group" /> では、神話が記録した再利用可能な機能を整理して見られます。

- <BzWenben jian="box.skynet.graph" />：各機能がどのコードを指し、誰が使っていて、どう関連するかを示します。検索や絞り込みができ、<BzWenben jian="box.skynet.reference" /> もできます。
- <BzWenben jian="box.skynet.issues" />：重複するドキュメント、終わっていない統合、コードが変わったドキュメントを一覧にします。
- <BzWenben jian="box.skynet.docs" />：再利用ドキュメントを閲覧、修正、削除します。

## 時間と使用量 {#cost}

Myth は Agent より分析、レビュー、ドキュメント管理が多いため、1 つのメッセージで送るモデルへのリクエストが増え、待ち時間も長くなります。不要なステップは[設定](#settings)でオフにできます。再利用の情報が付くのは、コードを変更する可能性があるメッセージだけです。

関連ページ：[モードの選択](./mode-selection)。
