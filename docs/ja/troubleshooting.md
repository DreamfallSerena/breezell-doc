---
title: トラブルシューティング
description: macOS・Windows・Linux 向けに正しい Breezell のダウンロードを選ぶ方法と、macOS で表示される「Breezell.app は壊れています」「開発元を確認できません」という警告の解決方法を説明します。以前のバージョンに戻す方法、会話が開けない場合、Gemini のログイン、プロキシとネットワークの問題も扱います。
---

# トラブルシューティング

このページでは、インストール、起動、使用中によくある問題の解決方法をまとめています。確認された事例は順次追加します。

::: tip このページの画面について
ダウンロードページの画像は breezell.com のスクリーンショットです。サイトは英語で提供されています。macOS のダイアログとターミナル（Terminal）のウィンドウは、Mac で表示される画面がわかるように描いたものです。
:::

## 正しいダウンロードを選ぶ {#download}

[breezell.com/download](https://breezell.com/download) でダウンロードページを開きます。ページ上部にはお使いのコンピューターに合ったビルドが推奨され、その下でプラットフォームを選ぶとすべてのビルドが表示されます。

<BzJietu ming="web-download" />

| プラットフォーム | ビルド | 対象 |
| --- | --- | --- |
| macOS | Apple Silicon | M1、M2、M3、M4 以降のチップを搭載した Mac |
| macOS | Intel | Intel プロセッサを搭載した以前の Mac |
| macOS | Universal | 両方に対応する従来型のビルド |
| Windows | x64 · System / ARM64 · System | コンピューターのすべてのユーザー向けにインストールします。管理者権限が必要です |
| Windows | x64 · User / ARM64 · User | 自分のユーザーだけにインストールします。管理者権限は不要です |
| Linux | .deb | Ubuntu、Debian とその派生ディストリビューション（x64、ARM64） |
| Linux | .rpm | Fedora、RHEL、CentOS とその派生ディストリビューション（x64、ARM64） |

Mac のチップを確認するには、Apple メニュー ▸ **このMacについて**（About This Mac）を開きます。以前のリリースは、ダウンロードページ下部の **View past versions** に一覧表示されます。

## macOS に Breezell をインストールする {#install-macos}

1. ダウンロードページから、お使いの Mac に合ったビルドをダウンロードします。
2. ダウンロードしたディスクイメージを開き、**Breezell.app** を **アプリケーション**（Applications）にドラッグします。コピーが完了するまで待ちます。
3. **Finder ▸ アプリケーション** から Breezell を起動します。

## 「Breezell.app は壊れています」または「開発元を確認できません」 {#damaged}

macOS は、App Store 以外からダウンロードしたアプリに隔離属性を付けます。そのため一部の Mac では、アプリが破損していないにもかかわらず、macOS が次のような警告を表示して Breezell を開かないことがあります。

<BzXiazai ye="jinggao" />

**ゴミ箱に入れる**（Move to Trash）ではなく **キャンセル**（Cancel）をクリックし、以下の手順を一度だけ実行してください。ダウンロードページで macOS を選んだときにも、同じ手順が表示されます。

<BzJietu ming="web-download-mac" />

### 1. ターミナルを開く {#open-terminal}

**Command（⌘）+ Space** を押して Spotlight を開き、**ターミナル**と入力して **Return** キーを押します。**アプリケーション ▸ ユーティリティ ▸ ターミナル**（Applications ▸ Utilities ▸ Terminal）からも開けます。

### 2. Breezell の隔離属性を削除する {#remove-quarantine}

次のコマンドを貼り付けて **Return** キーを押します。

```bash
sudo xattr -rd com.apple.quarantine "/Applications/Breezell.app"
```

ターミナルに Mac の管理者パスワードを求められます。パスワードを入力して **Return** キーを押します。入力中の文字は表示されません。

<BzXiazai ye="zhongduan" />

何も出力されなければ、通常はコマンドが成功しています。このコマンドは **Breezell.app** の隔離属性だけを削除します。Gatekeeper と、ほかのアプリに対するセキュリティチェックはそのまま変わりません。

### 3. Breezell をもう一度開く {#reopen}

**アプリケーション**に戻り、Breezell を起動します。

::: warning セキュリティ
この手順は、公式サイトからダウンロードした Breezell に対してのみ実行してください。入手元を信頼できないアプリから隔離属性を削除しないでください。
:::

## 「No such file or directory」と表示される場合 {#no-such-file}

コマンドが `/Applications/Breezell.app` にアプリを見つけられませんでした。Breezell を **アプリケーション**に移動し、名前が正確に **Breezell.app** になっていることを確認してください。別の場所に置いている場合は、コマンド内の `/Applications/Breezell.app` を実際のパスに置き換えてください。

## 更新後に不具合が出たので以前のバージョンに戻したい {#rollback}

1. Box のサイドバー下部にある <BzWenben jian="box.updates.title" /> を開きます。
2. <BzWenben jian="perf.version.check" /> を押します。
3. 「<BzWenben jian="perf.version.versions" />」で使いたいバージョンを探し、<BzWenben jian="perf.version.switch" /> を押します。
4. Breezell を再起動すると反映されます。

インストーラーに含まれていたバージョンに戻すには、<BzWenben jian="perf.version.revert" /> を押します。戻したあとに再び更新の通知が出たら、<BzWenben jian="box.updates.card.later" /> を押してください。起きた問題の報告もお願いします。

## 会話が開けない、内容が消えた {#conversations}

まず最新バージョンに更新してください。新しいバージョンでは、会話が非常に多い、画像が多いまたは大きいときのクラッシュや、読み込みが終わらない問題を修正しています。

開けない会話には、どの状況かが表示されます。

| 画面のメッセージ | 意味 | 対処 |
| --- | --- | --- |
| <BzWenben jian="chat.loadFailed.title" /> | メッセージはこのパソコンに残っていますが、今回は読み込めませんでした。 | <BzWenben jian="chat.loadFailed.retry" /> を押します。 |
| <BzWenben jian="chat.gone.title" /> | 多くは保存前に Breezell が予期せず終了したためで、メッセージは復元できません。変更したファイルには影響しません。 | そのままメッセージを送って続けるか、<BzWenben jian="chat.gone.remove" /> を押します。 |

何分も保存できないと通知された場合は、すぐには Breezell を閉じず、大切な内容をコピーしてから私たちにご連絡ください。

## Gemini の Google アカウントログインがなくなった {#gemini}

Google アカウントで Gemini にログインする 2 つの方法は廃止されました。Gemini の API キーを使ってください（[カスタム API](./custom-api) を参照）。Google アカウントでログインしていた会話は、モデルをもう一度選び直してください。もともと API キーを使っている場合は影響ありません。

## プロキシやネットワークがプロバイダーを遮っている {#network}

まず、どの段階で止まっているかを診断します。

1. Box ▸ <BzWenben jian="box.perf.group" /> ▸ <BzWenben jian="box.perf.network" /> を開きます。
2. <BzWenben jian="netDiag.run" /> を押します。DNS、プロキシ、接続、TLS、HTTP を順に確認します。診断はキーを送らず、利用枠も消費しません。
3. 報告が必要な場合は、<BzWenben jian="netDiag.copy" /> を押します。

次に、そのプロバイダーの経路を調整します。プロバイダーで <BzWenben jian="providerNetwork.title" /> を押します。

| モード | 経路 |
| --- | --- |
| <BzWenben jian="providerNetwork.mode.direct" /> | プロキシを経由しません。 |
| <BzWenben jian="providerNetwork.mode.system" /> | パソコンの現在のプロキシ設定に従います。 |
| <BzWenben jian="providerNetwork.mode.global" /> | 常にシステムプロキシを使います。システムプロキシがオフだと、リクエストはエラーになります。 |
| <BzWenben jian="providerNetwork.mode.custom" /> | HTTP または SOCKS5 のプロキシを自分で入力します。 |

どれを選ぶかわからないときは、<BzWenben jian="providerNetwork.autoDetect" /> を押します。カスタムプロキシは <BzWenben jian="providerNetwork.probe.test" /> で確認できます。チャットには HTTPS トンネルが必要です。HTTP しか通らない場合は、SOCKS5 を試すか、HTTPS トンネルに対応したプロキシに変えてください。

## それでも解決しない場合 {#contact}

[お問い合わせページ](https://breezell.com/contact) からご連絡ください。その際は、お使いのオペレーティングシステム、Breezell のバージョン、表示されたメッセージをそのままお知らせください。
