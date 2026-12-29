---
title: パソコンの操作と音声
description: Breezell の AI にこのコンピューターの画面を見せ、マウスとキーボードでプログラムを操作させ、音声で入力したり読み上げを聞いたりする方法です。有効化、システム権限、引き継ぎと停止、制限を説明します。
---

# パソコンの操作と音声

**Computer Use** を使うと、Agent がこのコンピューターの画面を見て、マウスとキーボードでほかのアプリを操作できます。実験的な機能なので、自分でオンにする必要があります。スマートフォンには影響しません。AI にスマートフォンの画面を操作させる方法は、[AI にスマートフォンの画面を操作させる](./phone-guide#screen-control)を参照してください。

## 有効にする {#enable}

1. Box を開き、<BzWenben jian="experimental.title" /> に進みます。
2. Computer Use カードのスイッチをオンにします（カードのタイトルにはお使いのシステム名が表示されます）。
3. 会話で Agent、Entanglement、Myth のいずれかのモードを使い、してほしいことをそのまま伝えます。

カード内のオプション：

| オプション | 内容 |
| --- | --- |
| <BzWenben jian="experimental.computerUse.frame" /> | 操作中、画面の縁がオレンジ色に光ります。クリックの邪魔にならず、AI のスクリーンショットにも写りません。 |
| <BzWenben jian="experimental.computerUse.yield" /> | あなたがマウスを使っているとき、AI が待つ最長時間です。[引き継ぎと停止](#take-over)を参照してください。 |
| <BzWenben jian="experimental.computerUse.nativeTool" /> | Claude のモデルに、Anthropic がそのために訓練したパソコン操作ツールを使わせます。リクエストごとのトークンが少し増えます。 |
| <BzWenben jian="experimental.computerUse.live" /> | より高速な操作方法です。[リアルタイム画面操作](#live)を参照してください。 |

## システム権限 {#permissions}

| システム | 必要な操作 |
| --- | --- |
| Windows | カードは別のシステム権限の設定を求めません。 |
| macOS | <BzWenben jian="experimental.computerUse.macPermissions" /> |
| Linux | <BzWenben jian="experimental.computerUse.linuxPermissions" /> |

## 操作前の確認 {#approval}

- デスクトップ操作は既定で自動承認されます。事前に確認してほしい場合は、Box ▸ 機能オプション ▸ <BzWenben jian="featureOptions.toolPermissions.title" /> でオフにしてください。
- 削除の操作が検出されると確認します。
- パスワードは自分で入力してください。

::: warning オンにする前によく考えてください
AI が操作するのは、あなたの実際のデスクトップとプログラムです。大切な作業は先に保存し、何をしているかに注意してください。
:::

## リアルタイム画面操作 {#live}

<BzWenben jian="experimental.computerUse.live" /> をオンにすると、AI は一度にいくつもの操作ができ、ゲームのように常に動く画面にもリアルタイムで追従できます。画面の映像だけを見て、通常のマウスとキーボードだけを使うため、どのソフトでも使えます。オンにすると 1 ステップずつのやり方は置き換わり、Claude のパソコン操作ツールも使われなくなります。

リアルタイム操作中は、画面にパネルが表示され、次のことができます。

- 何のステップを実行しているかを確認する。
- <BzWenben jian="desktopPanel.input" /> に指示を入力して <BzWenben jian="desktopPanel.send" /> を押す。
- <BzWenben jian="desktopPanel.talk" /> を押して音声で指示する。操作中も話し続けられます。
- 質問に答えるか、<BzWenben jian="desktopPanel.open" /> を押して会話に戻る。
- パネルを <BzWenben jian="desktopPanel.fold" /> または <BzWenben jian="desktopPanel.close" />。

## 引き継ぎと停止 {#take-over}

いつでもマウスとキーボードを使えます。AI はまず待ち、あなたが使い終わると自分で続けます。設定した時間を超えて使い続けると、デスクトップは完全にあなたのものになり、返すまで AI は続行しません。

- 待ち時間は既定で 10 秒で、5、10、30 秒から選べ、最長 120 秒です。0 にすると、触れた瞬間にあなたに渡ります。
- 自分から引き継ぐには、画面または会話の <BzWenben jian="chat.control.take" />（画面では**操作を引き継ぐ**）を押します。
- 終わったら <BzWenben jian="chat.control.return" />（画面では**Breezell に戻す**）を押します。AI はウィンドウを確認し直し、あなたの変更を維持します。
- すべてを終了するには <BzWenben jian="chat.control.stop" />（画面では**終了**）を押します。

## ゲームのアンチチート {#anti-cheat}

Windows では、アンチチートを備えたゲームが実行中だと検出されると、Breezell はクリックやキー入力を一切送らず、返信でその理由を説明します。アンチチートは模擬入力を破棄することがあり、ほかのプログラムが送る入力がゲームアカウントに影響することもあります。ゲームを閉じてから、もう一度試してください。Breezell がアンチチートを回避しようとすることはありません。

## 音声 {#voice}

### 声でメッセージを入力する {#dictation}

1. Box ▸ <BzWenben jian="experimental.title" /> で <BzWenben jian="experimental.voiceInput.title" /> をオンにします。
2. 入力欄のマイクを押して話し始めると、文字が入力欄に入ります。
3. 話し終えて間が空いたら送信したい場合は、<BzWenben jian="experimental.voiceInput.autoSend" /> をオンにします。内容を手で直した場合は、あなた自身が送信します。

音声は、オンラインサービスを選ばない限り、このコンピューター上だけで認識されます。初めて話すときに音声モデルが自動でダウンロードされます。

| 設定 | 説明 |
| --- | --- |
| <BzWenben jian="experimental.computerUse.voiceEngine" /> | <BzWenben jian="experimental.computerUse.voiceEngine.fast" />は話すそばから文字が出て、中国語（普通話）、広東語、英語、日本語、韓国語に対応します。<BzWenben jian="experimental.computerUse.voiceEngine.wide" />は 30 言語に対応し、少し遅くなります。<BzWenben jian="experimental.computerUse.voiceEngine.auto" />は言語に応じて選びます。<BzWenben jian="experimental.computerUse.voiceEngine.online" />も使えます。 |
| <BzWenben jian="experimental.computerUse.voiceLanguage" /> | 1 つの言語だけを話す場合は、それを指定すると認識が正確になります。 |
| <BzWenben jian="voice.source" /> | マイク、システム音声、またはその両方です。Windows のシステム音声にはすべてのプログラムの音が含まれます。オンライン認識を使う場合、音声はそのサービスに送られます。 |
| <BzWenben jian="experimental.computerUse.voiceShortcut" /> | 既定は `Ctrl+Alt+M`（macOS は `Control+Option+M`）で、変更できます。 |

Windows でコンポーネントが不足していると表示された場合は、Microsoft Visual C++ 再頒布可能パッケージ（x64）をインストールしてから、もう一度マイクを押してください。マイクが使えないときは、システムのプライバシー設定で許可してください。

### AI に話しかける・返信の読み上げ {#replies}

リアルタイム画面操作がオンのときは、どのソフトや全画面のゲーム上でもショートカットキーを押せば、そのまま AI に話しかけられます。<BzWenben jian="experimental.computerUse.voiceReplies" /> をオンにすると、デスクトップのパネルに話しかけたときに、AI が書いた内容をシステムの音声が読み上げます。あなたが話し始めると読み上げは止まります。
