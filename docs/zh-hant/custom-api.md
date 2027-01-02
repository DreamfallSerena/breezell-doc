---
title: 自訂 API（BYOK）
description: 把你自己的 AI 金鑰接到 Breezell：官方金鑰、中轉站，或直接用 ChatGPT、Copilot 帳號登入。照著圖一步一步做。
---

# 自訂 API（BYOK）

你已經在別的地方買了 AI 服務，想在 Breezell 裡用？這一頁教你怎麼接上。

整件事只有三步：**貼上金鑰、選模型、開始對話**。接好之後，費用由那個服務向你收，不會用到 Breezell 的額度。這個功能免費，只要先登入 Breezell 帳號。

BYOK 是 Bring Your Own Key 的縮寫，意思就是「自己帶金鑰」。

## 你手上有什麼？ {#which-way}

先看你手上有哪一種，直接跳到那一節：

| 你手上有的 | 例子 | 看這裡 |
| --- | --- | --- |
| 在官方網站申請的金鑰 | Anthropic、OpenAI、DeepSeek、Gemini | [方法一](#official-key) |
| 一個網址加一把金鑰 | 中轉站、公司的閘道、自己架的服務 | [方法二](#relay) |
| 只有帳號，沒有金鑰 | ChatGPT Plus、GitHub Copilot | [方法三](#account-sign-in) |
| 都沒有 | 還沒買任何服務 | 直接選 Breezell 自己的模型就能用，不必看這一頁 |

::: tip 別的工具已經設定過？不用重填
這台電腦的 Claude Code、Codex、CC Switch 或 Magpie 如果已經設定好服務商，請打開 <BzWenben jian="tab.models" /> ▸ <BzWenben jian="settings.accountPool" />，按 <BzWenben jian="box.accountPool.import.open" />，勾選後加入即可。

有些中轉站的網站也提供「加入 Breezell」的連結。點下去後 Breezell 會先問你，你同意後才把網址、金鑰和模型一次填好。

你自己經營中轉站？看[中轉站一鍵接入](./relay-link)，在你的網站放上這個連結。
:::

## 六個常見的詞 {#words}

後面會一直用到，看過一次就好：

| 詞 | 白話解釋 | 長什麼樣子 |
| --- | --- | --- |
| <BzWenben jian="settings.apiKey" /> | 服務發給你的一串密碼。拿到它的人就能花你的錢，所以不要傳給別人。 | `sk-ant-api03-...` |
| <BzWenben jian="settings.baseUrl" />（Base URL） | 服務的網址，Breezell 會把你的訊息送到那裡。用官方金鑰時不必填。 | `https://relay.example.com` |
| 模型 ID | 模型在那個服務裡的名字，差一個字都不行。 | `claude-opus-5-5` |
| <BzWenben jian="settings.sectionProtocol" /> | 服務聽得懂的格式，就像語言一樣。選錯了，對方聽不懂，請求就會失敗。用官方金鑰時不必選。 | OpenAI、Anthropic |
| 中轉站 | 幫你把請求轉給 Anthropic、OpenAI 等公司的第三方服務。 | 通常會給你一個網址和一把金鑰 |
| token | 模型計算文字長短的單位，費用也照它計算。 | 200K 是 20 萬，1M 是 100 萬 |

## 先打開設定頁 {#open-settings}

三種方法都從這裡開始。

**1. 點標題列左邊的 Box。**

<BzJietu ming="win-box" />

**2. 點上方的 <BzWenben jian="tab.models" />（圖中 1），再點左邊的 <BzWenben jian="box.models.nav.providers" />（圖中 2）。**

<BzJietu ming="step2-models" />

這一頁有四個分頁，各自對應一種方法：

| 分頁 | 用來做什麼 |
| --- | --- |
| <BzWenben jian="box.models.group.breezell" /> | Breezell 自己的模型，不用設定。 |
| <BzWenben jian="box.models.group.signin" /> | [方法三](#account-sign-in)：用帳號登入。 |
| <BzWenben jian="box.models.group.api" /> | [方法一](#official-key)：官方金鑰。 |
| <BzWenben jian="box.models.group.compat" /> | [方法二](#relay)：中轉站。名字裡雖然有 OpenAI，但 Claude、Gemini、DeepSeek 等模型也是在這裡接。 |

如果頁面顯示 <BzWenben jian="box.models.gate.signIn" />，請先登入再繼續。

::: details 找不到 Box，或左邊沒有文字？
- 點右上角的齒輪，選擇 **Breezell Settings**，也會打開同一頁。
- 或打開命令選擇區，執行 `Breezell: Open Settings`。
- 視窗太窄時，左邊的清單只會顯示圖示。把視窗拉寬，文字就會出現。

<BzJietu ming="win-gear" />
:::

## 方法一：官方金鑰 {#official-key}

下面用 Anthropic（Claude）示範。OpenAI、DeepSeek、Gemini 等其他服務商的做法一樣，只是點的卡片不同。

### 1. 找到服務商

1. 點 <BzWenben jian="box.models.group.api" />（圖中 1）。
2. 在搜尋欄輸入服務商的名字，例如 `Anthropic`（圖中 2）。
3. 點它的卡片（圖中 3），它的頁面會從旁邊滑出來。

<BzJietu ming="a1-anthropic" />

### 2. 貼上金鑰

1. 點右上方的 <BzWenben jian="box.models.editConfig" />。
2. 把金鑰貼到欄位裡（圖中 1）。
3. 還沒有金鑰？點 **Get your API Key**（圖中 2），瀏覽器會打開官方網站。在那裡建立一把，複製回來貼上。

<BzJietu ming="a2-key" />

這裡沒有儲存按鈕，貼上就會自動儲存，名稱旁邊的狀態會變成 <BzWenben jian="box.models.configured" />。複製時多出來的空白和引號，Breezell 會自動清掉。

有些服務商會多一個方案選項，例如智譜（Zhipu AI）、Moonshot AI、Qwen 和 OpenCode。選你買的那一種就好。

### 3. 打開想用的模型 {#a3}

下面的清單是這個服務商的模型。把右邊的開關打開，這個模型就會出現在對話的模型選單裡；關掉就不會出現。一開始只有幾個最新的模型是打開的。

<BzJietu ming="a3-models" />

每個模型的名稱下面有一行小字，依序是：

- **上下文**：一次最多能讀多長的內容，例如 1M。
- **價格**：每百萬 token 的美元價格，分成輸入（你送出的）和輸出（模型回答的）。實際收費以服務商的帳單為準。
- **圖示**：這個模型會做什麼，包括<BzWenben jian="box.models.filter.vision" />、<BzWenben jian="box.models.filter.tools" />、<BzWenben jian="box.models.filter.reasoning" />、<BzWenben jian="box.models.filter.web" />。

清單裡沒有你要的模型？點 <BzWenben jian="box.models.fetch" />，Breezell 會向服務商要最新的清單。

這樣就設定好了，接著看[在對話中使用](#use-claude-in-chat)。

## 方法二：中轉站、閘道或自己架的服務 {#relay}

你的中轉站有 Breezell 按鈕嗎？點一下就會自動填好，可以跳過這一節。

開始之前，先準備好這三樣。通常寫在服務的說明文件或金鑰頁面裡：

- **網址**，例如 `https://relay.example.com`
- **金鑰**，例如 `sk-...`
- **它有哪些模型**，例如 Claude、GPT 或 DeepSeek

### 1. 新增一張卡片

1. 點 <BzWenben jian="box.models.group.compat" />（圖中 1）。
2. 點 <BzWenben jian="box.models.addCompat" />（圖中 2），要填的表單會直接打開。

<BzJietu ming="b1-compat" />

加過的服務會變成一張卡片（圖中 3）。以後要修改，點卡片，再點 <BzWenben jian="box.models.editConfig" />。一個服務一張卡片，想加幾張都可以。

### 2. 照著圖上的數字填

<BzJietu ming="b2-form" />

| 圖上 | 欄位 | 填什麼 |
| --- | --- | --- |
| 1 | <BzWenben jian="settings.nickname" /> | 取一個自己認得的名字，例如 `Claude Relay`，最多 30 個字元。 |
| 2 | <BzWenben jian="settings.baseUrl" /> | 服務給你的網址，開頭要有 `https://` 或 `http://`。 |
| 3 | <BzWenben jian="settings.apiKey" /> | 服務給你的金鑰。 |
| 4 | <BzWenben jian="settings.sectionProtocol" /> | 看你要用哪一種模型，見下面的表。 |
| 5 | <BzWenben jian="settings.requestUrl" /> | 不用填。這是 Breezell 實際會連過去的完整位址，下一步拿來核對。 |

這裡也沒有儲存按鈕，填好就會自動儲存。<BzWenben jian="settings.endpointPreset" /> 保持原樣就好。

**<BzWenben jian="settings.sectionProtocol" />怎麼選？** 看你要用的模型：

| 你要用的模型 | 先選這個 | 不能用再換 |
| --- | --- | --- |
| Claude | **Anthropic** | OpenAI |
| GPT | **Responses** | OpenAI |
| Gemini | **Gemini** | OpenAI |
| DeepSeek、Kimi、GLM、Qwen 和其他模型 | **OpenAI** | 服務說明文件寫的那一種 |

還是不確定的話，就選 **OpenAI**，支援它的服務最多。

::: tip 同一個服務要同時用 Claude 和 GPT？
新增兩張卡片，網址和金鑰填一樣的，<BzWenben jian="settings.sectionProtocol" />各選各的。
:::

### 3. 核對請求地址

看圖上的 5。它應該和服務說明文件裡寫的位址一樣。網址後面有沒有加 `/v1` 都可以，Breezell 會自動接好：

| 你填的網址 | 請求地址（選 Anthropic 時） |
| --- | --- |
| `https://relay.example.com` | `https://relay.example.com/v1/messages` |
| `https://relay.example.com/v1` | `https://relay.example.com/v1/messages` |
| `https://relay.example.com/claude` | `https://relay.example.com/claude/v1/messages` |

選 **OpenAI** 時道理一樣，只是結尾會變成 `/v1/chat/completions`。

和文件寫的不一樣時，修改<BzWenben jian="settings.baseUrl" />，直到一樣為止。

### 4. 加入模型

新的卡片裡還沒有模型，要自己加：

1. 點 <BzWenben jian="box.models.fetch" />（圖中 1），Breezell 會問服務有哪些模型。
2. 勾選你要用的模型。
3. 點 <BzWenben jian="box.models.addSelected" />（圖中 2）。

<BzJietu ming="b5-fetch" />

有些服務不提供清單。這時在左邊的搜尋欄輸入模型 ID，再點 <BzWenben jian="box.models.add" />。ID 要和服務寫的一模一樣，有些服務會在前面加上公司名，例如 `anthropic/claude-opus-5-5`。

### 5. 測試能不能用

點 <BzWenben jian="box.models.health.checkSlot" />（圖中 1）。Breezell 會向這張卡片裡的每個模型各送一個很短的請求。

<BzJietu ming="b6-check" />

- **沒有標記**：可以用。
- **<BzWenben jian="box.models.health.ribbonFail" />**：不能用。把滑鼠移到標記上會看到原因，再對照[沒有成功？](#not-working)。
- **<BzWenben jian="box.models.health.ribbonTimeout" />**：等了 60 秒都沒有回應。

如果服務不提供模型清單，檢測會把全部模型都標成失敗，即使它們其實能用。這時直接到對話裡送一句話試試最準。

這樣就設定好了，接著看[在對話中使用](#use-claude-in-chat)。

## 方法三：用帳號登入，不需要金鑰 {#account-sign-in}

已經有 ChatGPT Plus / Pro 或 GitHub Copilot 這類訂閱的話，登入帳號就能用。用量算在那個訂閱或帳號餘額裡。

### 1. 選擇服務

點 <BzWenben jian="box.models.group.signin" />（圖中 1），再點你有帳號的那一張卡片。

<BzJietu ming="signin-tiles" />

### 2. 登入

點卡片後，先點右上方的 <BzWenben jian="box.models.editConfig" />，再點 <BzWenben jian="box.models.group.signin" />。接下來會看到這兩種情況之一：

**打開網頁登入（例如 OpenAI Codex）。** 瀏覽器會打開 OpenAI 的登入頁。用 ChatGPT Plus 或 Pro 帳號登入，再回到 Breezell 就完成了。免費的 ChatGPT 帳號不能使用 Codex。

<BzJietu ming="signin-codex" />

**輸入驗證碼（例如 GitHub Copilot）。** Breezell 會打開 GitHub 的網頁，並顯示一組驗證碼。把驗證碼輸入到網頁裡，同意授權即可。瀏覽器沒有自動打開時，點 <BzWenben jian="box.subscription.reopen" />，或把驗證碼下面的網址貼到瀏覽器。

<BzJietu ming="signin-copilot-code" />

登入成功後，卡片會顯示你的帳號和用量。要登出，點帳號右邊的圖示；要再登入一個帳號，點 <BzWenben jian="box.accounts.add" />。

<BzJietu ming="signin-copilot-done" />

其他服務的做法也一樣。有好幾個帳號時，請看[帳號與用量](./accounts-and-usage)和[帳號池](./account-pool)。

### 3. 打開想用的模型

和[方法一的第 3 步](#a3)一樣，在模型清單裡把開關打開。

## 在對話中使用 {#use-claude-in-chat}

### 選模型

1. 點標題列的 **Agents** 或 **IDE**，回到對話。
2. 點輸入框下方的模型名稱，打開模型選單。
3. 找到你的模型，點一下：

| 你用的方法 | 在選單的哪裡 |
| --- | --- |
| 方法一：官方金鑰 | 上方的 <BzWenben jian="box.models.group.api" /> 分頁 |
| 方法二：中轉站 | 先點最下面的 **OpenAI-Compatible**，再找你取的名字 |
| 方法三：帳號登入 | 上方的 <BzWenben jian="settings.providersTabSignIn" /> 分頁 |

官方金鑰的模型在這裡：

<BzJietu ming="chat-picker-api" />

中轉站的模型要先點最下面的 **OpenAI-Compatible**：

<BzJietu ming="chat-picker-compat" />

用帳號登入的模型在這裡：

<BzJietu ming="signin-picker" />

### 送出第一句話

輸入「你好」並送出。收到回答，就代表全部設定好了。

<BzJietu ming="chat-reply" />

### Context、Reasoning 與 Fast {#context-reasoning-and-fast}

把滑鼠移到選單裡的模型上，旁邊會出現幾個選項。**不確定就不用改**，預設值適合大多數情況。

<BzJietu ming="chat-options" />

| 選項 | 白話解釋 | 什麼時候改 |
| --- | --- | --- |
| **Context** | 一次最多能讀多長的內容。Claude 預設 `200K`，可以改成 `1M`。 | 對話很長，或要讀很多檔案時選 `1M`。 |
| **Reasoning** | 回答之前先思考。 | 想要更快的回答時關掉。有些模型一定會思考，不能關。 |
| **Effort** | 想得多深。越靠近 **Faster** 越快，越靠近 **Smarter** 越仔細。 | 難題往 **Smarter** 拉，小事往 **Faster** 拉。 |
| **Fast** | 回答更快，但費用更高。Claude 約快 2.5 倍，費用是 2 倍。 | 趕時間的時候。 |

每個模型的選項不一樣，沒看到某一項，就是那個模型沒有。你的選擇會顯示在模型名稱後面，例如 `claude-opus-5-5 200K Medium`，而且每個模型會各自記住。

## 沒有成功？ {#not-working}

先依序檢查這三件事，大部分問題都出在這裡：

1. **位址對嗎？** <BzWenben jian="settings.requestUrl" />要和服務說明文件寫的一樣。
2. **金鑰對嗎？** 重新複製一次再貼上，並確認它沒有過期，帳號裡也還有餘額。
3. **<BzWenben jian="settings.sectionProtocol" />和模型 ID 對嗎？** 換一種<BzWenben jian="settings.sectionProtocol" />，再按一次 <BzWenben jian="box.models.health.checkSlot" />。

還是不行的話，照你看到的訊息找：

| 你看到的 | 意思 | 怎麼辦 |
| --- | --- | --- |
| <BzWenben jian="box.models.fetchNeedsEndpoint" /> | 還沒填網址。 | 填寫<BzWenben jian="settings.baseUrl" />。 |
| <BzWenben jian="box.models.fetchNeedsKey" /> | 還沒填金鑰。 | 貼上金鑰。 |
| <BzWenben jian="box.models.fetchAuthFailed" /> | 服務不接受這把金鑰（401 或 403）。 | 重新複製金鑰，並確認它是這個服務發的。有些服務還會限制方案或 IP 位址。 |
| <BzWenben jian="box.models.fetchFailed" /> … | 網址不對，或服務不提供模型清單。 | 先核對<BzWenben jian="settings.requestUrl" />。位址沒錯的話，自己輸入模型 ID。 |
| <BzWenben jian="box.models.fetchAlreadyHaveAll" /> | 所有模型都已經加進來了。 | 不用做什麼。 |
| <BzWenben jian="box.models.health.errTimeout" /> | 等太久沒有回應。 | 檢查網址、網路和代理。 |
| <BzWenben jian="box.models.health.errConnect" /> | 連不到這個網址。 | 檢查網址有沒有打錯，再檢查網路和代理。 |
| <BzWenben jian="box.models.health.errHttp" /> | 連上了，但服務回報錯誤。 | 多半是<BzWenben jian="settings.sectionProtocol" />選錯，或網址不對。 |
| 等很久，回答才一次全部出現 | 服務沒有把回答逐字傳過來。 | 用[串流檢測](#streaming)確認，或把 **Effort** 調低。 |
| 內容超過 200K 就失敗 | 服務不支援 1M，或需要特別的標頭。 | 把 **Context** 改回 `200K`，或看[自訂請求標頭](#headers)。 |

## 進階：用得到再看 {#advanced}

上面的步驟已經夠一般使用。以下內容需要時再回來看。

### 模型的選單 {#model-menu}

每個模型右邊都有 **⋯** 按鈕。在中轉站的卡片裡，可以<BzWenben jian="box.models.useInChat" />、<BzWenben jian="box.models.pin" />、<BzWenben jian="box.models.copyName" />、打開<BzWenben jian="box.models.advanced" />，或<BzWenben jian="box.models.remove" />。

<BzJietu ming="menu" />

### 設定價格 {#price}

Breezell 顯示的是內建的參考價，你的中轉站可能收得不一樣。點模型名稱下面的價格（沒有價格時會顯示 <BzWenben jian="box.models.editPrice" />），填上中轉站每百萬 token 的美元價格。之後 <BzWenben jian="tab.models" /> ▸ <BzWenben jian="box.usage.tab.tokens" /> 就會照這個價格計算花費。

### 自訂請求標頭與 Claude 1M {#headers}

只有服務要求你多送一段標頭時才需要填，不然 <BzWenben jian="settings.customHeaders" /> 保持 `{}` 就好。

<BzJietu ming="b4-headers" />

有些中轉站要先收到下面這個標頭，才接受超過 200K 的內容。點圖中的 **Claude 1M** 就會自動填好：

```json
{
  "anthropic-beta": "context-1m-2025-08-07"
}
```

自己填的時候，名稱和內容都要用雙引號，最後一行後面不能有逗號。填好後，還要在對話的模型選單裡把 **Context** 改成 `1M`。

### 檢查回答是不是逐字傳來 {#streaming}

在 <BzWenben jian="box.models.group.compat" /> 分頁點 <BzWenben jian="box.models.checkConnectivity" />，可以一次檢查好幾張卡片。其中的 <BzWenben jian="box.models.health.checkStreaming" /> 會告訴你：

| 結果 | 意思 |
| --- | --- |
| <BzWenben jian="box.models.health.stream.streaming" /> | 回答會一段一段出現。 |
| <BzWenben jian="box.models.health.stream.heldThinking" /> | 思考時沒有動靜，之後才開始出現。把 **Effort** 調低可以縮短等待。 |
| <BzWenben jian="box.models.health.stream.buffered" /> | 整段回答到最後才一次出現。這要由服務那邊改善。 |

### 模型的進階設定 {#model-settings}

Breezell 認得常見的模型，會自動填好限制，大多數人不需要改。只有這三種情況才需要打開：

- 中轉站替模型改了名字，例如 `my-claude`。
- Breezell 顯示不認得這個模型。
- 中轉站允許的長度比官方短。

從模型的 **⋯** 選單打開<BzWenben jian="box.models.advanced" />，先開啟 <BzWenben jian="models.enableCustomSettings" />，下面的設定才能修改。

<BzJietu ming="advanced" />

替改了名字的 Claude 模型填寫時，可以照抄這張表：

| 設定 | `claude-fable-5-1` | `claude-opus-5-5` | `claude-sonnet-5-5` | `claude-haiku-5-5` |
| --- | --- | --- | --- | --- |
| 上下文視窗（短檔／長檔） | 200K / 1M | 200K / 1M | 200K / 1M | 200K / 1M |
| <BzWenben jian="models.outputTokenSpace" /> | 16384 | 16384 | 16384 | 16384 |
| <BzWenben jian="models.reasoningOutputReserve" /> | 64000 | 64000 | 64000 | 64000 |
| <BzWenben jian="models.canTurnOff" /> | 關 | 關 | 關 | **開** |
| <BzWenben jian="models.reasoningEffortDefault" /> | High | Medium | High | Medium |
| <BzWenben jian="models.supportsFast" /> | 關 | **開** | 關 | 關 |
| <BzWenben jian="models.systemMessage" /> | system-role | system-role | system-role | system-role |
| <BzWenben jian="models.toolFormat" /> | Anthropic Style | Anthropic Style | Anthropic Style | Anthropic Style |

這張表適用於<BzWenben jian="settings.sectionProtocol" />選 **Anthropic** 的卡片。選 **OpenAI** 時，<BzWenben jian="models.toolFormat" />請保持 `OpenAI Style`，而且沒有 **Fast**。

數字可以寫成 `128k` 或 `1m`。不要填得比中轉站允許的還大，否則請求會失敗。

## 常見問題

**可以同時用官方金鑰和中轉站嗎？**
可以。它們互不影響，都會出現在模型選單裡，每個對話可以選不同的模型。

**可以加好幾個中轉站嗎？**
可以，一個中轉站一張卡片，想加幾張都可以。同一個中轉站有好幾把金鑰，想輪流使用時，請看[帳號池](./account-pool)。

**錢是付給誰？**
付給發金鑰給你的那個服務，不會扣 Breezell 的額度。用了多少 token，可以在 <BzWenben jian="tab.models" /> ▸ <BzWenben jian="box.usage.tab.tokens" /> 查看。

**想把金鑰收在安全的地方？**
<BzWenben jian="box.tabs.box" /> 分頁左邊的 <BzWenben jian="box.vault.group" /> 會把網址和金鑰存進系統的鑰匙圈，之後也能自動填入卡片。
