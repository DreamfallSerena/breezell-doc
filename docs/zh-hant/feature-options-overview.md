---
title: 功能選項總覽
description: "依目前 Breezell 程式碼介紹功能選項，包含子代理模型、對話標題、Cross-Check、工具核准、瀏覽器行為、通知、搜尋及插件設定與預設值。"
---

# 功能選項總覽

**功能選項**是 Box 中的一個頁面，用來決定各項附加功能使用哪個模型，以及 Agent 可以自主執行到什麼程度。它分為五個群組：<BzWenben jian="featureOptions.group.models" />、<BzWenben jian="featureOptions.group.execution" />、<BzWenben jian="featureOptions.group.editor" />、<BzWenben jian="featureOptions.group.intelligence" /> 和 <BzWenben jian="featureOptions.group.system" />。

以上是五個內建群組。插件提供功能設定時，頁面底部還會出現 <BzWenben jian="featureOptions.group.plugins" /> 群組。

::: tip 關於本頁的畫面
下方範例對照目前的設定項目，文字會隨本頁語言切換。除了明確展示獨立提交訊息模型的範例外，初始值皆採用 Breezell 的預設值。你可以操作開關和選單；這些操作不會更改軟體設定。
:::

## 開啟功能選項

1. 開啟 Box（點選標題列切換器中的 **Box** 那一側，或從命令選擇區執行 **Breezell: Open Settings**）。
2. 在左側的 <BzWenben jian="box.title" /> 群組中，點選 <BzWenben jian="tab.featureOptions" />。

<BzJietu ming="ui-box-features" />

大部分內建選項會立即儲存，並套用到所有工作區。命令允許清單則按專案分開。Windows 精準模式在輔助程式安裝成功後才儲存；插件欄位可能在確認輸入、失焦或放開滑桿時儲存。在 Box 側邊欄頂端搜尋選項名稱的一部分，即可跳到對應設定。

自動補全不在這個頁面上。它的開關、模型和通訊協定有自己的頁面：<BzWenben jian="box.title" /> ▸ <BzWenben jian="tab.fim" />。

## 模型

Teams、提交訊息、對話標題、後續建議、Cross-Check、提示詞優化與翻譯，預設都跟隨對話模型。這些模型列可以開啟獨立模型開關，再選擇專用模型。子代理模型則使用下表說明的自動選擇方式。

- 開關**關閉**（預設）：該列顯示 <BzWenben jian="models.scmModel.followChat" />，這項功能會使用對話輸入框下方所選的模型。
- 開關**開啟**：該列顯示 <BzWenben jian="models.scmModel.custom" />，下方會出現模型選擇器。無論對話使用哪個模型，這項功能一律使用你在這裡選擇的模型。

專用模型被移除或停用時，Breezell 會嘗試選擇其他可用模型，優先使用同一提供者。請重新檢查選擇結果：它不一定回到對話模型，獨立模型開關也不會自動關閉。

### 專用模型

<BzJietu ming="ui-features-commit" />

| 選項 | 預設值 | 作用 |
| --- | --- | --- |
| <BzWenben jian="models.analysisModel.title" /> | 開啟：自動選擇 | <BzWenben jian="models.analysisModel.desc" /> |
| <BzWenben jian="models.teamDesignModel.title" /> | <BzWenben jian="models.scmModel.followChat" /> | Teams 模式中負責 UI、視覺和頁面打磨的團隊成員 |
| <BzWenben jian="models.teamBugfixModel.title" /> | <BzWenben jian="models.scmModel.followChat" /> | Teams 模式中負責定位、重現和修正 Bug 的團隊成員 |
| <BzWenben jian="models.scmModel.title" /> | <BzWenben jian="models.scmModel.followChat" /> | 原始檔控制中產生的提交訊息 |

