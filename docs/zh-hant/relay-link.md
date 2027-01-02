---
title: 中轉站一鍵接入
description: 寫給中轉站站長：在網站上放一個 Breezell 按鈕，使用者點一下，網址、金鑰和模型就自動填好。new-api 和 one-hub 貼上一行就能用。
---

# 中轉站一鍵接入

這一頁寫給**經營中轉站的人**。

你的使用者想在 Breezell 裡用你的服務，本來得自己填網址、金鑰和模型，很容易填錯。放上 Breezell 按鈕後，他在你的網站點一下，這些就會自動填好。

這個按鈕其實就是一個連結。免費，不用申請，也不用安裝任何東西。

| 你的網站 | 看這裡 |
| --- | --- |
| 用 new-api 架的 | [貼上一行](#new-api) |
| 用 one-hub 架的 | [貼上一行](#one-hub) |
| 用其他面板，或自己寫的 | [加一個按鈕](#own-site) |

::: tip 你是使用者，不是站長？
先在你的中轉站找找看有沒有 Breezell 按鈕。沒有的話，照[自訂 API](./custom-api#relay)自己填，或把這一頁傳給站長。
:::

## 使用者會看到什麼 {#what-users-see}

1. 他點下按鈕，瀏覽器問要不要打開 Breezell，選擇打開。
2. Breezell 列出名稱、位址、協定、金鑰（只露出頭尾）和模型，問他要不要加入。
3. 他按 **<BzWenben jian="customApiLink.add" />**，你的模型就會出現在對話的模型選單裡。

他同意之前，Breezell 不會存下任何東西。這個功能免費，使用者只要登入 Breezell 帳號。

想先試試？電腦裝了 Breezell 的話，點<a href="breezell://custom-api/add?name=Demo%20Relay&amp;baseUrl=https%3A%2F%2Frelay.example.com&amp;apiKey=sk-demo-0000000000&amp;protocol=anthropic&amp;models=claude-opus-5-6" target="_self">這個示範連結</a>。裡面是假資料，看完按取消就好。

## new-api {#new-api}

下面是 1.0 版的畫面。還在用 0.x 的話，看[舊版](#new-api-old)。

### 1. 填好伺服器地址 {#new-api-address}

1. 打開 **系統設定 ▸ 站點與品牌 ▸ 系統資訊**（圖中 1）。
2. 在 **伺服器地址**（圖中 2）填上你網站的公開網址，例如 `https://relay.example.com`。
3. 按 **儲存變更**（圖中 3）。

<BzJietu ming="panel-address" />

::: warning 這一步最常漏掉
new-api 剛裝好時，這裡是 `http://localhost:3000`。沒有改的話，使用者拿到的就是這個位址，一定連不上。
:::

### 2. 新增一個聊天預設 {#new-api-preset}

1. 打開 **系統設定 ▸ 控制台內容 ▸ 聊天預設**（圖中 1）。
2. 按 **新增聊天預設**（圖中 2），在跳出的小視窗裡填好內容，填法見下面。
3. 回到這一頁，按 **儲存聊天設定**（圖中 3）。沒有按的話不會生效。

<BzJietu ming="panel-presets" />

小視窗裡只有兩格：

- **聊天用戶端名稱**（圖中 1）：填 `Breezell`。
- **URL**（圖中 2）：貼上下面這一行，再按 **新增**（圖中 3）。

```text:no-line-numbers
breezell://custom-api/add?name=My%20Relay&baseUrl={address}&apiKey={key}&autoModels=1
```

<BzJietu ming="panel-add" />

這一行只要改一個地方：把 `My%20Relay` 換成你網站的名字。可以直接寫中文，空格要寫成 `%20`。

`{address}` 和 `{key}` 照抄就好，new-api 會自動換成你的網址和使用者自己的金鑰。

### 3. 告訴使用者在哪裡點 {#new-api-users}

在 **API 金鑰** 頁，點金鑰右邊的 **⋯**（圖中 1），再選 **聊天**（圖中 2）▸ **Breezell**（圖中 3）。左邊選單的 **聊天** 裡也有。

<BzJietu ming="panel-key" />

### 讓 Claude 和 GPT 用原生格式（選做） {#native}

上面那一行用的是 OpenAI 格式，所有模型都能用。如果你的站也支援 Claude 和 GPT 的原生格式，可以再加兩個聊天預設。

給 Claude 用：

```text:no-line-numbers
breezell://custom-api/add?name=My%20Relay%20Claude&baseUrl={address}&apiKey={key}&protocol=anthropic&models=claude-opus-5-6,claude-sonnet-5-6
```

給 GPT 用：

```text:no-line-numbers
breezell://custom-api/add?name=My%20Relay%20GPT&baseUrl={address}&apiKey={key}&protocol=openai-responses&models=gpt-6-astra
```

把 `models=` 後面換成你站上的模型名稱，用逗號分開，要和站上寫的一模一樣。

### 舊版（0.x） {#new-api-old}

要貼的那一行一樣，只有選單的名稱不同：

1. 打開 **系統設定**，在 **系統設定** 分頁的 **伺服器位址** 填上你網站的公開網址，按 **更新伺服器位址**。
2. 切到 **聊天設定** 分頁，按 **添加聊天設定**。
3. **聊天應用名稱** 填 `Breezell`，**URL連結** 貼上那一行，按 **確定**，再按 **儲存聊天設定**。

使用者在 **令牌管理** 點 **聊天** 旁邊的箭頭，就能選 **Breezell**。

## one-hub {#one-hub}

1. 打開 **設定 ▸ 系統設置**，在 **伺服器地址** 填上你網站的公開網址，開頭要有 `https://`，再按 **更新伺服器地址**。這裡的預設值同樣是 `http://localhost:3000`，一定要改。
2. 打開 **設定 ▸ 運營設置**，找到 **聊天鏈接設置**，按 **新增**。
3. **名称** 填 `Breezell`，**链接** 貼上下面這一行，並取消勾選 **是否显示在playground**。
4. 按這一列最右邊的儲存圖示，再按 **保存聊天鏈接設置**。

```text:no-line-numbers
breezell://custom-api/add?name=My%20Relay&baseUrl={server}&apiKey={key}&autoModels=1
```

使用者在 **令牌** 頁點 **聊天** 旁邊的箭頭，就能選 **Breezell**。

::: warning 兩個要注意的地方
- one-hub 用的是 `{server}`，new-api 用的是 `{address}`，不要貼錯。
- 你自己加了連結以後，one-hub 內建的四個連結就不會再顯示。想保留的話，把它們也加進去。
:::

## 其他面板，或自己寫的網站 {#own-site}

有些面板也能自訂聊天連結，並且會把網址和金鑰換進去。這時照 new-api 的寫法，把 `{address}` 和 `{key}` 改成那個面板的寫法就好。

自己寫的網站，在使用者的金鑰旁邊放一個按鈕：

```html
<button id="add-to-breezell">加入 Breezell</button>
```

```js
document.getElementById("add-to-breezell").onclick = () => {
  const query = new URLSearchParams({
    name: "My Relay",
    baseUrl: "https://relay.example.com",
    apiKey: userKey, // 這位使用者自己的金鑰
    autoModels: "1",
  });
  location.href = `breezell://custom-api/add?${query}`;
};
```

`URLSearchParams` 會處理好空格、中文和特殊符號。不用它、自己拼連結的話，每個值都要先做 URL 編碼。

## 連結裡可以填什麼 {#fields}

| 欄位 | 填什麼 |
| --- | --- |
| `baseUrl` | **必填。** 你的 API 網址，開頭要有 `https://` 或 `http://`。後面有沒有 `/v1` 都可以。 |
| `apiKey` | **必填。** 使用者的金鑰。 |
| `name` | **建議填。** 在 Breezell 裡顯示的名字，最多 60 個字。沒填就顯示網址的網域。 |
| `protocol` | **選填。** API 格式：`openai`（預設）、`openai-responses`、`anthropic` 或 `gemini`。 |
| `models` | **選填。** 要加入的模型名稱，用逗號分開。 |
| `autoModels` | **選填。** 填 `1`，就會讀取你的模型清單，把全部模型加進來。 |

`autoModels` 和 `models` 怎麼選？

- **`autoModels=1` 最省事。** 加入時會用使用者的金鑰讀一次 `/v1/models`，這把金鑰能用的模型都會加進來。
- **`models=` 只加你列出的模型。** 你的站沒有開放 `/v1/models`，或只想推薦幾個模型時，就用它。

兩個都沒填的話，只會加入網址和金鑰，模型要使用者自己加。以後你上架了新模型，使用者在卡片上點 <BzWenben jian="box.models.fetch" /> 就能加進來。

## 注意事項 {#notes}

- **連結裡有金鑰。** 只在使用者登入後、在他自己的頁面上產生，不要放在公告、群組或公開頁面。
- **網址請用 `https://`。** 用 `http://` 時，Breezell 會提醒使用者，金鑰在途中可能被看到。
- **點一次加一張卡片。** 使用者原有的設定不會被改動。重複點會多出一張，刪掉多的就好。
- **只能在電腦上用。** Windows、macOS 和 Linux 都可以，手機 App 不支援。

## 沒有成功？ {#not-working}

| 看到的情況 | 怎麼處理 |
| --- | --- |
| 點了沒有反應 | 電腦要先裝好 Breezell 1.4.750 或更新的版本，並且打開過一次。瀏覽器問要不要打開時，選擇允許。 |
| <BzWenben jian="customApiLink.address" />顯示 `localhost` | 面板的伺服器地址還沒改，見 [new-api 的第 1 步](#new-api-address)。 |
| 提示「<BzWenben jian="customApiLink.problem.baseUrl" />」 | 伺服器地址是空的、開頭少了 `https://`，或貼錯了面板的寫法：new-api 是 `{address}`，one-hub 是 `{server}`。 |
| 提示「<BzWenben jian="customApiLink.problem.apiKey" />」 | 連結裡沒有金鑰。請使用者先在你的網站建立一把。 |
| 加入了，但一個模型都沒有 | Breezell 讀不到 `/v1/models`。改用 `models=` 直接列出模型。 |
| 有模型，但對話失敗 | 模型名稱或格式不對。換一種 `protocol`，或看[自訂 API 的疑難排解](./custom-api#not-working)。 |
