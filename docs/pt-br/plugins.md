---
title: Plugins
description: Instale plugins do mercado do Breezell ou crie um com a API do Breezell.
---

# Plugins

Um plugin do Breezell é uma extensão do VS Code que também traz `vscode.breezell`, então consegue trabalhar com o próprio Breezell: o chat, o Agent, o seletor de modelos e as telas do editor. Os plugins só rodam enquanto você está conectado ao Breezell; ao sair, eles são desativados.

## Instalar e gerenciar

Abra **Box ▸ Plugins**. O mercado lista todos os plugins publicados: pesquise, filtre por categoria, alterne entre código aberto e fechado e navegue página a página. Cada cartão tem Instalar, Abrir, um interruptor de ativação e Desinstalar.

- **Instalados** mostra uma linha por plugin, com status, versão, origem, licença, id e cartões para suas janelas, o que ele adiciona e suas permissões.
- **Desenvolver** cria um plugin a partir de um modelo e lista os passos do código até o mercado.
- **Instalar .vsix local** instala um pacote que você mesmo gerou; um pacote cuja soma de verificação não confere com a publicada não é instalado.

- **Atualizar**: em **Instalados**, você atualiza para a versão nova. Um plugin pode indicar a versão do Breezell de que precisa; quando precisa de uma mais nova, ele não é baixado nem instalado, e o aviso de atualização pede que você atualize o Breezell primeiro.
- **Ícones**: a página de plugins mostra o ícone próprio de cada plugin instalado.
Um plugin que adiciona um painel ou uma janela também aparece em Plugins na barra lateral do Box.

## Tipos de plugins
## Breezell Office {#office}

O Breezell Office é um plugin do mercado que permite abrir e editar arquivos de escritório dentro do Breezell. Requer o Breezell 1.4.775 ou mais recente.

1. Abra **Box ▸ Plugins** e pesquise **Breezell Office** no mercado.
2. Clique em “Instalar”.
3. Abra um arquivo no Breezell para vê-lo e editá-lo direto.

| Tipo | Arquivos |
|---|---|
| Planilhas | xlsx, xlsm, xltx, xltm, csv, tsv, além de xls, xlsb, ods, et |
| Documentos | docx, docm, dotx, dotm, além de doc, rtf, odt, wps |
| Apresentações | pptx, pptm, ppsx, potx, além de ppt, pps, dps |
| PDF | pdf (ler, pesquisar, anotar, assinar, preencher formulários, alterar textos e imagens e mais) |
| Imagens | png, jpg, gif, webp, bmp, avif, ico, tif, svg |

Arquivos em formatos antigos ou em outros formatos são salvos como um novo xlsx, docx, pptx ou png, e o original fica como está. Para criar um arquivo, execute **Nova pasta de trabalho**, **Novo documento do Word** ou **Nova apresentação** na paleta de comandos.

### Perguntar e pedir alterações ao Agent

- Selecione um conteúdo e clique em **Perguntar no chat** (`Ctrl+L`, no Mac `Cmd+L`): o arquivo ou o trecho selecionado vai para a caixa de entrada.
- O Agent pode ler, criar e alterar esses arquivos. Um arquivo aberto mostra as mudanças na hora, destacadas, e você pode desfazê-las em um passo. Na primeira vez que o Agent usa essas ferramentas, ele pergunta antes.

### Abrir direto pelo computador

1. Primeiro, abra um arquivo desse tipo no Breezell.
2. Abra o menu dele (ícone de três linhas), escolha **Abrir estes arquivos pelo sistema…** e marque os tipos de arquivo.
3. A partir daí, um clique duplo em um arquivo desse tipo o abre em uma pequena janela própria, sem precisar abrir o Breezell antes.

Você pode cancelar isso a qualquer momento no mesmo lugar. Para alguns tipos (por exemplo, fotos), o Windows pergunta mais uma vez: escolha Breezell Office e clique em **Sempre**.

### Pontos de atenção

- Salvar altera só as partes que você editou; as macros são mantidas no arquivo, mas não são executadas. Quando algum conteúdo não pode ser preservado, o arquivo não é salvo, e o motivo é informado.
- Tabelas dinâmicas são mantidas, mas não são atualizadas; o SmartArt das apresentações pode ser visto, mas não alterado; o texto alterado em um PDF não passa automaticamente para a linha seguinte, e conteúdo digitalizado não pode ser alterado nem pesquisado.
- Imagens HEIC e arquivos RAW de câmera não são compatíveis.

## Agent Bridge {#agent-bridge}

O Agent Bridge é um plugin do mercado que permite usar no Breezell agentes de outras empresas, como o Claude Code e o Antigravity CLI.

- Depois de instalado e conectado, os modelos deles aparecem nos menus de modelos.
- Eles podem usar as ferramentas do Breezell (por exemplo, executar scripts e o navegador integrado), e as alterações passam pela revisão como as edições do próprio Breezell.
- Eles podem abrir subagentes do Breezell diretamente, e você decide qual modelo usar (requer o Agent Bridge 1.2.14 ou mais recente).
- Nas páginas do Claude Code e do Antigravity CLI, você pode ativar **Keep running between messages** (manter em execução entre mensagens): a resposta seguinte começa mais rápido, mas gasta mais memória; vem desativado por padrão.