常見的設定方式是：用 `claude-opus-5` 對話，把附帶的工作交給較小的模型。在上方的範例中，<BzWenben jian="models.scmModel.title" /> 已切換為 <BzWenben jian="models.scmModel.custom" />，並使用 `claude-haiku-5-5` 執行，撰寫提交訊息更快也更省錢。這些訊息的風格來自[提示詞和技能設定](./prompt-settings#commit-message)中的 Commit 頁面。

### 對話標題

<BzWenben jian="featureOptions.chatTitle.desc" />

| 選項 | 預設值 | 作用 |
| --- | --- | --- |
| <BzWenben jian="featureOptions.chatTitle.autoUpdate" /> | 開啟 | <BzWenben jian="featureOptions.chatTitle.autoUpdateDesc" /> |
| <BzWenben jian="models.chatTitleModel.title" /> | <BzWenben jian="models.chatTitleModel.followChat" /> | <BzWenben jian="models.chatTitleModel.desc" /> |

### 後續建議

<BzWenben jian="featureOptions.followUp.desc" /> 此功能預設為關閉。

| 選項 | 預設值 | 作用 |
| --- | --- | --- |
| <BzWenben jian="featureOptions.followUp.enable" /> | 關閉 | <BzWenben jian="featureOptions.followUp.enableDesc" /> |
| <BzWenben jian="featureOptions.followUp.count" /> | 4 | 每則回覆下方顯示 2、3 或 4 張建議卡片。 |
| <BzWenben jian="featureOptions.followUp.clickAction" /> | <BzWenben jian="featureOptions.followUp.clickSend" /> | <BzWenben jian="featureOptions.followUp.clickSend" /> 會立即送出建議；<BzWenben jian="featureOptions.followUp.clickInsert" /> 可讓你先編輯再送出。<BzWenben jian="featureOptions.followUp.clickActionDesc" /> |
| <BzWenben jian="models.followUpModel.title" /> | <BzWenben jian="models.followUpModel.followChat" /> | 這裡用 `claude-haiku-5-5` 這類小而快的模型就足夠了。 |

### Cross-Check

交卷前，Cross-Check 會將較大幅度的修改與需求、計畫逐項比對，再把缺項交回 Agent 修正。小型單檔修改會跳過；每輪最多一次檢查與一輪修正，等待時可以略過。

| 選項 | 預設值 | 作用 |
| --- | --- | --- |
| <BzWenben jian="featureOptions.crossCheck.enable" /> | 關閉 | <BzWenben jian="featureOptions.crossCheck.enableDesc" /> |
| <BzWenben jian="models.crossCheckModel.title" /> | <BzWenben jian="models.crossCheckModel.followChat" /> | <BzWenben jian="models.crossCheckModel.desc" /> |

### 神話

神話的回合可以設定復用檢查、審查和復用文檔等步驟，模型和「<BzWenben jian="featureOptions.myth.decisionMode" />」也在這張卡片上。各項說明請見[神話模式](./myth-mode)。神話模式通常需要付費方案，實際以軟體顯示為準。

### 優化提示詞

<BzWenben jian="featureOptions.promptOptimize.desc" /> 這張卡片只有一個模型列：<BzWenben jian="models.promptOptimizeModel.title" />。

### 劃詞助手

在對話回覆中選取文字時，會出現一個小浮條，上面有引用和複製。劃詞助手會再加上翻譯和搜尋。

| 選項 | 預設值 | 作用 |
| --- | --- | --- |
| <BzWenben jian="featureOptions.selectionAssist.pill" /> | 開啟 | <BzWenben jian="featureOptions.selectionAssist.pillDesc" /> |
| <BzWenben jian="featureOptions.selectionAssist.pillPlacement" /> | <BzWenben jian="featureOptions.selectionAssist.pillBelow" /> | 顯示在選取文字的 <BzWenben jian="featureOptions.selectionAssist.pillBelow" /> 或 <BzWenben jian="featureOptions.selectionAssist.pillAbove" />。<BzWenben jian="featureOptions.selectionAssist.pillPlacementDesc" /> |
| <BzWenben jian="featureOptions.selectionAssist.translate" /> | 開啟 | <BzWenben jian="featureOptions.selectionAssist.translateDesc" /> |
| <BzWenben jian="featureOptions.selectionAssist.reasoningTranslate" /> | 開啟 | <BzWenben jian="featureOptions.selectionAssist.reasoningTranslateDesc" /> |
| <BzWenben jian="featureOptions.selectionAssist.search" /> | 開啟 | <BzWenben jian="featureOptions.selectionAssist.searchDesc" /> |
| <BzWenben jian="models.selectionAssistModel.title" /> | <BzWenben jian="models.selectionAssistModel.followChat" /> | 負責翻譯的模型。 |

## 執行

<BzWenben jian="featureOptions.toolPermissions.desc" /> 開關關閉時，Agent 會在執行該類動作前停下來，等你在對話中核准或拒絕。只會讀取的工具（例如讀取檔案、搜尋程式碼或網頁搜尋）永遠不需要等待核准。

<BzJietu ming="ui-features-execution" />

| 開關 | 預設值 | 涵蓋範圍 |
| --- | --- | --- |
| <BzWenben jian="featureOptions.toolPermissions.edits" /> | 開啟 | 編輯、寫入、重新命名、刪除檔案與資料夾，以及會寫入檔案的批次工具指令碼 |
| <BzWenben jian="featureOptions.toolPermissions.terminal" /> | 開啟 | 終端機命令及其暫存 shell 指令碼；純讀取的工具批次不使用這項核准 |
| <BzWenben jian="featureOptions.toolPermissions.database" /> | 開啟 | 使用 Breezell 的資料庫工具執行陳述式，以及建立連線或資料庫 |
| <BzWenben jian="featureOptions.toolPermissions.media" /> | 關閉 | 產生圖片 |
| <BzWenben jian="featureOptions.toolPermissions.desktop" /> | 開啟 | Computer Use 的點擊、輸入、按鍵、拖曳及開啟應用程式；僅觀察畫面的工具不屬於此類。請參閱[電腦操控](./computer-control) |
| <BzWenben jian="featureOptions.toolPermissions.externalBrowser" /> | 開啟 | 在你已分享給 Agent 的外部瀏覽器分頁中輸入、按鍵、切換網站等 |
| <BzWenben jian="featureOptions.toolPermissions.mcpTools" /> | 開啟 | 來自你所新增 MCP 伺服器的工具 |
| <BzWenben jian="featureOptions.toolPermissions.teams" /> | 關閉 | 在 Teams 模式中 <BzWenben jian="featureOptions.toolPermissions.teamsDesc" /> |

::: warning 自動核准終端機
此選項預設開啟。 開啟 <BzWenben jian="featureOptions.toolPermissions.terminal" /> 後，Agent 會直接執行它決定的任何指令（例如安裝、建置或刪除檔案），不會先詢問你。請只在這樣做很安全的專案中開啟，例如 Git 狀態乾淨、隨時可以還原的專案。
:::

即使開啟了 <BzWenben jian="featureOptions.toolPermissions.edits" />，編輯內容仍會以可供審查的變更形式呈現，除非你也開啟下方的 <BzWenben jian="featureOptions.codeBehavior.autoAcceptChanges" />。

### 這個專案中總是允許的命令

清單預設為空，並以目前專案為範圍。關閉終端機自動核准後，在命令確認卡片按「Always allow」即可加入。符合清單的命令之後可以直接執行；可能刪除整個資料夾的命令仍須確認。在這裡移除項目即可撤銷允許。未開啟專案的視窗會列出各專案的清單。

| 選項 | 預設值 | 作用 |
| --- | --- | --- |
| <BzWenben jian="featureOptions.toolPermissions.allowedCommands" /> | 空清單 | <BzWenben jian="featureOptions.toolPermissions.allowedCommandsDesc" /> |

### 子代理

<BzWenben jian="featureOptions.subagents.desc" />

| 選項 | 預設值 | 作用 |
| --- | --- | --- |
| <BzWenben jian="featureOptions.subagents.stopWithLead" /> | 關閉 | <BzWenben jian="featureOptions.subagents.stopWithLeadDesc" /> |
| <BzWenben jian="featureOptions.subagents.maxRunning" /> | 5 | <BzWenben jian="featureOptions.subagents.maxRunningDesc" /> 可以選 5、10、20，也可以自己填 1 到 50 的任意數字。 |

## 編輯器

<BzJietu ming="ui-features-editor" />

### 程式碼行為

| 開關 | 預設值 | 作用 |
| --- | --- | --- |
| <BzWenben jian="featureOptions.codeBehavior.autoFixLint" /> | 開啟 | 每次編輯後，該次編輯引入的 lint 錯誤會隨結果一起回傳給 AI，讓它在同一輪中修正。 |
| <BzWenben jian="featureOptions.codeBehavior.autoAcceptChanges" /> | 關閉 | AI 的編輯會立即保留，編輯器中不會出現接受／拒絕的步驟。 |
| <BzWenben jian="featureOptions.codeBehavior.autoOpenFile" /> | 關閉 | AI 編輯某個檔案時，在編輯器中開啟該檔案。 |
| <BzWenben jian="featureOptions.codeBehavior.markdownPreviewByDefault" /> | 開啟 | <BzWenben jian="featureOptions.codeBehavior.markdownPreviewByDefaultDesc" /> |
| <BzWenben jian="featureOptions.codeBehavior.browserDisplay" /> | <BzWenben jian="featureOptions.codeBehavior.browserAuto" /> | Agent 瀏覽網頁時頁面如何顯示，見下表。 |
| <BzWenben jian="featureOptions.codeBehavior.expandEditOnComplete" /> | 關閉 | <BzWenben jian="featureOptions.codeBehavior.expandEditOnCompleteDesc" /> |
| <BzWenben jian="featureOptions.codeBehavior.pathCardEveryPath" /> | 關閉 | <BzWenben jian="featureOptions.codeBehavior.pathCardEveryPathDesc" /> |
| <BzWenben jian="featureOptions.codeBehavior.showInlineSuggestions" /> | 開啟 | 在編輯器中選取程式碼時，旁邊會出現小按鈕，可將程式碼加入對話或進行編輯。 |

| <BzWenben jian="featureOptions.codeBehavior.browserDisplay" /> | 效果 |
| --- | --- |
| <BzWenben jian="featureOptions.codeBehavior.browserAuto" /> | 需要時才顯示預覽，或讓你接手。 |
| <BzWenben jian="featureOptions.codeBehavior.browserBackground" /> | 頁面留在背景，可以從對話開啟。 |
| <BzWenben jian="featureOptions.codeBehavior.browserFollow" /> | 自動顯示 Agent 專屬分頁。 |

### 通知

| 選項 | 預設值 | 作用 |
| --- | --- | --- |
| <BzWenben jian="featureOptions.notifications.systemNotifications" /> | 開啟 | <BzWenben jian="featureOptions.notifications.systemNotificationsDesc" /> |
| <BzWenben jian="featureOptions.notifications.sound" /> | <BzWenben jian="featureOptions.notifications.sound.glass" /> | <BzWenben jian="featureOptions.notifications.soundDesc" /> |
| <BzWenben jian="featureOptions.notifications.soundBackground" /> | 關閉 | <BzWenben jian="featureOptions.notifications.soundBackgroundDesc" /> |
| <BzWenben jian="featureOptions.notifications.soundForeground" /> | 關閉 | <BzWenben jian="featureOptions.notifications.soundForegroundDesc" /> |
| <BzWenben jian="featureOptions.notifications.errorSound" /> | <BzWenben jian="featureOptions.notifications.errorSound.disconnect" /> | <BzWenben jian="featureOptions.notifications.errorSoundDesc" /> |
| <BzWenben jian="featureOptions.notifications.errorSoundBackground" /> | 關閉 | <BzWenben jian="featureOptions.notifications.errorSoundBackgroundDesc" /> |
| <BzWenben jian="featureOptions.notifications.errorSoundForeground" /> | 關閉 | <BzWenben jian="featureOptions.notifications.errorSoundForegroundDesc" /> |

選擇聲音時會播放一次，開啟任一聲音開關時也會播放一次。在你至少開啟一個背景或目前頁面的開關之前，這些聲音都不會響起。

## 智能

<BzJietu ming="ui-features-intelligence" />

### 上下文管理

| 選項 | 預設值 | 作用 |
| --- | --- | --- |
| <BzWenben jian="featureOptions.contextManagement.autoPlanExecution" /> | 關閉 | <BzWenben jian="featureOptions.contextManagement.autoPlanExecutionDesc" /> |
| <BzWenben jian="featureOptions.contextManagement.planSwitchPref" /> | <BzWenben jian="planSwitch.alwaysAsk" /> | <BzWenben jian="featureOptions.contextManagement.planSwitchPrefDesc" /> |
| <BzWenben jian="featureOptions.nativeWebSearch.title" /> | <BzWenben jian="featureOptions.nativeWebSearch.auto" /> | 讓模型使用其提供者內建的網頁搜尋。詳見下文。 |

此選項決定是否為支援的文字模型附加提供者內建搜尋。「備援」會在送出請求前判斷工具是否可用；某次搜尋失敗不會自動觸發提供者的第二次搜尋。

| 選項 | 結果 |
| --- | --- |
| <BzWenben jian="featureOptions.nativeWebSearch.auto" /> | 送出請求前，只有 Breezell 的網頁工具無法使用時，才附加提供者搜尋，例如尚未登入時。 |
| <BzWenben jian="featureOptions.nativeWebSearch.always" /> | 每個請求都附加支援的提供者搜尋，與 Breezell 的工具並用。 |
| <BzWenben jian="featureOptions.nativeWebSearch.off" /> | 不附加由 Breezell 控制的原生搜尋。這不會關閉 Perplexity 本身內建的搜尋。 |

支援的模型來自 Anthropic、OpenAI（含 Codex）、Gemini API、xAI、Perplexity、OpenRouter（含帳號登入）、Qwen 與 Zhipu。xAI code-fast、名稱含 open 的 Qwen，以及媒體生成模型不適用；Qwen 使用 Anthropic 格式接入時也不會附加原生搜尋。

### 模式面板

| 開關 | 預設值 | 作用 |
| --- | --- | --- |
| <BzWenben jian="featureOptions.entanglement.enable" /> | 開啟 | <BzWenben jian="featureOptions.entanglement.enableDesc" /> 請參閱 [Entanglement 模式](./entanglement-mode-overview)。 |

技能的開關不在這個頁面上，請在對話的 Skills 面板中逐一開啟或關閉，見[在對話中使用技能](./prompt-settings#use-skills-in-a-chat)。

## 系統

<BzJietu ming="ui-features-system" />

### 外部檔案存取

| 開關 | 預設值 | 作用 |
| --- | --- | --- |
| <BzWenben jian="featureOptions.externalFileAccess.allowRead" /> | 開啟 | 工具可以讀取已開啟工作區以外的檔案，例如某個函式庫的原始碼，或使用者主目錄中的設定檔。 |
| <BzWenben jian="featureOptions.externalFileAccess.allowWrite" /> | 開啟 | 工具可以修改已開啟工作區以外的檔案。如果 Agent 只應該動到專案本身，請關閉此開關。 |

### 終端機網路速度

| 開關 | 預設值 | 作用 |
| --- | --- | --- |
| <BzWenben jian="featureOptions.netActivity.enable" /> | 開啟 | <BzWenben jian="featureOptions.netActivity.enableDesc" /> |
| <BzWenben jian="featureOptions.netActivity.precise" /> | 關閉 | 僅限 Windows，且必須先開啟終端機網路速度。 <BzWenben jian="featureOptions.netActivity.preciseDesc" /> |

## 插件

只有啟用的插件提供功能設定時，才會顯示這個群組。卡片可包含開關、選單、滑桿、文字或顏色欄位；名稱、可選值與預設值由插件定義，沒有統一的 Breezell 預設值。

## 總結

- Box ▸ <BzWenben jian="box.title" /> ▸ <BzWenben jian="tab.featureOptions" />: 大部分內建設定會立即儲存，例外如上方說明。
- <BzWenben jian="featureOptions.group.models" />: 附加功能預設跟隨對話模型；子代理另有自動選擇開關。
- <BzWenben jian="featureOptions.group.execution" />: Agent 不必詢問就能做哪些事。終端機自動核准預設開啟；關閉後可逐條審查命令。
- <BzWenben jian="featureOptions.group.editor" />、<BzWenben jian="featureOptions.group.intelligence" />、<BzWenben jian="featureOptions.group.system" />：lint 修正、通知、計畫卡片、網頁搜尋，以及工作區以外的檔案存取。
