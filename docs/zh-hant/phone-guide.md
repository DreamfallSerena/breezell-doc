---
title: 手機端與自架伺服器
description: 從 Box 開啟手機連線，使用區域網路、Breezell 遠端、自架伺服器或自己的隧道，並了解手機操作、網頁版、專屬主機與疑難排解。
outline: [2, 3]
---

# 手機端與自架伺服器

Breezell 手機端讓你在手機上操作主機裡的專案。連到電腦時，檔案、終端機與 Agent 仍在那台電腦上執行；手機負責查看內容、傳送訊息及操作。你可以加入多台電腦，分別管理各台的專案和對話。

如果你想用自己的 VPS，請先看[自架伺服器](#own-server)：它會替手機轉接到現有電腦。若希望關掉自己的電腦後仍能管理遠端檔案與 Git，則請看[專屬主機](#dedicated-host)。這兩種用途需要的設定不同。

## 手機設定在 Box 的哪裡？ {#box}

電腦端的完整路徑是：**Box ▸ <BzWenben jian="box.title" /> ▸ <BzWenben jian="tab.phone" />**。

1. 點選標題列左側的「Box」，或從命令選擇區執行 `Breezell: Open Settings`。
2. 在 Box 左側展開 <BzWenben jian="box.title" />，點選 <BzWenben jian="tab.phone" />。
3. 先開啟最上方的 <BzWenben jian="box.phone.allow" />。預設為關閉，開啟後狀態應變成 <BzWenben jian="box.phone.status.on" />。

同一頁往下可找到以下設定；需要啟用手機連線或帳號提供對應服務時，卡片才會顯示。

| 設定 | 用途 |
| --- | --- |
| <BzWenben jian="box.phone.addresses" /> | 區域網路位址與連線 QR 碼 |
| <BzWenben jian="box.phone.remote" /> | 透過 Breezell 遠端節點連回這台電腦 |
| <BzWenben jian="box.phone.servers.title" /> | 部署及管理自己的遠端轉接伺服器 |
| <BzWenben jian="box.phone.web" /> | 在瀏覽器使用手機介面，查看可開啟的網址 |
| <BzWenben jian="box.phone.secrets" /> | 決定手機是否能要求顯示及複製電腦上儲存的金鑰 |
| <BzWenben jian="box.phone.account.title" /> | 遠端時數、餘額、時數方案與用量 |
| <BzWenben jian="box.phone.dedicated.title" /> | 查看及租用平台提供的專屬主機 |
| <BzWenben jian="box.phone.devices" /> | 目前連線的手機、版本及中斷連線按鈕 |
| <BzWenben jian="box.phone.port" />、<BzWenben jian="box.phone.external" /> | 更改本機連接埠，或填入自己的 VPN／隧道位址 |

## 安裝、登入與選擇模式 {#install}

### Android App 與 iPhone 瀏覽器

Android 請安裝 Breezell 官方提供、適用於目前電腦版本的 APK。首次安裝或更新時，如果 Android 詢問是否允許 Breezell 安裝應用程式，依系統指示授權後繼續安裝。

iPhone、iPad 或不方便安裝 App 的裝置，可以使用電腦提供的[網頁版](#web)。請先在電腦開啟網頁版，再打開卡片列出的網址。本指南不提供尚未確認公開供應的 App Store 下載入口；網頁版也不是離線 App。

手機介面目前支援 English、繁體中文、简体中文、日本語及 한국어。其他語言的讀者可以先選 English；文件提供八語，不代表手機介面也有八種語言。

### 第一次登入

1. 第一次開啟時，選擇外觀與語言，再按「繼續」。
2. 按「使用瀏覽器登入」，在開啟的 Breezell 網站完成登入，再返回手機 App。
3. 如果瀏覽器沒有自動返回，可選擇重新開啟登入頁，或改輸入網站提供的登入碼。登入碼是 8 個英文字母或數字，格式為 `XXXX-XXXX`，不是電腦配對 PIN；過期後重新開始登入。
4. 登入成功後按「開始使用」，選擇「遠端裝置模式」，再按「繼續」。勾選「記住我的選擇」可以略過下次的模式選擇。

另一個「GitHub 模式」可用自己的 GitHub token 瀏覽及修改儲存庫，並操作 GitHub Actions。它不會連到你的電腦，也不提供電腦終端機或本機 Agent。接下來的電腦連線教學請選「遠端裝置模式」。

### 更新 Android App

連線後，從手機側欄開啟「電腦設定 ▸ 版本更新」，在「這支手機」檢查更新，依提示下載 APK 並完成 Android 安裝程式。如果新手機版要求更新電腦，請先更新電腦。原生權限被拒絕時可到系統設定調整。

不同簽章的測試版與正式版不能直接覆蓋安裝；不要為了重試下載就先解除安裝，解除安裝會清除手機登入與設定。正式可用版本及安裝檔以當前官方提供的內容為準。

## 第一次連線：先在同一個網路測通 {#first-connection}

### 準備電腦與手機

- 電腦保持 Breezell 執行中，登入你的 Breezell 帳號，並開啟 <BzWenben jian="box.phone.allow" />。
- 手機使用 Breezell 手機 App，或使用下方介紹的[網頁版](#web)。兩端登入同一個 Breezell 帳號，帳號方案須開放手機端功能。
- 初次設定時，讓手機與電腦在同一個區域網路。電腦可以接網路線，手機連到同一台路由器的 Wi-Fi。
- 如果 Windows 詢問是否允許 Breezell 使用網路，請允許私人網路。訪客 Wi-Fi 的裝置隔離可能阻止手機連到電腦。

### 掃碼或輸入位址

1. 在電腦的 <BzWenben jian="box.phone.addresses" /> 查看位址，例如 `192.168.1.20:7421`。
2. 在手機的電腦清單新增電腦，選擇掃描 QR 碼，或手動輸入畫面上的位址。
3. 選擇這台電腦並登入同一帳號，連線成功後進入它的專案。
4. 回到電腦的 <BzWenben jian="box.phone.devices" />，確認手機顯示為 <BzWenben jian="box.phone.signedIn" />。

`7421` 是電腦手機連線的預設連接埠。如果你在 Box 改過它，請使用新的位址；`localhost` 或 `127.0.0.1` 在手機上代表手機本身，不能用來指向你的電腦。

::: tip 區域網路也需要帳號登入
區網連線讓專案操作直接到電腦，但登入仍需 Breezell 的帳號服務。區網傳輸本身沒有加密，請在信任的網路上使用。
:::

## 不在同一個 Wi-Fi 時，選哪種方式？ {#connection-options}

| 方式 | 適合情況 | 原電腦須保持執行 | 費用與條件 |
| --- | --- | --- | --- |
| 區域網路 | 手機與電腦在同一網路 | 是 | 不消耗 Breezell 遠端時數 |
| Breezell 遠端 | 想直接從外面連回電腦 | 是 | 依帳號目前資格、價格與遠端時數 |
| 自己的伺服器 | 已有 Linux VPS，想自行管理轉接節點 | 是 | 不消耗 Breezell 遠端時數；VPS 費用另計 |
| 自己的 VPN／隧道 | 已有 Tailscale、frp 或 HTTPS 隧道 | 是 | 依你使用的網路服務；不消耗 Breezell 遠端時數 |
| 專屬主機 | 希望不依賴自己的電腦管理檔案與 Git | 否 | 依畫面所列租期收費；不提供 Agent 對話 |

### 使用 Breezell 遠端 {#breezell-remote}

1. 在電腦同一個手機設定頁開啟 <BzWenben jian="box.phone.remote" />。
2. 等待畫面顯示已連上遠端節點。如果被拒絕，先看帳號資格及拒絕原因，修正後關掉再開啟即可重試。
3. 手機登入同一帳號，在電腦清單選擇這台電腦及 Breezell 遠端路線。

在 <BzWenben jian="box.phone.account.title" /> 查看目前計價方式、剩餘時數與餘額；<BzWenben jian="box.phone.account.packs" /> 可購買畫面提供的時數方案，<BzWenben jian="box.phone.account.detail" /> 可查看用量與計費紀錄。

需要計費的遠端連線按正在連線的手機數累計：兩支手機同時連線會以兩倍速度使用時數。電腦只是在線、不曾有手機連入時不計時。網頁版經 Breezell 遠端連線也使用同一份遠端時數。實際價格、有效期限與方案資格以帳號畫面為準。

## 用自己的 VPS 架設轉接伺服器 {#own-server}

### 它會建立什麼？

<BzWenben jian="box.phone.servers.title" /> 會透過 SSH 在你自己的 Linux 伺服器上部署遠端橋接端，讓外面的手機連回這台電腦。專案、模型呼叫與終端機仍在電腦執行；部署好 VPS 後，原電腦仍須保持開機、Breezell 執行中，並允許手機連線。

目前這個表單沒有把自有 VPS 安裝成獨立 Agent 主機的選項。它也不是完全離線的帳號系統：登入、伺服器綁定、路線選擇與連線授權仍使用 Breezell 服務。

### 部署前準備

- 一台可 SSH 登入的 Linux 伺服器，架構為 x64 或 arm64。
- 伺服器位址、SSH 連接埠與可用的密碼或私密金鑰。
- 若要自動安裝系統服務及調整系統防火牆，建議使用 `root` 或具備免密碼 `sudo` 的帳號。只有 SSH 登入密碼不代表具備 sudo 權限。
- 伺服器需要能下載程式並連回 Breezell。無法直接下載時，部署程式會嘗試由電腦下載後上傳。
- 在雲端安全群組及防火牆開放畫面指示的流量連接埠。自動調整系統防火牆不會替你修改雲端安全群組。
- 如使用網域，先將 DNS 指向該伺服器，並準備可從外網連入的 TCP 443，供加密連線與憑證驗證使用。

不需要事先手動安裝 Node：部署程式會準備需要的執行環境。沒有可用的系統服務權限時，可能改用背景程序；請留意部署結果是否提示重開機後需要重新啟動。

### 填寫新增伺服器表單 {#server-form}

在 **Box ▸ <BzWenben jian="box.title" /> ▸ <BzWenben jian="tab.phone" /> ▸ <BzWenben jian="box.phone.servers.title" />** 點選 <BzWenben jian="box.phone.servers.add" />。

| 欄位 | 填寫方式 |
| --- | --- |
| <BzWenben jian="box.phone.servers.host" /> | 主機名稱或 IP，例如 `server.example.com`；不要填網站路徑或完整 `https://` 網址 |
| <BzWenben jian="box.phone.servers.sshPort" /> | 預設 `22`；填伺服器實際的 SSH 連接埠 |
| <BzWenben jian="box.phone.servers.username" /> | 預設 `root`；也可填其他具有所需權限的 Linux 帳號 |
| <BzWenben jian="box.phone.servers.auth" /> | 選擇密碼或私密金鑰 |
| <BzWenben jian="box.phone.servers.password" /> | 密碼方式的 SSH 登入密碼 |
| <BzWenben jian="box.phone.servers.privateKey" /> | 貼上完整 PEM 或 OpenSSH 私鑰；不是 `.pub` 公開金鑰，也不是檔案路徑 |
| <BzWenben jian="box.phone.servers.passphrase" /> | 私鑰本身有加密時才填 |
| <BzWenben jian="box.phone.servers.name" /> | 選填，用來在清單辨識這台伺服器 |
| <BzWenben jian="box.phone.servers.domain" /> | 選填，例如 `relay.example.com`，只填網域名稱 |
| <BzWenben jian="box.phone.servers.remember" /> | 預設開啟；關閉後，之後更新、改網域或解除安裝時需要重新輸入登入資訊 |

::: tip 三種連接埠不要混用
SSH 通常是 `22`；電腦等待手機連線預設是 `7421`；VPS 上的轉接節點會從 `9100` 起自動尋找空閒連接埠。請依部署結果開放實際使用的埠，不要把 `7421` 填成 SSH 埠。
:::

### 部署、確認與從手機連線 {#server-connect}

1. 填妥後按 <BzWenben jian="box.phone.servers.deploy" />，保持電腦與網路連線。
2. 查看部署卡片：程式會 SSH 登入、檢查既有安裝、選擇連接埠、綁定帳號、下載並啟動服務，最後檢查連通性與首次回報。
3. 若提示連接埠、DNS 或回報有問題，依畫面列出的位址及連接埠修正。不要只看到程序已啟動，就認定外面的手機一定能連。
4. 完成後確認 <BzWenben jian="box.phone.servers.use" /> 已開啟，伺服器狀態允許手機透過它連線。
5. 手機登入同一帳號，在電腦清單選原本那台電腦，再選「自己的伺服器」路線。

轉接伺服器是原電腦的連線路線。請從帳號的電腦清單選擇，不要把 `server.example.com:9100` 當作普通電腦直連位址輸入。

同時有自架與 Breezell 遠端路線時，手機會讓你選擇，並記住選擇。選定路線失效時會要求你改選，不會默默切到另一台電腦或開始使用需計費的官方遠端。

手機連上具有伺服器管理能力的桌面電腦後，也可從「電腦設定 ▸ 手機端 ▸ 自己的伺服器」開啟相同表單。實際執行 SSH 部署的是那台電腦，因此它仍須在線。手機沒有另外修改 Breezell 帳號登入伺服器的通用「Server URL」欄位；自架轉接位址也不是登入服務位址。

### 已有安裝與後續維護 {#server-maintenance}

| 操作或狀況 | 結果 |
| --- | --- |
| 目前帳號已有正常運作的節點 | 重用現有安裝；若要更改網域，部署後另外操作網域設定 |
| 其他帳號已有自有節點 | 可讀到既有設定時加入共用；沒有權限讀取時會停下，請改用有權限的 SSH 帳號 |
| 發現官方遠端節點 | 先詢問接手或卸載後改裝；改裝會移除舊服務，請確認對原使用者的影響 |
| <BzWenben jian="box.phone.servers.pause" />／<BzWenben jian="box.phone.servers.resume" /> | 暫停或恢復此帳號使用，不解除安裝 |
| <BzWenben jian="box.phone.servers.update" /> | 更新並重啟節點服務，也可在排除故障後重試修復 |
| <BzWenben jian="box.phone.servers.setDomain" /> | 修改網域並重新啟動服務；憑證尚未就緒時，請看實際連線狀態 |
| <BzWenben jian="box.phone.servers.rename" /> | 只更改帳號清單中的顯示名稱 |
| <BzWenben jian="box.phone.servers.remove" /> | 移除帳號綁定；確認畫面的 <BzWenben jian="box.phone.servers.uninstall" /> 預設開啟，請先確認是否也要刪除遠端服務 |

節點由多個帳號共用時，移除只解除自己的綁定，不能順便替其他人解除安裝。更新與改網域則可能影響共用節點上的其他連線。新增多台後，可在 <BzWenben jian="box.phone.servers.strategy" /> 選擇延遲較低、連線數較少或依清單順序的調度方式。

## 使用自己的 VPN 或 HTTPS 隧道 {#tunnel}

如果已經有 VPN 或內網穿透，不一定需要另外部署轉接節點。

1. 讓 VPN／隧道連到執行 Breezell 的電腦，目標是 Box 顯示的手機連接埠，預設 `7421`。
2. 回到 **Box ▸ <BzWenben jian="tab.phone" /> ▸ <BzWenben jian="box.phone.external" />**，填入手機能到達的位址。
3. 按 <BzWenben jian="box.phone.apply" />，再掃描更新後的 QR 碼，或在手機手動加入該位址。

| 網路方式 | 對外位址範例 |
| --- | --- |
| Tailscale 等 VPN | `100.88.1.2:7421` |
| frp 或 TCP 隧道 | `frp.example.com:6000` |
| HTTPS 隧道 | `https://phone.example.com` |

隧道需要支援 WebSocket，並把網頁和連線流量轉到同一個手機連接埠。填入根位址即可，不要另外附加 `/host` 或其他路徑。QR 碼會包含區網與對外位址，讓手機在家先嘗試區網，在外則使用對外位址。

`host:port` 本身不提供加密；使用 VPN 時由 VPN 保護連線。HTTPS 位址使用加密傳輸。這些連線不消耗 Breezell 遠端時數，但你的 VPN／隧道服務可能另行收費。留空並套用即可移除對外位址。

## 不想讓自己的電腦一直開著：專屬主機 {#dedicated-host}

<BzWenben jian="box.phone.dedicated.title" /> 是平台提供、按租期收費的獨立伺服器。它可以自己提供專案、檔案、Git、GitHub 登入、終端機與設定備份；連上它時，原本的電腦不必保持執行。

**目前專屬主機不提供 Agent 或對話功能。** 如果要從手機繼續原電腦上的 AI 對話，請使用前面的電腦連線方式。

1. 在電腦的 **Box ▸ <BzWenben jian="box.title" /> ▸ <BzWenben jian="tab.phone" />** 找到 <BzWenben jian="box.phone.dedicated.title" />。
2. 查看當前可購主機的地區、系統、CPU、記憶體、硬碟及價格，選擇畫面提供的月、季或年租期。
3. 再次確認購買及扣款，等待設定完成。
4. 手機登入同一帳號，在電腦清單選擇新主機。
5. 日後回到主機卡片選擇租期並確認續約；目前沒有自動續約開關。

沒有可購主機、也沒有已購主機時，這張卡片可能不顯示。價格與供應情況以畫面為準。若顯示設定失敗，請聯絡 Breezell 客服，不要假定系統已自動退款。

到期後會停止連線，並保留 7 天供續約；超過保留期會收回主機並清除專案、狀態與 GitHub 登入等資料。請在畫面顯示的期限前續約，或先把需要的資料保存到其他位置。

## 在瀏覽器使用網頁版 {#web}

1. 在電腦開啟 <BzWenben jian="box.phone.allow" /> 後，再開啟 <BzWenben jian="box.phone.web" />。
2. 等待下載及啟動完成。網頁版由這台電腦下載並執行，不需要另外安裝 Docker。
3. 使用卡片列出的網址，在手機、平板或另一台電腦的瀏覽器開啟。區網網址可能像 `http://192.168.1.20:7421/`。
4. 若要從外網開啟，使用卡片顯示的遠端／自有伺服器網址，或把自己的 HTTPS 隧道指向相同連接埠。
5. 需要檢查新版本時按 <BzWenben jian="box.phone.web.check" />；網址旁的 <BzWenben jian="box.phone.web.open" /> 可在目前電腦開啟頁面。

網頁版仍需要原電腦執行。從 HTTPS 頁面連線時，也需要可用的加密伺服器路線；瀏覽器不能讓安全頁面改連未加密的 WebSocket。憑證尚未完成時，請看卡片的具體原因，例如 DNS、443 被占用或外網無法連入。

## 手機上可以做什麼？ {#using-phone}

| 工作 | 操作與執行位置 |
| --- | --- |
| 管理專案 | 選擇連線主機上的專案，瀏覽及開啟主機資料夾；切換電腦後內容隨該主機分開 |
| 對話與 Agent | 連到桌面 Breezell 時使用它的模型、模式與工具；工作在電腦執行，專屬主機不提供此功能 |
| 檔案與程式碼 | 瀏覽主機檔案、開啟程式碼及可支援的預覽；修改的是主機上的檔案 |
| Git | 查看變更、diff，以及主機可用的 Git 操作；Git 登入與儲存庫都屬於該主機 |
| 終端機 | 開啟並操作主機的終端機，指令在主機執行 |
| 電腦設定 | 在手機側欄開啟「電腦設定」，修改所連主機提供的 Box 設定；項目會依主機能力與版本調整 |
| 插件與預覽 | 使用手機支援的插件及檢視器；例如安裝手機版 PDF 閱讀器後開啟 PDF |

### 選專案、對話與模型

連線後先選專案。側欄可切換既有專案，也可按「打開資料夾」，在主機上找到資料夾後確認開啟。第一次連這台主機會要求選專案；之後會恢復該主機先前記住且仍存在的專案與對話。

在「對話」建立新對話，或開啟既有對話繼續。輸入框的模式及模型入口使用電腦提供的選項，支援的參數與插件模式也依電腦版本而定。Agent 要求核准工具或回答問題時，可直接在手機的卡片操作；需要停止時使用對話的停止按鈕。

迴紋針可加入照片、拍照或檔案，也可提及專案檔案。選取附件後會先上傳到電腦，完成後才能傳送訊息；目前每則最多 10 個附件，單檔上限 20 MiB。

### 編輯檔案、Git 與終端機

在檔案頁瀏覽或搜尋，長按檔案可顯示新增、重新命名、刪除、複製路徑或加入對話等操作。開啟程式碼後按「編輯」，修改後按「完成」儲存，或按「還原」放棄草稿。檔案若已被電腦改過，請重開最新版本再編輯，不要強行覆蓋；非 UTF-8 檔案不能直接編輯。

在 Git 頁查看變更與 diff，再使用主機提供的提交、推送、紀錄及分支操作。手機使用的是那台主機的 Git 環境與登入狀態，不會自動把儲存庫搬到手機。

側欄「終端機」可以新增分頁、選擇可用的 shell，輸入指令後按「執行」。離開終端機頁時指令仍可繼續，但該手機連線結束時，手機建立的終端機也會關閉。它適合執行指令及查看輸出，不應當成完整的遠端桌面 TTY。

### 分清楚電腦設定與這支手機

「電腦設定」修改所連電腦的 Box，例如模型、功能選項、記憶與手機連線。「這支手機」則管理手機自己的外觀、語言、通知、連線、權限與插件，設定保存在手機。

「這支手機 ▸ 插件」可查看已安裝與市場中的手機插件；手機插件負責手機的外觀及檔案顯示，與電腦插件分開。電腦的超級記憶則從「電腦設定」進入，可依提供的能力搜尋、查看或編輯記憶。主機有提供時，側欄也可開啟電腦瀏覽器，操作在電腦上執行。

側欄「電腦」可切換、掃碼或新增電腦位址。多台電腦可同時保留在清單中；新增電腦不會覆蓋原本的電腦。連線與重新連線會針對你選定的主機，離線時請自己改選其他主機。

### 通知、背景連線與權限

在「這支手機 ▸ 通知」設定 Agent 完成通知及提示音，兩項預設開啟。Android 的「這支手機 ▸ 連線 ▸ 背景保持連線」預設在連線期間保持，另可選擇只在 Agent 工作時保持或不保持；啟用時會有常駐通知。

在「這支手機 ▸ 權限中心」檢查通知、相機，以及 Android 的背景執行權限。掃碼需要相機；選照片與檔案使用系統選擇器，只存取你選取的內容。權限已被拒絕時，依畫面前往系統設定。

完成通知依賴仍在接收主機事件，不能保證手機離線、App 被強制關閉或電腦關機時仍收到通知。iPhone 與瀏覽器也沒有 Android 相同的背景保活服務。

關掉手機畫面、切到其他 App、切換網路或電腦睡眠，都可能讓連線中斷。重新打開手機後先確認所選主機與連線狀態；手機斷線不代表主機上的 Agent 已經停止。

## 常用設定與停止連線 {#settings}

| 設定 | 預設值 | 說明 |
| --- | --- | --- |
| <BzWenben jian="box.phone.allow" /> | 關閉 | 電腦是否啟動手機連線服務 |
| <BzWenben jian="box.phone.remote" /> | 關閉 | 是否透過 Breezell 官方遠端等待手機 |
| <BzWenben jian="box.phone.web" /> | 關閉 | 是否在同一連接埠提供網頁版 |
| <BzWenben jian="box.phone.port" /> | `7421` | 可改為 `1024–65535` 的整數，按 <BzWenben jian="box.phone.apply" /> 儲存 |
| <BzWenben jian="box.phone.external" /> | 空白 | 自己的 VPN／隧道位址，不是模型 API 位址 |
| <BzWenben jian="box.phone.secrets" /> | 關閉 | 開啟後手機可逐次要求顯示或複製電腦儲存的金鑰；每次傳送電腦都會通知 |

在 <BzWenben jian="box.phone.devices" /> 可查看手機登入狀態、版本，並按 <BzWenben jian="box.phone.disconnect" /> 中斷指定裝置。

關閉 <BzWenben jian="box.phone.allow" /> 會停止手機連線服務，也會立即停止手機在這台電腦啟動的終端機與為手機開啟的視窗。不需要手機功能時可以關閉，但請先保存工作。

SSH 登入資訊選擇保存時，會在電腦加密儲存。自架路線的帳號綁定、位址、狀態與機器統計仍由 Breezell 帳號服務管理；加密傳輸不等於端對端加密。開啟 <BzWenben jian="box.phone.secrets" /> 前，也請考慮區網連線本身沒有加密。

## 疑難排解 {#troubleshooting}

| 狀況 | 檢查方式 |
| --- | --- |
| 找不到手機端設定 | 先開啟 Box，再展開 <BzWenben jian="box.title" />，尋找 <BzWenben jian="tab.phone" />；必要時更新電腦版 |
| 找不到區網位址 | 確認電腦連上 Wi-Fi 或網路線，並查看網路介面是否正常 |
| 掃碼後無法連線 | 先手動測試畫面上的區網位址，檢查私人網路防火牆、訪客網路隔離，以及兩台裝置是否真的在同一區網 |
| 無法使用相機 | 在手機權限中心或系統設定允許相機，或改手動輸入電腦位址 |
| 登入後瀏覽器沒有返回 | 回到 App 重新開啟登入頁，或輸入網站提供的 8 碼登入碼；過期後重新開始 |
| 切到背景就斷線或沒有通知 | Android 檢查背景保持連線、通知及背景執行權限；iPhone／瀏覽器的背景限制不同 |
| 連接埠已使用 | 在 <BzWenben jian="box.phone.port" /> 改成空閒埠，套用後重新掃碼或更新手機儲存的位址 |
| 可連線但登入失敗 | 確認兩端是同一帳號、登入服務可達，且帳號資格包含手機端 |
| 官方遠端拒絕連線 | 讀取拒絕原因，查看遠端資格、剩餘時數與餘額，修正後重新開啟遠端開關 |
| VPS 的 SSH 連不上 | 檢查主機、SSH 埠、使用者、私鑰／密碼與安全群組；不要把手機連接埠當 SSH 埠 |
| VPS 執行中但手機連不到 | 依部署結果開放實際節點 TCP 埠；節點有回報不代表流量埠可從外面連入 |
| 網域或加密未就緒 | 檢查 DNS、外網 TCP 443、既有服務占用及部署提示，再更新節點或重新套用網域 |
| 顯示 SSH 主機金鑰改變 | 先確認是否重灌或更換伺服器，確認後重新輸入登入資訊 |
| 網頁版沒有網址 | 等待下載與憑證完成；依卡片提示檢查版本、DNS、443 與遠端節點狀態 |
| 關閉電腦後不能用 | 自架轉接與隧道仍依賴原電腦；需要獨立檔案／Git 環境時，使用專屬主機 |
| 手機看不到某項設定 | 主機類型、手機版本、電腦版本及主機提供的能力不同；先查看版本更新 |
| 部署失敗後不知道怎麼重試 | 新伺服器修正原因後重新新增；既有節點可按 <BzWenben jian="box.phone.servers.update" />，不要把關閉結果卡片當作解除安裝 |

模型與 API 金鑰的設定方式請參閱[自訂 API](./custom-api)；工具核准、通知及 Agent 行為則請參閱[功能選項總覽](./feature-options-overview)。
