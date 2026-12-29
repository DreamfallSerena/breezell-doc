---
title: 账号与用量
description: 在同一个提供商登录多个账号、切换与自动换账号、查看每个账号的用量，以及导出和导入登录账号。
---

# 账号与用量

用账号登录的提供商（例如 OpenAI Codex、GitHub Copilot），可以同时登录好几个账号。一个用完了就换下一个，每个账号用了多少也看得到。用 API 密钥接入自己的服务，请看[自定义 API](./custom-api)。

所有可以用账号登录的服务商都支持多个账号，列表见[自定义 API](./custom-api#account-sign-in)。

## 添加账号 {#add}

1. 打开 Box ▸ <BzWenben jian="tab.models" /> ▸ <BzWenben jian="box.models.nav.providers" />，点开要用的登录提供商。
2. 在“<BzWenben jian="box.accounts.title" />”列表点 <BzWenben jian="box.accounts.add" />。
3. 按画面提示完成登录：在浏览器里登录，或在打开的页面输入代码。有些提供商要先选 <BzWenben jian="box.accounts.region" />。

原来的账号会保留。如果登录的是列表里已有的账号，就不会多出新的一条。同一个邮箱的不同 ChatGPT 工作区，算作不同账号。

手机 App 和网页版的 Box ▸ 模型也能列出、切换、移除和添加账号。

## 切换与管理 {#switch}

- 点某个账号的 <BzWenben jian="box.accounts.switch" />，它就变成“<BzWenben jian="box.accounts.inUse" />”。所有对话的下一次请求都用它。
- 不要的账号可以 <BzWenben jian="box.accounts.remove" />；使用中的账号则是 <BzWenben jian="box.accounts.signOut" />。
- 要一次处理好几个，用 <BzWenben jian="box.accountManage.selectMany" /> 勾选，再点 <BzWenben jian="box.accountManage.removeSelected" />。移除会删掉 Breezell 里的登录数据。

点 <BzWenben jian="box.accountManage.edit" /> 可以逐一设置每个账号：

| 设置 | 作用 |
| --- | --- |
| <BzWenben jian="box.accountManage.name" /> | 代替邮箱显示在列表里。留空就显示邮箱。 |
| <BzWenben jian="box.accountManage.network" /> | 这个账号走哪条网络：跟订阅相同、直连、电脑的代理，或专用代理地址。 |
| <BzWenben jian="box.accountManage.models" /> | 取消勾选的模型，不会由这个账号提供。也可以添加只有它才有的模型 ID。 |

登录失效的账号会保留但不使用，点 <BzWenben jian="box.accountManage.signInAgain" /> 即可。开着 <BzWenben jian="box.accountManage.alerts" /> 时，使用中的账号被退出登录会通知你，每个账号只通知一次。

## 用完时自动换账号 {#auto-switch}

使用中的账号用完额度或被限流时，请求会自动换下一个账号继续，并弹出提示说明换成了哪一个。

账号列表下方的“<BzWenben jian="settings.accountPool" />”区域还有几个选项：

- 开启后，请求会分配给已启用的账号，可以选分配策略。此时点 <BzWenben jian="box.accounts.switch" /> 只改默认账号。
- 关闭时只使用默认账号。
- <BzWenben jian="box.accountManage.atOnce" />：限制同时承载请求的账号数。留空或 0 表示不限制。

完整的账号池与分发密钥功能，请看[账号池](./account-pool)。

## 查看用量 {#usage}

- **在 Box 里**：提供商页面的账号表格列出每个账号用了多少、什么时候重置，也能直接切换。
- **在对话里**：点输入框旁的用量，就会列出所有账号。当前账号快用完时，会建议该换哪一个。

| 画面上的字 | 意思 |
| --- | --- |
| <BzWenben jian="box.accounts.usedShare" canshu="…" /> | 这个时段的额度已经用掉多少。 |
| <BzWenben jian="box.accounts.resetsIn" canshu="…" /> | 再过多久，这项额度重新计算。 |
| <BzWenben jian="box.accounts.usedUp" /> | 这项额度没有剩余了。仍然可以手动切换到这个账号。 |
| <BzWenben jian="box.accounts.waitsFor" canshu="…" /> | 这个账号要等哪一项额度恢复才能再用。 |
| <BzWenben jian="box.accounts.suggested" /> | 建议改用的账号。 |

能显示哪些数字，取决于提供商返回什么。列表上的更新时间告诉你数字有多新，需要时可以刷新。登录账号用完额度时，会显示大约几点恢复；两分钟内就会恢复的话，会自动等待后继续。

::: tip 共享房间
在共享房间让成员使用你登录账号的模型时，用量计入你的账号。
:::

## 导出与导入 {#export-import}

用来把登录账号搬到另一台电脑，或从其他工具搬进来。按钮在提供商页面的“<BzWenben jian="settings.accountPool" />”区域。

::: warning Claude 账号不能导出或导入
Claude 的登录账号不支持导出、导入，也不能放进账号池。
:::

### 导出 {#export}

1. 点 <BzWenben jian="box.accountPort.export" />，勾选账号。
2. 选择文件格式。Breezell 自有格式适用于所有类型的账号；ChatGPT 账号另有 Sub2API 和 CLIProxyAPI 格式。
3. 需要的话填写 <BzWenben jian="box.accountPort.passphrase" />。导入时要输入同一个口令。
4. 点 <BzWenben jian="box.accountPort.doExport" /> 保存。

文件里是有效的登录凭据。任何拿到它的人，都等于用你的账号登录。请妥善保管，导入后就删掉。

### 导入 {#import}

点 <BzWenben jian="box.accountPort.import" />，再点 <BzWenben jian="box.accountPort.chooseFiles" />。一次可以选多个文件。

- ChatGPT 登录可以读取 Codex 的 auth.json、codexbar、Sub2API、CLIProxyAPI、Cockpit Tools 的文件，以及 Breezell 导出的文件。
- 其他类型只读取 Breezell 从同一种登录导出的文件。
- API 密钥不是登录，请改用添加密钥的方式。

::: warning 导入 ChatGPT 账号会让原来的工具退出登录
导入时会向 ChatGPT 续期，之后只有 Breezell 持有这个登录。文件来源的工具（例如另一台电脑上的 Codex）会被退出登录。不想这样，请勾选“<BzWenben jian="box.accountPort.accessOnlyOption" />”；访问令牌到期后，这个账号就不能用了。
:::

### 把账号交给 Codex 用 {#use-in-codex}

在 OpenAI Codex 的账号上点 <BzWenben jian="box.accountPort.codex" />，选一个账号，Codex 命令行与扩展就会使用它。原来的登录文件会先备份。ChatGPT 登录只能在一处续期：之后 Breezell 和 Codex 谁先续期，另一边就会被退出该账号。
