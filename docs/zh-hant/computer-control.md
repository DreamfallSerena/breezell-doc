---
title: 操控電腦與語音
description: 讓 Breezell 的 AI 看著這台電腦的螢幕、用滑鼠鍵盤操作程式，並用說的輸入、聽它朗讀。包含開啟方式、系統權限、接手與停止，以及限制。
---

# 操控電腦與語音

**Computer Use** 讓 Agent 看到這台電腦的螢幕，並用滑鼠和鍵盤操作其他應用程式。它是實驗性功能，需要你自己開啟。它不會動到手機；讓 AI 操作手機螢幕，請看[讓 AI 操控手機螢幕](./phone-guide#screen-control)。

## 開啟 {#enable}

1. 開啟 Box，進入 <BzWenben jian="experimental.title" />。
2. 打開 Computer Use 卡片的開關（卡片標題會寫出你的系統）。
3. 在對話中使用 Agent、Entanglement 或 Myth 模式，直接說要做什麼。

卡片裡的選項：

| 選項 | 作用 |
| --- | --- |
| <BzWenben jian="experimental.computerUse.frame" /> | 操作時螢幕邊緣亮橘框。不擋點擊，AI 的截圖裡也看不到。 |
| <BzWenben jian="experimental.computerUse.yield" /> | 你用滑鼠時，AI 最多等多久，見[接手與停止](#take-over)。 |
| <BzWenben jian="experimental.computerUse.nativeTool" /> | 讓 Claude 模型改用 Anthropic 為它訓練的電腦操作工具，每次請求多用一些 token。 |
| <BzWenben jian="experimental.computerUse.live" /> | 更快的操控方式，見[即時螢幕操控](#live)。 |

## 系統權限 {#permissions}

| 系統 | 需要做什麼 |
| --- | --- |
| Windows | 卡片沒有要求另外設定系統權限。 |
| macOS | <BzWenben jian="experimental.computerUse.macPermissions" /> |
| Linux | <BzWenben jian="experimental.computerUse.linuxPermissions" /> |

## 操作前的確認 {#approval}

- 桌面操作預設自動核准。想要先問你，請到 Box ▸ 功能選項 ▸ <BzWenben jian="featureOptions.toolPermissions.title" /> 關閉。
- 偵測到刪除操作時會詢問你。
- 密碼請親自輸入。

::: warning 開啟前想清楚
AI 操作的是你真實的桌面和程式。重要的工作先存檔，並留意它在做什麼。
:::

## 即時螢幕操控 {#live}

開啟 <BzWenben jian="experimental.computerUse.live" /> 後，AI 一次可以做好幾個動作；遊戲這類一直在動的畫面也能即時跟上。它只看螢幕畫面，只用一般的滑鼠鍵盤，任何軟體都適用。開啟後會取代一步一步的做法，Claude 的電腦操作工具也不再使用。

即時操控時，螢幕上有一個面板，可以：

- 看它正在做什麼步驟。
- 在 <BzWenben jian="desktopPanel.input" /> 裡打字指示，再按 <BzWenben jian="desktopPanel.send" />。
- 按 <BzWenben jian="desktopPanel.talk" /> 用說的指示，它操作時你也可以繼續說。
- 回答它的問題，或按 <BzWenben jian="desktopPanel.open" /> 回到對話。
- <BzWenben jian="desktopPanel.fold" /> 或 <BzWenben jian="desktopPanel.close" /> 面板。

## 接手與停止 {#take-over}

你隨時可以用滑鼠和鍵盤。AI 會先等你，你用完它就自己繼續。如果你連續使用超過設定的時間，桌面就完全交給你，要等你交還才繼續。

- 等待時間預設為 10 秒，可以選 5、10、30 秒，最長 120 秒。設為 0 表示一碰就交給你。
- 想主動接手，按螢幕上或對話中的 <BzWenben jian="chat.control.take" />（螢幕上寫**暫停並接管**）。
- 做完後按 <BzWenben jian="chat.control.return" />（螢幕上寫**交還給 Breezell**）。它會重新核對視窗，保留你做的變更。
- 要整個結束，按 <BzWenben jian="chat.control.stop" />（螢幕上寫**結束操作**）。

## 遊戲的反作弊 {#anti-cheat}

在 Windows 上，只要偵測到有反作弊的遊戲正在執行，Breezell 就不送出任何點擊和按鍵，並在回覆中說明原因。反作弊可能丟掉模擬的輸入，其他程式送出的輸入也可能影響你的遊戲帳號。請關掉遊戲後再試。Breezell 不會嘗試繞過它。

## 語音 {#voice}

### 用說的輸入訊息 {#dictation}

1. 在 Box ▸ <BzWenben jian="experimental.title" /> 開啟 <BzWenben jian="experimental.voiceInput.title" />。
2. 按輸入框的麥克風開始說，文字會打進輸入框。
3. 想說完停頓就送出，開啟 <BzWenben jian="experimental.voiceInput.autoSend" />。你動手改過內容時，仍由你自己送出。

聲音只在這台電腦上辨識，除非你選擇線上服務。第一次說話時會自動下載語音模型。

| 設定 | 說明 |
| --- | --- |
| <BzWenben jian="experimental.computerUse.voiceEngine" /> | <BzWenben jian="experimental.computerUse.voiceEngine.fast" />邊說邊出字，支援華語、粵語、英語、日語和韓語；<BzWenben jian="experimental.computerUse.voiceEngine.wide" />支援 30 種語言，稍慢；<BzWenben jian="experimental.computerUse.voiceEngine.auto" />依你的語言選擇。也可以用<BzWenben jian="experimental.computerUse.voiceEngine.online" />。 |
| <BzWenben jian="experimental.computerUse.voiceLanguage" /> | 只說一種語言時選定它，辨識更準。 |
| <BzWenben jian="voice.source" /> | 麥克風、系統音訊或兩者。Windows 的系統音訊包含所有程式的聲音；用線上辨識時，音訊會傳給該服務。 |
| <BzWenben jian="experimental.computerUse.voiceShortcut" /> | 預設 `Ctrl+Alt+M`（macOS 為 `Control+Option+M`），可以更改。 |

Windows 若提示缺少元件，請安裝 Microsoft Visual C++ 可轉散發套件（x64），再按一次麥克風。無法使用麥克風時，到系統的隱私設定允許它。

### 對 AI 說話與朗讀回覆 {#replies}

即時螢幕操控開啟時，在任何軟體或全螢幕遊戲裡按快捷鍵，就是直接對 AI 說話。開啟 <BzWenben jian="experimental.computerUse.voiceReplies" /> 後，你對桌面面板說話時，系統語音會把 AI 寫下的話念出來；你一開口它就停下。
