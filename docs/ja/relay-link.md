---
title: 中継サーバーのワンクリック設定
description: 中継サーバーの運営者向け：サイトに Breezell ボタンを置くと、利用者は 1 回クリックするだけで、アドレス、キー、モデルが自動で入ります。new-api と one-hub は 1 行貼るだけです。
---

# 中継サーバーのワンクリック設定

このページは**中継サーバーを運営している方**向けです。

あなたのサービスを Breezell で使うには、本来、利用者がアドレス、キー、モデルを自分で入力します。これは間違えやすい作業です。サイトに Breezell ボタンを置くと、1 回のクリックですべて自動で入ります。

このボタンは、ただのリンクです。無料で、申請も、何かをインストールする必要もありません。

| あなたのサイト | 読むところ |
| --- | --- |
| new-api を使っている | [1 行貼るだけ](#new-api) |
| one-hub を使っている | [1 行貼るだけ](#one-hub) |
| ほかのパネル、または自作のサイト | [ボタンを置く](#own-site) |

::: tip 運営者ではなく、利用者の方へ
まず、お使いの中継サーバーのサイトに Breezell ボタンがないか探してください。ない場合は、[カスタム API](./custom-api#relay)のとおりに自分で入力するか、このページを運営者に送ってください。
:::

## 利用者にはどう見えるか {#what-users-see}

1. ボタンをクリックすると、ブラウザが Breezell を開くかどうかをたずねるので、開くを選びます。
2. Breezell が名前、アドレス、プロトコル、キー（最初と最後だけ）、モデルを表示し、追加するかどうかをたずねます。
3. **<BzWenben jian="customApiLink.add" />** を押すと、あなたのモデルがチャットのモデルメニューに表示されます。

利用者が同意するまで、Breezell は何も保存しません。この機能は無料で、利用者は Breezell アカウントにログインするだけで使えます。

先に試してみたいときは、Breezell を入れたパソコンで<a href="breezell://custom-api/add?name=Demo%20Relay&amp;baseUrl=https%3A%2F%2Frelay.example.com&amp;apiKey=sk-demo-0000000000&amp;protocol=anthropic&amp;models=claude-opus-5-6" target="_self">このサンプルリンク</a>をクリックしてください。中身は架空のデータなので、確認したらキャンセルを押してください。

## new-api {#new-api}

以下はバージョン 1.0 の画面です。0.x をお使いの場合は[旧バージョン](#new-api-old)をご覧ください。

### 1. サーバーの URL を入力する {#new-api-address}

1. **システム設定 ▸ サイトとブランド ▸ システム情報**（図の 1）を開きます。
2. **サーバーURL**（図の 2）に、サイトの公開アドレスを入力します。例：`https://relay.example.com`
3. **変更を保存**（図の 3）をクリックします。

<BzJietu ming="panel-address" />

::: warning いちばん忘れやすい手順です
new-api をインストールした直後は、ここが `http://localhost:3000` になっています。変えないままだと、利用者にはこのアドレスが渡り、絶対につながりません。
:::

### 2. チャットプリセットを追加する {#new-api-preset}

1. **システム設定 ▸ コンソールコンテンツ ▸ チャットプリセット**（図の 1）を開きます。
2. **チャットプリセットを追加**（図の 2）をクリックし、開いた小さな画面に、下の説明のとおりに入力します。
3. このページに戻ったら、**チャット設定を保存**（図の 3）をクリックします。押さないと反映されません。

<BzJietu ming="panel-presets" />

小さな画面の入力欄は 2 つだけです。

- **チャットクライアント名**（図の 1）：`Breezell` と入力します。
- **URL**（図の 2）：下の 1 行を貼り、**追加**（図の 3）をクリックします。

```text:no-line-numbers
breezell://custom-api/add?name=My%20Relay&baseUrl={address}&apiKey={key}&autoModels=1
```

<BzJietu ming="panel-add" />

この行で変えるのは 1 か所だけです。`My%20Relay` をあなたのサイトの名前に置き換えてください。日本語もそのまま書けます。空白は `%20` と書きます。

`{address}` と `{key}` はそのまま残してください。new-api が、あなたのアドレスと利用者自身のキーに自動で置き換えます。

### 3. 利用者にクリックする場所を伝える {#new-api-users}

**APIキー** のページで、キーの右側の **⋯**（図の 1）をクリックし、**チャット**（図の 2）▸ **Breezell**（図の 3）を選びます。左のメニューの **チャット** の中にもあります。

<BzJietu ming="panel-key" />

### Claude と GPT をネイティブ形式で使う（任意） {#native}

上の 1 行は OpenAI 形式で、どのモデルでも使えます。サイトが Claude と GPT のネイティブ形式にも対応しているなら、チャットプリセットをあと 2 つ追加できます。

Claude 用：

```text:no-line-numbers
breezell://custom-api/add?name=My%20Relay%20Claude&baseUrl={address}&apiKey={key}&protocol=anthropic&models=claude-opus-5-6,claude-sonnet-5-6
```

GPT 用：

```text:no-line-numbers
breezell://custom-api/add?name=My%20Relay%20GPT&baseUrl={address}&apiKey={key}&protocol=openai-responses&models=gpt-6-astra
```

`models=` のあとは、あなたのサイトにあるモデル名に置き換え、コンマで区切ります。サイトの表記と 1 文字も違わないようにしてください。

### 旧バージョン（0.x） {#new-api-old}

貼る 1 行は同じです。メニューの名前だけが違います。

1. **システム** を開き、**システム** タブの **サーバーURL** にサイトの公開アドレスを入力して、**サーバーURLを更新** をクリックします。
2. **チャット** タブに移り、**チャット設定追加** をクリックします。
3. **チャットアプリ名** に `Breezell`、**URL** に上の 1 行を入れ、**確認** をクリックしてから、**チャット設定を保存** をクリックします。

利用者は **トークン管理** で **チャット** の横の矢印をクリックし、**Breezell** を選びます。

## one-hub {#one-hub}

1. **設定 ▸ システム設定** を開き、**サーバーアドレス** にサイトの公開アドレスを `https://` から入力して、**サーバーアドレスを更新** をクリックします。ここも最初は `http://localhost:3000` なので、必ず変えてください。
2. **設定 ▸ 運営設定** を開き、**チャットリンク設定** を探して、**新增**（追加）をクリックします。
3. **名称**（名前）に `Breezell`、**链接**（リンク）に下の 1 行を入れ、**是否显示在playground**（playground に表示）のチェックを外します。
4. その行の右端にある保存アイコンをクリックし、続けて **チャットリンク設定を保存** をクリックします。

```text:no-line-numbers
breezell://custom-api/add?name=My%20Relay&baseUrl={server}&apiKey={key}&autoModels=1
```

利用者は **トークン** のページで **チャット** の横の矢印をクリックし、**Breezell** を選びます。

::: warning 気をつけること
- one-hub は `{server}`、new-api は `{address}` を使います。取り違えないでください。
- 自分でリンクを追加すると、one-hub に最初から入っている 4 つのリンクは表示されなくなります。残したい場合は、それらも追加してください。
:::

## ほかのパネル、または自作のサイト {#own-site}

ほかにも、チャットのリンクを自由に追加でき、アドレスとキーを埋め込んでくれるパネルがあります。その場合は new-api の 1 行を使い、`{address}` と `{key}` をそのパネルの書き方に変えてください。

自作のサイトでは、利用者のキーの横にボタンを置きます。

```html
<button id="add-to-breezell">Breezell に追加</button>
```

```js
document.getElementById("add-to-breezell").onclick = () => {
  const query = new URLSearchParams({
    name: "My Relay",
    baseUrl: "https://relay.example.com",
    apiKey: userKey, // この利用者自身のキー
    autoModels: "1",
  });
  location.href = `breezell://custom-api/add?${query}`;
};
```

空白、日本語、記号は `URLSearchParams` が正しく処理します。使わずに自分でリンクを組み立てる場合は、それぞれの値を先に URL エンコードしてください。

## リンクに入れられる項目 {#fields}

| 項目 | 入れるもの |
| --- | --- |
| `baseUrl` | **必須。** API のアドレス。`https://` または `http://` で始めます。最後の `/v1` はあってもなくてもかまいません。 |
| `apiKey` | **必須。** 利用者のキー。 |
| `name` | **推奨。** Breezell に表示する名前。60 文字まで。省くとアドレスのドメインが表示されます。 |
| `protocol` | **任意。** API の形式：`openai`（既定）、`openai-responses`、`anthropic`、`gemini`。 |
| `models` | **任意。** 追加するモデル名。コンマで区切ります。 |
| `autoModels` | **任意。** `1` にすると、モデル一覧を読み取り、すべてのモデルを追加します。 |

`autoModels` と `models` の選び方：

- **`autoModels=1` がいちばん簡単です。** 追加するときに利用者のキーで `/v1/models` を 1 回読み取り、そのキーで使えるモデルをすべて追加します。
- **`models=` は、書いたモデルだけを追加します。** サイトが `/v1/models` を公開していないときや、いくつかのモデルだけをすすめたいときに使います。

どちらもない場合は、アドレスとキーだけが追加され、モデルは利用者が自分で追加します。あとで新しいモデルを出したときは、利用者がカードの <BzWenben jian="box.models.fetch" /> をクリックすれば追加できます。

## 知っておいてほしいこと {#notes}

- **リンクにはキーが入っています。** ログインした利用者本人のページでだけ作ってください。お知らせ、グループ、公開ページには載せないでください。
- **アドレスは `https://` にしてください。** `http://` の場合、途中でキーを読まれるおそれがあると Breezell が利用者に知らせます。
- **1 回のクリックでカードが 1 枚増えます。** 利用者がすでに持っている設定は変わりません。もう一度クリックするとカードがもう 1 枚増えるので、余分なものは削除してください。
- **パソコンでだけ使えます。** Windows、macOS、Linux で使えます。スマートフォンのアプリは対応していません。

## うまくいかないときは {#not-working}

| 症状 | 対処 |
| --- | --- |
| クリックしても何も起きない | パソコンに Breezell 1.4.750 以降を入れ、一度開いておく必要があります。ブラウザが開くかどうかをたずねたら、許可してください。 |
| <BzWenben jian="customApiLink.address" />が `localhost` になっている | パネルのサーバーの URL がまだ変わっていません。[new-api の手順 1](#new-api-address) をご覧ください。 |
| 「<BzWenben jian="customApiLink.problem.baseUrl" />」と表示される | サーバーの URL が空か、`https://` がないか、別のパネル用の行を貼っています。new-api は `{address}`、one-hub は `{server}` です。 |
| 「<BzWenben jian="customApiLink.problem.apiKey" />」と表示される | リンクにキーが入っていません。先にあなたのサイトでキーを作ってもらってください。 |
| 追加されたが、モデルが 1 つもない | Breezell が `/v1/models` を読み取れません。`models=` でモデルを直接書いてください。 |
| モデルはあるが、チャットが失敗する | モデル名か形式が合っていません。別の `protocol` を試すか、[カスタム API の「うまくいかないときは」](./custom-api#not-working)をご覧ください。 |
