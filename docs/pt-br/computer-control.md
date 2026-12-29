---
title: Controle de tela e voz
description: Deixe a IA do Breezell ver a tela deste computador e operar programas com o mouse e o teclado, escreva falando e ouça as respostas. Inclui como ativar, as permissões do sistema, como assumir o controle e parar, e os limites.
---

# Controle de tela e voz

O **Computer Use** permite que o Agent veja a tela deste computador e opere outros aplicativos com o mouse e o teclado. É um recurso experimental, que você precisa ativar. Ele não mexe no celular; para a IA operar a tela do celular, veja [Deixar a IA operar a tela do celular](./phone-guide#screen-control).

## Ativar {#enable}

1. Abra o Box e entre em <BzWenben jian="experimental.title" />.
2. Ligue o interruptor do cartão Computer Use (o título do cartão indica o seu sistema).
3. Na conversa, use o modo Agent, Entanglement ou Myth e diga o que fazer.

Opções do cartão:

| Opção | O que faz |
| --- | --- |
| <BzWenben jian="experimental.computerUse.frame" /> | Acende uma moldura laranja na borda da tela durante a operação. Ela não bloqueia cliques e não aparece nas capturas de tela da IA. |
| <BzWenben jian="experimental.computerUse.yield" /> | Quanto tempo, no máximo, a IA espera enquanto você usa o mouse; veja [Assumir o controle e parar](#take-over). |
| <BzWenben jian="experimental.computerUse.nativeTool" /> | Faz os modelos Claude usarem a ferramenta de uso do computador que a Anthropic treinou para eles; cada solicitação gasta alguns tokens a mais. |
| <BzWenben jian="experimental.computerUse.live" /> | Uma forma mais rápida de controle; veja [Controle de tela em tempo real](#live). |

## Permissões do sistema {#permissions}

| Sistema | O que é preciso fazer |
| --- | --- |
| Windows | O cartão não pede nenhuma permissão adicional do sistema. |
| macOS | <BzWenben jian="experimental.computerUse.macPermissions" /> |
| Linux | <BzWenben jian="experimental.computerUse.linuxPermissions" /> |

## Confirmação antes de agir {#approval}

- As ações na área de trabalho são aprovadas automaticamente por padrão. Se quiser ser consultado antes, desligue em Box ▸ Opções de Recursos ▸ <BzWenben jian="featureOptions.toolPermissions.title" />.
- Quando uma operação de exclusão é detectada, você é consultado.
- Digite as senhas pessoalmente.

::: warning Pense bem antes de ativar
A IA opera a sua área de trabalho e os seus programas de verdade. Salve antes o trabalho importante e fique de olho no que ela está fazendo.
:::

## Controle de tela em tempo real {#live}

Com <BzWenben jian="experimental.computerUse.live" /> ativado, a IA pode fazer várias ações de uma vez e acompanhar em tempo real telas que se movem o tempo todo, como jogos. Ela só olha a imagem da tela e só usa mouse e teclado comuns, por isso serve para qualquer software. Quando ativado, substitui o método passo a passo, e a ferramenta de uso do computador do Claude deixa de ser usada.

Durante o controle em tempo real há um painel na tela, no qual você pode:

- Ver o passo que ela está executando.
- Digitar instruções em <BzWenben jian="desktopPanel.input" /> e clicar em <BzWenben jian="desktopPanel.send" />.
- Clicar em <BzWenben jian="desktopPanel.talk" /> para dar instruções por voz; você pode continuar falando enquanto ela opera.
- Responder às perguntas dela ou clicar em <BzWenben jian="desktopPanel.open" /> para voltar à conversa.
- <BzWenben jian="desktopPanel.fold" /> ou <BzWenben jian="desktopPanel.close" /> o painel.

## Assumir o controle e parar {#take-over}

Você pode usar o mouse e o teclado a qualquer momento. A IA primeiro espera e, quando você termina, continua sozinha. Se você continuar usando por mais tempo que o definido, a área de trabalho fica totalmente com você, e a IA só continua quando você a devolver.

- O tempo de espera padrão é de 10 segundos; é possível escolher 5, 10 ou 30 segundos, até o máximo de 120. Com 0, qualquer toque entrega o controle a você.
- Para assumir por iniciativa própria, clique em <BzWenben jian="chat.control.take" /> na tela ou na conversa (na tela aparece **Assumir controle**).
- Ao terminar, clique em <BzWenben jian="chat.control.return" /> (na tela aparece **Devolver ao Breezell**). Ela confere as janelas de novo e mantém as alterações que você fez.
- Para encerrar de vez, clique em <BzWenben jian="chat.control.stop" /> (na tela aparece **Parar**).

## Anti-cheat de jogos {#anti-cheat}

No Windows, quando é detectado um jogo com anti-cheat em execução, o Breezell não envia nenhum clique nem tecla e explica o motivo na resposta. O anti-cheat pode descartar entradas simuladas, e entradas enviadas por outros programas também podem afetar a sua conta do jogo. Feche o jogo e tente de novo. O Breezell não tenta contorná-lo.

## Voz {#voice}

### Escrever mensagens falando {#dictation}

1. Em Box ▸ <BzWenben jian="experimental.title" />, ative <BzWenben jian="experimental.voiceInput.title" />.
2. Clique no microfone da caixa de entrada e comece a falar; o texto é digitado na caixa.
3. Para enviar assim que você fizer uma pausa, ative <BzWenben jian="experimental.voiceInput.autoSend" />. Se você tiver alterado o texto à mão, o envio continua sendo seu.

O áudio é reconhecido apenas neste computador, a menos que você escolha um serviço online. Na primeira vez que você fala, o modelo de voz é baixado automaticamente.

| Configuração | Descrição |
| --- | --- |
| <BzWenben jian="experimental.computerUse.voiceEngine" /> | <BzWenben jian="experimental.computerUse.voiceEngine.fast" /> mostra o texto enquanto você fala e reconhece mandarim, cantonês, inglês, japonês e coreano; <BzWenben jian="experimental.computerUse.voiceEngine.wide" /> reconhece 30 idiomas e é um pouco mais lento; <BzWenben jian="experimental.computerUse.voiceEngine.auto" /> escolhe conforme o seu idioma. Também dá para usar <BzWenben jian="experimental.computerUse.voiceEngine.online" />. |
| <BzWenben jian="experimental.computerUse.voiceLanguage" /> | Se você fala um único idioma, selecione-o; o reconhecimento fica mais preciso. |
| <BzWenben jian="voice.source" /> | Microfone, áudio do sistema ou os dois. No Windows, o áudio do sistema inclui o som de todos os programas; com o reconhecimento online, o áudio é enviado a esse serviço. |
| <BzWenben jian="experimental.computerUse.voiceShortcut" /> | O padrão é `Ctrl+Alt+M` (`Control+Option+M` no macOS) e pode ser alterado. |

Se o Windows avisar que falta um componente, instale o Microsoft Visual C++ Redistributable (x64) e clique de novo no microfone. Quando o microfone não puder ser usado, permita o acesso nas configurações de privacidade do sistema.

### Falar com a IA e ouvir as respostas {#replies}

Com o controle de tela em tempo real ativado, pressionar o atalho em qualquer software ou em um jogo em tela cheia fala diretamente com a IA. Com <BzWenben jian="experimental.computerUse.voiceReplies" /> ativado, quando você fala com o painel da área de trabalho, a voz do sistema lê em voz alta o que a IA escreve; assim que você começa a falar, ela para.
