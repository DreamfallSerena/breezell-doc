---
title: Visão geral da caixa de diálogo
description: Um tour completo pelo painel de chat do Breezell — escrever e enviar, modos, modelos, os menus @ e /, os botões da bandeja, uso e compressão do contexto, mensagens na fila e reversão.
---

# Visão geral da caixa de diálogo

O painel de chat do Breezell, nas páginas **Agents** e **IDE**, é onde você conversa com a IA: você escreve a solicitação, escolhe como a IA trabalha e qual modelo ela usa, anexa contexto e acompanha o progresso dela. Esta página percorre cada parte dele.

::: tip Sobre as telas desta página
As imagens do Breezell abaixo são capturas de tela da interface real (versão 1.4.777). Elas acompanham o idioma desta página e a aparência clara ou escura deste site.
:::

## As partes do painel de chat

<BzJietu ming="ui-chat-parts" />

| | Parte | O que faz |
| --- | --- | --- |
| 1 | Botões do cabeçalho | **New Chat** (+), **Rules & Skills & Memory** (caderno) e **Chat History** (relógio). Rules & Skills & Memory abre o painel [Rules, Memories & Skills](./prompt-settings). |
| 2 | Caixa de entrada | Onde você escreve. Enquanto está vazia, ela mostra <BzWenben jian="chat.input.placeholder" />. |
| 3 | Modo | Como a IA trabalha nesta mensagem: só conversa, plano, análise somente leitura, edição de arquivos e mais. Veja [Escolher um modo](#mode). |
| 4 | Modelo | O modelo que responde, seguido da janela de contexto e do esforço de raciocínio dele, por exemplo `200K Medium`. Veja [Escolher um modelo](#model). |
| 5 | Anel de contexto | O quanto a janela de contexto está cheia. Clique nele para ver os detalhes e fazer a compressão manual. Veja [Uso do contexto](#context). |
| 6 | **@** | Adiciona arquivos, pastas ou chats anteriores à mensagem. Veja [Adicionar contexto com @](#mention). |
| 7 | Enviar | Envia a mensagem. Enquanto a IA responde, ele vira um botão de parar. |
| 8 | Bandeja | A linha de botões abaixo da caixa de entrada: Breezell Browser, anexar, modo de imagem, Frases Rápidas, Otimizar o prompt, MCP e Skills. Veja [A bandeja](#tray). |

## Escrever e enviar uma mensagem {#send}

1. Clique na caixa de entrada e escreva a sua solicitação. Diga o que você quer e onde, por exemplo o arquivo ou a página.
2. Pressione `Enter` para enviar. `Shift+Enter` cria uma nova linha.

Assim que há texto, o botão de enviar passa de cinza para branco:

<BzJietu ming="ui-chat-typed" />

Para adicionar uma imagem, cole-a na caixa de entrada ou arraste-a para lá. Para adicionar outros arquivos, use o clipe de papel na bandeja. No editor, selecione um trecho de código e pressione `Ctrl+L` (`Cmd+L` no macOS) para adicionar a seleção ao chat. As mesmas teclas em uma aba de imagem ou PDF adicionam esse arquivo à caixa de entrada.

Para escrever falando, primeiro ative <BzWenben jian="experimental.voiceInput.title" /> em Box ▸ <BzWenben jian="experimental.title" /> e depois clique no microfone da caixa de entrada. Veja [Voz](./computer-control#voice).

### Enquanto a IA responde

O botão de enviar vira um botão de parar branco, com um quadrado. Clique nele para interromper a resposta.

Enquanto isso, você pode continuar escrevendo. As mensagens que você envia durante uma resposta não se perdem: elas esperam acima da caixa de entrada, em <BzWenben jian="chat.queue.queued" canshu="2" />, e são enviadas uma após a outra quando a IA fica livre.

<BzJietu ming="ui-chat-queue" />

Cada mensagem na fila tem estes botões: <BzWenben jian="chat.queue.moveUp" /> e <BzWenben jian="chat.queue.moveDown" /> (quando há mais de uma), <BzWenben jian="common.edit" /> (volta para a caixa de entrada), <BzWenben jian="chat.queue.sendNow" /> (interrompe a resposta atual e envia esta) e <BzWenben jian="common.delete" />. Você também pode arrastá-las para mudar a ordem. Se uma mensagem da fila não puder ser enviada, o motivo aparece abaixo dela, por exemplo <BzWenben jian="chat.queue.notSent.turnError" />

## Escolher um modo {#mode}

Clique na cápsula de modo, no canto inferior esquerdo da caixa de entrada. Passe o mouse sobre um modo para ler o que ele faz:

<BzJietu ming="ui-mode-menu" />

| Modo | Em resumo |
| --- | --- |
| [Chat](./mode-selection#chat) | <BzWenben jian="chatMode.normalDetail" />: <BzWenben jian="chatMode.normalExplain" /> |
| [Plan](./mode-selection#plan) | <BzWenben jian="chatMode.planDetail" /> |
| [Analyze](./mode-selection#analyze) | <BzWenben jian="chatMode.analyzeDetail" /> |
| [Entanglement](./mode-selection#entanglement) | <BzWenben jian="chatMode.entanglementDetail" /> |
| [Agent](./mode-selection#agent) | <BzWenben jian="chatMode.agentDetail" /> |
| [Myth](./mode-selection#myth) | <BzWenben jian="chatMode.mythDetail" /> |
| [Teams](./mode-selection#teams) | <BzWenben jian="chatMode.agentTeamsDetail" /> |
| DarkSelene | <BzWenben jian="chatMode.darkSeleneDetail" /> |

Agent é o modo padrão e serve para a maioria das tarefas. O modo escolhido vale a partir da sua próxima mensagem; quando você envia em outro modo, uma linha <BzWenben jian="chatMode.switchedTo" canshujian="chatMode.planLabel" /> marca a mudança na conversa.

Entanglement e Teams ficam bloqueados até que cinco amigos ajudem você a desbloqueá-los, ou até que você compre qualquer plano. Um modo bloqueado mostra um cadeado no menu, e a descrição dele mostra o seu progresso:

<BzJietu ming="ui-mode-locked" />

## Escolher um modelo {#model}

Clique no nome do modelo, ao lado do modo. O seletor de modelos tem uma caixa de pesquisa, as origens dos modelos e as configurações de cada modelo (janela de contexto, esforço de raciocínio, Fast). Ele é descrito passo a passo em [API personalizada (BYOK)](./custom-api#use-claude-in-chat).

<BzJietu ming="chat-picker-api" />

O texto depois do nome do modelo resume essas configurações: `200K Medium` significa uma janela de contexto de 200K e esforço de raciocínio médio; `1M High Fast` significa a janela de 1M, esforço alto e Fast. Veja [Context, Reasoning e Fast](./custom-api#context-reasoning-and-fast).

## Adicionar contexto com @ {#mention}

Digite `@` na caixa de entrada ou clique no botão **@**. O menu abre logo acima da caixa de entrada:

<BzJietu ming="ui-at" />

| Item | Adiciona |
| --- | --- |
| apps | Um aplicativo que você conectou ao Breezell. |
| files | Um arquivo do espaço de trabalho. |
| folders | Uma pasta inteira. |
| chats | Uma conversa anterior. A IA recebe uma referência para a transcrição dela e a lê quando precisa, então vários chats podem ir junto sem encher o contexto. |

Você não precisa abrir uma categoria antes: digite logo depois do `@` e o Breezell pesquisa arquivos e pastas ao mesmo tempo. Os arquivos abertos aparecem primeiro e são marcados com `Recent`. Use as setas e `Enter`, ou clique.

<BzJietu ming="ui-at-search" />

Dentro de files e folders, um chip no cabeçalho do menu alterna entre <BzWenben jian="inputToolbar.filterOn" /> e <BzWenben jian="inputToolbar.filterOff" />: <BzWenben jian="inputToolbar.toggleWorkspaceNoiseFilter" />. Se nada corresponder, o Breezell oferece os arquivos com alterações não commitadas, marcados com `Changed`.

Cada item escolhido vira uma tag na sua mensagem, para que a IA saiba exatamente a qual arquivo, pasta ou chat você se refere.

## Skills e frases rápidas com / {#slash}

Digite `/` no início da caixa de entrada para ver as suas [frases rápidas](#quick-phrases) e skills em uma única lista:

<BzJietu ming="ui-slash" />

- Escolher uma frase rápida faz o que a frase está configurada para fazer: inserir o texto dela, enviá-lo ou executá-lo no terminal.
- Escolher uma skill a adiciona à mensagem, para que a IA use essa skill nesta solicitação.
- As skills desativadas aparecem esmaecidas, com um interruptor na linha; ative uma ali mesmo para usá-la.

## A bandeja abaixo da caixa de entrada {#tray}

A bandeja tracejada abaixo da caixa de entrada tem sete botões. Passe o mouse sobre um botão para ver o nome dele.

| Botão | O que faz |
| --- | --- |
| Breezell Browser (globo) | Abre o painel do navegador integrado do Breezell. |
| <BzWenben jian="inputToolbar.attach" /> (clipe de papel) | Anexa à mensagem arquivos do seu computador. |
| Modo de imagem (ícone de pincel) | Envia a mensagem direto para um modelo de imagem. Veja [Image Studio](./image-studio). |
| <BzWenben jian="inputToolbar.quickPhrases" /> | As suas frases e comandos salvos. |
| <BzWenben jian="inputToolbar.optimizePrompt" /> (varinha) | Reescreve o que você escreveu como um prompt mais claro. |
| MCP | Ativa ou desativa servidores MCP. |
| <BzWenben jian="inputToolbar.skills" /> (camadas) | Ativa ou desativa skills. |

Um pequeno ponto verde em MCP ou Skills indica que pelo menos um item está ativado. Quando o painel de chat está estreito, o Breezell Browser vai para um menu **⋯** (<BzWenben jian="inputToolbar.more" />). Quando você referencia uma conversa do Chat History, um botão azul <BzWenben jian="inputToolbar.referenced" /> aparece na bandeja; clique nele para remover a referência.

### Breezell Browser {#browser}

O Breezell Browser é o navegador integrado ao Breezell. As páginas abrem em abas do editor, bem ao lado do seu código.

<BzJietu ming="ui-browser" />

- Digite uma URL, uma `:porta` ou o caminho de um arquivo HTML local no campo de cima e pressione `Enter` ou <BzWenben jian="browserPanel.open" />. Palavras comuns são pesquisadas direto na web. Você também pode clicar no botão da pasta (<BzWenben jian="browserPanel.pickLocalHtml" />) ou arrastar um arquivo para o painel.
- <BzWenben jian="browserPanel.openBlank" /> abre uma aba vazia. Os arquivos HTML e servidores locais que podem ser pré-visualizados aparecem em <BzWenben jian="browserPanel.quickSection" />, e as páginas visitadas há pouco, em <BzWenben jian="browserPanel.recentSection" />.
- Quando há páginas abertas, o painel as lista como abas: clique em uma para ir até ela e use os botões da linha para silenciá-la ou fechá-la. O botão do cabeçalho silencia todas as abas.

Você escolhe se quer ver o navegador que a própria IA usa em <BzWenben jian="featureOptions.codeBehavior.browserDisplay" />, nas [Opções de Recursos](./feature-options-overview):

| Opção | Efeito |
| --- | --- |
| <BzWenben jian="featureOptions.codeBehavior.browserAuto" /> | Mostra uma prévia ou deixa você assumir quando for preciso. |
| <BzWenben jian="featureOptions.codeBehavior.browserBackground" /> | Roda em segundo plano; você pode abrir a página a partir da conversa. |
| <BzWenben jian="featureOptions.codeBehavior.browserFollow" /> | Mostra automaticamente uma aba dedicada do Agent. |

### Frases Rápidas {#quick-phrases}

As Frases Rápidas são textos e comandos que você usa com frequência. O botão abre as suas favoritas; clique em uma para usá-la.

<BzJietu ming="ui-phrases" />

Clique em <BzWenben jian="quickPhrases.manage" /> para abrir o gerenciador. O lado esquerdo lista todas as frases; o lado direito, as suas favoritas, que são as que o botão mostra.

<BzJietu ming="ui-phrases-manage" />

- Clique na estrela de uma frase, ou selecione-a e clique na seta do meio, para adicioná-la a <BzWenben jian="quickPhrases.favorites" />. Você também pode arrastá-la para a direita. O **×** em uma favorita a remove apenas das favoritas.
- O lápis em uma favorita a edita; a lixeira à esquerda exclui a frase.
- <BzWenben jian="common.add" />, no topo, abre o editor para uma nova frase:

<BzJietu ming="ui-phrase-edit" />

Toda frase tem um nome, um conteúdo e um tipo de ação:

| Tipo | Quando você escolhe a frase |
| --- | --- |
| <BzWenben jian="quickPhrases.insert" /> | O conteúdo vai para a caixa de entrada, então você ainda pode editá-lo antes de enviar. |
| <BzWenben jian="quickPhrases.send" /> | O conteúdo é enviado como mensagem na hora. |
| <BzWenben jian="quickPhrases.terminal" /> | O conteúdo é executado como comando em um terminal. Um <BzWenben jian="quickPhrases.workingDirectory" /> opcional define a pasta em que ele roda. |

As frases rápidas também aparecem no [menu `/`](#slash).

### Otimizar o prompt {#optimize}

Escreva uma solicitação ainda crua e clique na varinha. O Breezell a reescreve como um prompt mais claro e mostra o resultado primeiro; nada é enviado.

<BzJietu ming="ui-optimize" />

- <BzWenben jian="promptOptimize.replace" /> coloca o novo texto na caixa de entrada. Até você alterar o texto, clicar de novo na varinha é <BzWenben jian="promptOptimize.undo" /> e traz o seu texto original de volta.
- <BzWenben jian="promptOptimize.retrySame" /> escreve outra versão; <BzWenben jian="promptOptimize.dismiss" /> fecha o painel.
- Com a caixa de entrada vazia, a varinha só mostra <BzWenben jian="inputToolbar.optimizePromptEmpty" />.

A reescrita usa o modelo do Chat, a menos que você dê a ela um modelo dedicado em [Opções de Recursos](./feature-options-overview) (<BzWenben jian="models.promptOptimizeModel.title" />).

### MCP {#mcp}

O painel MCP lista os seus servidores MCP com o status de cada um: verde está conectado, vermelho tem um erro, cinza está desativado ou não foi iniciado.

<BzJietu ming="ui-mcp" />

- O interruptor ativa ou desativa um servidor para a IA. O cabeçalho mostra quantos estão ativados, por exemplo `2/3`.
- A seta (<BzWenben jian="inputToolbar.referenceMcpServer" />) adiciona o servidor à sua mensagem, para que a IA use as ferramentas dele nesta solicitação.
- **+** (<BzWenben jian="mcp.addServer" />) abre o `mcp.json`, onde os servidores são adicionados.

### Skills {#skills}

O botão Skills funciona do mesmo jeito para as skills, com as guias <BzWenben jian="skills.builtinTab" /> e <BzWenben jian="skills.myTab" />. Veja [Usar skills em um chat](./prompt-settings#use-skills-in-a-chat).

::: warning Ative ou desative servidores MCP e skills antes de uma conversa longa
<BzWenben jian="inputToolbar.toolsCacheTip" />
:::

## Uso do contexto e compressão {#context}

O anel ao lado do **@** vai se enchendo conforme a conversa usa a janela de contexto do modelo. Passe o mouse sobre ele para ver os números, por exemplo `69.3% - 94.2K / 136.0K context used`, e clique nele para abrir o painel **Context**:

<BzJietu ming="ui-context" />

A barra e a lista dividem os tokens usados por tipo. Passe o mouse sobre uma linha para destacar a parte dela na barra.

| Categoria | O que conta |
| --- | --- |
| System prompt | As instruções do Breezell para o modo atual |
| Tools | As descrições das ferramentas que a IA pode chamar |
| Rules | As suas regras do espaço de trabalho ou globais |
| Memories | As memórias enviadas com a solicitação |
| Skills | A lista de skills ativadas |
| MCP | As ferramentas dos servidores MCP ativados |
| Subagents | O trabalho feito pelos subagentes |
| Conversation | As suas mensagens, as respostas e os resultados das ferramentas |

### Compressão automática e manual

Quando uma conversa chega a cerca de 90% da janela de contexto utilizável, o Breezell a comprime automaticamente: as mensagens mais antigas são substituídas por um resumo, e a conversa continua. Você não precisa fazer nada.

Para liberar espaço antes disso, clique em <BzWenben jian="contextUsage.compress" /> no painel Context (<BzWenben jian="contextUsage.compressTooltip" />). Durante o processo, o botão mostra <BzWenben jian="contextUsage.compressing" /> e uma porcentagem. Depois, o painel mostra uma destas mensagens:

| Mensagem | Significado |
| --- | --- |
| <BzWenben jian="contextUsage.compressed" /> | Concluído. |
| <BzWenben jian="contextUsage.nothingToCompress" /> | A conversa é curta demais para ser comprimida. |
| <BzWenben jian="contextUsage.errorBusy" /> | Interrompa a resposta primeiro e depois comprima. |
| <BzWenben jian="contextUsage.errorNoModel" /> | Escolha primeiro um modelo abaixo da caixa de entrada. |

Depois que você troca para um modelo com uma janela de contexto menor, o anel pode mostrar <BzWenben jian="contextUsage.converting" /> enquanto o Breezell ajusta a conversa à nova janela.

## Editar ou reverter uma mensagem enviada {#edit}

Passe o mouse sobre uma das mensagens que você enviou. Um lápis aparece no canto superior esquerdo dela, e uma seta de retorno, à direita:

<BzJietu ming="ui-message-hover" />

- **Editar**: clique na mensagem ou no lápis, altere o texto e envie de novo.
- **Reverter** (<BzWenben jian="editor.revertToThisPoint" />): clique na seta e confirme. As mensagens posteriores são removidas, e os arquivos que elas alteraram voltam ao estado em que estavam naquela mensagem.

<BzJietu ming="ui-revert" />

Uma reversão não pode ser desfeita pelo editor, então confira a caixa de diálogo antes de clicar em <BzWenben jian="editor.revertConfirmDo" />. Enquanto a IA ainda está respondendo nesta conversa, a seta fica esmaecida; interrompa a resposta primeiro.

### Quando há um erro ou uma interrupção {#retry}

Quando a conexão cai ou o serviço falha por um momento, o Breezell tenta de novo automaticamente e mostra o progresso. Se ainda assim falhar, clique em <BzWenben jian="errorDisplay.retryButton" />. Quando o erro acontece no meio de uma resposta, o que já apareceu é mantido; clique em <BzWenben jian="errorDisplay.continueReply" /> para continuar de onde parou. Se uma mensagem da fila não for enviada automaticamente, você pode clicar em <BzWenben jian="chat.queue.sendNow" />.

## Manter ou desfazer as alterações da IA {#changes}

Depois que a IA altera arquivos, você pode decidir tudo de uma vez com <BzWenben jian="fileChanges.acceptAll" /> ou <BzWenben jian="fileChanges.rejectAll" />, ou tratar cada ponto na revisão de código.

- <BzWenben jian="fileChanges.rejectAll" /> restaura só as alterações ainda não decididas; o que você já manteve não é mexido.
- Um arquivo que não pode ser restaurado não impede a restauração dos outros.

## Revisar alterações {#review}

No modo [Analyze](./mode-selection#analyze), você pode pedir que a IA revise as suas alterações:

1. Mude o modo para Analyze.
2. Clique em <BzWenben jian="review.entry.button" />, ao lado do menu de modos.
3. Escolha o escopo: <BzWenben jian="review.scope.uncommitted" />, <BzWenben jian="review.scope.branch" />, um commit ou <BzWenben jian="review.scope.conversation" />.

A IA lista cada problema, a gravidade e o local, e depois confere tudo mais uma vez. Também funciona em conversas antigas.

- **<BzWenben jian="review.deep.label" />**: ative no mesmo menu; as revisões seguintes continuam assim. <BzWenben jian="review.deep.hint" />
- **Passar a correção a outro modo**: marque os problemas a tratar e escolha Agent, Entanglement ou Myth ao lado de <BzWenben jian="review.report.handTo" />. Um modo com cadeado precisa antes ser desbloqueado ou ter o plano correspondente (Myth normalmente exige um plano pago; vale o que o aplicativo mostrar).
- **<BzWenben jian="review.report.checkAgain" />**: cada problema é verificado uma segunda vez, e o cartão mostra o andamento. Se falhar, há mais uma tentativa; se falhar de novo, o cartão informa o motivo, e este botão repete só a verificação, não a revisão inteira.
- **<BzWenben jian="review.again" />**: leva em conta os problemas já relatados e os que foram passados ao Agent para correção. Quando não há problemas graves, o relatório diz que você pode parar depois de corrigir esses.
- Arquivos binários, gerados automaticamente, de bloqueio (lock) ou grandes demais não são lidos, e o relatório avisa.

Você também pode revisar alterações pelo celular; veja o [Guia do celular](./phone-guide).

## Atalhos de teclado {#shortcuts}

| Teclas | Ação |
| --- | --- |
| `Enter` | Enviar a mensagem |
| `Shift+Enter` | Nova linha |
| `@` | Abrir o menu de menções |
| `/` no início | Abrir skills e frases rápidas |
| `↑` `↓` e depois `Enter` | Percorrer um menu aberto e escolher |
| `Esc` | Fechar o painel ou menu aberto |
| `Ctrl+L` / `Cmd+L` | Adicionar ao chat a seleção do editor, ou a aba de imagem ou PDF atual |
| `Ctrl+Shift+L` / `Cmd+Shift+L` | Iniciar um novo chat |

## Dicas

- Agent é o modo certo para a maior parte do trabalho. Troque apenas quando quiser um fluxo de trabalho específico, como um plano primeiro ou uma análise sem edições.
- Mostre à IA o lugar certo com `@`: um arquivo ou uma pasta é melhor do que uma longa descrição de onde algo está.
- Mantenha as conversas longas saudáveis com o anel de contexto; a compressão é automática, e a compressão manual está lá quando você quiser liberar espaço por conta própria.
- Salve como Frases Rápidas as solicitações que você digita repetidamente, e execute comandos do projeto com o tipo Terminal.
- Configure servidores MCP e skills antes de uma conversa longa, e não no meio dela.