| Tipo | O que é | Exemplo |
|---|---|---|
| Pack | Sem código: skills, regras para a IA, servidores MCP e temas declarados no `package.json` | Starter Pack |
| Panel | Um painel dentro do Breezell com a própria página, acompanhando a conversa | Focus Player |
| AI | Comandos que usam o seu modelo de chat | Doc Writer |
| Window | Uma janela própria, que também pode abrir sem o editor | Focus Timer |
| Conversation | Lê conversas, envia mensagens, aprova chamadas de ferramentas e inicia, envia mensagens a e fecha subagentes | Chat Mirror |
| Screens | Botões, páginas, partes substituídas, blocos de código e modos nas próprias telas do Breezell | Desk Pet |
| Companion | Um mascote sobre a caixa de entrada que acompanha o que a IA faz | Desk Pet |
| Long-running | Mantém uma conversa até algo terminar, com limites e página própria | Persistent (antes “Goal”) |

Os tipos se combinam: um plugin pode trazer skills, um painel, comandos de IA e uma janela. Para um plugin grande, com página de configurações, dados baixados de uma release do GitHub e uma parte instalada no sistema, veja o Breezell IME.

## Criar um plugin

No Breezell, abra **Box ▸ Plugins ▸ Desenvolver**, informe um id e um nome, escolha um modelo (Pack, Panel, AI command, Window ou Minimal) e se é de código aberto ou fechado, depois selecione uma pasta e abra-a em uma nova janela. Pressione **F5** para executar.

Pela linha de comando (Node.js 18 ou posterior):

```bash
curl -O https://raw.githubusercontent.com/BreezellCode/BreezellCode/main/plugins/devkit/breezell-plugin.mjs
node breezell-plugin.mjs init my-plugin --id my-name.my-plugin --display-name "My Plugin" --template webview
cd my-plugin
npm install
```

| Comando | O que faz |
|---|---|
| `npm run build` / `npm run watch` | Empacota `src/extension.ts` em `dist/extension.js` com esbuild |
| `npm run typecheck` | Verificação de tipos do TypeScript |
| `npm run validate` | Verifica o `package.json` |
| `npm run package:open` | Empacota como código aberto: o código-fonte e os source maps vão no pacote |
| `npm run package:closed` | Empacota como código fechado: apenas código minificado, sem código-fonte nem source maps |
| `npm run submit -- --market` | Adiciona o pacote ao mercado |

## O que um plugin pode fazer

Um plugin declara no `package.json` as permissões de que precisa; tudo o que não declarar é recusado. Permissões do dia a dia, como saber quando um turno começa ou termina, são concedidas por padrão. As mais delicadas, como usar o seu modelo de chat, ler conversas, enviar mensagens, aprovar chamadas de ferramentas, ler o seu código ou a caixa de entrada, alterar uma mensagem antes de enviá-la ou ler as suas chaves de API personalizadas, são pedidas na primeira vez que o plugin as usa, e a resposta é lembrada.

Os plugins não alcançam a sua conta, plano, cota, cobrança, configurações de API personalizadas, diálogos de permissão, aprovações de ferramentas nem as telas de gerenciamento de plugins. O que precisar de você aparece acima da janela do plugin, e um botão que ele adiciona ao Breezell é marcado como "Do plugin: nome". Um plugin pode mostrar uma barra de status acima da caixa de chat (por exemplo, o progresso do Persistent), e as mensagens que um plugin envia automaticamente indicam quem as enviou.

### Subagentes

A partir das versões do Breezell posteriores à 1.4.56, um plugin também pode trabalhar com subagentes: conversas próprias que uma conversa no modo Agent ou Emaranhamento inicia, que mantêm o modo dessa conversa e se reportam a ela. Com `chat.read`, um plugin lista os subagentes de uma conversa e vê quais conversas são subagentes e o que cada um está fazendo; com `chat.send`, inicia um com uma tarefa, envia mensagens a ele e o fecha. O que um plugin envia dessa forma aparece como do plugin, nunca como seu nem do agente principal, e o agente principal é avisado quando um plugin inicia ou fecha um de seus subagentes. Veja [Subagents](https://github.com/BreezellCode/BreezellCode/blob/main/plugins/docs/chat.md#subagents-chatread-chatsend) no guia para desenvolvedores.

## Publicar

Faça um fork do [repositório BreezellCode](https://github.com/BreezellCode/BreezellCode), empacote o plugin (`npm run package:open` ou `npm run package:closed`), execute `npm run submit -- --market` e abra um pull request. A verificação do mercado roda e um mantenedor revisa. Plugins de código fechado levam apenas código minificado.

## Guia completo para desenvolvedores

O guia completo — `package.json`, cada permissão, cada chamada da API, erros, limites, o chat, modelos e provedores, o Agent, as telas do Breezell, janelas, reinício, traduções, segurança, publicação e receitas — fica no repositório:

- [Visão geral dos plugins](https://github.com/BreezellCode/BreezellCode/blob/main/plugins/README.md)
- [Primeiros passos](https://github.com/BreezellCode/BreezellCode/blob/main/plugins/docs/getting-started.md)
- [Referência da API](https://github.com/BreezellCode/BreezellCode/blob/main/plugins/docs/api.md)
- [Permissões](https://github.com/BreezellCode/BreezellCode/blob/main/plugins/docs/permissions.md)
- [Chat e subagentes](https://github.com/BreezellCode/BreezellCode/blob/main/plugins/docs/chat.md)
- [Publicação](https://github.com/BreezellCode/BreezellCode/blob/main/plugins/docs/publishing.md)

Todo plugin criado a partir de um modelo também traz uma skill de IA em `.agents/skills/breezell-plugin/`, com essas páginas como referências, para que um assistente siga o mesmo guia.
