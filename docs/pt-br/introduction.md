---
title: Introdução
description: Conheça o Breezell, um editor de código com IA baseado no Code – OSS, e vá da instalação até a sua primeira alteração feita com a ajuda da IA.
---

# Introdução

O Breezell é um editor de código com IA baseado no VS Code (Code – OSS). O editor, as suas extensões e os seus atalhos de teclado funcionam do jeito que você já conhece e, ao lado deles, fica uma IA capaz de ler o seu projeto, editar arquivos, executar comandos e usar ferramentas por conta própria.

## A janela do Breezell

<BzJietu ming="ui-window" />

| | Parte | O que é |
| --- | --- | --- |
| 1 | **Box \| Agents \| IDE** | Alterna a janela inteira entre **Box** (configurações e dados), **Agents** (as suas conversas e a IA) e **IDE** (o editor completo). |
| 2 | Conversas | As suas conversas, agrupadas por projeto. |
| 3 | Chat | Onde você conversa com a IA. Um chat também pode abrir como uma aba do editor, ao lado do seu código. |
| 4 | Modo | Quanto a IA pode fazer nesta conversa, do chat simples até agentes autônomos. Veja [Modos](#modes). |
| 5 | Modelo | Qual modelo responde, com as opções de contexto, raciocínio e velocidade. |
| 6 | Editor | Os arquivos em que você e a IA trabalham, com um terminal abaixo. A página **IDE** acrescenta o explorador de arquivos, a pesquisa, o Git e as extensões. |

### Agents, IDE e Box

**Agents** e **IDE** são onde você trabalha. Agents coloca as suas conversas em primeiro plano e pode mostrar o editor ao lado; IDE é o editor completo, com o chat ao lado do seu código.

**Box** é a página de gerenciamento. A barra lateral dele reúne as <BzWenben jian="box.title" /> (opções de recursos, configurações gerais e de idioma, MCP e Skills, privacidade, recursos experimentais) e os dados em torno do seu trabalho: <BzWenben jian="box.review.group" />, <BzWenben jian="box.memory.group" />, <BzWenben jian="box.storage.group" />, <BzWenben jian="box.perf.group" />, <BzWenben jian="box.database.group" /> e <BzWenben jian="box.vault.group" />. O chat continua aberto enquanto você está no Box. Os modelos e provedores ficam em uma aba própria no topo: <BzWenben jian="tab.models" />.

<BzJietu ming="ui-box" />

## Modos {#modes}

O seletor de modo, no canto inferior esquerdo do campo de entrada do chat, define o que a IA tem permissão para fazer. Cada modo tem o seu próprio ícone:

| Modo | Nas palavras do Breezell |
| --- | --- |
| <BzMoshi moshi="normal" /> | <BzWenben jian="chatMode.normalDetail" /> — <BzWenben jian="chatMode.normalExplain" /> |
| <BzMoshi moshi="plan" /> | <BzWenben jian="chatMode.planDetail" /> — <BzWenben jian="chatMode.planExplain" /> |
| <BzMoshi moshi="analyze" /> | <BzWenben jian="chatMode.analyzeDetail" /> — <BzWenben jian="chatMode.analyzeExplain" /> |
| <BzMoshi moshi="entanglement" /> | <BzWenben jian="chatMode.entanglementDetail" /> — <BzWenben jian="chatMode.entanglementExplain" /> |
| <BzMoshi moshi="agent" /> | <BzWenben jian="chatMode.agentDetail" /> — <BzWenben jian="chatMode.agentExplain" /> |
| <BzMoshi moshi="myth" /> | <BzWenben jian="chatMode.mythDetail" />; veja [Modo Myth](./myth-mode) |
| <BzMoshi moshi="agent_teams" /> | <BzWenben jian="chatMode.agentTeamsDetail" /> |
| <BzMoshi moshi="dark_selene" /> | <BzWenben jian="chatMode.darkSeleneDetail" /> |

Entanglement e Teams são liberados quando cinco amigos ajudam você ou com qualquer plano pago. O Myth normalmente exige um plano pago; no momento ele está aberto a todos por um período, e vale o que o aplicativo mostrar. Teams e DarkSelene consomem muito mais tokens do que os outros modos. [Seleção de modo](./mode-selection) explica quando usar cada um.

## Modelos

O Breezell agrupa os modelos em quatro tipos de provedores:

- **Breezell**: os modelos oficiais do Breezell, cobrados da sua cota do Breezell.
- **Entrar**: contas que você já tem, como ChatGPT (Codex), GitHub Copilot, Kimi Code, Grok, DeepSeek, MiniMax, Muse Code (Meta) ou OpenRouter. Veja [Contas e uso](./accounts-and-usage).
- **Provedores de API**: APIs oficiais de fornecedores com a sua própria chave, como Anthropic, OpenAI, Gemini ou DeepSeek.
- **Compatível com OpenAI**: até 50 slots para relays, gateways e proxies auto-hospedados.

Tudo, exceto os modelos do Breezell, funciona com a sua própria chave ou conta. [API personalizada (BYOK)](./custom-api) mostra o passo a passo com modelos Claude.

## O que mais há no Breezell

- **Super Memory**: memória de longo prazo entre conversas, com uma biblioteca de memória que você pode navegar e editar. Veja [Super Memory](./super-memory).
- **Breezell Mind**: mantém conversas longas dentro do orçamento, condensando o histórico mais antigo em notas de trabalho enquanto o registro original continua salvo no disco.
- **Revisão de código**: uma página de revisão para as alterações da IA, com diffs por arquivo e reversão com um clique.
- **Breezell Browser**: um navegador integrado que a IA pode abrir, ler e operar.
- **MCP e Skills**: conecte ferramentas externas pelo Model Context Protocol e reutilize habilidades entre projetos. Veja [Configurações de prompt e habilidades](./prompt-settings).
- **Banco de dados**: conecte-se a SQLite, MySQL, PostgreSQL, SQL Server, Oracle, MariaDB, MongoDB e Redis sem sair do editor.
- **Cofre**: guarda endereços de relays e chaves no chaveiro do sistema e os preenche onde você precisar.
- **Image Studio**: gere imagens e vídeos. Veja [Image Studio](./image-studio).
- **Controle do computador**: deixe a IA operar os aplicativos do seu computador. Veja [Controle do computador](./computer-control).
- **Celular**: use o celular para se conectar ao computador e operá-lo, ou programe em um espaço de trabalho no próprio celular. Veja o [Guia do celular](./phone-guide).
- **Atualizações a quente**: as novas versões são baixadas dentro do editor e passam a valer depois de reiniciar, sem precisar reinstalar.

## Primeiros passos

1. Baixe o Breezell para a sua plataforma e instale-o.
2. Entre na sua conta Breezell.
3. Escolha o idioma da interface. Veja [Configurações de idioma](./settings-page-language-settings).
4. Escolha os seus modelos: use os modelos do Breezell imediatamente ou traga a sua própria chave com [API personalizada (BYOK)](./custom-api).
5. Abra uma pasta de projeto, escolha um modo e um modelo abaixo do campo de entrada do chat, descreva o que você quer e envie.

> O Breezell é baseado no Code – OSS (Licença MIT). VS Code e Visual Studio Code são marcas registradas da Microsoft Corporation. O Breezell não é afiliado à Microsoft nem endossado por ela.
