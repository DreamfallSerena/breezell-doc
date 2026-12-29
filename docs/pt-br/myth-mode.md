---
title: Modo Mito (Myth)
description: O modo Myth do Breezell procura código reutilizável no projeto antes de agir e revisa as alterações antes de responder; esta página explica como escolhê-lo e configurá-lo, o Skynet e os arquivos e o branch Git que ele mantém no projeto.
---

# Modo Mito (Myth)

**Myth** (<BzWenben jian="chatMode.mythLabel" />) é o modo para o desenvolvimento de projetos complexos. Ele faz o que o Agent faz (ler, editar, executar comandos) e mais duas coisas: antes de escrever, procura se o projeto já tem código pronto; antes de responder, verifica as alterações.

::: info Plano
O modo Myth normalmente exige um plano pago. No momento ele está aberto a todos por um período; vale o que o aplicativo mostrar. É preciso estar conectado ao Breezell para usá-lo.
:::

## Quando usar {#when}

| Situação | Modo recomendado |
| --- | --- |
| Tarefa comum: mudar um ponto, corrigir um erro, rodar testes | [Agent](./mode-selection#agent) |
| Problema de causa desconhecida, em que é preciso achar a raiz com base em evidências | [Entanglement](./entanglement-mode-overview) |
| Pedido que mexe em vários fluxos de negócio, feito ao longo de várias rodadas, com risco de implementar em duplicidade ou quebrar o comportamento existente | Myth |

## Começar a usar {#start}

1. Abra a pasta do projeto. Conversas sem pasta de projeto não fazem a verificação de reuso.
2. Escolha **Myth** no menu de modos, abaixo da caixa de entrada. Quando é preciso um plano, o menu mostra <BzWenben jian="chatMode.mythLocked" />.
3. Descreva o pedido, incluindo os comportamentos que precisam ser preservados, e envie.

O aplicativo do celular e a versão web também permitem escolher o Myth. Ao usar os agentes de plugin Claude Code e Antigravity CLI, a revisão de reuso antes da resposta e o Cross-Check também acontecem.

## O que você vê durante o trabalho {#flow}

### Antes de agir: <BzWenben jian="reuseCheck.title" /> {#reuse-check}

1. O Breezell primeiro lê a sua mensagem e lista as funcionalidades necessárias. Em perguntas, correções de erros, refatorações ou quando não há funcionalidade nova a escrever, a verificação é pulada.
2. Com base nos documentos de reuso e no código, procura implementações reutilizáveis. Quando uma mensagem tem várias funcionalidades, são abertas até 3 análises ao mesmo tempo, e cada uma pode ser vista separadamente.
3. Decide entre reutilizar, estender ou escrever do zero. Quando precisa da sua decisão, aparece um cartão de pergunta na conversa, por exemplo usar direto uma implementação existente, estendê-la ou <BzWenben jian="reuseCheck.ask.writeNew" />. O cartão também pode pedir que você defina uma regra para valer daí em diante.

Clique em <BzWenben jian="reuseCheck.steps.show" /> para ver cada passo. Se não quiser esperar, você pode pular a verificação deste turno.

### Antes de responder: revisão {#review}

- **Revisão de reuso:** confere, em relação ao plano, o código escrito neste turno. O que duplicar código existente volta para a IA corrigir uma vez.
- **Cross-Check:** um modelo independente confere as alterações em relação ao pedido e pode ler o projeto. Ele não depende de o próprio Cross-Check estar ativado.

O cartão abaixo do turno lista o plano, o resultado da verificação e os documentos de reuso usados. Clique em <BzWenben jian="mythTurn.showDetails" /> para expandir. No cartão você pode usar <BzWenben jian="mythTurn.openAnalysis" /> ou <BzWenben jian="mythTurn.showInSkynet" />; se ainda houver duplicação, <BzWenben jian="mythTurn.fix" /> a entrega ao modelo como a próxima mensagem.

## Configurações {#settings}

Onde: Box ▸ <BzWenben jian="box.title" /> ▸ <BzWenben jian="tab.featureOptions" /> ▸ <BzWenben jian="featureOptions.myth.title" />.

| Configuração | O que faz |
| --- | --- |
| <BzWenben jian="featureOptions.myth.decisionMode" /> | <BzWenben jian="featureOptions.myth.decisionProject" />: segue as regras do projeto e só pergunta quando elas não dizem nada. <BzWenben jian="featureOptions.myth.decisionAsk" />: você escolhe sempre. <BzWenben jian="featureOptions.myth.decisionAuto" />: não pergunta; quando ainda não há regra, a IA escreve a regra primeiro |
| <BzWenben jian="featureOptions.myth.reuseCheck" /> | Ativa ou desativa a verificação antes de agir |
| <BzWenben jian="featureOptions.myth.analysisSharesCache" /> | A análise aproveita o cache da conversa, ficando mais rápida e mais econômica; ela só pode usar ferramentas de leitura |
| <BzWenben jian="featureOptions.myth.memory" /> | Guarda como notas o que vale a pena lembrar nesta conversa e as entrega à IA depois que a conversa é condensada |
| <BzWenben jian="featureOptions.myth.reuseAudit" /> | Ativa ou desativa a revisão de reuso antes da resposta |
| <BzWenben jian="featureOptions.myth.reuseDocs" /> | Atualiza os documentos de reuso a cada alteração e escreve documentos para funcionalidades novas |
| <BzWenben jian="featureOptions.myth.crossCheck" /> | Ativa ou desativa a verificação por um modelo independente antes da resposta |
| <BzWenben jian="featureOptions.myth.crossCheckTools" /> | Permite que o verificador leia o projeto; encontra mais problemas, mas a revisão demora mais |
| <BzWenben jian="featureOptions.myth.ownBranch" /> | Guarda os documentos e as regras do Myth em um branch separado; veja [abaixo](#git) |

## Arquivos no projeto {#files}

| Caminho | Conteúdo |
| --- | --- |
| `.breezell/myth/reuse-rules.yaml` | Regras de reuso |
| `.breezell/myth/reuse-docs/` | Documentos de reuso: qual implementação atende cada capacidade; são atualizados quando o código muda |
| `.breezell/myth/memory/` | Notas de memória desta conversa |

### Branch Git separado {#git}

Quando o projeto usa Git, os documentos e as regras escritos pelo Myth são, por padrão, commitados no branch separado `breezell-myth` e deixam de aparecer entre as suas alterações.

- Eles não são enviados automaticamente. Para fazer push, use a página de documentos do Skynet.
- Se o histórico Git já tiver arquivos do Myth, o Breezell pergunta uma vez: <BzWenben jian="mythBranch.move" /> ou <BzWenben jian="mythBranch.keep" />. Nada é movido sem a sua concordância.
- Se você escolher movê-los, os arquivos continuam neste computador, e a remoção fica preparada (staged) para você fazer o commit. **Depois do commit e do push, quando os colegas fizerem pull, esses arquivos também serão removidos das pastas de projeto deles.**
- Enquanto o branch do Myth estiver em checkout, a gravação fica pausada; ela continua quando você mudar para outro branch.

## Skynet {#skynet}

Box ▸ <BzWenben jian="box.skynet.group" /> organiza para você as capacidades reutilizáveis que o Myth registrou:

- <BzWenben jian="box.skynet.graph" />: para qual trecho de código cada capacidade aponta, quem a usa e como elas se relacionam. Dá para pesquisar, filtrar e também <BzWenben jian="box.skynet.reference" />.
- <BzWenben jian="box.skynet.issues" />: lista documentos duplicados, fusões não concluídas e documentos cujo código já mudou.
- <BzWenben jian="box.skynet.docs" />: ver, corrigir ou excluir documentos de reuso.

## Tempo e uso {#cost}

O Myth faz mais análise, revisão e manutenção de documentos que o Agent, então uma mensagem gera algumas solicitações a mais ao modelo e exige um pouco mais de espera. As etapas de que você não precisa podem ser desativadas nas [configurações](#settings). Só as mensagens que podem alterar código levam as informações de reuso.

Veja também: [Seleção de modo](./mode-selection).
