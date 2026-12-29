---
title: 帳號池
description: 把 API 金鑰和登入帳號放進帳號池，讓其他代理和程式使用，並發出有限額和到期日的金鑰。
---

# 帳號池

帳號池把你的 API 金鑰和訂閱登入集中在一起。同一個模型有多個來源時，一個失敗或用完就換下一個。它也能在這台電腦上開一個閘道，讓 Claude Code、Codex 或其他應用程式使用，還能發金鑰給別人或別的電腦。

打開 Box ▸ <BzWenben jian="tab.models" /> ▸ <BzWenben jian="settings.accountPool" />。不用安裝插件就能使用。

| 分頁 | 做什麼 |
| --- | --- |
| <BzWenben jian="box.accountPool.tab.start" /> | 分幾步把金鑰和訂閱放進帳號池，每步都能略過。 |
| <BzWenben jian="box.accountPool.tab.routes" /> | 管理通道、金鑰和線路。 |
| <BzWenben jian="box.accountPool.groups" /> | 讓多個來源依策略分工或互相接手。 |
| <BzWenben jian="box.accountPool.tab.connect" /> | 啟動閘道，接上代理。 |
| <BzWenben jian="box.accountPool.tab.share" /> | 發金鑰給別人、別的電腦或工具。 |
| <BzWenben jian="box.models.tab.monitor" /> / <BzWenben jian="box.models.tab.logs" /> | 查看狀態和請求紀錄。 |

## 放進金鑰和帳號 {#add}

- 按 <BzWenben jian="box.accountPool.newChannel" />，貼上服務商的位址和金鑰。新增自訂服務的基本做法見 [自訂 API](./custom-api)。
- 同一服務商的多個金鑰可以一次貼上，每行一個。
- 按 <BzWenben jian="box.accountPool.import.open" />，可列出這台電腦的 Claude Code、Codex、CC Switch 或 Magpie 裡設定過的服務商。你勾選並新增之前，不會加入任何東西。
- 登入帳號請先照 [帳號與用量](./accounts-and-usage#add) 登入。Claude 登入帳號不能放進帳號池。

## 路由群組 {#groups}

路由群組讓同一個模型的多個來源照你選的策略使用，例如依序、輪流、最低負載或首字最快。也可以替模型取別名、指定預設群組。改完後用 <BzWenben jian="box.accountPool.preview" /> 模擬看看，它不會連線，也不耗額度。

## 接上代理或程式 {#connect}

1. 打開 <BzWenben jian="box.accountPool.tab.connect" />，按 <BzWenben jian="box.accountPool.connect.save" />。
2. 選你用的工具：Claude Code、Codex、OpenCode、Gemini CLI，或其他能填 OpenAI 或 Anthropic 基礎位址和金鑰的應用程式。
3. 讓 Breezell 幫你改設定檔（寫入前會先問你，原檔保留，可以按 <BzWenben jian="box.accountPool.agentFiles.restore" />），或複製畫面上的內容自己設定。

注意事項：

- 閘道在 Breezell 開著時執行。想在關掉 Breezell 後繼續服務，可以安裝「Breezell Model Gateway」插件。
- 透過 WSL 或 SSH 執行的代理，要自己複製內容過去設定。
- 要讓閘道也提供你在 Breezell 登入的模型，需另外打開「<BzWenben jian="box.accountPool.connect.signIns" />」。

## 發金鑰給別人 {#share}

在 <BzWenben jian="box.accountPool.tab.share" />，替每個人、每台電腦或每個工具各建一把金鑰。金鑰只在建立時顯示一次，請當場複製。每把金鑰可以設定：

| 項目 | 說明 |
| --- | --- |
| <BzWenben jian="box.accountPool.share.models" /> | 全部模型，或只限勾選的幾個。 |
| <BzWenben jian="box.accountPool.share.limits" /> | 每分鐘、每日請求數，每日、每月 token，以及請求和 token 總量。留空表示不限。 |
| <BzWenben jian="box.accountPool.share.expires" /> | 到期日。留空表示一直有效，直到撤銷。 |
| <BzWenben jian="box.accountPool.share.account" /> | 固定只用某個登入帳號。它不能用時金鑰會收到錯誤，不會改用別的帳號。 |

每日計數在午夜重新開始，每月計數在 1 號重新開始，以這台電腦的時間為準。金鑰可以暫停，也可以 <BzWenben jian="box.accountPool.sharing.revoke" />；撤銷立即生效，進行中的回答也會中斷。

金鑰在這台電腦上一律可用。要讓其他電腦連進來，需要另外打開下列其中一種：

- **區域網路**：<BzWenben jian="box.accountPool.sharing.title" />。流量沒有加密，只在你信任的網路開啟。
- **通道或反向代理**：讓 Cloudflare Tunnel、ngrok、frp 或 nginx 指向閘道。請使用 HTTPS 位址。

## 使用前要知道的風險 {#risks}

::: warning 拿到金鑰的人，就是在用你的帳號
- 對方的用量和費用算在你的金鑰和訂閱上。請設限額和到期日，不用時撤銷。
- 部分服務商不允許別人使用你的帳戶。分享登入的模型前請看該服務商的條款，只在允許時開啟，例如只給自己的裝置。
- 放進帳號池的金鑰和帳號檔案都是敏感資料，不要傳給別人。
:::

開啟 <BzWenben jian="box.accountPool.redact" /> 會在送出前替換辨識出的金鑰和電子郵件位址，但無法保證全部認得出來。
