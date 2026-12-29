---
title: アカウントと使用量
description: 1 つのプロバイダーに複数のアカウントでサインインする方法、切り替えと自動切り替え、アカウントごとの使用量の確認、サインインアカウントの書き出しと読み込みを説明します。
---

# アカウントと使用量

アカウントでサインインするプロバイダー（OpenAI Codex、GitHub Copilot など）では、複数のアカウントに同時にサインインできます。1 つを使い切ったら次に切り替わり、各アカウントの使用量も確認できます。API キーで自分のサービスに接続する場合は、[カスタム API](./custom-api) を参照してください。

アカウントでログインできるプロバイダーは、すべて複数のアカウントに対応しています。一覧は[カスタム API](./custom-api#account-sign-in)をご覧ください。

## アカウントを追加する {#add}

1. Box ▸ <BzWenben jian="tab.models" /> ▸ <BzWenben jian="box.models.nav.providers" /> を開き、使いたいサインインプロバイダーをクリックします。
2. 「<BzWenben jian="box.accounts.title" />」の一覧で <BzWenben jian="box.accounts.add" /> を押します。
3. 画面の案内に従ってサインインします。ブラウザーでサインインするか、開いたページでコードを入力します。先に <BzWenben jian="box.accounts.region" /> を選ぶプロバイダーもあります。

元のアカウントは残ります。一覧にすでにあるアカウントでサインインした場合、項目は増えません。同じメールアドレスでも、ChatGPT のワークスペースが異なれば別のアカウントとして扱われます。

スマートフォンアプリと Web 版の Box ▸ モデル でも、アカウントの一覧表示、切り替え、削除、追加ができます。

## 切り替えと管理 {#switch}

- アカウントの <BzWenben jian="box.accounts.switch" /> を押すと、そのアカウントが「<BzWenben jian="box.accounts.inUse" />」になります。すべての会話の次のリクエストはこのアカウントを使います。
- 不要なアカウントは <BzWenben jian="box.accounts.remove" /> できます。使用中のアカウントでは <BzWenben jian="box.accounts.signOut" /> になります。
- まとめて処理するには、<BzWenben jian="box.accountManage.selectMany" /> でチェックを付けてから <BzWenben jian="box.accountManage.removeSelected" /> を押します。削除すると、Breezell 内のサインイン情報が消去されます。

<BzWenben jian="box.accountManage.edit" /> を押すと、アカウントごとに設定できます。

| 設定 | 内容 |
| --- | --- |
| <BzWenben jian="box.accountManage.name" /> | 一覧でメールアドレスの代わりに表示します。空欄ならメールアドレスを表示します。 |
| <BzWenben jian="box.accountManage.network" /> | このアカウントが使う経路です：サブスクリプションと同じ、直接接続、コンピューターのプロキシ、専用のプロキシアドレス。 |
| <BzWenben jian="box.accountManage.models" /> | チェックを外したモデルは、このアカウントでは提供されません。このアカウントにしかないモデル ID を追加することもできます。 |

サインインが失効したアカウントは残されますが使われません。<BzWenben jian="box.accountManage.signInAgain" /> を押してください。<BzWenben jian="box.accountManage.alerts" /> がオンの場合、使用中のアカウントがサインアウトされると通知されます。通知は 1 アカウントにつき 1 回だけです。

## 使い切ったときに自動で切り替える {#auto-switch}

使用中のアカウントが利用枠を使い切るか制限を受けると、リクエストは自動的に次のアカウントに切り替わって続行し、どのアカウントに切り替わったかを知らせるメッセージが表示されます。

アカウント一覧の下の「<BzWenben jian="settings.accountPool" />」欄には、ほかにもオプションがあります。

- オンにすると、リクエストは有効なアカウントに振り分けられ、振り分け方法を選べます。このとき <BzWenben jian="box.accounts.switch" /> を押しても、既定のアカウントが変わるだけです。
- オフの場合は、既定のアカウントだけを使います。
- <BzWenben jian="box.accountManage.atOnce" />：同時にリクエストを処理するアカウント数を制限します。空欄または 0 は制限なしです。

アカウントプールと配布キーの全機能については、[アカウントプール](./account-pool)を参照してください。

## 使用量を確認する {#usage}

- **Box で**：プロバイダーのページのアカウント表に、各アカウントの使用量とリセットの時刻が一覧表示され、そのまま切り替えられます。
- **会話で**：入力欄の横の使用量を押すと、すべてのアカウントが一覧表示されます。現在のアカウントが残り少ないときは、どれに切り替えるとよいかを提案します。

| 画面の表示 | 意味 |
| --- | --- |
| <BzWenben jian="box.accounts.usedShare" canshu="…" /> | この期間の利用枠をどれだけ使ったかを示します。 |
| <BzWenben jian="box.accounts.resetsIn" canshu="…" /> | この利用枠があとどれくらいでリセットされるかを示します。 |
| <BzWenben jian="box.accounts.usedUp" /> | この利用枠は残っていません。手動でこのアカウントに切り替えることはできます。 |
| <BzWenben jian="box.accounts.waitsFor" canshu="…" /> | このアカウントを再び使うには、どの利用枠の回復を待つ必要があるかを示します。 |
| <BzWenben jian="box.accounts.suggested" /> | 切り替えをおすすめするアカウントです。 |

表示できる数値は、プロバイダーが何を返すかによります。一覧の更新時刻で数値の新しさがわかり、必要に応じて再読み込みできます。サインインアカウントの利用枠を使い切ると、おおよその回復時刻が表示されます。2 分以内に回復する場合は、自動で待ってから続行します。

::: tip 共有ルーム
共有ルームでメンバーにあなたのサインインアカウントのモデルを使わせると、使用量はあなたのアカウントに計上されます。
:::

## 書き出しと読み込み {#export-import}

サインインアカウントを別のコンピューターに移したり、ほかのツールから取り込んだりするための機能です。ボタンはプロバイダーのページの「<BzWenben jian="settings.accountPool" />」欄にあります。

::: warning Claude のアカウントは書き出し・読み込みできません
Claude のサインインアカウントは、書き出しや読み込みに対応しておらず、アカウントプールに入れることもできません。
:::

### 書き出し {#export}

1. <BzWenben jian="box.accountPort.export" /> を押し、アカウントにチェックを付けます。
2. ファイル形式を選びます。Breezell 独自の形式はすべての種類のアカウントに使えます。ChatGPT のアカウントでは、Sub2API と CLIProxyAPI の形式も選べます。
3. 必要に応じて <BzWenben jian="box.accountPort.passphrase" /> を入力します。読み込むときに同じパスフレーズが必要です。
4. <BzWenben jian="box.accountPort.doExport" /> を押して保存します。

ファイルの中身は有効なサインイン情報です。手に入れた人は、あなたのアカウントでサインインするのと同じことができます。大切に保管し、読み込んだら削除してください。

### 読み込み {#import}

<BzWenben jian="box.accountPort.import" /> を押してから、<BzWenben jian="box.accountPort.chooseFiles" /> を押します。複数のファイルを一度に選べます。

- ChatGPT のサインインは、Codex の auth.json、codexbar、Sub2API、CLIProxyAPI、Cockpit Tools のファイルと、Breezell が書き出したファイルを読み込めます。
- ほかの種類は、同じサインインから Breezell が書き出したファイルだけを読み込みます。
- API キーはサインインではないので、キーの方法で追加してください。

::: warning ChatGPT のアカウントを読み込むと、元のツールはサインアウトされます
読み込み時に ChatGPT でサインインを更新するため、以後このサインインを持つのは Breezell だけになります。ファイルの出どころのツール（別のコンピューターの Codex など）はサインアウトされます。それを避けたい場合は「<BzWenben jian="box.accountPort.accessOnlyOption" />」にチェックを入れてください。アクセストークンの期限が切れると、このアカウントは使えなくなります。
:::

### アカウントを Codex で使う {#use-in-codex}

OpenAI Codex のアカウントで <BzWenben jian="box.accountPort.codex" /> を押してアカウントを選ぶと、Codex のコマンドラインと拡張機能がそのアカウントを使います。元のサインインファイルは先にバックアップされます。ChatGPT のサインインは 1 か所でしか更新できないため、以後 Breezell と Codex のうち先に更新したほうが残り、もう一方はそのアカウントからサインアウトされます。
