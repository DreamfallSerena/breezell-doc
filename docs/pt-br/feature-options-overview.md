---
title: Visão geral das opções de recursos
description: "Opções atuais do Breezell e seus padrões: modelos de subagentes, títulos, Cross-Check, aprovações, navegador, notificações, busca e configurações de plugins."
---

# Visão geral das opções de recursos

**Opções de Recursos** é a página do Box em que você decide em qual modelo cada recurso secundário roda e até onde o agente pode agir sozinho. Ela tem cinco grupos: <BzWenben jian="featureOptions.group.models" />, <BzWenben jian="featureOptions.group.execution" />, <BzWenben jian="featureOptions.group.editor" />, <BzWenben jian="featureOptions.group.intelligence" /> e <BzWenben jian="featureOptions.group.system" />.

Esses são os cinco grupos integrados. Quando um plugin oferece configurações de recursos, um grupo <BzWenben jian="featureOptions.group.plugins" /> também aparece no final.

::: tip Sobre as telas desta página
Os exemplos abaixo refletem as configurações atuais e usam o idioma desta página. Eles começam com os padrões do Breezell, exceto no exemplo que mostra um modelo dedicado para mensagens de commit. Você pode experimentar os interruptores e menus sem alterar as configurações do aplicativo.
:::

## Abrir as Opções de Recursos

1. Abra o Box (o lado **Box** do alternador na barra de título, ou **Breezell: Open Settings** na Paleta de Comandos).
2. No grupo <BzWenben jian="box.title" /> à esquerda, clique em <BzWenben jian="tab.featureOptions" />.

<BzJietu ming="ui-box-features" />

A maioria das opções integradas é salva imediatamente e vale para todos os espaços de trabalho. A lista de comandos permitidos é separada por projeto. O modo preciso do Windows é salvo após a instalação bem-sucedida do auxiliar; campos de plugins podem ser salvos ao confirmar, perder o foco ou soltar o controle deslizante. Pesquise parte do nome na barra lateral do Box para ir até uma opção.

A conclusão automática não fica nesta página. O interruptor, o modelo e o protocolo dela têm uma página própria: <BzWenben jian="box.title" /> ▸ <BzWenben jian="tab.fim" />.

## Modelos

Teams, commits, títulos, sugestões, Cross-Check, otimização de prompts e tradução seguem o modelo do chat por padrão. Seus interruptores permitem escolher modelos dedicados. O modelo dos subagentes usa o comportamento de seleção automática descrito abaixo.

- Interruptor **desligado** (padrão): a linha mostra <BzWenben jian="models.scmModel.followChat" />, e o recurso usa o modelo selecionado abaixo da caixa de entrada do chat.
- Interruptor **ligado**: a linha mostra <BzWenben jian="models.scmModel.custom" />, e um seletor de modelos aparece abaixo dela. O recurso sempre usa o modelo que você escolher ali, seja qual for o modelo do chat.

Se um modelo dedicado for removido ou desativado, o Breezell tenta escolher outro disponível, dando preferência ao mesmo provedor. Confira a seleção: ela não volta necessariamente ao modelo do chat, e o interruptor de modelo dedicado continua ligado.

### Modelos dedicados

<BzJietu ming="ui-features-commit" />

| Opção | Padrão | O que faz |
| --- | --- | --- |
| <BzWenben jian="models.analysisModel.title" /> | Ativado: seleção automática | <BzWenben jian="models.analysisModel.desc" /> |
| <BzWenben jian="models.teamDesignModel.title" /> | <BzWenben jian="models.scmModel.followChat" /> | Os membros da equipe que cuidam de UI, visual e acabamento de páginas no modo Teams |
| <BzWenben jian="models.teamBugfixModel.title" /> | <BzWenben jian="models.scmModel.followChat" /> | Os membros da equipe que localizam, reproduzem e corrigem bugs no modo Teams |
| <BzWenben jian="models.scmModel.title" /> | <BzWenben jian="models.scmModel.followChat" /> | A mensagem de commit gerada no Controle de código-fonte |

