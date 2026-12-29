---
title: プラグイン
description: Breezell のマーケットからプラグインを入れる方法と、Breezell API で自作する方法。
---

# プラグイン

Breezell のプラグインは VS Code 拡張機能で、`vscode.breezell` も備えているため、Breezell 本体（チャット、Agent、モデル選択、エディター自身の画面）と連携できます。プラグインは Breezell にサインインしている間だけ動作し、サインアウトすると停止します。

## インストールと管理

**Box ▸ プラグイン** を開きます。マーケットには公開済みのプラグインがすべて並び、検索、カテゴリでの絞り込み、オープンソースとクローズドソースの切り替え、ページ送りができます。各カードには「インストール」「開く」、有効スイッチ、「アンインストール」があります。

- **インストール済み**：プラグインごとに 1 行で、状態、バージョン、提供元、ライセンス、ID と、「ウィンドウ」「追加するもの」「権限」のカードを表示します。
- **開発**：テンプレートからプラグインを作成し、コードからマーケット公開までの手順を示します。
- **ローカルの .vsix をインストール**：自分でパッケージしたものをインストールします。チェックサムが公開版と一致しないパッケージはインストールされません。
- **更新**：**インストール済み** で新しいバージョンに更新します。プラグインは必要な Breezell のバージョンを指定できます。より新しいバージョンが必要な場合はダウンロードもインストールもせず、更新の案内で先に Breezell を更新するよう求めます。
- **アイコン**：プラグインのページには、インストール済みプラグイン自身のアイコンが表示されます。

パネルやウィンドウを追加するプラグインは、Box のサイドバーの「プラグイン」にも表示されます。

## Breezell Office {#office}

Breezell Office はマーケットにあるプラグインで、Breezell の中でオフィスファイルを開いて編集できます。Breezell 1.4.775 以降が必要です。

1. **Box ▸ プラグイン** を開き、マーケットで **Breezell Office** を検索します。
2. 「インストール」を押します。
3. Breezell でファイルを開くと、そのまま表示して編集できます。

| 種類 | ファイル |
|---|---|
| 表計算 | xlsx、xlsm、xltx、xltm、csv、tsv、および xls、xlsb、ods、et |
| 文書 | docx、docm、dotx、dotm、および doc、rtf、odt、wps |
| プレゼンテーション | pptx、pptm、ppsx、potx、および ppt、pps、dps |
| PDF | pdf（閲覧、検索、注釈、署名、フォーム入力、文字や画像の変更など） |
| 画像 | png、jpg、gif、webp、bmp、avif、ico、tif、svg |

古い形式やその他の形式のファイルは、新しい xlsx、docx、pptx、png として保存し直され、元のファイルは変わりません。新しいファイルは、コマンドパレットで **新しいブック**、**新しい Word 文書**、**新しいプレゼンテーション** を実行して作成できます。

### 質問する、Agent に変更を頼む

- 内容を選択して **チャットで質問**（`Ctrl+L`、Mac は `Cmd+L`）を押すと、ファイルまたは選択した位置が入力欄に入ります。
- Agent はこれらのファイルを読み取り、作成し、変更できます。開いているファイルはすぐに反映されて変更箇所が示され、1 回の操作で元に戻せます。Agent がこれらのツールを初めて使うときは、先に確認されます。

### パソコンから直接開く

1. まず Breezell でこの種類のファイルを 1 つ開きます。
2. そのメニュー（三本線のアイコン）を開き、**システムから直接開く設定…** を選んで、ファイルの種類にチェックを付けます。
3. 以後、この種類のファイルをダブルクリックすると、独立した小さいウィンドウで開きます。先に Breezell を開く必要はありません。

同じ場所でいつでも解除できます。一部の種類（写真など）では Windows がもう一度確認するので、Breezell Office を選んで **常に** を押してください。

### 注意事項

- 保存すると、編集した部分だけが変更されます。マクロはファイルに残りますが、実行されません。保持できない内容がある場合、ファイルは保存されず、理由が表示されます。
- ピボットテーブルは保持されますが更新されません。プレゼンテーションの SmartArt は表示だけで編集できません。PDF で変更した文字は自動で次の行に折り返されません。スキャンした内容は編集も検索もできません。
- 画像は HEIC とカメラの RAW ファイルに対応していません。

## Agent Bridge {#agent-bridge}

Agent Bridge はマーケットにあるプラグインで、Claude Code や Antigravity CLI のような他社のエージェントを Breezell で使えます。

- インストールして接続すると、それらのモデルが各モデルメニューに表示されます。
- Breezell のツール（スクリプトの実行、内蔵ブラウザーなど）を使えます。変更は Breezell 自身の編集と同じようにレビューに回ります。
- Breezell のサブエージェントを直接起動でき、どのモデルを使うかはあなたが決めます（Agent Bridge 1.2.14 以降が必要です）。
- Claude Code と Antigravity CLI のページでは **Keep running between messages**（メッセージの間も実行し続ける）をオンにできます。次の返信が早く始まりますが、メモリーを多く使います。既定ではオフです。

## プラグインの種類

