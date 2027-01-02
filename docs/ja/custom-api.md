---
title: カスタム API（BYOK）
description: 自分の AI キーを Breezell につなぎます。公式キー、中継サーバー、ChatGPT や Copilot のアカウントでのサインインに対応。画像を見ながら順番に進めます。
---

# カスタム API（BYOK）

ほかの場所で買った AI サービスを、Breezell で使いたいですか？ このページでは、そのつなぎ方を説明します。

やることは 3 つだけです。**キーを貼る、モデルを選ぶ、会話を始める**。つないだあとの料金は、そのサービスから請求されます。Breezell の利用枠は使いません。この機能は無料です。必要なのは、Breezell アカウントへのサインインだけです。

BYOK は Bring Your Own Key の略で、「自分のキーを持ち込む」という意味です。

## 何を持っていますか？ {#which-way}

まず、手元にあるものを確認して、そのまま該当する節に進んでください。

| 手元にあるもの | 例 | 読むところ |
| --- | --- | --- |
| 公式サイトで作ったキー | Anthropic、OpenAI、DeepSeek、Gemini | [方法 1](#official-key) |
| Web アドレスとキーのセット | 中継サーバー、会社のゲートウェイ、自分で立てたサーバー | [方法 2](#relay) |
| アカウントだけで、キーはない | ChatGPT Plus、GitHub Copilot | [方法 3](#account-sign-in) |
| どれもない | まだ何も買っていない | Breezell のモデルを選べばすぐ使えます。このページは読まなくて大丈夫です |

::: tip ほかのツールで設定済みなら、入れ直す必要はありません
このパソコンの Claude Code、Codex、CC Switch、Magpie のどれかでサービスを設定済みですか？ その場合は <BzWenben jian="tab.models" /> ▸ <BzWenben jian="settings.accountPool" /> を開き、<BzWenben jian="box.accountPool.import.open" /> を押します。使いたいものにチェックを入れて追加すれば完了です。

中継サーバーのサイトによっては、「Breezell に追加」のようなリンクがあります。クリックすると、まず Breezell が確認してきます。あなたが同意すると、Web アドレス、キー、モデルがまとめて入力されます。

中継サーバーを運営している方は、[中継サーバーのワンクリック設定](./relay-link)を見て、サイトにこのリンクを置いてください。
:::

## よく出てくる 6 つの言葉 {#words}

このあと何度も出てくるので、一度目を通してください。

| 言葉 | かんたんな説明 | 見た目の例 |
| --- | --- | --- |
| <BzWenben jian="settings.apiKey" /> | サービスが発行してくれる、パスワードのような文字列です。これを手に入れた人は、あなたのお金を使えます。ほかの人に送らないでください。 | `sk-ant-api03-...` |
| <BzWenben jian="settings.baseUrl" />（Base URL） | サービスの Web アドレスです。Breezell はここにあなたのメッセージを送ります。公式キーを使うときは、入力しなくて大丈夫です。 | `https://relay.example.com` |
| モデル ID | そのサービスでのモデルの名前です。1 文字でも違うと使えません。 | `claude-opus-5-5` |
| <BzWenben jian="settings.sectionProtocol" /> | サービスに通じる話し方の形式で、言葉の種類のようなものです。選び間違えると相手に通じず、リクエストは失敗します。公式キーを使うときは、選ばなくて大丈夫です。 | OpenAI、Anthropic |
| 中継サーバー | あなたのリクエストを Anthropic や OpenAI などの会社に取り次ぐ、別の会社などのサービスです。 | 多くの場合、Web アドレスとキーを 1 つずつもらえます |
| トークン | モデルが文章の長さを数える単位です。料金もこれをもとに計算されます。 | 200K は 20 万、1M は 100 万 |

## まず設定ページを開く {#open-settings}

3 つの方法は、どれもここから始まります。

**1. タイトルバーの左側にある Box をクリックします。**

<BzJietu ming="win-box" />

**2. 上の <BzWenben jian="tab.models" />（図の 1）をクリックし、次に左の <BzWenben jian="box.models.nav.providers" />（図の 2）をクリックします。**

<BzJietu ming="step2-models" />

このページには 4 つのタブがあり、それぞれが 1 つの使い方に対応しています。

| タブ | 何に使うか |
| --- | --- |
| <BzWenben jian="box.models.group.breezell" /> | Breezell のモデルです。設定はいりません。 |
| <BzWenben jian="box.models.group.signin" /> | [方法 3](#account-sign-in)：アカウントでサインインします。 |
| <BzWenben jian="box.models.group.api" /> | [方法 1](#official-key)：公式キーを使います。 |
| <BzWenben jian="box.models.group.compat" /> | [方法 2](#relay)：中継サーバーを使います。名前に OpenAI とありますが、Claude、Gemini、DeepSeek などのモデルもここでつなぎます。 |

ページに <BzWenben jian="box.models.gate.signIn" /> と表示されたら、先にサインインしてから進んでください。

::: details Box が見つからない、または左側に文字がないときは？
- 右上の歯車アイコンをクリックして **Breezell Settings** を選ぶと、同じページが開きます。
- または、コマンドパレットを開いて `Breezell: Open Settings` を実行します。
- ウィンドウの幅が狭いと、左の一覧はアイコンだけになります。ウィンドウを横に広げると、文字が表示されます。

<BzJietu ming="win-gear" />
:::

## 方法 1：公式キー {#official-key}

ここでは Anthropic（Claude）を例にします。OpenAI、DeepSeek、Gemini などほかの会社でもやり方は同じです。クリックするカードが違うだけです。

### 1. サービスを提供する会社を探す

1. <BzWenben jian="box.models.group.api" />（図の 1）をクリックします。
2. 検索欄に会社の名前を入力します。たとえば `Anthropic` です（図の 2）。
3. その会社のカード（図の 3）をクリックすると、横から専用の画面が出てきます。

<BzJietu ming="a1-anthropic" />

### 2. キーを貼る

1. 右上の <BzWenben jian="box.models.editConfig" /> をクリックします。
2. 入力欄にキーを貼り付けます（図の 1）。
3. キーがまだない場合は、**Get your API Key**（図の 2）をクリックします。ブラウザで公式サイトが開きます。そこでキーを 1 つ作り、コピーして戻って貼り付けます。

<BzJietu ming="a2-key" />

保存ボタンはありません。貼り付けると自動で保存され、名前の横の表示が <BzWenben jian="box.models.configured" /> に変わります。コピーのときに余分な空白や引用符が入っても、Breezell が自動で取り除きます。

会社によっては、プランを選ぶ項目があります。たとえば Zhipu AI、Moonshot AI、Qwen、OpenCode です。自分が買ったプランを選んでください。

### 3. 使いたいモデルをオンにする {#a3}

下の一覧は、この会社のモデルです。右のスイッチをオンにすると、そのモデルが会話のモデルメニューに出ます。オフにすると出ません。最初は、新しいモデルのいくつかだけがオンになっています。

<BzJietu ming="a3-models" />

それぞれのモデル名の下には、小さな文字で次の情報が順に並んでいます。

- **コンテキスト**：一度に読める文章の長さです。たとえば 1M です。
- **価格**：100 万トークンあたりの米ドル価格です。入力（あなたが送る分）と出力（モデルが返す分）に分かれています。実際の料金は、その会社の請求書が正しい金額です。
- **アイコン**：そのモデルにできることです。<BzWenben jian="box.models.filter.vision" />、<BzWenben jian="box.models.filter.tools" />、<BzWenben jian="box.models.filter.reasoning" />、<BzWenben jian="box.models.filter.web" /> があります。

使いたいモデルが一覧にないときは、<BzWenben jian="box.models.fetch" /> をクリックします。Breezell が会社から最新の一覧を取得します。

これで設定は完了です。次は[会話で使う](#use-claude-in-chat)に進んでください。

## 方法 2：中継サーバー、ゲートウェイ、自分で立てたサーバー {#relay}

中継サーバーのサイトに Breezell ボタンがあれば、クリックするだけで自動で入力されるので、この節は読まなくてもかまいません。

始める前に、次の 3 つを用意してください。ふつうは、サービスの説明書かキーのページに書いてあります。

- **Web アドレス**。たとえば `https://relay.example.com`
- **キー**。たとえば `sk-...`
- **使えるモデル**。たとえば Claude、GPT、DeepSeek

### 1. カードを追加する

1. <BzWenben jian="box.models.group.compat" />（図の 1）をクリックします。
2. <BzWenben jian="box.models.addCompat" />（図の 2）をクリックすると、入力フォームがすぐに開きます。

<BzJietu ming="b1-compat" />

追加したサービスは、1 枚のカードになります（図の 3）。あとで直すときは、カードをクリックしてから <BzWenben jian="box.models.editConfig" /> をクリックします。1 つのサービスにつきカードは 1 枚で、何枚でも追加できます。

### 2. 図の番号に合わせて入力する

<BzJietu ming="b2-form" />

| 図の番号 | 項目 | 何を入れるか |
| --- | --- | --- |
| 1 | <BzWenben jian="settings.nickname" /> | 自分でわかる名前を付けます。たとえば `Claude Relay` です。30 文字までです。 |
| 2 | <BzWenben jian="settings.baseUrl" /> | サービスから教えられた Web アドレスです。先頭に `https://` か `http://` が必要です。 |
| 3 | <BzWenben jian="settings.apiKey" /> | サービスからもらったキーです。 |
| 4 | <BzWenben jian="settings.sectionProtocol" /> | 使いたいモデルに合わせて選びます。下の表を見てください。 |
| 5 | <BzWenben jian="settings.requestUrl" /> | 入力はいりません。Breezell が実際に接続する完全なアドレスです。次の手順で確認に使います。 |

ここにも保存ボタンはありません。入力すると自動で保存されます。<BzWenben jian="settings.endpointPreset" /> は、そのままで大丈夫です。

**<BzWenben jian="settings.sectionProtocol" />はどれを選ぶ？** 使いたいモデルで決めます。

| 使いたいモデル | まずこれを選ぶ | だめならこれに変える |
| --- | --- | --- |
| Claude | **Anthropic** | OpenAI |
| GPT | **Responses** | OpenAI |
| Gemini | **Gemini** | OpenAI |
| DeepSeek、Kimi、GLM、Qwen、その他のモデル | **OpenAI** | サービスの説明書に書いてあるもの |

それでも迷うときは、**OpenAI** を選んでください。対応しているサービスがいちばん多い形式です。

::: tip 同じサービスで Claude と GPT の両方を使いたいときは？
カードを 2 枚追加します。Web アドレスとキーは同じものを入れ、<BzWenben jian="settings.sectionProtocol" />だけをそれぞれに合わせて選びます。
:::

### 3. 接続先のアドレスを確認する

図の 5 を見てください。サービスの説明書に書かれたアドレスと同じになっているはずです。Web アドレスの最後に `/v1` があってもなくても大丈夫です。Breezell が自動で正しくつなぎます。

| 入力した Web アドレス | 接続先のアドレス（Anthropic を選んだ場合） |
| --- | --- |
| `https://relay.example.com` | `https://relay.example.com/v1/messages` |
| `https://relay.example.com/v1` | `https://relay.example.com/v1/messages` |
| `https://relay.example.com/claude` | `https://relay.example.com/claude/v1/messages` |

**OpenAI** を選んだ場合も同じしくみです。最後が `/v1/chat/completions` になる点だけが違います。

説明書と違うときは、同じになるまで<BzWenben jian="settings.baseUrl" />を直してください。

### 4. モデルを追加する

新しいカードには、まだモデルがありません。自分で追加します。

1. <BzWenben jian="box.models.fetch" />（図の 1）をクリックします。Breezell が、どんなモデルがあるかをサービスに問い合わせます。
2. 使いたいモデルにチェックを入れます。
3. <BzWenben jian="box.models.addSelected" />（図の 2）をクリックします。

<BzJietu ming="b5-fetch" />

モデルの一覧を出さないサービスもあります。その場合は、左の検索欄にモデル ID を入力して、<BzWenben jian="box.models.add" /> をクリックします。ID は、サービスの表記と完全に同じでなければなりません。`anthropic/claude-opus-5-5` のように、前に会社名を付けるサービスもあります。

### 5. 使えるかテストする

<BzWenben jian="box.models.health.checkSlot" />（図の 1）をクリックします。Breezell が、このカードのすべてのモデルに短いリクエストを 1 つずつ送ります。

<BzJietu ming="b6-check" />

- **印がない**：使えます。
- **<BzWenben jian="box.models.health.ribbonFail" />**：使えません。印にマウスを合わせると理由が表示されます。そのあと[うまくいかないときは](#not-working)と見比べてください。
- **<BzWenben jian="box.models.health.ribbonTimeout" />**：60 秒待っても返事がありませんでした。

モデルの一覧を出さないサービスでは、実際には使えるモデルも、検査ですべて失敗になります。その場合は、会話で一言送ってみるのがいちばん確実です。

これで設定は完了です。次は[会話で使う](#use-claude-in-chat)に進んでください。

## 方法 3：アカウントでサインインする（キーは不要） {#account-sign-in}

ChatGPT Plus / Pro や GitHub Copilot などの有料プランがあれば、アカウントにサインインするだけで使えます。使った分は、そのプランかアカウントの残高から引かれます。

### 1. サービスを選ぶ

<BzWenben jian="box.models.group.signin" />（図の 1）をクリックし、アカウントを持っているサービスのカードをクリックします。

<BzJietu ming="signin-tiles" />

### 2. サインインする

カードをクリックしたら、まず右上の <BzWenben jian="box.models.editConfig" /> を、次に <BzWenben jian="box.models.group.signin" /> をクリックします。そのあとは、次の 2 つのどちらかになります。

**Web ページが開いてサインインする場合（例：OpenAI Codex）。** ブラウザで OpenAI のサインインページが開きます。ChatGPT Plus か Pro のアカウントでサインインして、Breezell に戻れば完了です。無料の ChatGPT アカウントでは、Codex は使えません。

<BzJietu ming="signin-codex" />

**確認コードを入力する場合（例：GitHub Copilot）。** Breezell が GitHub の Web ページを開き、確認コードを表示します。そのコードを Web ページに入力して、許可してください。ブラウザが自動で開かないときは、<BzWenben jian="box.subscription.reopen" /> をクリックするか、コードの下の Web アドレスをブラウザに貼り付けます。

<BzJietu ming="signin-copilot-code" />

サインインに成功すると、カードにあなたのアカウントと使用量が表示されます。サインアウトするには、アカウントの右のアイコンをクリックします。別のアカウントを追加するには、<BzWenben jian="box.accounts.add" /> をクリックします。

<BzJietu ming="signin-copilot-done" />

ほかのサービスも同じやり方です。アカウントがいくつもある場合は、[アカウントと使用量](./accounts-and-usage)と[アカウントプール](./account-pool)を見てください。

### 3. 使いたいモデルをオンにする

[方法 1 の手順 3](#a3) と同じように、モデルの一覧でスイッチをオンにします。

## 会話で使う {#use-claude-in-chat}

### モデルを選ぶ

1. タイトルバーの **Agents** か **IDE** をクリックして、会話に戻ります。
2. 入力欄の下にあるモデル名をクリックして、モデルメニューを開きます。
3. 自分のモデルを探してクリックします。

| 使った方法 | メニューのどこにあるか |
| --- | --- |
| 方法 1：公式キー | 上の <BzWenben jian="box.models.group.api" /> タブ |
| 方法 2：中継サーバー | いちばん下の **OpenAI-Compatible** をクリックしてから、自分で付けた名前を探す |
| 方法 3：アカウントでサインイン | 上の <BzWenben jian="settings.providersTabSignIn" /> タブ |

公式キーのモデルはここにあります。

<BzJietu ming="chat-picker-api" />

中継サーバーのモデルは、先にいちばん下の **OpenAI-Compatible** をクリックします。

<BzJietu ming="chat-picker-compat" />

アカウントでサインインしたモデルはここにあります。

<BzJietu ming="signin-picker" />

### 最初のメッセージを送る

「こんにちは」と入力して送ります。返事が来れば、設定はすべて完了です。

<BzJietu ming="chat-reply" />

### Context、Reasoning、Fast {#context-reasoning-and-fast}

メニューのモデルにマウスを合わせると、横にいくつかの項目が出ます。**迷ったら変えなくて大丈夫です**。ほとんどの場合、初期設定のままで問題ありません。

<BzJietu ming="chat-options" />

| 項目 | かんたんな説明 | 変えるとき |
| --- | --- | --- |
| **Context** | 一度に読める文章の長さです。Claude の初期設定は `200K` で、`1M` に変えられます。 | 会話がとても長いときや、たくさんのファイルを読ませるときは `1M` を選びます。 |
| **Reasoning** | 答える前に、まず考えます。 | もっと早く返事がほしいときはオフにします。必ず考えるモデルもあり、その場合はオフにできません。 |
| **Effort** | どれくらい深く考えるかです。**Faster** に近いほど速く、**Smarter** に近いほどていねいです。 | 難しい問題は **Smarter** 側へ、ちょっとしたことは **Faster** 側へ動かします。 |
| **Fast** | 返事が速くなりますが、料金が高くなります。Claude では約 2.5 倍速く、料金は 2 倍です。 | 急いでいるとき。 |

出てくる項目はモデルごとに違います。見当たらない項目は、そのモデルにはありません。選んだ内容は、`claude-opus-5-5 200K Medium` のようにモデル名の後ろに表示されます。内容はモデルごとに記憶されます。

## うまくいかないときは {#not-working}

まず、次の 3 つを順に確認してください。ほとんどの問題は、このどれかが原因です。

1. **アドレスは合っていますか？** <BzWenben jian="settings.requestUrl" />が、サービスの説明書と同じになっている必要があります。
2. **キーは合っていますか？** もう一度コピーして貼り直してください。期限が切れていないこと、アカウントに残高があることも確認します。
3. **<BzWenben jian="settings.sectionProtocol" />とモデル ID は合っていますか？** 別の<BzWenben jian="settings.sectionProtocol" />に変えて、もう一度 <BzWenben jian="box.models.health.checkSlot" /> を押します。

それでもだめなときは、画面に出ているメッセージを下の表で探してください。

| 画面に出るもの | 意味 | どうするか |
| --- | --- | --- |
| <BzWenben jian="box.models.fetchNeedsEndpoint" /> | Web アドレスがまだ入力されていません。 | <BzWenben jian="settings.baseUrl" />を入力します。 |
| <BzWenben jian="box.models.fetchNeedsKey" /> | キーがまだ入力されていません。 | キーを貼り付けます。 |
| <BzWenben jian="box.models.fetchAuthFailed" /> | サービスがこのキーを受け付けません（401 または 403）。 | キーをコピーし直し、このサービスが発行したものか確認します。プランや IP アドレスを制限しているサービスもあります。 |
| <BzWenben jian="box.models.fetchFailed" /> … | Web アドレスが違うか、サービスがモデルの一覧を出していません。 | まず<BzWenben jian="settings.requestUrl" />を確認します。アドレスが正しければ、モデル ID を自分で入力します。 |
| <BzWenben jian="box.models.fetchAlreadyHaveAll" /> | すべてのモデルがもう追加されています。 | 何もしなくて大丈夫です。 |
| <BzWenben jian="box.models.health.errTimeout" /> | 長く待っても返事がありません。 | Web アドレス、ネットワーク、プロキシを確認します。 |
| <BzWenben jian="box.models.health.errConnect" /> | この Web アドレスにつながりません。 | アドレスの打ち間違いがないか確認し、次にネットワークとプロキシを確認します。 |
| <BzWenben jian="box.models.health.errHttp" /> | つながりましたが、サービスがエラーを返しました。 | ほとんどの場合、<BzWenben jian="settings.sectionProtocol" />の選び間違いか、Web アドレスの間違いです。 |
| 長く待ったあと、返事が一度に全部出る | サービスが返事を少しずつ送っていません。 | [ストリーミングの確認](#streaming)で調べるか、**Effort** を下げます。 |
| 内容が 200K を超えると失敗する | サービスが 1M に対応していないか、特別なヘッダーが必要です。 | **Context** を `200K` に戻すか、[カスタムヘッダー](#headers)を見てください。 |

## くわしい設定：必要になったら読む {#advanced}

ふつうに使うなら、ここまでの手順で十分です。以下は、必要になったときに読んでください。

### モデルのメニュー {#model-menu}

各モデルの右に **⋯** ボタンがあります。中継サーバーのカードでは、<BzWenben jian="box.models.useInChat" />、<BzWenben jian="box.models.pin" />、<BzWenben jian="box.models.copyName" />、<BzWenben jian="box.models.advanced" />を開く、<BzWenben jian="box.models.remove" />ができます。

<BzJietu ming="menu" />

### 価格を設定する {#price}

Breezell が表示するのは、内蔵の参考価格です。あなたの中継サーバーの料金は違うかもしれません。モデル名の下の価格をクリックします（価格がないときは <BzWenben jian="box.models.editPrice" /> と表示されます）。そして、中継サーバーの 100 万トークンあたりの米ドル価格を入力します。それ以降、<BzWenben jian="tab.models" /> ▸ <BzWenben jian="box.usage.tab.tokens" /> の料金はこの価格で計算されます。

### カスタムヘッダーと Claude の 1M {#headers}

サービスから追加のヘッダーを送るように指定されたときだけ入力します。それ以外は、<BzWenben jian="settings.customHeaders" /> は `{}` のままで大丈夫です。

<BzJietu ming="b4-headers" />

中継サーバーによっては、次のヘッダーを受け取ってはじめて、200K を超える内容を受け付けます。図の **Claude 1M** をクリックすると、自動で入力されます。

```json
{
  "anthropic-beta": "context-1m-2025-08-07"
}
```

自分で入力するときは、名前と中身の両方を半角の二重引用符 `"` で囲みます。最後の行の後ろにはカンマを付けません。入力したら、会話のモデルメニューで **Context** も `1M` に変えてください。

### 返事が少しずつ届くか調べる {#streaming}

<BzWenben jian="box.models.group.compat" /> タブで <BzWenben jian="box.models.checkConnectivity" /> をクリックすると、複数のカードをまとめて調べられます。その中の <BzWenben jian="box.models.health.checkStreaming" /> で、次のことがわかります。

| 結果 | 意味 |
| --- | --- |
| <BzWenben jian="box.models.health.stream.streaming" /> | 返事は少しずつ表示されます。 |
| <BzWenben jian="box.models.health.stream.heldThinking" /> | 考えている間は何も出ず、そのあと表示が始まります。**Effort** を下げると、待ち時間が短くなります。 |
| <BzWenben jian="box.models.health.stream.buffered" /> | 返事の全体が、最後に一度に表示されます。これはサービス側で直してもらう必要があります。 |

### モデルの詳細設定 {#model-settings}

Breezell はよく使われるモデルを知っていて、上限を自動で入力します。ほとんどの人は変える必要がありません。開く必要があるのは、次の 3 つの場合だけです。

- 中継サーバーがモデルの名前を変えている。たとえば `my-claude`。
- Breezell が、このモデルはわからないと表示する。
- 中継サーバーで使える長さが、公式より短い。

モデルの **⋯** メニューから<BzWenben jian="box.models.advanced" />を開きます。先に <BzWenben jian="models.enableCustomSettings" /> をオンにすると、下の設定を変えられます。

<BzJietu ming="advanced" />

名前が変えられた Claude モデルを設定するときは、次の表をそのまま写してください。

| 設定 | `claude-fable-5-1` | `claude-opus-5-5` | `claude-sonnet-5-5` | `claude-haiku-5-5` |
| --- | --- | --- | --- | --- |
| コンテキストの長さ（短い方／長い方） | 200K / 1M | 200K / 1M | 200K / 1M | 200K / 1M |
| <BzWenben jian="models.outputTokenSpace" /> | 16384 | 16384 | 16384 | 16384 |
| <BzWenben jian="models.reasoningOutputReserve" /> | 64000 | 64000 | 64000 | 64000 |
| <BzWenben jian="models.canTurnOff" /> | オフ | オフ | オフ | **オン** |
| <BzWenben jian="models.reasoningEffortDefault" /> | High | Medium | High | Medium |
| <BzWenben jian="models.supportsFast" /> | オフ | **オン** | オフ | オフ |
| <BzWenben jian="models.systemMessage" /> | system-role | system-role | system-role | system-role |
| <BzWenben jian="models.toolFormat" /> | Anthropic Style | Anthropic Style | Anthropic Style | Anthropic Style |

この表は、<BzWenben jian="settings.sectionProtocol" />で **Anthropic** を選んだカード用です。**OpenAI** を選んだ場合は、<BzWenben jian="models.toolFormat" />は `OpenAI Style` のままにしてください。また、**Fast** はありません。

数字は `128k` や `1m` のようにも書けます。中継サーバーで使える値より大きくしないでください。大きいと、リクエストが失敗します。

## よくある質問

**公式キーと中継サーバーは、同時に使えますか？**
使えます。お互いに影響はありません。どちらもモデルメニューに出て、会話ごとに違うモデルを選べます。

**中継サーバーはいくつも追加できますか？**
できます。中継サーバー 1 つにつきカード 1 枚で、何枚でも追加できます。同じ中継サーバーのキーをいくつも持っていて、順番に使いたい場合は、[アカウントプール](./account-pool)を見てください。

**料金は誰に払いますか？**
あなたにキーを発行したサービスに払います。Breezell の利用枠は減りません。使ったトークンの量は、<BzWenben jian="tab.models" /> ▸ <BzWenben jian="box.usage.tab.tokens" /> で確認できます。

**キーを安全な場所にしまっておきたいときは？**
<BzWenben jian="box.tabs.box" /> タブの左にある <BzWenben jian="box.vault.group" /> を使います。Web アドレスとキーは、パソコンのパスワード保管機能（キーチェーン）に保存されます。あとでカードに自動で入力することもできます。
