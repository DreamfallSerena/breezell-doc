---
title: 自定义 API（BYOK）
description: 把你自己的 AI 密钥接到 Breezell：官方密钥、中转站，或直接用 ChatGPT、Copilot 账号登录。照着图一步一步做。
---

# 自定义 API（BYOK）

你已经在别的地方买了 AI 服务，想在 Breezell 里用？这一页教你怎么接上。

整件事只有三步：**粘贴密钥、选模型、开始对话**。接好之后，费用由那个服务向你收取，不会用到 Breezell 的额度。这个功能免费，只要先登录 Breezell 账号。

BYOK 是 Bring Your Own Key 的缩写，意思就是“自带密钥”。

## 你手上有什么？ {#which-way}

先看你手上有哪一种，直接跳到那一节：

| 你手上有的 | 例子 | 看这里 |
| --- | --- | --- |
| 在官方网站申请的密钥 | Anthropic、OpenAI、DeepSeek、Gemini | [方法一](#official-key) |
| 一个网址加一个密钥 | 中转站、公司的网关、自己搭建的服务 | [方法二](#relay) |
| 只有账号，没有密钥 | ChatGPT Plus、GitHub Copilot | [方法三](#account-sign-in) |
| 都没有 | 还没买任何服务 | 直接选 Breezell 自己的模型就能用，不必看这一页 |

::: tip 别的工具里已经设置过？不用重填
如果这台电脑上的 Claude Code、Codex、CC Switch 或 Magpie 已经设置好了提供商，请打开 <BzWenben jian="tab.models" /> ▸ <BzWenben jian="settings.accountPool" />，点击 <BzWenben jian="box.accountPool.import.open" />，勾选后添加即可。

有些中转站的网站也提供“添加到 Breezell”的链接。点击后 Breezell 会先问你，你同意后才把网址、密钥和模型一次填好。

你自己经营中转站？看[中转站一键接入](./relay-link)，在你的网站放上这个链接。
:::

## 六个常见的词 {#words}

后面会一直用到，看一遍就好：

| 词 | 通俗解释 | 长什么样子 |
| --- | --- | --- |
| <BzWenben jian="settings.apiKey" /> | 服务发给你的一串密码。拿到它的人就能花你的钱，所以不要发给别人。 | `sk-ant-api03-...` |
| <BzWenben jian="settings.baseUrl" />（Base URL） | 服务的网址，Breezell 会把你的消息发到那里。用官方密钥时不用填。 | `https://relay.example.com` |
| 模型 ID | 模型在那个服务里的名字，差一个字符都不行。 | `claude-opus-5-5` |
| <BzWenben jian="settings.sectionProtocol" /> | 服务听得懂的格式，就像语言一样。选错了，对方听不懂，请求就会失败。用官方密钥时不用选。 | OpenAI、Anthropic |
| 中转站 | 帮你把请求转给 Anthropic、OpenAI 等公司的第三方服务。 | 通常会给你一个网址和一个密钥 |
| token | 模型计算文字长短的单位，费用也按它计算。 | 200K 是 20 万，1M 是 100 万 |

## 先打开设置页面 {#open-settings}

三种方法都从这里开始。

**1. 点击标题栏左边的 Box。**

<BzJietu ming="win-box" />

**2. 点击上方的 <BzWenben jian="tab.models" />（图中 1），再点击左边的 <BzWenben jian="box.models.nav.providers" />（图中 2）。**

<BzJietu ming="step2-models" />

这一页有四个标签页，分别对应不同的方法：

| 标签页 | 用来做什么 |
| --- | --- |
| <BzWenben jian="box.models.group.breezell" /> | Breezell 自己的模型，不用设置。 |
| <BzWenben jian="box.models.group.signin" /> | [方法三](#account-sign-in)：用账号登录。 |
| <BzWenben jian="box.models.group.api" /> | [方法一](#official-key)：官方密钥。 |
| <BzWenben jian="box.models.group.compat" /> | [方法二](#relay)：中转站。名字里虽然有 OpenAI，但 Claude、Gemini、DeepSeek 等模型也是在这里接。 |

如果页面显示 <BzWenben jian="box.models.gate.signIn" />，请先登录再继续。

::: details 找不到 Box，或者左边没有文字？
- 点击右上角的齿轮图标，选择 **Breezell Settings**，打开的是同一个页面。
- 或者打开命令面板，运行 `Breezell: Open Settings`。
- 窗口太窄时，左边的列表只显示图标。把窗口拉宽，文字就会出现。

<BzJietu ming="win-gear" />
:::

## 方法一：官方密钥 {#official-key}

下面用 Anthropic（Claude）来演示。OpenAI、DeepSeek、Gemini 等其他提供商做法一样，只是点击的卡片不同。

### 1. 找到提供商

1. 点击 <BzWenben jian="box.models.group.api" />（图中 1）。
2. 在搜索栏输入提供商的名字，例如 `Anthropic`（图中 2）。
3. 点击它的卡片（图中 3），它的页面会从旁边滑出来。

<BzJietu ming="a1-anthropic" />

### 2. 粘贴密钥

1. 点击右上方的 <BzWenben jian="box.models.editConfig" />。
2. 把密钥粘贴到输入框里（图中 1）。
3. 还没有密钥？点击 **Get your API Key**（图中 2），浏览器会打开官方网站。在那里创建一个密钥，复制后回来粘贴。

<BzJietu ming="a2-key" />

这里没有保存按钮，粘贴后就会自动保存，名称旁边的状态会变成 <BzWenben jian="box.models.configured" />。复制时多带的空格和引号，Breezell 会自动去掉。

有些提供商会多一个套餐选项，例如智谱（Zhipu AI）、Moonshot AI、Qwen 和 OpenCode。选你买的那一种就行。

### 3. 打开想用的模型 {#a3}

下面的列表是这个提供商的模型。打开右边的开关，这个模型就会出现在对话的模型菜单里；关掉就不会出现。一开始只打开了几个最新的模型。

<BzJietu ming="a3-models" />

每个模型名称下面有一行小字，依次是：

- **上下文**：一次最多能读多长的内容，例如 1M。
- **价格**：每百万 token 的美元价格，分为输入（你发出的内容）和输出（模型回答的内容）。实际收费以提供商的账单为准。
- **图标**：这个模型会做什么，包括<BzWenben jian="box.models.filter.vision" />、<BzWenben jian="box.models.filter.tools" />、<BzWenben jian="box.models.filter.reasoning" />、<BzWenben jian="box.models.filter.web" />。

列表里没有你要的模型？点击 <BzWenben jian="box.models.fetch" />，Breezell 会向提供商要最新的列表。

这样就设置好了，接着看[在对话中使用](#use-claude-in-chat)。

## 方法二：中转站、网关或自己搭建的服务 {#relay}

你的中转站有 Breezell 按钮吗？点一下就会自动填好，可以跳过这一节。

开始之前，先准备好这三样。它们通常写在服务的说明文档或密钥页面里：

- **网址**，例如 `https://relay.example.com`
- **密钥**，例如 `sk-...`
- **它有哪些模型**，例如 Claude、GPT 或 DeepSeek

### 1. 添加一张卡片

1. 点击 <BzWenben jian="box.models.group.compat" />（图中 1）。
2. 点击 <BzWenben jian="box.models.addCompat" />（图中 2），要填的表单会直接打开。

<BzJietu ming="b1-compat" />

添加过的服务会变成一张卡片（图中 3）。以后要修改，就点击卡片，再点击 <BzWenben jian="box.models.editConfig" />。一个服务一张卡片，想加几张都可以。

### 2. 按图上的数字填写

<BzJietu ming="b2-form" />

| 图上 | 项目 | 填什么 |
| --- | --- | --- |
| 1 | <BzWenben jian="settings.nickname" /> | 取一个自己认得出的名字，例如 `Claude Relay`，最多 30 个字符。 |
| 2 | <BzWenben jian="settings.baseUrl" /> | 服务给你的网址，开头要有 `https://` 或 `http://`。 |
| 3 | <BzWenben jian="settings.apiKey" /> | 服务给你的密钥。 |
| 4 | <BzWenben jian="settings.sectionProtocol" /> | 看你要用哪一种模型，见下面的表格。 |
| 5 | <BzWenben jian="settings.requestUrl" /> | 不用填。这是 Breezell 实际要连接的完整地址，下一步用它来核对。 |

这里也没有保存按钮，填好就会自动保存。<BzWenben jian="settings.endpointPreset" /> 保持原样就行。

**<BzWenben jian="settings.sectionProtocol" />怎么选？** 看你要用的模型：

| 你要用的模型 | 先选这个 | 不能用再换 |
| --- | --- | --- |
| Claude | **Anthropic** | OpenAI |
| GPT | **Responses** | OpenAI |
| Gemini | **Gemini** | OpenAI |
| DeepSeek、Kimi、GLM、Qwen 和其他模型 | **OpenAI** | 服务说明文档里写的那一种 |

还是拿不准的话，就选 **OpenAI**，支持它的服务最多。

::: tip 同一个服务要同时用 Claude 和 GPT？
添加两张卡片，网址和密钥填一样的，<BzWenben jian="settings.sectionProtocol" />各选各的。
:::

### 3. 核对请求地址

看图上的 5。它应该和服务说明文档里写的地址一样。网址后面加不加 `/v1` 都可以，Breezell 会自动拼接好：

| 你填的网址 | 请求地址（选 Anthropic 时） |
| --- | --- |
| `https://relay.example.com` | `https://relay.example.com/v1/messages` |
| `https://relay.example.com/v1` | `https://relay.example.com/v1/messages` |
| `https://relay.example.com/claude` | `https://relay.example.com/claude/v1/messages` |

选 **OpenAI** 时道理一样，只是结尾变成 `/v1/chat/completions`。

如果和文档写的不一样，就修改<BzWenben jian="settings.baseUrl" />，直到一样为止。

### 4. 添加模型

新卡片里还没有模型，要自己添加：

1. 点击 <BzWenben jian="box.models.fetch" />（图中 1），Breezell 会询问服务有哪些模型。
2. 勾选你要用的模型。
3. 点击 <BzWenben jian="box.models.addSelected" />（图中 2）。

<BzJietu ming="b5-fetch" />

有些服务不提供模型列表。这时在左边的搜索栏输入模型 ID，再点击 <BzWenben jian="box.models.add" />。ID 要和服务写的一模一样，有些服务会在前面加上公司名，例如 `anthropic/claude-opus-5-5`。

### 5. 测试能不能用

点击 <BzWenben jian="box.models.health.checkSlot" />（图中 1）。Breezell 会向这张卡片里的每个模型各发一个很短的请求。

<BzJietu ming="b6-check" />

- **没有标记**：可以用。
- **<BzWenben jian="box.models.health.ribbonFail" />**：不能用。把鼠标移到标记上可以看到原因，再对照[没有成功？](#not-working)。
- **<BzWenben jian="box.models.health.ribbonTimeout" />**：等了 60 秒都没有回应。

如果服务不提供模型列表，检测会把所有模型都标为失败，即使它们其实能用。这时直接到对话里发一句话试试最准。

这样就设置好了，接着看[在对话中使用](#use-claude-in-chat)。

## 方法三：用账号登录，不需要密钥 {#account-sign-in}

如果你已经有 ChatGPT Plus / Pro 或 GitHub Copilot 这类订阅，登录账号就能用。用量算在那个订阅或账户余额里。

### 1. 选择服务

点击 <BzWenben jian="box.models.group.signin" />（图中 1），再点击你有账号的那张卡片。

<BzJietu ming="signin-tiles" />

### 2. 登录

点击卡片后，先点击右上方的 <BzWenben jian="box.models.editConfig" />，再点击 <BzWenben jian="box.models.group.signin" />。接下来会看到下面两种情况中的一种：

**打开网页登录（例如 OpenAI Codex）。** 浏览器会打开 OpenAI 的登录页面。用 ChatGPT Plus 或 Pro 账号登录，再回到 Breezell 就完成了。免费的 ChatGPT 账号不能使用 Codex。

<BzJietu ming="signin-codex" />

**输入验证码（例如 GitHub Copilot）。** Breezell 会打开 GitHub 的网页，并显示一串验证码。把验证码输入到网页里，同意授权即可。如果浏览器没有自动打开，点击 <BzWenben jian="box.subscription.reopen" />，或者把验证码下面的网址粘贴到浏览器里。

<BzJietu ming="signin-copilot-code" />

登录成功后，卡片会显示你的账号和用量。要退出登录，点击账号右边的图标；要再登录一个账号，点击 <BzWenben jian="box.accounts.add" />。

<BzJietu ming="signin-copilot-done" />

其他服务的做法也一样。有好几个账号时，请看[账号与用量](./accounts-and-usage)和[账号池](./account-pool)。

### 3. 打开想用的模型

和[方法一的第 3 步](#a3)一样，在模型列表里打开开关。

## 在对话中使用 {#use-claude-in-chat}

### 选模型

1. 点击标题栏里的 **Agents** 或 **IDE**，回到对话。
2. 点击输入框下方的模型名称，打开模型菜单。
3. 找到你的模型，点一下：

| 你用的方法 | 在菜单的哪里 |
| --- | --- |
| 方法一：官方密钥 | 上方的 <BzWenben jian="box.models.group.api" /> 标签页 |
| 方法二：中转站 | 先点最下面的 **OpenAI-Compatible**，再找你取的名字 |
| 方法三：账号登录 | 上方的 <BzWenben jian="settings.providersTabSignIn" /> 标签页 |

官方密钥的模型在这里：

<BzJietu ming="chat-picker-api" />

中转站的模型要先点最下面的 **OpenAI-Compatible**：

<BzJietu ming="chat-picker-compat" />

用账号登录的模型在这里：

<BzJietu ming="signin-picker" />

### 发送第一句话

输入“你好”并发送。收到回答，就说明全部设置好了。

<BzJietu ming="chat-reply" />

### Context、Reasoning 与 Fast {#context-reasoning-and-fast}

把鼠标移到菜单里的模型上，旁边会出现几个选项。**拿不准就不用改**，默认值适合大多数情况。

<BzJietu ming="chat-options" />

| 选项 | 通俗解释 | 什么时候改 |
| --- | --- | --- |
| **Context** | 一次最多能读多长的内容。Claude 默认 `200K`，可以改成 `1M`。 | 对话很长，或者要读很多文件时选 `1M`。 |
| **Reasoning** | 回答之前先思考。 | 想要更快得到回答时关掉。有些模型一定会思考，不能关。 |
| **Effort** | 想得多深。越靠近 **Faster** 越快，越靠近 **Smarter** 越仔细。 | 难题往 **Smarter** 拖，小事往 **Faster** 拖。 |
| **Fast** | 回答更快，但费用更高。Claude 大约快 2.5 倍，费用是 2 倍。 | 赶时间的时候。 |

每个模型的选项不一样，没看到某一项，就是那个模型没有。你的选择会显示在模型名称后面，例如 `claude-opus-5-5 200K Medium`，而且每个模型会分别记住。

## 没有成功？ {#not-working}

先依次检查这三件事，大部分问题都出在这里：

1. **地址对吗？** <BzWenben jian="settings.requestUrl" />要和服务说明文档里写的一样。
2. **密钥对吗？** 重新复制一次再粘贴，并确认它没有过期，账户里也还有余额。
3. **<BzWenben jian="settings.sectionProtocol" />和模型 ID 对吗？** 换一种<BzWenben jian="settings.sectionProtocol" />，再点一次 <BzWenben jian="box.models.health.checkSlot" />。

还是不行的话，按你看到的提示来找：

| 你看到的 | 意思 | 怎么办 |
| --- | --- | --- |
| <BzWenben jian="box.models.fetchNeedsEndpoint" /> | 还没填网址。 | 填写<BzWenben jian="settings.baseUrl" />。 |
| <BzWenben jian="box.models.fetchNeedsKey" /> | 还没填密钥。 | 粘贴密钥。 |
| <BzWenben jian="box.models.fetchAuthFailed" /> | 服务不接受这个密钥（401 或 403）。 | 重新复制密钥，并确认它是这个服务发的。有些服务还会限制套餐或 IP 地址。 |
| <BzWenben jian="box.models.fetchFailed" /> … | 网址不对，或者服务不提供模型列表。 | 先核对<BzWenben jian="settings.requestUrl" />。地址没错的话，自己输入模型 ID。 |
| <BzWenben jian="box.models.fetchAlreadyHaveAll" /> | 所有模型都已经添加进来了。 | 什么都不用做。 |
| <BzWenben jian="box.models.health.errTimeout" /> | 等了很久没有回应。 | 检查网址、网络和代理。 |
| <BzWenben jian="box.models.health.errConnect" /> | 连不上这个网址。 | 检查网址有没有打错，再检查网络和代理。 |
| <BzWenben jian="box.models.health.errHttp" /> | 连上了，但服务返回了错误。 | 多半是<BzWenben jian="settings.sectionProtocol" />选错了，或者网址不对。 |
| 等很久，回答才一次全部出现 | 服务没有把回答一点一点传过来。 | 用[流式检测](#streaming)确认，或者把 **Effort** 调低。 |
| 内容超过 200K 就失败 | 服务不支持 1M，或者需要特别的请求头。 | 把 **Context** 改回 `200K`，或者看[自定义请求头](#headers)。 |

## 进阶：用到时再看 {#advanced}

上面的步骤已经够日常使用了。下面的内容需要时再回来看。

### 模型的菜单 {#model-menu}

每个模型右边都有 **⋯** 按钮。在中转站的卡片里，可以<BzWenben jian="box.models.useInChat" />、<BzWenben jian="box.models.pin" />、<BzWenben jian="box.models.copyName" />、打开<BzWenben jian="box.models.advanced" />，或者<BzWenben jian="box.models.remove" />。

<BzJietu ming="menu" />

### 设置价格 {#price}

Breezell 显示的是内置的参考价，你的中转站收费可能不一样。点击模型名称下面的价格（没有价格时会显示 <BzWenben jian="box.models.editPrice" />），填上中转站每百万 token 的美元价格。之后 <BzWenben jian="tab.models" /> ▸ <BzWenben jian="box.usage.tab.tokens" /> 就会按这个价格计算花费。

### 自定义请求头与 Claude 1M {#headers}

只有服务要求你多发一段请求头时才需要填，否则<BzWenben jian="settings.customHeaders" />保持 `{}` 就行。

<BzJietu ming="b4-headers" />

有些中转站要先收到下面这个请求头，才接受超过 200K 的内容。点击图中的 **Claude 1M** 就会自动填好：

```json
{
  "anthropic-beta": "context-1m-2025-08-07"
}
```

自己填写时，名称和内容都要加双引号，最后一行后面不能有逗号。填好后，还要在对话的模型菜单里把 **Context** 改成 `1M`。

### 检查回答是不是一点一点传来的 {#streaming}

在 <BzWenben jian="box.models.group.compat" /> 标签页点击 <BzWenben jian="box.models.checkConnectivity" />，可以一次检查好几张卡片。其中的 <BzWenben jian="box.models.health.checkStreaming" /> 会告诉你：

| 结果 | 意思 |
| --- | --- |
| <BzWenben jian="box.models.health.stream.streaming" /> | 回答会一段一段地出现。 |
| <BzWenben jian="box.models.health.stream.heldThinking" /> | 思考时没有动静，之后回答才开始出现。把 **Effort** 调低可以缩短等待时间。 |
| <BzWenben jian="box.models.health.stream.buffered" /> | 整段回答到最后才一次出现。这要靠服务那边改进。 |

### 模型的高级设置 {#model-settings}

Breezell 认识常见的模型，会自动填好它们的上限，大多数人不需要改。只有下面三种情况才需要打开：

- 中转站给模型改了名字，例如 `my-claude`。
- Breezell 提示不认识这个模型。
- 中转站允许的长度比官方短。

从模型的 **⋯** 菜单打开<BzWenben jian="box.models.advanced" />，先打开 <BzWenben jian="models.enableCustomSettings" />，下面的设置才能修改。

<BzJietu ming="advanced" />

给改了名字的 Claude 模型填写时，可以照抄这张表：

| 设置 | `claude-fable-5-1` | `claude-opus-5-5` | `claude-sonnet-5-5` | `claude-haiku-5-5` |
| --- | --- | --- | --- | --- |
| 上下文窗口（短档／长档） | 200K / 1M | 200K / 1M | 200K / 1M | 200K / 1M |
| <BzWenben jian="models.outputTokenSpace" /> | 16384 | 16384 | 16384 | 16384 |
| <BzWenben jian="models.reasoningOutputReserve" /> | 64000 | 64000 | 64000 | 64000 |
| <BzWenben jian="models.canTurnOff" /> | 关 | 关 | 关 | **开** |
| <BzWenben jian="models.reasoningEffortDefault" /> | High | Medium | High | Medium |
| <BzWenben jian="models.supportsFast" /> | 关 | **开** | 关 | 关 |
| <BzWenben jian="models.systemMessage" /> | system-role | system-role | system-role | system-role |
| <BzWenben jian="models.toolFormat" /> | Anthropic Style | Anthropic Style | Anthropic Style | Anthropic Style |

这张表适用于<BzWenben jian="settings.sectionProtocol" />选了 **Anthropic** 的卡片。选 **OpenAI** 时，<BzWenben jian="models.toolFormat" />请保持 `OpenAI Style`，而且没有 **Fast**。

数字可以写成 `128k` 或 `1m`。不要填得比中转站允许的还大，否则请求会失败。

## 常见问题

**可以同时用官方密钥和中转站吗？**
可以。它们互不影响，都会出现在模型菜单里，每个对话可以选不同的模型。

**可以添加好几个中转站吗？**
可以，一个中转站一张卡片，想加几张都可以。同一个中转站有好几个密钥、想轮流使用时，请看[账号池](./account-pool)。

**钱是付给谁的？**
付给发密钥给你的那个服务，不会扣 Breezell 的额度。用了多少 token，可以在 <BzWenben jian="tab.models" /> ▸ <BzWenben jian="box.usage.tab.tokens" /> 查看。

**想把密钥放在安全的地方？**
<BzWenben jian="box.tabs.box" /> 标签页左边的 <BzWenben jian="box.vault.group" /> 会把网址和密钥存进系统的钥匙串，之后还能自动填进卡片。