Uma configuração comum: conversar com o `claude-opus-5` e dar às tarefas secundárias um modelo menor. No exemplo acima, <BzWenben jian="models.scmModel.title" /> foi trocado para <BzWenben jian="models.scmModel.custom" /> e roda no `claude-haiku-5-5`, que escreve mensagens de commit mais rápido e com custo menor. O estilo dessas mensagens vem da página Commit em [Configurações de prompt e habilidades](./prompt-settings#commit-message).

### Título da conversa

<BzWenben jian="featureOptions.chatTitle.desc" />

| Opção | Padrão | O que faz |
| --- | --- | --- |
| <BzWenben jian="featureOptions.chatTitle.autoUpdate" /> | Ativado | <BzWenben jian="featureOptions.chatTitle.autoUpdateDesc" /> |
| <BzWenben jian="models.chatTitleModel.title" /> | <BzWenben jian="models.chatTitleModel.followChat" /> | <BzWenben jian="models.chatTitleModel.desc" /> |

### Sugestões de continuação

<BzWenben jian="featureOptions.followUp.desc" /> Isso vem desativado por padrão.

| Opção | Padrão | O que faz |
| --- | --- | --- |
| <BzWenben jian="featureOptions.followUp.enable" /> | Desativado | <BzWenben jian="featureOptions.followUp.enableDesc" /> |
| <BzWenben jian="featureOptions.followUp.count" /> | 4 | 2, 3 ou 4 cartões de sugestão abaixo de cada resposta. |
| <BzWenben jian="featureOptions.followUp.clickAction" /> | <BzWenben jian="featureOptions.followUp.clickSend" /> | <BzWenben jian="featureOptions.followUp.clickSend" />: a sugestão é enviada na hora; <BzWenben jian="featureOptions.followUp.clickInsert" />: você pode editá-la antes. <BzWenben jian="featureOptions.followUp.clickActionDesc" /> |
| <BzWenben jian="models.followUpModel.title" /> | <BzWenben jian="models.followUpModel.followChat" /> | Um modelo pequeno e rápido, como o `claude-haiku-5-5`, já basta aqui. |

### Cross-Check

Antes da resposta final, o Cross-Check compara mudanças maiores com o pedido e o plano, e devolve ao agente o que falta corrigir. Mudanças pequenas em um único arquivo são ignoradas. Cada turno permite no máximo uma revisão e uma rodada de correção; você pode pular uma revisão em andamento.

| Opção | Padrão | O que faz |
| --- | --- | --- |
| <BzWenben jian="featureOptions.crossCheck.enable" /> | Desativado | <BzWenben jian="featureOptions.crossCheck.enableDesc" /> |
| <BzWenben jian="models.crossCheckModel.title" /> | <BzWenben jian="models.crossCheckModel.followChat" /> | <BzWenben jian="models.crossCheckModel.desc" /> |

### Myth

Nos turnos do Myth dá para configurar etapas como a verificação de reuso, a revisão e os documentos de reuso; o modelo e <BzWenben jian="featureOptions.myth.decisionMode" /> também ficam neste cartão. Cada item está explicado em [Modo Myth](./myth-mode). O modo Myth normalmente exige um plano pago; vale o que o programa mostrar.

### Otimizar o prompt

<BzWenben jian="featureOptions.promptOptimize.desc" /> O cartão tem apenas a linha de modelo: <BzWenben jian="models.promptOptimizeModel.title" />.

### Assistente de seleção

Quando você destaca texto em uma resposta do chat, aparece uma pequena barra com Citar e Copiar. O assistente de seleção acrescenta Traduzir e Pesquisar a ela.

| Opção | Padrão | O que faz |
| --- | --- | --- |
| <BzWenben jian="featureOptions.selectionAssist.pill" /> | Ativado | <BzWenben jian="featureOptions.selectionAssist.pillDesc" /> |
| <BzWenben jian="featureOptions.selectionAssist.pillPlacement" /> | <BzWenben jian="featureOptions.selectionAssist.pillBelow" /> | <BzWenben jian="featureOptions.selectionAssist.pillBelow" /> ou <BzWenben jian="featureOptions.selectionAssist.pillAbove" /> da seleção. <BzWenben jian="featureOptions.selectionAssist.pillPlacementDesc" /> |
| <BzWenben jian="featureOptions.selectionAssist.translate" /> | Ativado | <BzWenben jian="featureOptions.selectionAssist.translateDesc" /> |
| <BzWenben jian="featureOptions.selectionAssist.reasoningTranslate" /> | Ativado | <BzWenben jian="featureOptions.selectionAssist.reasoningTranslateDesc" /> |
| <BzWenben jian="featureOptions.selectionAssist.search" /> | Ativado | <BzWenben jian="featureOptions.selectionAssist.searchDesc" /> |
| <BzWenben jian="models.selectionAssistModel.title" /> | <BzWenben jian="models.selectionAssistModel.followChat" /> | O modelo que faz a tradução. |

## Execução

<BzWenben jian="featureOptions.toolPermissions.desc" /> Quando um interruptor está desligado, o agente para antes desse tipo de ação e espera você aprová-la ou rejeitá-la no chat. Ferramentas que apenas leem, como ler arquivos, pesquisar no código ou a busca na web, nunca esperam aprovação.

<BzJietu ming="ui-features-execution" />

| Interruptor | Padrão | Abrange |
| --- | --- | --- |
| <BzWenben jian="featureOptions.toolPermissions.edits" /> | Ativado | Editar, gravar, renomear e excluir arquivos e pastas, incluindo scripts de ferramentas em lote que gravam arquivos |
| <BzWenben jian="featureOptions.toolPermissions.terminal" /> | Ativado | Comandos do terminal e seus scripts temporários de shell; lotes de ferramentas somente de leitura não usam essa aprovação |
| <BzWenben jian="featureOptions.toolPermissions.database" /> | Ativado | Executar instruções e criar conexões ou bancos de dados com as ferramentas de banco de dados do Breezell |
| <BzWenben jian="featureOptions.toolPermissions.media" /> | Desativado | Gerar imagens |
| <BzWenben jian="featureOptions.toolPermissions.desktop" /> | Ativado | Cliques, digitação, teclas, arrastar e abrir aplicativos com Computer Use; ferramentas apenas de observação ficam de fora. Veja [Controle do computador](./computer-control) |
| <BzWenben jian="featureOptions.toolPermissions.externalBrowser" /> | Ativado | Digitar, pressionar teclas, mudar de site e afins nas abas do navegador externo que você compartilhou com o Agent |
| <BzWenben jian="featureOptions.toolPermissions.mcpTools" /> | Ativado | Ferramentas dos servidores MCP que você adicionou |
| <BzWenben jian="featureOptions.toolPermissions.teams" /> | Desativado | <BzWenben jian="featureOptions.toolPermissions.teamsDesc" /> no modo Teams |

::: warning Aprovar terminal automaticamente
Esse interruptor vem ativado por padrão. Com <BzWenben jian="featureOptions.toolPermissions.terminal" /> ligado, o agente executa qualquer comando que decidir, como instalações, builds ou exclusão de arquivos, sem perguntar. Ative-o apenas em projetos em que isso seja seguro, por exemplo com um estado limpo do Git ao qual você possa voltar.
:::

Mesmo com <BzWenben jian="featureOptions.toolPermissions.edits" /> ligado, as edições continuam aparecendo como alterações que você pode revisar, a menos que você também ative <BzWenben jian="featureOptions.codeBehavior.autoAcceptChanges" /> abaixo.

### Comandos sempre permitidos neste projeto

A lista começa vazia e pertence ao projeto atual. Com a aprovação automática do terminal desligada, escolha 「Always allow」 no cartão de confirmação para adicionar um comando. Os comandos correspondentes passam a executar sem perguntar; os que podem apagar uma pasta inteira ainda precisam de confirmação. Remova uma entrada aqui para revogar a permissão. Uma janela sem projeto mostra as listas de todos os projetos.

| Opção | Padrão | O que faz |
| --- | --- | --- |
| <BzWenben jian="featureOptions.toolPermissions.allowedCommands" /> | Lista vazia | <BzWenben jian="featureOptions.toolPermissions.allowedCommandsDesc" /> |

### Subagentes

<BzWenben jian="featureOptions.subagents.desc" />

| Opção | Padrão | O que faz |
| --- | --- | --- |
| <BzWenben jian="featureOptions.subagents.stopWithLead" /> | Desativado | <BzWenben jian="featureOptions.subagents.stopWithLeadDesc" /> |
| <BzWenben jian="featureOptions.subagents.maxRunning" /> | 5 | <BzWenben jian="featureOptions.subagents.maxRunningDesc" /> Escolha 5, 10 ou 20, ou digite qualquer número de 1 a 50. |

## Editor

<BzJietu ming="ui-features-editor" />

### Comportamento de Código

| Interruptor | Padrão | O que faz |
| --- | --- | --- |
| <BzWenben jian="featureOptions.codeBehavior.autoFixLint" /> | Ativado | Depois de cada edição, os erros de lint que ela introduziu são enviados de volta à IA junto com o resultado, para que ela os corrija no mesmo turno. |
| <BzWenben jian="featureOptions.codeBehavior.autoAcceptChanges" /> | Desativado | As edições da IA são mantidas na hora, sem a etapa de aceitar / rejeitar no editor. |
| <BzWenben jian="featureOptions.codeBehavior.autoOpenFile" /> | Desativado | Abre cada arquivo no editor quando a IA o edita. |
| <BzWenben jian="featureOptions.codeBehavior.markdownPreviewByDefault" /> | Ativado | <BzWenben jian="featureOptions.codeBehavior.markdownPreviewByDefaultDesc" /> |
| <BzWenben jian="featureOptions.codeBehavior.browserDisplay" /> | <BzWenben jian="featureOptions.codeBehavior.browserAuto" /> | Como a página é mostrada quando o Agent navega na web; veja a tabela abaixo. |
| <BzWenben jian="featureOptions.codeBehavior.expandEditOnComplete" /> | Desativado | <BzWenben jian="featureOptions.codeBehavior.expandEditOnCompleteDesc" /> |
| <BzWenben jian="featureOptions.codeBehavior.pathCardEveryPath" /> | Desativado | <BzWenben jian="featureOptions.codeBehavior.pathCardEveryPathDesc" /> |
| <BzWenben jian="featureOptions.codeBehavior.showInlineSuggestions" /> | Ativado | Quando você seleciona código no editor, pequenos botões aparecem ao lado dele para adicionar o código ao chat ou editá-lo. |

| <BzWenben jian="featureOptions.codeBehavior.browserDisplay" /> | Efeito |
| --- | --- |
| <BzWenben jian="featureOptions.codeBehavior.browserAuto" /> | Mostra uma prévia só quando é preciso, ou deixa você assumir. |
| <BzWenben jian="featureOptions.codeBehavior.browserBackground" /> | A página fica em segundo plano; você pode abri-la a partir da conversa. |
| <BzWenben jian="featureOptions.codeBehavior.browserFollow" /> | Mostra automaticamente uma aba dedicada do Agent. |

### Notificações

| Opção | Padrão | O que faz |
| --- | --- | --- |
| <BzWenben jian="featureOptions.notifications.systemNotifications" /> | Ativado | <BzWenben jian="featureOptions.notifications.systemNotificationsDesc" /> |
| <BzWenben jian="featureOptions.notifications.sound" /> | <BzWenben jian="featureOptions.notifications.sound.glass" /> | <BzWenben jian="featureOptions.notifications.soundDesc" /> |
| <BzWenben jian="featureOptions.notifications.soundBackground" /> | Desativado | <BzWenben jian="featureOptions.notifications.soundBackgroundDesc" /> |
| <BzWenben jian="featureOptions.notifications.soundForeground" /> | Desativado | <BzWenben jian="featureOptions.notifications.soundForegroundDesc" /> |
| <BzWenben jian="featureOptions.notifications.errorSound" /> | <BzWenben jian="featureOptions.notifications.errorSound.disconnect" /> | <BzWenben jian="featureOptions.notifications.errorSoundDesc" /> |
| <BzWenben jian="featureOptions.notifications.errorSoundBackground" /> | Desativado | <BzWenben jian="featureOptions.notifications.errorSoundBackgroundDesc" /> |
| <BzWenben jian="featureOptions.notifications.errorSoundForeground" /> | Desativado | <BzWenben jian="featureOptions.notifications.errorSoundForegroundDesc" /> |

Ao escolher um som, ele toca uma vez; o mesmo acontece quando você ativa um dos interruptores de som. Nenhum som toca até você ativar pelo menos um dos interruptores de segundo plano ou de chat atual.

## Inteligência

<BzJietu ming="ui-features-intelligence" />

### Gerenciamento de Contexto

| Opção | Padrão | O que faz |
| --- | --- | --- |
| <BzWenben jian="featureOptions.contextManagement.autoPlanExecution" /> | Desativado | <BzWenben jian="featureOptions.contextManagement.autoPlanExecutionDesc" /> |
| <BzWenben jian="featureOptions.contextManagement.planSwitchPref" /> | <BzWenben jian="planSwitch.alwaysAsk" /> | <BzWenben jian="featureOptions.contextManagement.planSwitchPrefDesc" /> |
| <BzWenben jian="featureOptions.nativeWebSearch.title" /> | <BzWenben jian="featureOptions.nativeWebSearch.auto" /> | Permite que o modelo use a busca na web integrada do provedor dele. Veja abaixo. |

Em modelos de texto compatíveis, essa opção controla se o Breezell adiciona a busca integrada do provedor à solicitação. A disponibilidade do modo de reserva é verificada antes do envio; uma falha de busca não inicia automaticamente uma segunda busca pelo provedor.

| Escolha | O que acontece |
| --- | --- |
| <BzWenben jian="featureOptions.nativeWebSearch.auto" /> | Adiciona a busca do provedor somente quando as ferramentas web do Breezell estão indisponíveis antes do envio, por exemplo sem login. |
| <BzWenben jian="featureOptions.nativeWebSearch.always" /> | Adiciona a busca compatível do provedor a cada solicitação, junto das ferramentas do Breezell. |
| <BzWenben jian="featureOptions.nativeWebSearch.off" /> | Não adiciona a busca nativa controlada pelo Breezell. Isso não desliga a busca própria do Perplexity. |

Há modelos compatíveis da Anthropic, OpenAI (incluindo Codex), Gemini com chave de API, xAI, Perplexity, OpenRouter (incluindo login por conta), Qwen e Zhipu. Ficam de fora xAI code-fast, Qwen com open no nome e modelos de geração de mídia. Conexões Qwen no formato Anthropic também não recebem busca nativa.

### Painéis de modo

| Interruptor | Padrão | O que faz |
| --- | --- | --- |
| <BzWenben jian="featureOptions.entanglement.enable" /> | Ativado | <BzWenben jian="featureOptions.entanglement.enableDesc" /> Veja [Modo Entanglement](./entanglement-mode-overview). |

Os interruptores das skills não ficam nesta página; ative ou desative cada uma no painel Skills do chat. Veja [Usar skills em um chat](./prompt-settings#use-skills-in-a-chat).

## Sistema

<BzJietu ming="ui-features-system" />

### Acesso a Arquivos Externos

| Interruptor | Padrão | O que faz |
| --- | --- | --- |
| <BzWenben jian="featureOptions.externalFileAccess.allowRead" /> | Ativado | As ferramentas podem ler arquivos fora do espaço de trabalho aberto, por exemplo o código-fonte de uma biblioteca ou um arquivo de configuração na sua pasta pessoal. |
| <BzWenben jian="featureOptions.externalFileAccess.allowWrite" /> | Ativado | As ferramentas podem alterar arquivos fora do espaço de trabalho aberto. Desative isto se o agente só deve mexer no projeto. |

### Velocidade de rede do terminal

| Interruptor | Padrão | O que faz |
| --- | --- | --- |
| <BzWenben jian="featureOptions.netActivity.enable" /> | Ativado | <BzWenben jian="featureOptions.netActivity.enableDesc" /> |
| <BzWenben jian="featureOptions.netActivity.precise" /> | Desativado | Somente no Windows, com a velocidade de rede do terminal ativada. <BzWenben jian="featureOptions.netActivity.preciseDesc" /> |

## Plugins

Só aparece quando um plugin ativo oferece configurações de recursos. Os cartões podem incluir interruptores, seletores, controles deslizantes, texto ou cores. O plugin define os nomes, opções e padrões; não existe um padrão único do Breezell para eles.

## Resumo

- Box ▸ <BzWenben jian="box.title" /> ▸ <BzWenben jian="tab.featureOptions" />: A maioria das configurações integradas é salva na hora; as exceções estão indicadas acima.
- <BzWenben jian="featureOptions.group.models" />: Os recursos secundários seguem o modelo do chat por padrão. Os subagentes têm seu próprio interruptor de seleção automática.
- <BzWenben jian="featureOptions.group.execution" />: O que o agente pode fazer sem perguntar. A aprovação automática do terminal vem ligada por padrão; desligue para revisar cada comando.
- <BzWenben jian="featureOptions.group.editor" />, <BzWenben jian="featureOptions.group.intelligence" />, <BzWenben jian="featureOptions.group.system" />: correções de lint, notificações, cartões de plano, busca na web e acesso a arquivos fora do espaço de trabalho.
