---
title: Configuração com um clique para relays
description: "Para quem administra um relay: coloque um botão do Breezell no seu site e, com um clique, o endereço, a chave e os modelos são preenchidos sozinhos. No new-api e no one-hub basta colar uma linha."
---

# Configuração com um clique para relays

Esta página é para **quem administra um relay**.

Para usar o seu serviço no Breezell, normalmente cada usuário digita o endereço, a chave e os modelos, e é fácil errar. Com um botão do Breezell no seu site, um clique preenche tudo.

O botão é simplesmente um link. É gratuito, não é preciso pedir autorização nem instalar nada.

| O seu site | Vá para |
| --- | --- |
| Usa new-api | [Colar uma linha](#new-api) |
| Usa one-hub | [Colar uma linha](#one-hub) |
| Usa outro painel, ou foi feito por você | [Adicionar um botão](#own-site) |

::: tip Você usa um relay, mas não administra um?
Veja se o site do seu relay tem um botão do Breezell. Se não tiver, preencha você mesmo como mostra [API personalizada](./custom-api#relay), ou envie esta página a quem administra o relay.
:::

## O que os seus usuários veem {#what-users-see}

1. Eles clicam no botão. O navegador pergunta se devem abrir o Breezell, e eles aceitam.
2. O Breezell mostra o nome, o endereço, o protocolo, a chave (só o começo e o fim) e os modelos, e pergunta se querem adicionar.
3. Eles clicam em **<BzWenben jian="customApiLink.add" />** e os seus modelos aparecem no menu de modelos do chat.

O Breezell não salva nada antes de eles aceitarem. A função é gratuita; os seus usuários só precisam entrar em uma conta Breezell.

Quer testar antes? Se este computador tem o Breezell, clique <a href="breezell://custom-api/add?name=Demo%20Relay&amp;baseUrl=https%3A%2F%2Frelay.example.com&amp;apiKey=sk-demo-0000000000&amp;protocol=anthropic&amp;models=claude-opus-5-6" target="_self">neste link de exemplo</a>. Os dados são inventados, então clique em Cancelar depois de ver.

## new-api {#new-api}

As imagens são da versão 1.0. O new-api não tem interface em português, por isso os nomes dos menus estão em inglês. Se você ainda usa a 0.x, veja [Versões anteriores](#new-api-old).

### 1. Defina o endereço do servidor {#new-api-address}

1. Abra **System Settings ▸ Site & Branding ▸ System Information** (1 na imagem).
2. Em **Server Address** (2), digite o endereço público do seu site, por exemplo `https://relay.example.com`.
3. Clique em **Save Changes** (3).

<BzJietu ming="panel-address" />

::: warning É o passo mais esquecido
Em uma instalação nova do new-api, aqui está `http://localhost:3000`. Se você não mudar, é esse endereço que os seus usuários recebem, e ele nunca vai funcionar para eles.
:::

### 2. Adicione um chat predefinido {#new-api-preset}

1. Abra **System Settings ▸ Console Content ▸ Chat Presets** (1 na imagem).
2. Clique em **Add chat preset** (2) e preencha a janelinha que se abre, como explicado abaixo.
3. De volta a esta página, clique em **Save chat settings** (3). Sem isso, nada muda.

<BzJietu ming="panel-presets" />

A janelinha tem só dois campos:

- **Chat Client Name** (1 na imagem): digite `Breezell`.
- **URL** (2): cole a linha abaixo e clique em **Add** (3).

```text:no-line-numbers
breezell://custom-api/add?name=My%20Relay&baseUrl={address}&apiKey={key}&autoModels=1
```

<BzJietu ming="panel-add" />

Nesta linha você só precisa mudar uma coisa: troque `My%20Relay` pelo nome do seu site. Espaços são escritos como `%20`.

Deixe `{address}` e `{key}` exatamente como estão. O new-api troca os dois pelo seu endereço e pela chave de cada usuário.

### 3. Diga aos usuários onde clicar {#new-api-users}

Na página **API Keys**, clique em **⋯** à direita de uma chave (1 na imagem) e depois em **Chat** (2) ▸ **Breezell** (3). Também está em **Chat**, no menu da esquerda.

<BzJietu ming="panel-key" />

### Formatos nativos para Claude e GPT (opcional) {#native}

A linha acima usa o formato da OpenAI, que serve para todos os modelos. Se o seu site também aceita os formatos nativos do Claude e do GPT, você pode adicionar mais dois chats predefinidos.

Para o Claude:

```text:no-line-numbers
breezell://custom-api/add?name=My%20Relay%20Claude&baseUrl={address}&apiKey={key}&protocol=anthropic&models=claude-opus-5-6,claude-sonnet-5-6
```

Para o GPT:

```text:no-line-numbers
breezell://custom-api/add?name=My%20Relay%20GPT&baseUrl={address}&apiKey={key}&protocol=openai-responses&models=gpt-6-astra
```

Depois de `models=`, coloque os nomes dos modelos do seu site, separados por vírgulas. Eles precisam ser exatamente iguais.

### Versões anteriores (0.x) {#new-api-old}

A linha que você cola é a mesma. Só os nomes dos menus mudam:

1. Abra **System**. Na aba **System**, digite o endereço público do seu site em **Server Address** e clique em **Update Server Address**.
2. Vá para a aba **Chat** e clique em **Add chat configuration**.
3. Digite `Breezell` em **Chat Application Name**, cole a linha em **URL Link**, clique em **OK** e depois em **Save chat settings**.

Os seus usuários abrem **Token Management**, clicam na seta ao lado de **Chat** e escolhem **Breezell**.

## one-hub {#one-hub}

1. Abra **Setting ▸ System Settings**. Em **Server Address**, digite o endereço público do seu site, com `https://`, e clique em **Update Server Address**. Aqui o valor inicial também é `http://localhost:3000`, então é preciso mudar.
2. Abra **Setting ▸ Operation Settings**, procure **Chat Link Settings** e clique em **新增** (adicionar).
3. Digite `Breezell` em **名称** (nome), cole a linha abaixo em **链接** (link) e desmarque **是否显示在playground** (mostrar no playground).
4. Clique no ícone de salvar no fim da linha e depois em **Save Chat Link Settings**.

```text:no-line-numbers
breezell://custom-api/add?name=My%20Relay&baseUrl={server}&apiKey={key}&autoModels=1
```

Os seus usuários abrem a página **Token**, clicam na seta ao lado de **Chat** e escolhem **Breezell**.

::: warning Dois cuidados
- O one-hub usa `{server}` e o new-api usa `{address}`. Não troque um pelo outro.
- Assim que você adiciona um link seu, os quatro links que já vêm no one-hub deixam de aparecer. Se quiser mantê-los, adicione-os também.
:::

## Outro painel, ou o seu próprio site {#own-site}

Alguns outros painéis também deixam adicionar links de chat e colocam neles o endereço e a chave. Nesse caso, use a linha do new-api e troque `{address}` e `{key}` pelo que esse painel usa.

Se você mesmo fez o site, coloque um botão ao lado da chave do usuário:

```html
<button id="add-to-breezell">Adicionar ao Breezell</button>
```

```js
document.getElementById("add-to-breezell").onclick = () => {
  const query = new URLSearchParams({
    name: "My Relay",
    baseUrl: "https://relay.example.com",
    apiKey: userKey, // a chave deste usuário
    autoModels: "1",
  });
  location.href = `breezell://custom-api/add?${query}`;
};
```

O `URLSearchParams` cuida dos espaços, dos acentos e dos símbolos. Se você montar o link de outro jeito, codifique antes cada valor para URL.

## O que o link pode ter {#fields}

| Campo | O que colocar |
| --- | --- |
| `baseUrl` | **Obrigatório.** O endereço da sua API, começando com `https://` ou `http://`. Funciona com ou sem `/v1` no fim. |
| `apiKey` | **Obrigatório.** A chave do usuário. |
| `name` | **Recomendado.** O nome mostrado no Breezell, com até 60 caracteres. Sem ele, aparece o domínio do endereço. |
| `protocol` | **Opcional.** O formato da API: `openai` (o padrão), `openai-responses`, `anthropic` ou `gemini`. |
| `models` | **Opcional.** Os nomes dos modelos a adicionar, separados por vírgulas. |
| `autoModels` | **Opcional.** Com `1`, o Breezell lê a sua lista de modelos e adiciona todos. |

`autoModels` ou `models`?

- **`autoModels=1` é o mais fácil.** Ao adicionar, o Breezell lê `/v1/models` uma vez com a chave do usuário e adiciona todos os modelos que essa chave pode usar.
- **`models=` adiciona só os modelos que você listar.** Use se o seu site não oferece `/v1/models` ou se você só quer sugerir alguns modelos.

Sem nenhum dos dois, só o endereço e a chave são adicionados, e o usuário adiciona os modelos. Quando você oferecer modelos novos, o usuário clica em <BzWenben jian="box.models.fetch" /> no cartão para adicioná-los.

## É bom saber {#notes}

- **O link tem uma chave.** Crie-o só para um usuário que entrou na conta e na página dele. Não o coloque em avisos, grupos ou páginas públicas.
- **Use um endereço `https://`.** Com `http://`, o Breezell avisa o usuário de que a chave pode ser lida no caminho.
- **Cada clique adiciona um cartão.** O que o usuário já tem nunca é alterado. Se ele clicar de novo, aparece outro cartão; o que sobrar pode ser removido.
- **Só funciona em computadores.** Windows, macOS e Linux funcionam. O app do celular não aceita este link.

## Não deu certo? {#not-working}

| O que aparece | O que fazer |
| --- | --- |
| Nada acontece depois do clique | O computador precisa do Breezell 1.4.750 ou mais recente, aberto pelo menos uma vez. Quando o navegador perguntar se deve abri-lo, permita. |
| <BzWenben jian="customApiLink.address" /> mostra `localhost` | O endereço do servidor no seu painel ainda não foi mudado. Veja o [passo 1 do new-api](#new-api-address). |
| A mensagem “<BzWenben jian="customApiLink.problem.baseUrl" />” | O endereço do servidor está vazio, falta `https://` ou a linha é do outro painel: o new-api usa `{address}` e o one-hub usa `{server}`. |
| A mensagem “<BzWenben jian="customApiLink.problem.apiKey" />” | O link não tem chave. Peça ao usuário que crie uma no seu site. |
| Foi adicionado, mas sem nenhum modelo | O Breezell não consegue ler `/v1/models`. Liste os modelos com `models=`. |
| Os modelos estão lá, mas o chat falha | O nome de um modelo ou o formato está errado. Tente outro `protocol` ou veja [API personalizada: Não deu certo?](./custom-api#not-working). |
