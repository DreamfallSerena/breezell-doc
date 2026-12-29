---
title: Modo Entanglement
description: Como o modo Entanglement do Breezell investiga problemas difíceis acompanhando hipóteses e evidências, como ler o painel causal e como ele decide que o problema foi resolvido.
---

# Modo Entanglement

**Entanglement** é um <BzWenben jian="chatMode.breezellOriginalMode" />: <BzWenben jian="chatMode.entanglementDetail" />. Ele faz tudo o que o Agent faz — ler, editar, executar comandos — e acrescenta um raciocínio causal explícito e estruturado. A IA formula hipóteses, usa cada chamada de ferramenta para confirmar ou descartar uma delas e só altera o código quando a causa está apoiada em evidências.

::: tip Sobre as telas desta página
As imagens do Breezell abaixo são capturas de tela da interface real (versão 1.4.777). Elas acompanham o idioma desta página e a aparência clara ou escura deste site. Os rótulos do painel causal também aparecem em inglês no próprio Breezell; a investigação mostrada nele é um exemplo. No Breezell, os detalhes abertos rolam dentro do painel; as imagens os mostram por inteiro.
:::

## Quando usar {#when}

Use o Entanglement quando a causa não é óbvia e uma resposta direta seria um palpite:

- um bug ou uma regressão de causa desconhecida;
- um problema que atravessa vários arquivos, módulos ou sistemas;
- uma decisão entre várias explicações ou designs possíveis;
- trabalhos de desempenho, segurança ou arquitetura em que o resultado precisa ser verificado.

Para edições claras e limitadas, o Agent é mais rápido e usa menos tokens. O Entanglement também usa mais tokens que o Agent para a mesma solicitação.

## Iniciar uma investigação {#start}

1. Escolha **Entanglement** no menu de modos, abaixo da caixa de entrada. Se ele mostrar um cadeado, veja [Modos bloqueados](./mode-selection#locked).
2. Descreva o sintoma, o que você esperava e as restrições que houver (arquivos que não devem ser alterados, testes que precisam passar).
3. Envie. O painel causal aparece acima da conversa e acompanha a investigação.

<BzJietu ming="ui-causal" />

Na resposta, uma linha **Tracing Causal Pathways** marca cada atualização da investigação; clique nela para ler o raciocínio por trás dela. Quando a investigação termina, a linha passa a mostrar **Causal Trace Complete**.

## Ler o painel causal {#panel}

A linha superior do painel mostra em que ponto a investigação está:

<BzJietu ming="ui-causal-steps" />

| Parte | Significado |
| --- | --- |
| **Locate → Verify → Fix** | As etapas: encontrar a causa, comprová-la e então alterar o código. Uma marca de seleção indica uma etapa concluída, e o ponto pulsante, a etapa atual. Se as evidências derrubarem a explicação atual, a primeira etapa fica âmbar e passa a mostrar **Relocate**. |
| Status | **Investigating** enquanto a causa está em aberto; **Modified · unverified** depois de uma alteração que ainda não foi conferida; **Verified** depois de uma verificação bem-sucedida; **Resolved** quando o trabalho está concluído. |
| **Confidence** | Low, Medium ou High, exibido como um medidor de sinal. O nível se baseia nas evidências coletadas até o momento. |

A linha de baixo percorre o estado atual, trocando a cada poucos segundos: a avaliação atual, a hipótese em teste, a descoberta mais recente. Passe o mouse sobre ela para pausá-la.

### Detalhes {#details}

Clique na seta à direita para abrir os detalhes:

<BzJietu ming="ui-causal-open" />

| Seção | Conteúdo |
| --- | --- |
| Completion contract | Qual é a tarefa (**Target**) e quando ela conta como concluída (**Done**). Mostra também quantos dos arquivos alterados já foram verificados (**Coverage**). |
| Root cause | A explicação atual, com o **Mechanism** (como a causa leva ao sintoma) e um **Counterfactual** (o que aconteceria sem ela). |
| Hypotheses | Cada hipótese com o seu id e o seu status — testing, confirmed ou rejected. Uma hipótese em testing tem um critério **Kill**: a observação que a descartaria. As rejeitadas guardam a **Lesson** aprendida e ficam listadas em **Resolved**. |
| Evidence | As descobertas mais recentes por turno (t2, t3…), com o peso de cada uma: seta dupla para cima para uma observação direta, seta para cima para um apoio, uma onda para um raciocínio não verificado, setas para baixo para o que vai contra. O selo indica a ferramenta que gerou a descoberta. |
| Open prediction | O que a IA espera ver se a explicação dela estiver certa, aguardando verificação. |
| Fix | A alteração e como ela será verificada (**Verify**). |
| Causal graph | A cadeia que vai da causa até o sintoma. |

Quando a correção está aplicada e verificada, o painel mostra isso:

<BzJietu ming="ui-causal-resolved" />

Para ocultar o painel, desative <BzWenben jian="featureOptions.entanglement.enable" /> em Box ▸ <BzWenben jian="box.title" /> ▸ <BzWenben jian="tab.featureOptions" />. A investigação em si não é afetada.

## Quando conta como resolvido {#strict}

O modelo avalia, conforme a situação, o que pode provar que o problema foi resolvido, por exemplo um diagnóstico, um teste ou a sua confirmação. Por isso:

- O resultado é mais confiável quando você dá a ele um comando ou os passos que reproduzem o problema.
- Para sintomas que só você pode confirmar com os próprios olhos (a tela, a sensação de uso), teste de verdade e conte a ele o resultado.
- Dizer "continua quebrado" não desfaz em silêncio a última alteração; o modelo decide se vai mantê-la, ajustá-la ou desfazê-la.
- Quando você só pede uma explicação ou uma confirmação, não é preciso fazer antes um rastreamento causal.

::: info A antiga verificação estrita
Desde a 1.4.53, a aba Experimental não tem mais a verificação estrita do modo Entanglement, o modelo do modo estrito nem o modo humano no circuito. As conversas que os usavam continuam normalmente; você não precisa fazer nada.
:::

### Conferir com você no meio do trabalho {#human-in-the-loop}

A IA pode fazer perguntas a você durante a tarefa, por exemplo para confirmar um passo antes de continuar. Basta responder no painel de perguntas; as respostas ficam na conversa.

## Dicas {#tips}

- Descreva o sintoma com precisão: o que você fez, o que viu, o que esperava. Um comando que reproduz o problema é o melhor ponto de partida.
- Deixe a IA terminar a etapa Verify antes de pedir a correção; uma causa confirmada leva a uma alteração menor e mais segura.
- Confira as conclusões do painel e a verificação antes de confiar em uma alteração importante. O painel apoia a sua decisão, mas não substitui a sua revisão.
- Para um problema novo e sem relação com o anterior, comece uma nova conversa, para que a investigação antiga não se misture com a nova.

Veja também: [Seleção de modo](./mode-selection#entanglement) para comparar o Entanglement com os outros modos.
