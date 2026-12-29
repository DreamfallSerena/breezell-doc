---
title: Image Studio
description: "Gere e edite imagens e vídeos com o Breezell: como abrir, como configurar os modelos, como editar imagens e onde os trabalhos ficam salvos."
---

# Image Studio

O Image Studio é uma janela dedicada a imagens e vídeos. Você também pode gerar imagens direto na conversa, sem abri-lo.

## Como abrir {#open}

- Clique no botão **Image Studio** na barra de título.
- Ou execute **Image Studio** na paleta de comandos (`Ctrl+Shift+P`, no Mac `Cmd+Shift+P`).

A janela se divide em **Início** (trabalhos recentes), **Criar**, **Biblioteca** e **Configurações**.

## Configurar os modelos {#models}

Abra **Box ▸ Modelos ▸ <BzWenben jian="box.models.group.image" />**. Os modelos daqui são usados pela conversa, pelo modo de geração de imagens da caixa de entrada e pelo Image Studio.

Origens disponíveis:

| Origem | Descrição |
| --- | --- |
| Breezell | Usa a cota da conta Breezell. |
| Seus próprios provedores | Provedores de API que geram imagens, como OpenAI, Gemini, xAI, OpenRouter ou um gateway compatível com OpenAI. |
| Contas conectadas | Logins de contas que geram imagens. Se um canal marcado com <BzWenben jian="box.imageGen.unverified" /> falhar, use um provedor de API. |

Nesta página você pode adicionar modelos, clicar em <BzWenben jian="box.imageGen.setDefault" /> para definir o modelo padrão, clicar em <BzWenben jian="box.imageGen.try" /> para testar uma imagem e ajustar <BzWenben jian="box.imageGen.params" />.

Nas **Configurações** do Image Studio também é possível conectar as suas próprias APIs de imagem e vídeo (é preciso estar conectado ao Breezell). **O vídeo sempre usa as configurações daqui**.

## Gerar imagens na conversa {#chat}

- **Pedir ao Agent:** descreva direto o que você quer. O cartão mostra qual modelo foi usado, e ali também dá para trocar. Você pode anexar uma imagem de referência e pedir que ele a modifique.
- **Modo de geração de imagens:** clique em <BzWenben jian="imageMode.label" /> na caixa de entrada, e a mensagem vai direto para o modelo de imagem; anexe uma imagem para editá-la ou usá-la como referência.
- Se não quiser confirmar toda vez, ative <BzWenben jian="imageGeneration.autoApprove" />.

## Gerar {#create}

1. Na página **Criar**, escolha **Imagem** ou **Vídeo**.
2. Escolha um modelo no menu de modelos e escreva a imagem que você quer. Você pode arrastar ou colar imagens de referência.
3. Ajuste, conforme a necessidade, proporção, resolução, quantidade etc. O que se pode escolher depende do modelo.
4. Clique em **Gerar** (`Enter`; para quebrar a linha, `Shift+Enter`).

Para comparar modelos, abra **Comparar** e faça de 2 a 4 modelos de imagem desenharem o mesmo prompt.

Se não souber como escrever o prompt, use **Aprimorar** ou use **Descrever** para obter um prompt a partir de uma imagem de referência. Essas duas opções exigem antes um modelo de conversa configurado no Box.

## Editar imagens {#edit}

| Recurso | O que faz |
| --- | --- |
| **Edição de área** | Marque na imagem (ou pinte com o pincel) as partes a mudar; cada uma pode ter o próprio pedido. |
| **Expansão inteligente** | Escolha a proporção alvo e a posição da imagem original e deixe a IA completar o entorno. |
| **Remover fundo** | Tira o fundo com um clique e mantém o contorno original. |
| **Variações** | Gera versões diferentes a partir da mesma imagem. |
| **Comparar antes e depois** | Mostra o resultado da edição lado a lado com a original. |
| **Ajustar e exportar** | Ajusta no próprio computador exposição, cor, corte, rotação e filtros, sem chamar nenhum modelo. |

A edição de área precisa de um modelo que edite imagens. Nos vídeos, você pode capturar o quadro atual e usá-lo como primeiro quadro do próximo vídeo.

## Onde os trabalhos ficam {#library}

- Os trabalhos do Image Studio são salvos neste computador junto com os parâmetros de geração; na **Biblioteca** você pode pesquisar, favoritar, adicionar a coleções e exportar em lote.
- **Configurações ▸ Armazenamento** mostra as pastas de imagens e vídeos, e você pode clicar em **Abrir pasta**.
- Uma imagem da conversa pode ser salva onde você quiser com <BzWenben jian="imageGeneration.download" />, no visualizador.
- Um resultado marcado como **Não salvo na biblioteca** tem só um link, que pode expirar; baixe o quanto antes.

## Pontos de atenção {#notes}

- Cada modelo aceita recursos, tamanhos e quantidades de imagens de referência diferentes; a interface avisa quando imagens de referência não serão usadas.
- Gerar consome a cota ou gera custos na origem usada.
- Você é responsável pelo conteúdo gerado; respeite as leis e os regulamentos aplicáveis.
