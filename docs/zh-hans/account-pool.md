---
title: 账号池
description: 把 API 密钥和登录账号放进账号池，供其他代理和程序使用，并发放带限额和到期日的密钥。
---

# 账号池

账号池把你的 API 密钥和订阅登录集中在一起。同一个模型有多个来源时，一个失败或用完就换下一个。它还能在这台电脑上开启一个网关，让 Claude Code、Codex 或其他应用使用，也能发放密钥给别人或别的电脑。

打开 Box ▸ <BzWenben jian="tab.models" /> ▸ <BzWenben jian="settings.accountPool" />。不用安装插件就能使用。

| 标签页 | 做什么 |
| --- | --- |
| <BzWenben jian="box.accountPool.tab.start" /> | 分几步把密钥和订阅放进账号池，每一步都能跳过。 |
| <BzWenben jian="box.accountPool.tab.routes" /> | 管理通道、密钥和线路。 |
| <BzWenben jian="box.accountPool.groups" /> | 让多个来源按策略分工或互相接手。 |
| <BzWenben jian="box.accountPool.tab.connect" /> | 启动网关，接入代理。 |
| <BzWenben jian="box.accountPool.tab.share" /> | 发放密钥给别人、别的电脑或工具。 |
| <BzWenben jian="box.models.tab.monitor" /> / <BzWenben jian="box.models.tab.logs" /> | 查看状态和请求记录。 |

## 放进密钥和账号 {#add}

- 点 <BzWenben jian="box.accountPool.newChannel" />，粘贴服务商的地址和密钥。添加自定义服务的基本做法见[自定义 API](./custom-api)。
- 同一服务商的多个密钥可以一次粘贴，每行一个。
- 点 <BzWenben jian="box.accountPool.import.open" />，可以列出这台电脑上 Claude Code、Codex、CC Switch 或 Magpie 里配置过的服务商。在你勾选并添加之前，不会加入任何东西。
- 登录账号请先按[账号与用量](./accounts-and-usage#add)登录。Claude 登录账号不能放进账号池。

## 路由群组 {#groups}

路由群组让同一个模型的多个来源按你选的策略使用，例如按顺序、轮流、最低负载或首字最快。也可以给模型取别名、指定默认群组。改完后用 <BzWenben jian="box.accountPool.preview" /> 模拟一下，它不会联网，也不消耗额度。

## 接入代理或程序 {#connect}

1. 打开 <BzWenben jian="box.accountPool.tab.connect" />，点 <BzWenben jian="box.accountPool.connect.save" />。
2. 选你用的工具：Claude Code、Codex、OpenCode、Gemini CLI，或其他能填写 OpenAI 或 Anthropic 基础地址和密钥的应用。
3. 让 Breezell 帮你改配置文件（写入前会先问你，原文件保留，可以点 <BzWenben jian="box.accountPool.agentFiles.restore" />），或复制画面上的内容自己配置。

注意事项：

- 网关在 Breezell 开着时运行。想在关掉 Breezell 后继续提供服务，可以安装“Breezell Model Gateway”插件。
- 通过 WSL 或 SSH 运行的代理，要自己把内容复制过去配置。
- 要让网关同时提供你在 Breezell 登录的模型，需另外开启“<BzWenben jian="box.accountPool.connect.signIns" />”。

## 发放密钥给别人 {#share}

在 <BzWenben jian="box.accountPool.tab.share" />，给每个人、每台电脑或每个工具各建一把密钥。密钥只在创建时显示一次，请当场复制。每把密钥可以设置：

| 项目 | 说明 |
| --- | --- |
| <BzWenben jian="box.accountPool.share.models" /> | 全部模型，或只限勾选的几个。 |
| <BzWenben jian="box.accountPool.share.limits" /> | 每分钟、每日请求数，每日、每月 token，以及请求和 token 总量。留空表示不限。 |
| <BzWenben jian="box.accountPool.share.expires" /> | 到期日。留空表示一直有效，直到撤销。 |
| <BzWenben jian="box.accountPool.share.account" /> | 固定只用某个登录账号。它不能用时密钥会收到错误，不会改用别的账号。 |

每日计数在午夜重新开始，每月计数在 1 号重新开始，以这台电脑的时间为准。密钥可以暂停，也可以 <BzWenben jian="box.accountPool.sharing.revoke" />；撤销立即生效，进行中的回答也会中断。

密钥在这台电脑上一直可用。要让其他电脑连进来，需要另外开启下列其中一种：

- **局域网**：<BzWenben jian="box.accountPool.sharing.title" />。流量没有加密，只在你信任的网络开启。
- **隧道或反向代理**：让 Cloudflare Tunnel、ngrok、frp 或 nginx 指向网关。请使用 HTTPS 地址。

## 使用前要知道的风险 {#risks}

::: warning 拿到密钥的人，就是在用你的账号
- 对方的用量和费用算在你的密钥和订阅上。请设限额和到期日，不用时撤销。
- 部分服务商不允许别人使用你的账户。分享登录账号的模型前请看该服务商的条款，只在允许时开启，例如只给自己的设备。
- 放进账号池的密钥和账号文件都是敏感资料，不要发给别人。
:::

开启 <BzWenben jian="box.accountPool.redact" /> 会在发送前替换识别出的密钥和邮箱地址，但无法保证全部识别出来。
