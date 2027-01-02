---
title: API personalizada (BYOK)
description: "Conecte ao Breezell a sua própria chave de IA: uma chave oficial, um relay, ou entre direto com a sua conta do ChatGPT ou do Copilot. Passo a passo, com imagens."
---

# API personalizada (BYOK)

Você já comprou um serviço de IA em outro lugar e quer usá-lo no Breezell? Esta página ensina a conectá-lo.

São só três passos: **colar a chave, escolher o modelo e começar a conversar**. Depois de conectado, quem cobra é esse serviço, e a sua cota do Breezell não é usada. Esta função é gratuita; basta entrar antes na sua conta Breezell.

BYOK é a sigla de Bring Your Own Key, que quer dizer “traga a sua própria chave”.

## O que você tem em mãos? {#which-way}

Veja qual destes é o seu caso e vá direto para a seção:

| O que você tem | Exemplos | Vá para |
| --- | --- | --- |
| Uma chave que você pediu no site oficial | Anthropic, OpenAI, DeepSeek, Gemini | [Método 1](#official-key) |
| Um endereço web e uma chave | Um relay, o gateway da sua empresa, um serviço que você mesmo montou | [Método 2](#relay) |
| Só uma conta, sem chave | ChatGPT Plus, GitHub Copilot | [Método 3](#account-sign-in) |
| Nada disso | Você ainda não comprou nenhum serviço | É só escolher os modelos do próprio Breezell e usar; não precisa ler esta página |

::: tip Já configurou em outra ferramenta? Não precisa digitar de novo
Se neste computador o Claude Code, o Codex, o CC Switch ou o Magpie já têm provedores configurados, abra <BzWenben jian="tab.models" /> ▸ <BzWenben jian="settings.accountPool" />, clique em <BzWenben jian="box.accountPool.import.open" />, marque os que quiser e adicione.

Os sites de alguns relays também têm um link para “adicionar ao Breezell”. Quando você clica, o Breezell primeiro pergunta. Só se você aceitar, ele preenche de uma vez o endereço, a chave e os modelos.

Você administra um relay? Veja em [Configuração com um clique para relays](./relay-link) como colocar este link no seu site.
:::

## Seis palavras que aparecem muito {#words}

Elas aparecem o tempo todo mais abaixo. Basta ler uma vez:

| Palavra | O que significa | Como é |
| --- | --- | --- |
| <BzWenben jian="settings.apiKey" /> | Uma espécie de senha que o serviço dá a você. Quem a tiver pode gastar o seu dinheiro, por isso não a envie a ninguém. | `sk-ant-api03-...` |
| <BzWenben jian="settings.baseUrl" /> (Base URL) | O endereço web do serviço. É para lá que o Breezell envia as suas mensagens. Com uma chave oficial, não precisa preencher. | `https://relay.example.com` |
| ID do modelo | O nome do modelo naquele serviço. Tem que ser exato, sem mudar nem uma letra. | `claude-opus-5-5` |
| <BzWenben jian="settings.sectionProtocol" /> | O formato que o serviço entende, como um idioma. Se você escolher o errado, o outro lado não entende e a solicitação falha. Com uma chave oficial, não precisa escolher. | OpenAI, Anthropic |
| Relay | Um serviço de outra empresa que repassa as suas solicitações para a Anthropic, a OpenAI e outras companhias. | Em geral, dá a você um endereço web e uma chave |
| token | A unidade que o modelo usa para medir o tamanho de um texto. O preço também é calculado por ela. | 200K são 200 mil; 1M é 1 milhão |

## Primeiro, abra as configurações {#open-settings}

Os três métodos começam aqui.

**1. Clique em Box, à esquerda na barra de título.**

<BzJietu ming="win-box" />

**2. Clique em <BzWenben jian="tab.models" />, no alto (1 na imagem), e depois em <BzWenben jian="box.models.nav.providers" />, à esquerda (2 na imagem).**

<BzJietu ming="step2-models" />

Esta página tem quatro abas. Cada uma serve para um método:

| Aba | Para que serve |
| --- | --- |
| <BzWenben jian="box.models.group.breezell" /> | Os modelos do próprio Breezell. Não precisa configurar nada. |
| <BzWenben jian="box.models.group.signin" /> | [Método 3](#account-sign-in): entrar com uma conta. |
| <BzWenben jian="box.models.group.api" /> | [Método 1](#official-key): chave oficial. |
| <BzWenben jian="box.models.group.compat" /> | [Método 2](#relay): relay. Apesar de o nome dizer OpenAI, é aqui que também se conectam Claude, Gemini, DeepSeek e outros modelos. |

Se a página mostrar <BzWenben jian="box.models.gate.signIn" />, entre na sua conta antes de continuar.

::: details Não achou o Box, ou não aparece texto à esquerda?
- Clique na engrenagem no canto superior direito e escolha **Breezell Settings**. Abre a mesma página.
- Ou abra a Paleta de Comandos e execute `Breezell: Open Settings`.
- Se a janela estiver estreita demais, a lista da esquerda mostra só os ícones. Alargue a janela e o texto aparece.

<BzJietu ming="win-gear" />
:::

## Método 1: chave oficial {#official-key}

O exemplo usa a Anthropic (Claude). Com OpenAI, DeepSeek, Gemini e os outros provedores é igual; só muda o cartão em que você clica.

### 1. Encontre o provedor

1. Clique em <BzWenben jian="box.models.group.api" /> (1 na imagem).
2. Digite o nome do provedor no campo de pesquisa, por exemplo `Anthropic` (2 na imagem).
3. Clique no cartão dele (3 na imagem). A página dele desliza para dentro da tela, vinda de um lado.

<BzJietu ming="a1-anthropic" />

### 2. Cole a chave

1. Clique em <BzWenben jian="box.models.editConfig" />, no alto à direita.
2. Cole a chave no campo (1 na imagem).
3. Ainda não tem chave? Clique em **Get your API Key** (2 na imagem) e o navegador abre o site oficial. Crie uma chave lá, copie, volte e cole.

<BzJietu ming="a2-key" />

Aqui não há botão de salvar. Assim que você cola a chave, ela é salva sozinha, e o status ao lado do nome muda para <BzWenben jian="box.models.configured" />. Se na cópia vieram espaços ou aspas a mais, o Breezell tira.

Alguns provedores pedem também que você escolha um plano, por exemplo Zhipu AI, Moonshot AI, Qwen e OpenCode. Escolha o que você comprou.

### 3. Ligue os modelos que você quer usar {#a3}

A lista abaixo tem os modelos deste provedor. Se você ligar o interruptor à direita, o modelo aparece no menu de modelos da conversa. Se desligar, não aparece. No começo, só alguns dos mais novos vêm ligados.

<BzJietu ming="a3-models" />

Embaixo do nome de cada modelo há uma linha em letras pequenas com isto, nesta ordem:

- **Contexto**: quanto texto ele consegue ler de uma vez, no máximo, por exemplo 1M.
- **Preço**: dólares por milhão de tokens. Há um preço para a entrada (o que você envia) e outro para a saída (o que o modelo responde). O que vale mesmo é a fatura do provedor.
- **Ícones**: o que o modelo sabe fazer, como <BzWenben jian="box.models.filter.vision" />, <BzWenben jian="box.models.filter.tools" />, <BzWenben jian="box.models.filter.reasoning" /> e <BzWenben jian="box.models.filter.web" />.

O modelo que você quer não está na lista? Clique em <BzWenben jian="box.models.fetch" /> e o Breezell pede ao provedor a lista mais recente.

Pronto, está configurado. Continue em [Usar em uma conversa](#use-claude-in-chat).

## Método 2: relay, gateway ou serviço próprio {#relay}

O site do seu relay tem um botão do Breezell? Clique nele e tudo é preenchido sozinho; você pode pular esta seção.

Antes de começar, separe estas três coisas. Em geral elas estão nas instruções do serviço ou na página das chaves:

- **O endereço web**, por exemplo `https://relay.example.com`
- **A chave**, por exemplo `sk-...`
- **Quais modelos ele tem**, por exemplo Claude, GPT ou DeepSeek

### 1. Adicione um cartão

1. Clique em <BzWenben jian="box.models.group.compat" /> (1 na imagem).
2. Clique em <BzWenben jian="box.models.addCompat" /> (2 na imagem). O formulário a preencher já se abre.

<BzJietu ming="b1-compat" />

Cada serviço adicionado vira um cartão (3 na imagem). Para mudar algo depois, clique no cartão e depois em <BzWenben jian="box.models.editConfig" />. É um cartão por serviço, e você pode adicionar quantos precisar.

### 2. Preencha seguindo os números da imagem

<BzJietu ming="b2-form" />

| N.º | Campo | O que colocar |
| --- | --- | --- |
| 1 | <BzWenben jian="settings.nickname" /> | Um nome que você reconheça, por exemplo `Claude Relay`. No máximo 30 caracteres. |
| 2 | <BzWenben jian="settings.baseUrl" /> | O endereço que o serviço deu a você. Tem que começar com `https://` ou `http://`. |
| 3 | <BzWenben jian="settings.apiKey" /> | A chave que o serviço deu a você. |
| 4 | <BzWenben jian="settings.sectionProtocol" /> | Depende do modelo que você quer usar. Veja a tabela abaixo. |
| 5 | <BzWenben jian="settings.requestUrl" /> | Não se preenche. É o endereço completo em que o Breezell vai se conectar. Você vai conferi-lo no próximo passo. |

Aqui também não há botão de salvar: o que você preenche é salvo sozinho. Deixe <BzWenben jian="settings.endpointPreset" /> como está.

**O que escolher em <BzWenben jian="settings.sectionProtocol" />?** Depende do modelo que você quer usar:

| Modelo que você quer usar | Tente primeiro | Se não funcionar, troque para |
| --- | --- | --- |
| Claude | **Anthropic** | OpenAI |
| GPT | **Responses** | OpenAI |
| Gemini | **Gemini** | OpenAI |
| DeepSeek, Kimi, GLM, Qwen e outros modelos | **OpenAI** | O que as instruções do serviço indicarem |

Se ainda estiver em dúvida, escolha **OpenAI**: é o que mais serviços aceitam.

::: tip Quer usar Claude e GPT do mesmo serviço?
Adicione dois cartões com o mesmo endereço e a mesma chave, e escolha em cada um o seu <BzWenben jian="settings.sectionProtocol" />.
:::

### 3. Confira o endereço das solicitações

Olhe o número 5 da imagem. Ele deve ser igual ao endereço que está nas instruções do serviço. Tanto faz se o seu endereço termina em `/v1` ou não: o Breezell completa do jeito certo.

| Endereço que você digita | Endereço final (se escolher Anthropic) |
| --- | --- |
| `https://relay.example.com` | `https://relay.example.com/v1/messages` |
| `https://relay.example.com/v1` | `https://relay.example.com/v1/messages` |
| `https://relay.example.com/claude` | `https://relay.example.com/claude/v1/messages` |

Com **OpenAI** é a mesma coisa, só que o final vira `/v1/chat/completions`.

Se não bater com as instruções, mude o campo <BzWenben jian="settings.baseUrl" /> até ficar igual.

### 4. Adicione os modelos

Um cartão novo ainda não tem modelos. É você que os adiciona:

1. Clique em <BzWenben jian="box.models.fetch" /> (1 na imagem). O Breezell pergunta ao serviço quais modelos ele tem.
2. Marque os que você quer usar.
3. Clique em <BzWenben jian="box.models.addSelected" /> (2 na imagem).

<BzJietu ming="b5-fetch" />

Alguns serviços não fornecem a lista. Nesse caso, digite o ID do modelo no campo de pesquisa à esquerda e clique em <BzWenben jian="box.models.add" />. O ID tem que ser idêntico ao que o serviço informa. Alguns colocam o nome da empresa na frente, por exemplo `anthropic/claude-opus-5-5`.

### 5. Teste se funciona

Clique em <BzWenben jian="box.models.health.checkSlot" /> (1 na imagem). O Breezell envia uma solicitação bem curta a cada modelo deste cartão.

<BzJietu ming="b6-check" />

- **Sem nenhuma marca**: o modelo funciona.
- **<BzWenben jian="box.models.health.ribbonFail" />**: não funciona. Passe o mouse sobre a marca para ver o motivo e procure-o em [Não deu certo?](#not-working).
- **<BzWenben jian="box.models.health.ribbonTimeout" />**: passaram 60 segundos sem resposta.

Se o serviço não fornece a lista de modelos, o teste marca todos como falha, mesmo que na verdade funcionem. Nesse caso, o mais confiável é enviar uma frase em uma conversa.

Pronto, está configurado. Continue em [Usar em uma conversa](#use-claude-in-chat).

## Método 3: entrar com uma conta, sem chave {#account-sign-in}

Se você já tem uma assinatura como ChatGPT Plus / Pro ou GitHub Copilot, basta entrar nessa conta. O uso é descontado dessa assinatura ou do saldo da conta.

### 1. Escolha o serviço

Clique em <BzWenben jian="box.models.group.signin" /> (1 na imagem) e depois no cartão do serviço em que você tem conta.

<BzJietu ming="signin-tiles" />

### 2. Entre na conta

Depois de clicar no cartão, clique em <BzWenben jian="box.models.editConfig" />, no alto à direita, e depois em <BzWenben jian="box.models.group.signin" />. Então acontece uma destas duas coisas:

**Abre uma página para entrar (por exemplo, OpenAI Codex).** O navegador abre a página de login da OpenAI. Entre com a sua conta do ChatGPT Plus ou Pro, volte ao Breezell e pronto. Contas gratuitas do ChatGPT não podem usar o Codex.

<BzJietu ming="signin-codex" />

**É preciso digitar um código (por exemplo, GitHub Copilot).** O Breezell abre a página do GitHub e mostra um código. Digite o código na página e aceite dar a permissão. Se o navegador não abrir sozinho, clique em <BzWenben jian="box.subscription.reopen" />, ou cole no navegador o endereço que aparece embaixo do código.

<BzJietu ming="signin-copilot-code" />

Depois de entrar, o cartão mostra a sua conta e o seu uso. Para sair, clique no ícone à direita da conta. Para adicionar outra conta, clique em <BzWenben jian="box.accounts.add" />.

<BzJietu ming="signin-copilot-done" />

Com os outros serviços é igual. Se você tem várias contas, veja [Contas e uso](./accounts-and-usage) e [Pool de contas](./account-pool).

### 3. Ligue os modelos que você quer usar

Igual ao [passo 3 do método 1](#a3): ligue os interruptores na lista de modelos.

## Usar em uma conversa {#use-claude-in-chat}

### Escolha o modelo

1. Clique em **Agents** ou **IDE**, na barra de título, para voltar à conversa.
2. Clique no nome do modelo, embaixo da caixa de texto, para abrir o menu de modelos.
3. Ache o seu modelo e clique nele:

| Método que você usou | Onde fica no menu |
| --- | --- |
| Método 1: chave oficial | Na aba <BzWenben jian="box.models.group.api" />, no alto |
| Método 2: relay | Clique primeiro em **OpenAI-Compatible**, bem embaixo, e depois procure o nome que você deu |
| Método 3: conta | Na aba <BzWenben jian="settings.providersTabSignIn" />, no alto |

Os modelos de uma chave oficial ficam aqui:

<BzJietu ming="chat-picker-api" />

Para os modelos de um relay, clique primeiro em **OpenAI-Compatible**, bem embaixo:

<BzJietu ming="chat-picker-compat" />

Os modelos de uma conta ficam aqui:

<BzJietu ming="signin-picker" />

### Envie a primeira mensagem

Digite “Olá” e envie. Se chegar uma resposta, está tudo configurado.

<BzJietu ming="chat-reply" />

### Context, Reasoning e Fast {#context-reasoning-and-fast}

Passe o mouse sobre um modelo do menu e ao lado aparecem algumas opções. **Na dúvida, não mude nada**: os valores que já vêm servem para a maioria dos casos.

<BzJietu ming="chat-options" />

| Opção | O que significa | Quando mudar |
| --- | --- | --- |
| **Context** | Quanto texto ele consegue ler de uma vez, no máximo. No Claude vem em `200K` e pode ser mudado para `1M`. | Escolha `1M` se a conversa for muito longa ou se for preciso ler muitos arquivos. |
| **Reasoning** | O modelo pensa antes de responder. | Desligue se quiser respostas mais rápidas. Alguns modelos sempre pensam, e não dá para desligar. |
| **Effort** | O quanto ele pensa. Quanto mais perto de **Faster**, mais rápido; quanto mais perto de **Smarter**, mais cuidadoso. | Puxe para **Smarter** em problemas difíceis e para **Faster** em coisas simples. |
| **Fast** | Responde mais rápido, mas custa mais. O Claude fica cerca de 2,5 vezes mais rápido e custa o dobro. | Quando você estiver com pressa. |

Cada modelo tem as suas opções. Se alguma não aparecer, é porque aquele modelo não a tem. A sua escolha aparece depois do nome do modelo, por exemplo `claude-opus-5-5 200K Medium`, e cada modelo guarda a sua.

## Não deu certo? {#not-working}

Primeiro confira estas três coisas, nesta ordem. A maioria dos problemas está aqui:

1. **O endereço está certo?** Olhe a linha <BzWenben jian="settings.requestUrl" /> ela tem que ser igual à das instruções do serviço.
2. **A chave está certa?** Copie e cole de novo. Confira se ela não venceu e se a conta ainda tem saldo.
3. **O <BzWenben jian="settings.sectionProtocol" /> e o ID do modelo estão certos?** Troque o <BzWenben jian="settings.sectionProtocol" /> e clique outra vez em <BzWenben jian="box.models.health.checkSlot" />.

Se ainda não funcionar, procure a mensagem que você está vendo:

| O que você vê | O que significa | O que fazer |
| --- | --- | --- |
| <BzWenben jian="box.models.fetchNeedsEndpoint" /> | Falta o endereço. | Preencha o campo <BzWenben jian="settings.baseUrl" />. |
| <BzWenben jian="box.models.fetchNeedsKey" /> | Falta a chave. | Cole a chave. |
| <BzWenben jian="box.models.fetchAuthFailed" /> | O serviço não aceita esta chave (401 ou 403). | Copie a chave de novo e confira se ela é deste serviço. Alguns serviços também limitam o plano ou o endereço IP. |
| <BzWenben jian="box.models.fetchFailed" /> … | O endereço está errado, ou o serviço não fornece a lista de modelos. | Confira primeiro a linha <BzWenben jian="settings.requestUrl" /> se o endereço estiver certo, digite você mesmo o ID do modelo. |
| <BzWenben jian="box.models.fetchAlreadyHaveAll" /> | Todos os modelos já foram adicionados. | Não precisa fazer nada. |
| <BzWenben jian="box.models.health.errTimeout" /> | Passou tempo demais sem resposta. | Verifique o endereço, a rede e o proxy. |
| <BzWenben jian="box.models.health.errConnect" /> | Não dá para conectar a este endereço. | Veja se o endereço foi digitado errado e depois verifique a rede e o proxy. |
| <BzWenben jian="box.models.health.errHttp" /> | Conectou, mas o serviço devolveu um erro. | Quase sempre o <BzWenben jian="settings.sectionProtocol" /> escolhido está errado, ou o endereço está errado. |
| Você espera muito e a resposta aparece inteira de uma vez | O serviço não envia a resposta aos poucos. | Confirme com o [teste de envio aos poucos](#streaming), ou diminua o **Effort**. |
| Falha quando o conteúdo passa de 200K | O serviço não aceita 1M, ou precisa de um cabeçalho especial. | Volte o **Context** para `200K`, ou veja os [cabeçalhos personalizados](#headers). |

## Avançado: leia só se precisar {#advanced}

Os passos acima bastam para o uso comum. Volte ao que vem a seguir quando precisar.

### O menu de cada modelo {#model-menu}

À direita de cada modelo há um botão **⋯**. Nos cartões de relay, ele permite <BzWenben jian="box.models.useInChat" />, <BzWenben jian="box.models.pin" />, <BzWenben jian="box.models.copyName" />, abrir <BzWenben jian="box.models.advanced" /> ou <BzWenben jian="box.models.remove" />.

<BzJietu ming="menu" />

### Definir o preço {#price}

O Breezell mostra um preço de referência que já vem nele, e o seu relay pode cobrar diferente. Clique no preço que fica embaixo do nome do modelo (quando não há preço, aparece <BzWenben jian="box.models.editPrice" />) e informe os dólares por milhão de tokens do seu relay. A partir daí, <BzWenben jian="tab.models" /> ▸ <BzWenben jian="box.usage.tab.tokens" /> calcula o gasto com esse preço.

### Cabeçalhos personalizados e Claude 1M {#headers}

Um cabeçalho é uma informação extra enviada junto com cada solicitação. Só preencha isto se o serviço pedir. Se não pedir, deixe <BzWenben jian="settings.customHeaders" /> como `{}`.

<BzJietu ming="b4-headers" />

Alguns relays precisam receber o cabeçalho abaixo para aceitar conteúdos com mais de 200K. Clique em **Claude 1M**, na imagem, e ele é preenchido sozinho:

```json
{
  "anthropic-beta": "context-1m-2025-08-07"
}
```

Se você digitar, o nome e o valor vão entre aspas duplas, e não pode haver vírgula no fim da última linha. Depois, mude também o **Context** para `1M` no menu de modelos da conversa.

### Ver se a resposta chega aos poucos {#streaming}

Na aba <BzWenben jian="box.models.group.compat" />, clique em <BzWenben jian="box.models.checkConnectivity" /> para testar vários cartões de uma vez. O item <BzWenben jian="box.models.health.checkStreaming" /> mostra isto:

| Resultado | O que significa |
| --- | --- |
| <BzWenben jian="box.models.health.stream.streaming" /> | A resposta aparece pedaço por pedaço. |
| <BzWenben jian="box.models.health.stream.heldThinking" /> | Enquanto o modelo pensa, nada aparece; depois a resposta começa a surgir. Se você diminuir o **Effort**, espera menos. |
| <BzWenben jian="box.models.health.stream.buffered" /> | A resposta inteira só aparece no final. Quem tem que melhorar isso é o serviço. |

### Configurações avançadas do modelo {#model-settings}

O Breezell conhece os modelos mais comuns e preenche os limites sozinho. A maioria das pessoas não precisa mudar nada. Só é preciso abrir estas configurações em três casos:

- O relay mudou o nome do modelo, por exemplo para `my-claude`.
- O Breezell indica que não conhece o modelo.
- O relay permite um tamanho menor que o serviço oficial.

Abra <BzWenben jian="box.models.advanced" /> pelo menu **⋯** do modelo. Ligue primeiro <BzWenben jian="models.enableCustomSettings" />; sem isso, não dá para mudar as configurações abaixo.

<BzJietu ming="advanced" />

Para um modelo Claude com outro nome, você pode copiar os valores desta tabela:

| Configuração | `claude-fable-5-1` | `claude-opus-5-5` | `claude-sonnet-5-5` | `claude-haiku-5-5` |
| --- | --- | --- | --- | --- |
| Janela de contexto (curta / longa) | 200K / 1M | 200K / 1M | 200K / 1M | 200K / 1M |
| <BzWenben jian="models.outputTokenSpace" /> | 16384 | 16384 | 16384 | 16384 |
| <BzWenben jian="models.reasoningOutputReserve" /> | 64000 | 64000 | 64000 | 64000 |
| <BzWenben jian="models.canTurnOff" /> | Não | Não | Não | **Sim** |
| <BzWenben jian="models.reasoningEffortDefault" /> | High | Medium | High | Medium |
| <BzWenben jian="models.supportsFast" /> | Não | **Sim** | Não | Não |
| <BzWenben jian="models.systemMessage" /> | system-role | system-role | system-role | system-role |
| <BzWenben jian="models.toolFormat" /> | Anthropic Style | Anthropic Style | Anthropic Style | Anthropic Style |

Esta tabela vale para cartões com **Anthropic** em <BzWenben jian="settings.sectionProtocol" />. Se você escolher **OpenAI**, deixe <BzWenben jian="models.toolFormat" /> como `OpenAI Style`; além disso, não há **Fast**.

Os números podem ser escritos como `128k` ou `1m`. Não coloque mais do que o relay permite, senão a solicitação falha.

## Perguntas frequentes

**Posso usar uma chave oficial e um relay ao mesmo tempo?**
Pode. Um não atrapalha o outro. Os dois aparecem no menu de modelos, e em cada conversa você pode escolher um modelo diferente.

**Posso adicionar vários relays?**
Pode, um cartão por relay, e você pode adicionar quantos precisar. Se você tem várias chaves do mesmo relay e quer usá-las em rodízio, veja [Pool de contas](./account-pool).

**Para quem eu pago?**
Para o serviço que deu a chave a você. Nada é descontado da cota do Breezell. Os tokens usados aparecem em <BzWenben jian="tab.models" /> ▸ <BzWenben jian="box.usage.tab.tokens" />.

**Quer guardar as chaves em um lugar seguro?**
Na aba <BzWenben jian="box.tabs.box" />, <BzWenben jian="box.vault.group" />, à esquerda, guarda endereços e chaves no chaveiro do sistema. Depois, também dá para preencher os cartões automaticamente a partir dali.
