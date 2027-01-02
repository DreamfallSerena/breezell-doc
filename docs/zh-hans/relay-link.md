---
title: 中转站一键接入
description: 写给中转站站长：在网站上放一个 Breezell 按钮，用户点一下，网址、密钥和模型就自动填好。new-api 和 one-hub 粘贴一行就能用。
---

# 中转站一键接入

这一页写给**经营中转站的人**。

你的用户想在 Breezell 里用你的服务，本来得自己填网址、密钥和模型，很容易填错。放上 Breezell 按钮后，他在你的网站点一下，这些就会自动填好。

这个按钮其实就是一个链接。免费，不用申请，也不用安装任何东西。

| 你的网站 | 看这里 |
| --- | --- |
| 用 new-api 搭的 | [粘贴一行](#new-api) |
| 用 one-hub 搭的 | [粘贴一行](#one-hub) |
| 用其他面板，或自己写的 | [加一个按钮](#own-site) |

::: tip 你是用户，不是站长？
先在你的中转站找找看有没有 Breezell 按钮。没有的话，照[自定义 API](./custom-api#relay)自己填，或把这一页发给站长。
:::

## 用户会看到什么 {#what-users-see}

1. 他点击按钮，浏览器问要不要打开 Breezell，选择打开。
2. Breezell 列出名称、地址、协议、密钥（只露出头尾）和模型，问他要不要添加。
3. 他点击 **<BzWenben jian="customApiLink.add" />**，你的模型就会出现在对话的模型菜单里。

他同意之前，Breezell 不会保存任何东西。这个功能免费，用户只要登录 Breezell 账号。

想先试试？电脑装了 Breezell 的话，点<a href="breezell://custom-api/add?name=Demo%20Relay&amp;baseUrl=https%3A%2F%2Frelay.example.com&amp;apiKey=sk-demo-0000000000&amp;protocol=anthropic&amp;models=claude-opus-5-6" target="_self">这个示范链接</a>。里面是假数据，看完点取消就好。

## new-api {#new-api}

下面是 1.0 版的画面。还在用 0.x 的话，看[旧版](#new-api-old)。

### 1. 填好服务器地址 {#new-api-address}

1. 打开 **系统设置 ▸ 站点与品牌 ▸ 系统信息**（图中 1）。
2. 在 **服务器地址**（图中 2）填上你网站的公开网址，例如 `https://relay.example.com`。
3. 点击 **保存更改**（图中 3）。

<BzJietu ming="panel-address" />

::: warning 这一步最常漏掉
new-api 刚装好时，这里是 `http://localhost:3000`。没有改的话，用户拿到的就是这个地址，一定连不上。
:::

### 2. 添加一个聊天预设 {#new-api-preset}

1. 打开 **系统设置 ▸ 控制台内容 ▸ 聊天预设**（图中 1）。
2. 点击 **添加聊天预设**（图中 2），在弹出的小窗口里填好内容，填法见下面。
3. 回到这一页，点击 **保存聊天设置**（图中 3）。没有点的话不会生效。

<BzJietu ming="panel-presets" />

小窗口里只有两格：

- **聊天客户端名称**（图中 1）：填 `Breezell`。
- **URL**（图中 2）：粘贴下面这一行，再点击 **添加**（图中 3）。

```text:no-line-numbers
breezell://custom-api/add?name=My%20Relay&baseUrl={address}&apiKey={key}&autoModels=1
```

<BzJietu ming="panel-add" />

这一行只要改一个地方：把 `My%20Relay` 换成你网站的名字。可以直接写中文，空格要写成 `%20`。

`{address}` 和 `{key}` 照抄就好，new-api 会自动换成你的网址和用户自己的密钥。

### 3. 告诉用户在哪里点 {#new-api-users}

在 **API 密钥** 页，点击密钥右边的 **⋯**（图中 1），再选 **聊天**（图中 2）▸ **Breezell**（图中 3）。左边菜单的 **聊天** 里也有。

<BzJietu ming="panel-key" />

### 让 Claude 和 GPT 用原生格式（选做） {#native}

上面那一行用的是 OpenAI 格式，所有模型都能用。如果你的站也支持 Claude 和 GPT 的原生格式，可以再加两个聊天预设。

给 Claude 用：

```text:no-line-numbers
breezell://custom-api/add?name=My%20Relay%20Claude&baseUrl={address}&apiKey={key}&protocol=anthropic&models=claude-opus-5-6,claude-sonnet-5-6
```

给 GPT 用：

```text:no-line-numbers
breezell://custom-api/add?name=My%20Relay%20GPT&baseUrl={address}&apiKey={key}&protocol=openai-responses&models=gpt-6-astra
```

把 `models=` 后面换成你站上的模型名称，用逗号分开，要和站上写的一模一样。

### 旧版（0.x） {#new-api-old}

要粘贴的那一行一样，只有菜单的名称不同：

1. 打开 **系统设置**，在 **系统设置** 分页的 **服务器地址** 填上你网站的公开网址，点击 **更新服务器地址**。
2. 切到 **聊天设置** 分页，点击 **添加聊天配置**。
3. **聊天应用名称** 填 `Breezell`，**URL链接** 粘贴那一行，点击 **确定**，再点击 **保存聊天设置**。

用户在 **令牌管理** 点击 **聊天** 旁边的箭头，就能选 **Breezell**。

## one-hub {#one-hub}

1. 打开 **设置 ▸ 系统设置**，在 **服务器地址** 填上你网站的公开网址，开头要有 `https://`，再点击 **更新服务器地址**。这里的默认值同样是 `http://localhost:3000`，一定要改。
2. 打开 **设置 ▸ 运营设置**，找到 **聊天链接设置**，点击 **新增**。
3. **名称** 填 `Breezell`，**链接** 粘贴下面这一行，并取消勾选 **是否显示在playground**。
4. 点击这一行最右边的保存图标，再点击 **保存聊天链接设置**。

```text:no-line-numbers
breezell://custom-api/add?name=My%20Relay&baseUrl={server}&apiKey={key}&autoModels=1
```

用户在 **令牌** 页点击 **聊天** 旁边的箭头，就能选 **Breezell**。

::: warning 两个要注意的地方
- one-hub 用的是 `{server}`，new-api 用的是 `{address}`，不要贴错。
- 你自己加了链接以后，one-hub 内置的四个链接就不会再显示。想保留的话，把它们也加进去。
:::

## 其他面板，或自己写的网站 {#own-site}

有些面板也能自定义聊天链接，并且会把网址和密钥换进去。这时照 new-api 的写法，把 `{address}` 和 `{key}` 改成那个面板的写法就好。

自己写的网站，在用户的密钥旁边放一个按钮：

```html
<button id="add-to-breezell">添加到 Breezell</button>
```

```js
document.getElementById("add-to-breezell").onclick = () => {
  const query = new URLSearchParams({
    name: "My Relay",
    baseUrl: "https://relay.example.com",
    apiKey: userKey, // 这位用户自己的密钥
    autoModels: "1",
  });
  location.href = `breezell://custom-api/add?${query}`;
};
```

`URLSearchParams` 会处理好空格、中文和特殊符号。不用它、自己拼链接的话，每个值都要先做 URL 编码。

## 链接里可以填什么 {#fields}

| 字段 | 填什么 |
| --- | --- |
| `baseUrl` | **必填。** 你的 API 网址，开头要有 `https://` 或 `http://`。后面有没有 `/v1` 都可以。 |
| `apiKey` | **必填。** 用户的密钥。 |
| `name` | **建议填。** 在 Breezell 里显示的名字，最多 60 个字。没填就显示网址的域名。 |
| `protocol` | **选填。** API 格式：`openai`（默认）、`openai-responses`、`anthropic` 或 `gemini`。 |
| `models` | **选填。** 要添加的模型名称，用逗号分开。 |
| `autoModels` | **选填。** 填 `1`，就会读取你的模型列表，把全部模型加进来。 |

`autoModels` 和 `models` 怎么选？

- **`autoModels=1` 最省事。** 添加时会用用户的密钥读一次 `/v1/models`，这个密钥能用的模型都会加进来。
- **`models=` 只加你列出的模型。** 你的站没有开放 `/v1/models`，或只想推荐几个模型时，就用它。

两个都没填的话，只会添加网址和密钥，模型要用户自己加。以后你上架了新模型，用户在卡片上点击 <BzWenben jian="box.models.fetch" /> 就能加进来。

## 注意事项 {#notes}

- **链接里有密钥。** 只在用户登录后、在他自己的页面上生成，不要放在公告、群组或公开页面。
- **网址请用 `https://`。** 用 `http://` 时，Breezell 会提醒用户，密钥在途中可能被看到。
- **点一次加一张卡片。** 用户原有的设置不会被改动。重复点会多出一张，删掉多的就好。
- **只能在电脑上用。** Windows、macOS 和 Linux 都可以，手机 App 不支持。

## 没有成功？ {#not-working}

| 看到的情况 | 怎么处理 |
| --- | --- |
| 点了没有反应 | 电脑要先装好 Breezell 1.4.750 或更新的版本，并且打开过一次。浏览器问要不要打开时，选择允许。 |
| <BzWenben jian="customApiLink.address" />显示 `localhost` | 面板的服务器地址还没改，见 [new-api 的第 1 步](#new-api-address)。 |
| 提示“<BzWenben jian="customApiLink.problem.baseUrl" />” | 服务器地址是空的、开头少了 `https://`，或贴错了面板的写法：new-api 是 `{address}`，one-hub 是 `{server}`。 |
| 提示“<BzWenben jian="customApiLink.problem.apiKey" />” | 链接里没有密钥。请用户先在你的网站创建一个。 |
| 添加了，但一个模型都没有 | Breezell 读不到 `/v1/models`。改用 `models=` 直接列出模型。 |
| 有模型，但对话失败 | 模型名称或格式不对。换一种 `protocol`，或看[自定义 API 的疑难解答](./custom-api#not-working)。 |
