---
title: Entanglement 模式
description: Breezell 的 Entanglement 模式如何透過可追蹤的假設和證據調查棘手的問題、如何閱讀它的因果面板，以及它如何判斷問題已經修好。
---

# Entanglement 模式

**Entanglement** 是 <BzWenben jian="chatMode.breezellOriginalMode" />：<BzWenben jian="chatMode.entanglementDetail" />。它具備 Agent 的所有能力（讀取、編輯、執行命令），並加入明確、結構化的因果推理。AI 會提出假設，利用每一次工具呼叫來證實或排除其中一個假設，並且只有在原因得到證據支持之後，才會修改程式碼。

::: tip 關於本頁的畫面
下方的 Breezell 圖片是真實介面的截圖（版本 1.4.777），會跟著本頁的語言和本站的深淺色外觀。因果面板的標籤在 Breezell 中同樣以英文顯示；其中的調查只是範例。在 Breezell 中，展開的詳細資訊會在面板內捲動；圖片則顯示完整內容。
:::

## 何時使用 {#when}

當原因並不明顯、直接給出的答案只會是猜測時，就使用 Entanglement：

- 原因不明的 Bug 或回歸問題；
- 橫跨多個檔案、模組或系統的問題；
- 需要在多種可能的解釋或設計之間做出決定；
- 結果必須經過驗證的效能、安全性或架構工作。

對於明確、範圍有限的修改，Agent 速度更快，使用的 token 也更少。此外，處理同一個請求時，Entanglement 消耗的 token 也比 Agent 多。

## 開始調查 {#start}

1. 在輸入框下方的模式選單中選擇 **Entanglement**。如果它顯示鎖頭圖示，請參閱[鎖定的模式](./mode-selection#locked)。
2. 描述症狀、你預期的結果，以及任何限制（不能修改的檔案、必須通過的測試）。
3. 傳送。因果面板會出現在對話上方，並隨著調查的進展即時更新。

<BzJietu ming="ui-causal" />

在回答中，調查每次更新時都會出現一行 **Tracing Causal Pathways**；點選它即可閱讀這次更新背後的推理。調查完成後，這一行會顯示 **Causal Trace Complete**。

## 閱讀因果面板 {#panel}

面板最上面的一列顯示調查目前進行到哪裡：

<BzJietu ming="ui-causal-steps" />

| 部分 | 意義 |
| --- | --- |
| **Locate → Verify → Fix** | 各個階段：找出原因、證明它，然後修改程式碼。勾號表示已完成的階段，閃爍的圓點表示目前的階段。如果證據推翻了目前的解釋，第一個階段會變成琥珀色，並顯示 **Relocate**。 |
| 狀態 | 原因尚未確定時為 **Investigating**；做了修改但尚未檢查時為 **Modified · unverified**；檢查成功後為 **Verified**；工作完成時為 **Resolved**。 |
| **Confidence** | Low、Medium 或 High，以訊號格圖示顯示。它是根據目前為止收集到的證據來判定。 |

下方那一行每隔幾秒就會輪流顯示目前的狀態：目前的評估、正在測試的假設、最新的發現。將游標移到上面即可暫停輪播。

### 詳細資訊 {#details}

點選右側的箭頭即可展開詳細資訊：

<BzJietu ming="ui-causal-open" />

| 區塊 | 內容 |
| --- | --- |
| Completion contract | 任務是什麼（**Target**），以及何時算是完成（**Done**）；還有改動過的檔案中有多少已經驗證（**Coverage**）。 |
| Root cause | 目前的解釋，包括 **Mechanism**（原因如何導致症狀）和 **Counterfactual**（如果沒有這個原因，會發生什麼事）。 |
| Hypotheses | 每個假設及其 id 和狀態：testing、confirmed 或 rejected。testing 中的假設附有 **Kill** 條件，也就是能夠排除它的觀察結果。rejected 的假設會保留從中學到的 **Lesson**，並列在 **Resolved** 下方。 |
| Evidence | 依輪次（t2、t3……）列出的最新發現及其權重：雙向上箭頭代表直接觀察，向上箭頭代表支持，波浪號代表未經驗證的推理，向下箭頭代表反對。徽章標示產生這項證據的工具。 |
| Open prediction | AI 預期在自己的解釋正確時會看到的結果，正等待檢查。 |
| Fix | 修改的內容，以及將如何驗證（**Verify**）。 |
| Causal graph | 從原因到症狀的因果鏈。 |

修正完成並通過驗證後，面板會顯示如下：

<BzJietu ming="ui-causal-resolved" />

若要隱藏面板，請關閉 <BzWenben jian="featureOptions.entanglement.enable" />（位於 Box ▸ <BzWenben jian="box.title" /> ▸ <BzWenben jian="tab.featureOptions" />）。調查本身不受影響。

## 怎樣算修好了 {#strict}

由模型依情況判斷什麼能證明修好了，例如診斷、測試，或你的確認。因此：

- 給它能重現問題的命令或步驟，結果最可靠。
- 只能由你親眼確認的症狀（畫面、手感），請實際試過後告訴它結果。
- 說「還是壞的」不會默默還原上一次的變更；由模型決定保留、調整或還原。
- 單純請它解釋或確認時，不需要先做一次因果追蹤。

::: info 舊版的嚴格驗證
自 1.4.53 起，「實驗性」分頁不再有「糾纏模式嚴格驗證」、「嚴格模式模型」和「人機互動模式」。原本開著它們的對話照常進行，不需要做任何事。
:::

### 中途和你核對 {#human-in-the-loop}

AI 可以在任務進行中向你提問，例如先確認某個步驟再繼續。回答提問面板中的問題即可，回答內容會保留在對話中。

## 提示 {#tips}

- 精確描述症狀：你做了什麼、看到了什麼、預期會發生什麼。能夠重現問題的命令是最好的起點。
- 先讓 AI 完成 Verify 階段，再要求它修正；已確認的原因能帶來更小、更安全的修改。
- 在仰賴重要的修改之前，請先檢查面板的結論和驗證結果。面板是協助你做決定，而不是取代你的審查。
- 遇到全新且不相關的問題時，請開始新的對話，以免舊的調查和新的調查混在一起。

另請參閱：[模式選擇](./mode-selection#entanglement)，了解 Entanglement 與其他模式的比較。