| 種類 | 内容 | 例 |
|---|---|---|
| Pack | コードなし：`package.json` で宣言したスキル、AI のルール、MCP サーバー、テーマ | Starter Pack |
| Panel | Breezell 内に独自ページを開き、会話に追随する | Focus Player |
| AI | ユーザーのチャットモデルを使うコマンド | Doc Writer |
| Window | 独自のウィンドウ。エディターを開かずに起動できる | Focus Timer |
| Conversation | 会話を読み、メッセージを送り、ツール呼び出しを承認し、サブエージェントを開始・メッセージ送信・終了する | Chat Mirror |
| Screens | Breezell 自身の画面にボタン、ページ、差し替え、コードフェンス、モードを追加する | Desk Pet |
| Companion | 入力欄の上で AI の動きに合わせる相棒 | Desk Pet |
| Long-running | 完了まで会話を続け、上限と独自ページを持つ | Persistent（旧「目標」） |

種類は組み合わせられます。1 つのプラグインがスキル、パネル、AI コマンド、ウィンドウを同時に提供することもあります。設定ページ、GitHub Release からのデータ取得、システムへのコンポーネント導入を備えた大きめの例は Breezell IME を参照してください。

## プラグインを作る

Breezell で **Box ▸ プラグイン ▸ 開発** を開き、ID と名前を入力し、テンプレート（Pack、Panel、AI command、Window、Minimal）とオープン／クローズドソースを選び、フォルダーを指定して新しいウィンドウで開きます。**F5** で実行できます。

コマンドラインから作る場合（Node.js 18 以降）：

```bash
curl -O https://raw.githubusercontent.com/BreezellCode/BreezellCode/main/plugins/devkit/breezell-plugin.mjs
node breezell-plugin.mjs init my-plugin --id my-name.my-plugin --display-name "My Plugin" --template webview
cd my-plugin
npm install
```

| コマンド | 内容 |
|---|---|
| `npm run build` / `npm run watch` | esbuild で `src/extension.ts` を `dist/extension.js` にまとめる |
| `npm run typecheck` | TypeScript の型チェック |
| `npm run validate` | `package.json` を検証する |
| `npm run package:open` | オープンソースとしてパッケージ化：ソースと source map も含める |
| `npm run package:closed` | クローズドソースとしてパッケージ化：圧縮済みコードのみ、ソースと source map は含めない |
| `npm run submit -- --market` | パッケージをマーケットに追加する |

## プラグインにできること

プラグインは必要な権限を `package.json` で宣言し、宣言していないことは拒否されます。会話の開始・終了を知るといった日常的な権限は既定で許可されます。チャットモデルの使用、会話の読み取り、メッセージの送信、ツール呼び出しの承認、コードや入力欄の読み取り、送信前のメッセージ変更、カスタム API キーの読み取りといったリスクのある権限は、プラグインが初めて使うときに確認され、回答は記憶されます。

プラグインはアカウント、プラン、クォータ、請求、カスタム API 設定、権限ダイアログ、ツール承認、プラグイン管理画面には触れられません。ユーザーの操作が必要なものはプラグインの画面の上に表示され、Breezell に追加されたボタンには「プラグインから：名前」と表示されます。プラグインはチャット欄の上にステータスバー（Persistent の進捗など）を表示でき、プラグインが自動で送ったメッセージには、誰が送ったかが示されます。

### サブエージェント

1.4.56 より新しい Breezell では、プラグインはサブエージェントも扱えます。サブエージェントは、Agent またはエンタングルメントモードの会話が開始する独立した会話で、その会話のモードのまま動作し、終わると報告します。`chat.read` を持つプラグインは会話のサブエージェントを一覧し、どの会話がサブエージェントで、それぞれ何をしているかが分かります。`chat.send` を持つプラグインはタスクを渡してサブエージェントを開始し、メッセージを送り、終了できます。この方法でプラグインが送った内容は必ずプラグインのものとして表示され、あなたやメインのエージェントの言葉としては扱われません。プラグインがサブエージェントを開始・終了したときは、メインのエージェントにも伝わります。詳しくは開発者向けガイドの [Subagents](https://github.com/BreezellCode/BreezellCode/blob/main/plugins/docs/chat.md#subagents-chatread-chatsend) を参照してください。

## 公開

[BreezellCode リポジトリ](https://github.com/BreezellCode/BreezellCode) を fork し、プラグインをパッケージして（`npm run package:open` または `npm run package:closed`）、`npm run submit -- --market` を実行し、pull request を作成します。マーケットのチェックが走り、メンテナーがレビューします。クローズドソースのプラグインは圧縮済みコードのみを含みます。

## 開発者向けガイド全文

`package.json`、各権限、API のすべての呼び出し、エラー、上限、チャット、モデルとプロバイダー、Agent、Breezell の画面、ウィンドウ、再起動、翻訳、セキュリティ、公開、レシピを含む完全なガイドはリポジトリにあります。

- [プラグインの概要](https://github.com/BreezellCode/BreezellCode/blob/main/plugins/README.md)
- [はじめかた](https://github.com/BreezellCode/BreezellCode/blob/main/plugins/docs/getting-started.md)
- [API リファレンス](https://github.com/BreezellCode/BreezellCode/blob/main/plugins/docs/api.md)
- [権限](https://github.com/BreezellCode/BreezellCode/blob/main/plugins/docs/permissions.md)
- [会話とサブエージェント](https://github.com/BreezellCode/BreezellCode/blob/main/plugins/docs/chat.md)
- [公開](https://github.com/BreezellCode/BreezellCode/blob/main/plugins/docs/publishing.md)

テンプレートから作ったプラグインには AI スキル（`.agents/skills/breezell-plugin/`）も付属し、これらのページを参照資料として使うため、AI アシスタントも同じガイドに沿って開発できます。
