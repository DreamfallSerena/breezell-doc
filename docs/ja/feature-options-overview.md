---
title: 機能オプションの概要
description: "現在の Breezell の機能オプションと既定値。サブエージェントのモデル、会話タイトル、Cross-Check、ツール承認、ブラウザー、通知、検索、プラグイン設定を説明します。"
---

# 機能オプションの概要

**機能オプション**は、Box の中で、各補助機能をどのモデルで動かすか、そしてエージェントがどこまで自分の判断で操作してよいかを決めるページです。<BzWenben jian="featureOptions.group.models" />、<BzWenben jian="featureOptions.group.execution" />、<BzWenben jian="featureOptions.group.editor" />、<BzWenben jian="featureOptions.group.intelligence" />、<BzWenben jian="featureOptions.group.system" /> の 5 つのグループで構成されています。

以上が 5 つの組み込みグループです。プラグインが機能設定を提供する場合は、最下部に <BzWenben jian="featureOptions.group.plugins" /> グループも表示されます。

::: tip このページの画面について
以下の例は現在の設定項目に対応し、このページの言語で表示されます。コミットメッセージ用の専用モデルを示す例を除き、初期値は Breezell の既定値です。スイッチやメニューを操作しても、アプリの設定は変わりません。
:::

## 機能オプションを開く

1. Box を開きます（タイトルバーの切り替えで **Box** 側をクリックするか、コマンドパレットから **Breezell: Open Settings** を実行します）。
2. 左側の <BzWenben jian="box.title" /> グループで <BzWenben jian="tab.featureOptions" /> をクリックします。

<BzJietu ming="ui-box-features" />

組み込み設定の多くはすぐに保存され、すべてのワークスペースに適用されます。コマンドの許可リストはプロジェクトごとに分かれています。Windows の精密モードは補助プログラムのインストール成功後に保存されます。プラグインの入力欄は確定時、フォーカスを外した時、スライダーを離した時などに保存されます。Box サイドバー上部で名前の一部を検索すると、その設定に移動できます。

自動補完はこのページにはありません。そのスイッチ、モデル、プロトコルは専用のページにあります：<BzWenben jian="box.title" /> ▸ <BzWenben jian="tab.fim" />。

## モデル

Teams、コミットメッセージ、タイトル、フォローアップ、Cross-Check、プロンプト最適化、翻訳は、既定でチャットモデルを使います。各モデル行のスイッチをオンにすると専用モデルを選べます。サブエージェントのモデルには、下表の自動選択方式が使われます。

- スイッチが**オフ**（既定）：行に <BzWenben jian="models.scmModel.followChat" /> と表示され、その機能はチャット入力欄の下で選択されているモデルを使います。
- スイッチが**オン**：行に <BzWenben jian="models.scmModel.custom" /> と表示され、その下にモデル選択メニューが現れます。チャットでどのモデルを使っていても、その機能は常にここで選んだモデルを使います。

専用モデルが削除または無効化されると、Breezell は同じプロバイダーを優先して別の利用可能なモデルを選びます。選択結果を確認してください。必ずチャットモデルに戻るわけではなく、専用モデルのスイッチも自動ではオフになりません。

### 専用モデル

<BzJietu ming="ui-features-commit" />

| オプション | 既定値 | 内容 |
| --- | --- | --- |
| <BzWenben jian="models.analysisModel.title" /> | オン：自動選択 | <BzWenben jian="models.analysisModel.desc" /> |
| <BzWenben jian="models.teamDesignModel.title" /> | <BzWenben jian="models.scmModel.followChat" /> | Teams モードで UI、ビジュアル、ページの仕上げを担当するチームメンバー |
| <BzWenben jian="models.teamBugfixModel.title" /> | <BzWenben jian="models.scmModel.followChat" /> | Teams モードでバグの特定、再現、修正を担当するチームメンバー |
| <BzWenben jian="models.scmModel.title" /> | <BzWenben jian="models.scmModel.followChat" /> | ソース管理で生成されるコミットメッセージ |

