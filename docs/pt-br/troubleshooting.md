---
title: Solução de problemas
description: Escolha o download certo do Breezell para macOS, Windows ou Linux e resolva os avisos “Breezell.app está danificado” e “desenvolvedor não identificado” do macOS; veja também como voltar a uma versão anterior e o que fazer com conversas que não abrem, o login do Gemini e problemas de proxy e rede.
---

# Solução de problemas

Esta página reúne soluções para problemas comuns de instalação, inicialização e uso. Novos casos serão adicionados à medida que surgirem.

::: tip Sobre as telas desta página
As imagens da página de download são capturas de tela do breezell.com, que está em inglês. A caixa de diálogo do macOS e a janela do Terminal foram desenhadas para mostrar o que você verá em um Mac.
:::

## Escolher o download certo {#download}

Abra a página de download em [breezell.com/download](https://breezell.com/download). No topo, ela recomenda a versão para o seu computador; mais abaixo, escolha a sua plataforma para ver todas as versões.

<BzJietu ming="web-download" />

| Plataforma | Versão | Indicada para |
| --- | --- | --- |
| macOS | Apple Silicon | Macs com chip M1, M2, M3, M4 ou mais recente |
| macOS | Intel | Macs mais antigos com processador Intel |
| macOS | Universal | Os dois tipos, como versão legada |
| Windows | x64 · System / ARM64 · System | Instala para todos os usuários do computador; exige direitos de administrador |
| Windows | x64 · User / ARM64 · User | Instala só para o seu usuário; não exige direitos de administrador |
| Linux | .deb | Ubuntu, Debian e derivados (x64, ARM64) |
| Linux | .rpm | Fedora, RHEL, CentOS e derivados (x64, ARM64) |

Para ver o chip do seu Mac, abra o menu Apple ▸ **Sobre Este Mac** (About This Mac). Os lançamentos anteriores ficam em **View past versions**, no fim da página de download.

## Instalar o Breezell no macOS {#install-macos}

1. Baixe a versão para o seu Mac na página de download.
2. Abra a imagem baixada e arraste **Breezell.app** para **Aplicativos** (Applications). Aguarde até a cópia terminar.
3. Inicie o Breezell em **Finder ▸ Aplicativos**.

## “Breezell.app está danificado” ou “desenvolvedor não identificado” {#damaged}

O macOS marca os aplicativos baixados fora da App Store com um atributo de quarentena. Em alguns Macs, isso faz com que o macOS se recuse a abrir o Breezell e mostre um aviso como este, mesmo que o aplicativo não esteja danificado:

<BzXiazai ye="jinggao" />

Clique em **Cancelar** (Cancel), não em **Mover para o Lixo** (Move to Trash), e siga os passos abaixo uma única vez. Os mesmos passos aparecem na página de download quando o macOS está selecionado:

<BzJietu ming="web-download-mac" />

### 1. Abrir o Terminal {#open-terminal}

Pressione **Command (⌘) + barra de espaço** para abrir o Spotlight, digite **Terminal** e pressione **Return**. Você também pode encontrá-lo em **Aplicativos ▸ Utilitários ▸ Terminal** (Applications ▸ Utilities ▸ Terminal).

### 2. Remover o atributo de quarentena do Breezell {#remove-quarantine}

Cole este comando e pressione **Return**:

```bash
sudo xattr -rd com.apple.quarantine "/Applications/Breezell.app"
```

O Terminal pede a senha de administrador do Mac. Digite-a e pressione **Return**; os caracteres não aparecem enquanto você digita.

<BzXiazai ye="zhongduan" />

Se nada for exibido, normalmente o comando funcionou. Ele remove o atributo de quarentena apenas do **Breezell.app**; o Gatekeeper e as verificações de segurança dos outros aplicativos continuam como estão.

### 3. Abrir o Breezell novamente {#reopen}

Volte para **Aplicativos** e inicie o Breezell.

::: warning Segurança
Faça isso somente com o Breezell baixado do site oficial. Não remova o atributo de quarentena de aplicativos cuja origem não seja confiável para você.
:::

## “No such file or directory” {#no-such-file}

O comando não encontrou o aplicativo em `/Applications/Breezell.app`. Mova o Breezell para **Aplicativos** e confira se o nome é exatamente **Breezell.app**. Se você o mantém em outro lugar, substitua `/Applications/Breezell.app` no comando pelo caminho real dele.

## Problemas depois de atualizar: voltar a uma versão anterior {#rollback}

1. Abra <BzWenben jian="box.updates.title" />, na parte de baixo da barra lateral do Box.
2. Clique em <BzWenben jian="perf.version.check" />.
3. Em “<BzWenben jian="perf.version.versions" />”, encontre a versão que você quer usar e clique em <BzWenben jian="perf.version.switch" />.
4. A troca passa a valer depois de reiniciar o Breezell.

Para voltar à versão original do instalador, clique em <BzWenben jian="perf.version.revert" />. Se depois de voltar o aviso de atualização aparecer de novo, basta clicar em <BzWenben jian="box.updates.card.later" />. Conte também para nós o problema que você encontrou.

## A conversa não abre ou o conteúdo sumiu {#conversations}

Primeiro, atualize para a versão mais recente. As versões novas corrigiram travamentos e carregamentos sem fim em casos de muitas conversas, muitas imagens ou imagens grandes.

Uma conversa que não abre informa qual é o caso:

| Mensagem na tela | O que significa | O que fazer |
| --- | --- | --- |
| <BzWenben jian="chat.loadFailed.title" /> | As mensagens ainda estão neste computador; só não foram lidas desta vez. | Clique em <BzWenben jian="chat.loadFailed.retry" />. |
| <BzWenben jian="chat.gone.title" /> | Na maioria das vezes, o Breezell fechou inesperadamente antes de salvar, e as mensagens não podem ser recuperadas. Os arquivos alterados não são afetados. | Envie uma mensagem para continuar ou clique em <BzWenben jian="chat.gone.remove" />. |

Se aparecer o aviso de que há vários minutos não se consegue salvar, não feche o Breezell ainda: copie o conteúdo importante para outro lugar e depois fale conosco.

## O login com conta Google do Gemini sumiu {#gemini}

As duas formas de entrar no Gemini com uma conta Google foram removidas. Use no lugar uma chave de API do Gemini (veja [API personalizada](./custom-api)). Nas conversas que usavam o login com conta Google, escolha o modelo de novo. Quem já usava uma chave de API não é afetado.

## Um proxy ou a rede bloqueia o provedor {#network}

Primeiro, descubra em qual camada o problema está:

1. Abra Box ▸ <BzWenben jian="box.perf.group" /> ▸ <BzWenben jian="box.perf.network" />.
2. Clique em <BzWenben jian="netDiag.run" />. Ele verifica, em ordem, DNS, proxy, conexão, TLS e HTTP. O diagnóstico não envia nenhuma chave e não consome cota.
3. Quando precisar relatar o problema, clique em <BzWenben jian="netDiag.copy" />.

Depois, ajuste a rota daquele provedor: no provedor, clique em <BzWenben jian="providerNetwork.title" />.

| Modo | Como se conecta |
| --- | --- |
| <BzWenben jian="providerNetwork.mode.direct" /> | Sem passar por proxy. |
| <BzWenben jian="providerNetwork.mode.system" /> | Segue a configuração de proxy atual do computador. |
| <BzWenben jian="providerNetwork.mode.global" /> | Sempre pelo proxy do sistema. Se o proxy do sistema não estiver ativado, a solicitação dá erro. |
| <BzWenben jian="providerNetwork.mode.custom" /> | Você informa um proxy HTTP ou SOCKS5. |

Se não souber qual escolher, clique em <BzWenben jian="providerNetwork.autoDetect" />. Um proxy personalizado pode ser testado com <BzWenben jian="providerNetwork.probe.test" />. O chat precisa de um túnel HTTPS; se só o HTTP passar, tente SOCKS5 ou troque para um proxy com suporte a túnel HTTPS.

## Ainda com problemas? {#contact}

Fale conosco pela [página de contato](https://breezell.com/contact), informando o seu sistema operacional, a versão do Breezell e a mensagem exata que aparece.
