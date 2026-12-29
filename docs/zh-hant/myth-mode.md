---
title: 神話模式（Myth）
description: Breezell 的 Myth 模式在動手前先找專案裡可復用的程式碼，回答前審查改動；本頁說明如何選用、設定、Skynet，以及它在專案中保存的檔案與 Git 分支。
---

# 神話模式（Myth）

**Myth**（<BzWenben jian="chatMode.mythLabel" />）是給複雜專案開發用的模式。它能做 Agent 做的事（讀取、編輯、執行命令），另外多做兩件事：動手寫之前，先找專案裡有沒有現成的程式碼；回答之前，檢查改動。

::: info 方案
Myth 模式通常需要付費方案。目前有一段時間開放給所有人使用，實際以應用程式顯示的為準。使用前需要登入 Breezell。
:::

## 何時使用 {#when}

| 情況 | 建議模式 |
| --- | --- |
| 一般任務：改一處、修一個錯誤、跑測試 | [Agent](/zh-hant/mode-selection#agent) |
| 原因不明的問題，需要依證據找出根因 | [Entanglement](/zh-hant/entanglement-mode-overview) |
| 需求牽動多個業務流程、分幾輪完成，怕重複實作或改壞既有行為 | Myth |

## 開始使用 {#start}

1. 開啟專案資料夾。沒有專案資料夾的對話不會做復用檢查。
2. 在輸入框下方的模式選單選擇 **Myth**。需要方案時，選單會顯示 <BzWenben jian="chatMode.mythLocked" />。
3. 描述需求，包括哪些行為必須保留，然後傳送。

手機 App 和網頁版也能選 Myth。使用 Claude Code、Antigravity CLI 這兩個外掛代理時，回答前的復用審查和 Cross-Check 同樣會進行。

## 工作時你會看到什麼 {#flow}

### 動手前：<BzWenben jian="reuseCheck.title" /> {#reuse-check}

1. Breezell 先讀你的訊息，列出需要的功能。提問、修錯、重構或不需要寫新功能時，會直接略過檢查。
2. 依復用文檔和程式碼尋找可復用的實作。一則訊息有幾個功能時，最多同時開 3 個分析，每個可以分別點開查看。
3. 決定復用、擴充還是新寫。需要你決定時，對話中會出現提問卡片，例如直接使用某個現有實作、擴充它，或 <BzWenben jian="reuseCheck.ask.writeNew" />。卡片也可能請你訂一條以後沿用的規則。

點 <BzWenben jian="reuseCheck.steps.show" /> 可以看每一步。不想等時，可以略過這一輪的檢查。

### 回答前：審查 {#review}

- **復用審查：** 對照計畫檢查這一輪寫的程式碼。和既有程式碼重複的部分，會交回給 AI 修正一次。
- **Cross-Check：** 由獨立的模型對照需求檢查改動，並能讀專案。它不受 Cross-Check 本身開關的影響。

回合下方的卡片列出計畫、檢查結果和用到的復用文檔。點 <BzWenben jian="mythTurn.showDetails" /> 展開。卡片上可以 <BzWenben jian="mythTurn.openAnalysis" /> 或 <BzWenben jian="mythTurn.showInSkynet" />；仍有重複時，<BzWenben jian="mythTurn.fix" /> 會把它們作為下一則訊息交給模型處理。

## 設定 {#settings}

位置：Box ▸ <BzWenben jian="box.title" /> ▸ <BzWenben jian="tab.featureOptions" /> ▸ <BzWenben jian="featureOptions.myth.title" />。

| 設定 | 作用 |
| --- | --- |
| <BzWenben jian="featureOptions.myth.decisionMode" /> | <BzWenben jian="featureOptions.myth.decisionProject" />：照專案規則，規則沒寫才問你。<BzWenben jian="featureOptions.myth.decisionAsk" />：每次由你選。<BzWenben jian="featureOptions.myth.decisionAuto" />：不詢問；還沒有規則時，AI 先寫規則 |
| <BzWenben jian="featureOptions.myth.reuseCheck" /> | 開關動手前的檢查 |
| <BzWenben jian="featureOptions.myth.analysisSharesCache" /> | 分析沿用對話快取，較快也較省，分析只能用唯讀工具 |
| <BzWenben jian="featureOptions.myth.memory" /> | 把這段對話中值得記住的事存成筆記，對話摺疊後再交給 AI |
| <BzWenben jian="featureOptions.myth.reuseAudit" /> | 開關回答前的復用審查 |
| <BzWenben jian="featureOptions.myth.reuseDocs" /> | 依每次改動更新復用文檔，並替新功能寫文檔 |
| <BzWenben jian="featureOptions.myth.crossCheck" /> | 開關回答前的獨立模型檢查 |
| <BzWenben jian="featureOptions.myth.crossCheckTools" /> | 讓檢查者讀專案；能抓到更多問題，但審查較久 |
| <BzWenben jian="featureOptions.myth.ownBranch" /> | 神話的文件與規則存到獨立分支，見[下方](#git) |

## 專案裡的檔案 {#files}

| 路徑 | 內容 |
| --- | --- |
| `.breezell/myth/reuse-rules.yaml` | 復用規則 |
| `.breezell/myth/reuse-docs/` | 復用文檔：每個能力用哪一份實作，程式碼改了會跟著更新 |
| `.breezell/myth/memory/` | 這段對話的記憶筆記 |

### Git 獨立分支 {#git}

專案使用 Git 時，神話寫的文件與規則預設提交到獨立分支 `breezell-myth`，不再出現在你的變更裡。

- 不會自動推送。要推送時，到 Skynet 的文件頁操作。
- 如果 Git 歷史裡已經有神話檔案，Breezell 會問你一次：<BzWenben jian="mythBranch.move" /> 或 <BzWenben jian="mythBranch.keep" />。沒有你同意不會移動。
- 選擇移出後，檔案仍留在這台電腦上，並暫存移除動作，由你提交。**提交並推送後，隊友拉取時，他們的專案資料夾裡也會移除這些檔案。**
- 神話的分支正被簽出時會暫停保存；切換到其他分支後繼續。

## Skynet {#skynet}

Box ▸ <BzWenben jian="box.skynet.group" /> 把神話記下的可復用能力整理給你看：

- <BzWenben jian="box.skynet.graph" />：每個能力指向哪段程式碼、誰在用、彼此關聯。可以搜尋、篩選，也能 <BzWenben jian="box.skynet.reference" />。
- <BzWenben jian="box.skynet.issues" />：列出重複的文件、沒做完的合併和程式碼已改的文件。
- <BzWenben jian="box.skynet.docs" />：查看、修正或刪除復用文檔。

## 時間與用量 {#cost}

Myth 比 Agent 多做分析、審查和文檔維護，所以一則訊息會多發一些模型請求，也要多等一些時間。用不到的步驟可以在[設定](#settings)中關閉。只有可能修改程式碼的訊息才會附帶復用資訊。

另請參閱：[模式選擇](/zh-hant/mode-selection)。