よくある構成は、チャットには `claude-opus-5` を使い、補助的な作業には小さめのモデルを割り当てるというものです。上の例では、<BzWenben jian="models.scmModel.title" /> が <BzWenben jian="models.scmModel.custom" /> に切り替えられ、`claude-haiku-5-5` で動作しています。これにより、コミットメッセージをより速く、より低コストで作成できます。メッセージのスタイルは、[プロンプトとスキルの設定](./prompt-settings#commit-message) の Commit ページで設定します。

### 会話タイトル

<BzWenben jian="featureOptions.chatTitle.desc" />

| オプション | 既定値 | 内容 |
| --- | --- | --- |
| <BzWenben jian="featureOptions.chatTitle.autoUpdate" /> | オン | <BzWenben jian="featureOptions.chatTitle.autoUpdateDesc" /> |
| <BzWenben jian="models.chatTitleModel.title" /> | <BzWenben jian="models.chatTitleModel.followChat" /> | <BzWenben jian="models.chatTitleModel.desc" /> |

### フォローアップ提案

<BzWenben jian="featureOptions.followUp.desc" /> 既定ではオフです。

| オプション | 既定値 | 内容 |
| --- | --- | --- |
| <BzWenben jian="featureOptions.followUp.enable" /> | オフ | <BzWenben jian="featureOptions.followUp.enableDesc" /> |
| <BzWenben jian="featureOptions.followUp.count" /> | 4 | 各返信の下に 2、3、または 4 枚の提案カードを表示します。 |
| <BzWenben jian="featureOptions.followUp.clickAction" /> | <BzWenben jian="featureOptions.followUp.clickSend" /> | <BzWenben jian="featureOptions.followUp.clickSend" /> は提案をすぐに送信し、<BzWenben jian="featureOptions.followUp.clickInsert" /> は送信前に編集できます。<BzWenben jian="featureOptions.followUp.clickActionDesc" /> |
| <BzWenben jian="models.followUpModel.title" /> | <BzWenben jian="models.followUpModel.followChat" /> | ここでは `claude-haiku-5-5` のような小型で高速なモデルで十分です。 |

### Cross-Check

Cross-Check は最終回答の前に大きな変更を依頼や計画と照合し、不足をエージェントへ返して修正させます。小規模な単一ファイルの変更は対象外です。各ターンで検査と修正はそれぞれ最大 1 回で、検査中はスキップできます。

| オプション | 既定値 | 内容 |
| --- | --- | --- |
| <BzWenben jian="featureOptions.crossCheck.enable" /> | オフ | <BzWenben jian="featureOptions.crossCheck.enableDesc" /> |
| <BzWenben jian="models.crossCheckModel.title" /> | <BzWenben jian="models.crossCheckModel.followChat" /> | <BzWenben jian="models.crossCheckModel.desc" /> |

### 神話

神話のターンでは、再利用チェック、レビュー、再利用ドキュメントなどのステップを設定でき、モデルと「<BzWenben jian="featureOptions.myth.decisionMode" />」もこのカードにあります。各項目の説明は[神話モード](./myth-mode)を参照してください。神話モードは通常、有料プランが必要です。実際にはソフトウェアの表示に従ってください。

### プロンプトを最適化

<BzWenben jian="featureOptions.promptOptimize.desc" /> このカードにあるのは、モデルの行 <BzWenben jian="models.promptOptimizeModel.title" /> だけです。

### 選択アシスタント

チャットの返信でテキストを選択すると、引用とコピーを備えた小さな選択バーが表示されます。選択アシスタントは、このバーに翻訳と検索を追加します。

| オプション | 既定値 | 内容 |
| --- | --- | --- |
| <BzWenben jian="featureOptions.selectionAssist.pill" /> | オン | <BzWenben jian="featureOptions.selectionAssist.pillDesc" /> |
| <BzWenben jian="featureOptions.selectionAssist.pillPlacement" /> | <BzWenben jian="featureOptions.selectionAssist.pillBelow" /> | 選択範囲の <BzWenben jian="featureOptions.selectionAssist.pillBelow" /> または <BzWenben jian="featureOptions.selectionAssist.pillAbove" /> に表示します。<BzWenben jian="featureOptions.selectionAssist.pillPlacementDesc" /> |
| <BzWenben jian="featureOptions.selectionAssist.translate" /> | オン | <BzWenben jian="featureOptions.selectionAssist.translateDesc" /> |
| <BzWenben jian="featureOptions.selectionAssist.reasoningTranslate" /> | オン | <BzWenben jian="featureOptions.selectionAssist.reasoningTranslateDesc" /> |
| <BzWenben jian="featureOptions.selectionAssist.search" /> | オン | <BzWenben jian="featureOptions.selectionAssist.searchDesc" /> |
| <BzWenben jian="models.selectionAssistModel.title" /> | <BzWenben jian="models.selectionAssistModel.followChat" /> | 翻訳に使うモデルです。 |

## 実行

<BzWenben jian="featureOptions.toolPermissions.desc" /> スイッチがオフの場合、エージェントはその種類の操作の前で止まり、チャット上で承認または拒否されるまで待機します。ファイルの読み取り、コードの検索、ウェブ検索など、読み取りだけを行うツールは承認を待ちません。

<BzJietu ming="ui-features-execution" />

| スイッチ | 既定値 | 対象 |
| --- | --- | --- |
| <BzWenben jian="featureOptions.toolPermissions.edits" /> | オン | ファイルやフォルダーの編集、書き込み、名前変更、削除と、ファイルを書き換えるツールの一括スクリプト |
| <BzWenben jian="featureOptions.toolPermissions.terminal" /> | オン | ターミナルコマンドとその一時 shell スクリプト。読み取り専用のツール一括呼び出しはこの承認の対象外です |
| <BzWenben jian="featureOptions.toolPermissions.database" /> | オン | Breezell のデータベースツールによるステートメントの実行、接続やデータベースの作成 |
| <BzWenben jian="featureOptions.toolPermissions.media" /> | オフ | 画像の生成 |
| <BzWenben jian="featureOptions.toolPermissions.desktop" /> | オン | Computer Use によるクリック、入力、キー操作、ドラッグ、アプリの起動。画面の観察だけを行うツールは対象外です。[パソコンの操作](./computer-control)を参照してください |
| <BzWenben jian="featureOptions.toolPermissions.externalBrowser" /> | オン | Agent に共有した外部ブラウザーのタブでの入力、キー操作、サイトの切り替えなど |
| <BzWenben jian="featureOptions.toolPermissions.mcpTools" /> | オン | 追加した MCP サーバーのツール |
| <BzWenben jian="featureOptions.toolPermissions.teams" /> | オフ | Teams モードで <BzWenben jian="featureOptions.toolPermissions.teamsDesc" /> |

::: warning ターミナルの自動承認
この設定は既定でオンです。 <BzWenben jian="featureOptions.toolPermissions.terminal" /> をオンにすると、エージェントはインストール、ビルド、ファイルの削除など、自分で判断したコマンドを確認なしで実行します。たとえばいつでも戻せるクリーンな Git の状態があるなど、それが安全なプロジェクトでのみオンにしてください。
:::

<BzWenben jian="featureOptions.toolPermissions.edits" /> がオンでも、下の <BzWenben jian="featureOptions.codeBehavior.autoAcceptChanges" /> もオンにしない限り、編集はレビューできる変更として表示されます。

### このプロジェクトで常に許可するコマンド

リストは既定で空で、現在のプロジェクトに適用されます。ターミナルの自動承認をオフにして、コマンドの確認カードで「Always allow」を選ぶと追加できます。一致するコマンドは確認なしで実行されますが、フォルダー全体を削除する可能性があるものは確認が必要です。ここで項目を削除すると許可を取り消せます。プロジェクトを開いていないウィンドウには全プロジェクトのリストが表示されます。

| オプション | 既定値 | 内容 |
| --- | --- | --- |
| <BzWenben jian="featureOptions.toolPermissions.allowedCommands" /> | 空のリスト | <BzWenben jian="featureOptions.toolPermissions.allowedCommandsDesc" /> |

### サブエージェント

<BzWenben jian="featureOptions.subagents.desc" />

| オプション | 既定値 | 内容 |
| --- | --- | --- |
| <BzWenben jian="featureOptions.subagents.stopWithLead" /> | オフ | <BzWenben jian="featureOptions.subagents.stopWithLeadDesc" /> |
| <BzWenben jian="featureOptions.subagents.maxRunning" /> | 5 | <BzWenben jian="featureOptions.subagents.maxRunningDesc" /> 5、10、20 から選ぶか、1〜50 の数字を入力できます。 |

## エディター

<BzJietu ming="ui-features-editor" />

### コード動作

| スイッチ | 既定値 | 内容 |
| --- | --- | --- |
| <BzWenben jian="featureOptions.codeBehavior.autoFixLint" /> | オン | 編集のたびに、その編集で発生した Lint エラーが結果と一緒に AI へ返されるため、AI は同じターン内でそれを修正します。 |
| <BzWenben jian="featureOptions.codeBehavior.autoAcceptChanges" /> | オフ | AI の編集はすぐに確定され、エディターでの承認 / 拒否の手順がなくなります。 |
| <BzWenben jian="featureOptions.codeBehavior.autoOpenFile" /> | オフ | AI がファイルを編集するたびに、そのファイルをエディターで開きます。 |
| <BzWenben jian="featureOptions.codeBehavior.markdownPreviewByDefault" /> | オン | <BzWenben jian="featureOptions.codeBehavior.markdownPreviewByDefaultDesc" /> |
| <BzWenben jian="featureOptions.codeBehavior.browserDisplay" /> | <BzWenben jian="featureOptions.codeBehavior.browserAuto" /> | Agent がウェブを閲覧するとき、ページをどう表示するかを決めます。下の表を参照してください。 |
| <BzWenben jian="featureOptions.codeBehavior.expandEditOnComplete" /> | オフ | <BzWenben jian="featureOptions.codeBehavior.expandEditOnCompleteDesc" /> |
| <BzWenben jian="featureOptions.codeBehavior.pathCardEveryPath" /> | オフ | <BzWenben jian="featureOptions.codeBehavior.pathCardEveryPathDesc" /> |
| <BzWenben jian="featureOptions.codeBehavior.showInlineSuggestions" /> | オン | エディターでコードを選択すると、その横に、コードをチャットに追加したり編集したりするための小さなボタンが表示されます。 |

| <BzWenben jian="featureOptions.codeBehavior.browserDisplay" /> | 効果 |
| --- | --- |
| <BzWenben jian="featureOptions.codeBehavior.browserAuto" /> | 必要なときだけプレビューを表示したり、あなたに操作を引き継いだりします。 |
| <BzWenben jian="featureOptions.codeBehavior.browserBackground" /> | ページはバックグラウンドに置かれ、会話から開けます。 |
| <BzWenben jian="featureOptions.codeBehavior.browserFollow" /> | Agent 専用タブを自動的に表示します。 |

### 通知

| オプション | 既定値 | 内容 |
| --- | --- | --- |
| <BzWenben jian="featureOptions.notifications.systemNotifications" /> | オン | <BzWenben jian="featureOptions.notifications.systemNotificationsDesc" /> |
| <BzWenben jian="featureOptions.notifications.sound" /> | <BzWenben jian="featureOptions.notifications.sound.glass" /> | <BzWenben jian="featureOptions.notifications.soundDesc" /> |
| <BzWenben jian="featureOptions.notifications.soundBackground" /> | オフ | <BzWenben jian="featureOptions.notifications.soundBackgroundDesc" /> |
| <BzWenben jian="featureOptions.notifications.soundForeground" /> | オフ | <BzWenben jian="featureOptions.notifications.soundForegroundDesc" /> |
| <BzWenben jian="featureOptions.notifications.errorSound" /> | <BzWenben jian="featureOptions.notifications.errorSound.disconnect" /> | <BzWenben jian="featureOptions.notifications.errorSoundDesc" /> |
| <BzWenben jian="featureOptions.notifications.errorSoundBackground" /> | オフ | <BzWenben jian="featureOptions.notifications.errorSoundBackgroundDesc" /> |
| <BzWenben jian="featureOptions.notifications.errorSoundForeground" /> | オフ | <BzWenben jian="featureOptions.notifications.errorSoundForegroundDesc" /> |

音を選ぶと一度だけ再生されます。音のスイッチのいずれかをオンにしたときも同様です。バックグラウンドまたは表示中のスイッチを 1 つ以上オンにするまで、音は鳴りません。

## インテリジェンス

<BzJietu ming="ui-features-intelligence" />

### コンテキスト管理

| オプション | 既定値 | 内容 |
| --- | --- | --- |
| <BzWenben jian="featureOptions.contextManagement.autoPlanExecution" /> | オフ | <BzWenben jian="featureOptions.contextManagement.autoPlanExecutionDesc" /> |
| <BzWenben jian="featureOptions.contextManagement.planSwitchPref" /> | <BzWenben jian="planSwitch.alwaysAsk" /> | <BzWenben jian="featureOptions.contextManagement.planSwitchPrefDesc" /> |
| <BzWenben jian="featureOptions.nativeWebSearch.title" /> | <BzWenben jian="featureOptions.nativeWebSearch.auto" /> | モデルがプロバイダーの組み込みウェブ検索を使えるようにします。詳しくは下記を参照してください。 |

対応するテキストモデルのリクエストに、プロバイダーの組み込み検索を追加するかを決めます。フォールバックの可否は送信前に判定されます。検索の失敗を受けて、プロバイダー検索を自動で再実行する機能ではありません。

| 選択肢 | 動作 |
| --- | --- |
| <BzWenben jian="featureOptions.nativeWebSearch.auto" /> | 送信前に Breezell のウェブツールが利用できない場合だけ追加します。未ログインの場合などが該当します。 |
| <BzWenben jian="featureOptions.nativeWebSearch.always" /> | 対応するプロバイダー検索を Breezell のツールとともにすべてのリクエストに追加します。 |
| <BzWenben jian="featureOptions.nativeWebSearch.off" /> | Breezell が制御する組み込み検索を追加しません。Perplexity 自体に備わる検索は無効になりません。 |

対象は Anthropic、OpenAI（Codex を含む）、Gemini API、xAI、Perplexity、OpenRouter（アカウントログインを含む）、Qwen、Zhipu の対応モデルです。xAI code-fast、名前に open を含む Qwen、メディア生成モデルは対象外です。Anthropic 形式で接続する Qwen にも検索は追加されません。

### モードパネル

| スイッチ | 既定値 | 内容 |
| --- | --- | --- |
| <BzWenben jian="featureOptions.entanglement.enable" /> | オン | <BzWenben jian="featureOptions.entanglement.enableDesc" /> [Entanglement モード](./entanglement-mode-overview) を参照してください。 |

スキルのオン・オフはこのページにはありません。会話の Skills パネルで 1 つずつ切り替えてください。詳しくは[チャットでスキルを使う](./prompt-settings#use-skills-in-a-chat)を参照してください。

## システム

<BzJietu ming="ui-features-system" />

### 外部ファイルアクセス

| スイッチ | 既定値 | 内容 |
| --- | --- | --- |
| <BzWenben jian="featureOptions.externalFileAccess.allowRead" /> | オン | ツールは、開いているワークスペースの外にあるファイルを読み取れます。たとえば、ライブラリのソースや、ホームフォルダーにある設定ファイルなどです。 |
| <BzWenben jian="featureOptions.externalFileAccess.allowWrite" /> | オン | ツールは、開いているワークスペースの外にあるファイルを変更できます。エージェントにプロジェクト内だけを操作させたい場合は、これをオフにしてください。 |

### ターミナルのネットワーク速度

| スイッチ | 既定値 | 内容 |
| --- | --- | --- |
| <BzWenben jian="featureOptions.netActivity.enable" /> | オン | <BzWenben jian="featureOptions.netActivity.enableDesc" /> |
| <BzWenben jian="featureOptions.netActivity.precise" /> | オフ | Windows のみ。ターミナルのネットワーク速度を先にオンにしてください。 <BzWenben jian="featureOptions.netActivity.preciseDesc" /> |

## プラグイン

有効なプラグインが機能設定を提供する場合にだけ表示されます。カードにはスイッチ、選択肢、スライダー、テキスト欄、色の入力欄などが並びます。名前、選択肢、既定値はプラグインが定義するため、Breezell 共通の既定値はありません。

## まとめ

- Box ▸ <BzWenben jian="box.title" /> ▸ <BzWenben jian="tab.featureOptions" />: 組み込み設定の多くは即座に保存されます。例外は上記を参照してください。
- <BzWenben jian="featureOptions.group.models" />: 補助機能は既定でチャットモデルを使います。サブエージェントには専用の自動選択スイッチがあります。
- <BzWenben jian="featureOptions.group.execution" />: 確認なしで実行できる操作を設定します。ターミナルの自動承認は既定でオンです。コマンドを個別に確認する場合はオフにしてください。
- <BzWenben jian="featureOptions.group.editor" />、<BzWenben jian="featureOptions.group.intelligence" />、<BzWenben jian="featureOptions.group.system" />：Lint の修正、通知、プランカード、ウェブ検索、ワークスペース外のファイルアクセス。
