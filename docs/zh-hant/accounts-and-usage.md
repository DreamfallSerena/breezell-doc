---
title: 帳號與用量
description: 同一個提供者登入多個帳號、切換與自動換帳號、查看每個帳號的用量，以及匯出和匯入登入帳號。
---

# 帳號與用量

用帳號登入的提供者（例如 OpenAI Codex、GitHub Copilot），可以同時登入好幾個帳號。一個用完了就換下一個，每個帳號用了多少也看得到。用 API 金鑰接自己的服務，請看 [自訂 API](./custom-api)。

所有可以用帳號登入的服務商都支援多個帳號，清單見[自訂 API](./custom-api#account-sign-in)。

## 加入帳號 {#add}

1. 打開 Box ▸ <BzWenben jian="tab.models" /> ▸ <BzWenben jian="box.models.nav.providers" />，點開要用的登入提供者。
2. 在「<BzWenben jian="box.accounts.title" />」清單按 <BzWenben jian="box.accounts.add" />。
3. 照畫面完成登入：在瀏覽器裡登入，或在打開的頁面輸入代碼。有些提供者要先選 <BzWenben jian="box.accounts.region" />。

原本的帳號會保留。如果登入的是清單裡已有的帳號，就不會多出新的一筆。同一個電子郵件的不同 ChatGPT 工作區，算作不同帳號。

手機 App 和網頁版的 Box ▸ 模型也能列出、切換、移除和加入帳號。

## 切換與管理 {#switch}

- 按某個帳號的 <BzWenben jian="box.accounts.switch" />，它就變成「<BzWenben jian="box.accounts.inUse" />」。所有對話的下一次請求都用它。
- 不要的帳號可以 <BzWenben jian="box.accounts.remove" />；使用中的帳號則是 <BzWenben jian="box.accounts.signOut" />。
- 要一次處理好幾個，用 <BzWenben jian="box.accountManage.selectMany" /> 勾選，再按 <BzWenben jian="box.accountManage.removeSelected" />。移除會刪掉 Breezell 裡的登入資料。

按 <BzWenben jian="box.accountManage.edit" /> 可以逐一設定每個帳號：

| 設定 | 作用 |
| --- | --- |
| <BzWenben jian="box.accountManage.name" /> | 取代電子郵件顯示在清單裡。留空就顯示電子郵件。 |
| <BzWenben jian="box.accountManage.network" /> | 這個帳號走哪條網路：跟訂閱相同、直連、電腦的代理，或專用代理位址。 |
| <BzWenben jian="box.accountManage.models" /> | 取消勾選的模型，不會由這個帳號提供。也可以新增只有它才有的模型 ID。 |

登入失效的帳號會保留但不使用，按 <BzWenben jian="box.accountManage.signInAgain" /> 即可。開著 <BzWenben jian="box.accountManage.alerts" /> 時，使用中的帳號被登出會通知你，每個帳號只通知一次。

## 用完時自動換帳號 {#auto-switch}

使用中的帳號用完額度或被限流時，請求會自動換下一個帳號繼續，並跳出提示說明換成了哪一個。

帳號清單下方的「<BzWenben jian="settings.accountPool" />」區塊還有幾個選項：

- 開啟後，請求會分配給已啟用的帳號，可以選分配策略。此時按 <BzWenben jian="box.accounts.switch" /> 只改預設帳號。
- 關閉時只使用預設帳號。
- <BzWenben jian="box.accountManage.atOnce" />：限制同時承載請求的帳號數。留空或 0 表示不限制。

完整的帳號池與分發金鑰功能，請看 [帳號池](./account-pool)。

## 查看用量 {#usage}

- **在 Box 裡**：提供者頁面的帳號表格列出每個帳號用了多少、什麼時候重置，也能直接切換。
- **在對話裡**：按輸入框旁的用量，就會列出所有帳號。目前的帳號快用完時，會建議該換哪一個。

| 畫面上的字 | 意思 |
| --- | --- |
| <BzWenben jian="box.accounts.usedShare" canshu="…" /> | 這個時段的額度已經用掉多少。 |
| <BzWenben jian="box.accounts.resetsIn" canshu="…" /> | 再過多久，這項額度重新計算。 |
| <BzWenben jian="box.accounts.usedUp" /> | 這項額度沒有剩了。仍然可以手動切換到這個帳號。 |
| <BzWenben jian="box.accounts.waitsFor" canshu="…" /> | 這個帳號要等哪一項額度恢復才能再用。 |
| <BzWenben jian="box.accounts.suggested" /> | 建議改用的帳號。 |

能顯示哪些數字，取決於提供者回報什麼。清單上的更新時間告訴你數字有多新，需要時可以重新整理。登入的帳號用完額度時，會顯示大約幾點恢復；兩分鐘內就會恢復的話，會自動等待後繼續。

::: tip 共享房間
在共享房間讓成員使用你登入帳號的模型時，用量計入你的帳號。
:::

## 匯出與匯入 {#export-import}

用來把登入帳號搬到另一台電腦，或從其他工具搬進來。按鈕在提供者頁面的「<BzWenben jian="settings.accountPool" />」區塊。

::: warning Claude 帳號不能匯出或匯入
Claude 的登入帳號不支援匯出、匯入，也不能放進帳號池。
:::

### 匯出 {#export}

1. 按 <BzWenben jian="box.accountPort.export" />，勾選帳號。
2. 選擇檔案格式。Breezell 自有格式適用於所有類型的帳號；ChatGPT 帳號另有 Sub2API 和 CLIProxyAPI 格式。
3. 需要的話填 <BzWenben jian="box.accountPort.passphrase" />。匯入時要輸入同一個密語。
4. 按 <BzWenben jian="box.accountPort.doExport" /> 儲存。

檔案裡是有效的登入。任何拿到它的人，都等於用你的帳號登入。請妥善保管，匯入後就刪掉。

### 匯入 {#import}

按 <BzWenben jian="box.accountPort.import" />，再按 <BzWenben jian="box.accountPort.chooseFiles" />。一次可以選多個檔案。

- ChatGPT 登入可以讀 Codex 的 auth.json、codexbar、Sub2API、CLIProxyAPI、Cockpit Tools 的檔案，以及 Breezell 匯出的檔案。
- 其他類型只讀 Breezell 從同一種登入匯出的檔案。
- API 金鑰不是登入，請改用金鑰的方式加入。

::: warning 匯入 ChatGPT 帳號會登出原本的工具
匯入時會向 ChatGPT 續期，之後只有 Breezell 持有這個登入。檔案來源的工具（例如另一台電腦上的 Codex）會被登出。不想這樣，請勾選「<BzWenben jian="box.accountPort.accessOnlyOption" />」；存取權杖到期後，這個帳號就不能用了。
:::

### 把帳號交給 Codex 用 {#use-in-codex}

在 OpenAI Codex 的帳號按 <BzWenben jian="box.accountPort.codex" />，選一個帳號，Codex 命令列與擴充功能就會使用它。原本的登入檔會先備份。ChatGPT 登入只能在一處續期：之後 Breezell 和 Codex 誰先續期，另一邊就會被登出該帳號。
