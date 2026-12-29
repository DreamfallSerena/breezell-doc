---
title: アカウントプール
description: API キーとサインインアカウントをアカウントプールにまとめて、ほかのエージェントやプログラムから使い、上限と有効期限のあるキーを発行します。
---

# アカウントプール

アカウントプールは、API キーとサブスクリプションのサインインを 1 か所にまとめます。同じモデルに複数の提供元があるときは、1 つが失敗するか使い切ると次に切り替えます。このコンピューター上にゲートウェイを開いて、Claude Code、Codex やほかのアプリから使えるようにしたり、他人や別のコンピューターにキーを発行したりすることもできます。

Box ▸ <BzWenben jian="tab.models" /> ▸ <BzWenben jian="settings.accountPool" /> を開きます。プラグインを入れなくても使えます。

| タブ | 用途 |
| --- | --- |
| <BzWenben jian="box.accountPool.tab.start" /> | いくつかのステップでキーとサブスクリプションをプールに入れます。各ステップはスキップできます。 |
| <BzWenben jian="box.accountPool.tab.routes" /> | チャネル、キー、ルートを管理します。 |
| <BzWenben jian="box.accountPool.groups" /> | 複数の提供元に、方針に従って分担させたり、互いに引き継がせたりします。 |
| <BzWenben jian="box.accountPool.tab.connect" /> | ゲートウェイを起動して、エージェントを接続します。 |
| <BzWenben jian="box.accountPool.tab.share" /> | 他人、別のコンピューター、ツールにキーを発行します。 |
| <BzWenben jian="box.models.tab.monitor" /> / <BzWenben jian="box.models.tab.logs" /> | 状態とリクエストの記録を確認します。 |

## キーとアカウントを入れる {#add}

- <BzWenben jian="box.accountPool.newChannel" /> を押し、プロバイダーのアドレスとキーを貼り付けます。カスタムサービスの追加の基本は[カスタム API](./custom-api) を参照してください。
- 同じプロバイダーの複数のキーは、1 行に 1 つずつまとめて貼り付けられます。
- <BzWenben jian="box.accountPool.import.open" /> を押すと、このコンピューターの Claude Code、Codex、CC Switch、Magpie に設定されたプロバイダーを一覧できます。チェックして追加するまで、何も加わりません。
- サインインアカウントは、先に[アカウントと使用量](./accounts-and-usage#add)の手順でサインインしてください。Claude のサインインアカウントはアカウントプールに入れられません。

## ルーティンググループ {#groups}

ルーティンググループでは、同じモデルの複数の提供元を、順番どおり、ラウンドロビン、最小負荷、最初の文字が最も速いものなど、選んだ方針で使えます。モデルに別名を付けたり、既定のグループを指定したりすることもできます。変更したら <BzWenben jian="box.accountPool.preview" /> でシミュレーションしてください。接続せず、利用枠も消費しません。

## エージェントやプログラムを接続する {#connect}

1. <BzWenben jian="box.accountPool.tab.connect" /> を開き、<BzWenben jian="box.accountPool.connect.save" /> を押します。
2. 使うツールを選びます：Claude Code、Codex、OpenCode、Gemini CLI、または OpenAI か Anthropic のベース URL とキーを入力できるほかのアプリ。
3. Breezell に設定ファイルを書き換えてもらうか（書き込む前に確認し、元のファイルは保存されて <BzWenben jian="box.accountPool.agentFiles.restore" /> を押せます）、画面の内容をコピーして自分で設定します。

注意事項：

- ゲートウェイは Breezell が起動している間だけ動きます。Breezell を閉じたあともサービスを続けたい場合は、「Breezell Model Gateway」プラグインをインストールできます。
- WSL や SSH 経由で動くエージェントは、内容を自分でそちらにコピーして設定してください。
- Breezell でサインインしたモデルもゲートウェイで提供するには、「<BzWenben jian="box.accountPool.connect.signIns" />」を別途オンにします。

## 他人にキーを発行する {#share}

<BzWenben jian="box.accountPool.tab.share" /> で、人、コンピューター、ツールごとにキーを 1 つずつ作ります。キーは作成時に一度だけ表示されるので、その場でコピーしてください。各キーには次を設定できます。

| 項目 | 説明 |
| --- | --- |
| <BzWenben jian="box.accountPool.share.models" /> | すべてのモデル、またはチェックしたいくつかのモデルだけ。 |
| <BzWenben jian="box.accountPool.share.limits" /> | 1 分あたり・1 日あたりのリクエスト数、1 日・1 か月のトークン数、リクエストとトークンの総量。空欄は無制限です。 |
| <BzWenben jian="box.accountPool.share.expires" /> | 有効期限。空欄なら取り消すまで有効です。 |
| <BzWenben jian="box.accountPool.share.account" /> | 特定のサインインアカウントに固定します。そのアカウントが使えないとキーにはエラーが返り、別のアカウントには切り替わりません。 |

1 日のカウントは午前 0 時に、月のカウントは 1 日にリセットされます。基準はこのコンピューターの時刻です。キーは一時停止でき、<BzWenben jian="box.accountPool.sharing.revoke" /> もできます。取り消しはすぐに反映され、処理中の回答も中断されます。

キーはこのコンピューター上では常に使えます。ほかのコンピューターから接続させるには、次のいずれかを別途有効にする必要があります。

- **ローカルネットワーク**：<BzWenben jian="box.accountPool.sharing.title" />。通信は暗号化されないため、信頼できるネットワークでだけオンにしてください。
- **トンネルまたはリバースプロキシ**：Cloudflare Tunnel、ngrok、frp、nginx をゲートウェイに向けます。HTTPS のアドレスを使ってください。

## 使う前に知っておくべきリスク {#risks}

::: warning キーを手にした人は、あなたのアカウントを使っています
- 相手の使用量と料金は、あなたのキーとサブスクリプションに計上されます。上限と有効期限を設定し、使わなくなったら取り消してください。
- プロバイダーによっては、他人があなたのアカウントを使うことを認めていません。サインインのモデルを共有する前に規約を確認し、許可される場合だけ（自分の端末にだけ、など）有効にしてください。
- プールに入れたキーとアカウントのファイルは機密情報です。他人に送らないでください。
:::

<BzWenben jian="box.accountPool.redact" /> をオンにすると、認識できたキーやメールアドレスを送信前に置き換えますが、すべてを認識できるとは限りません。
