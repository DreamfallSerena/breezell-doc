---
title: Aplicativo para celular e servidor próprio
description: Ative a conexão do celular pelo Box, use a rede local, o acesso remoto do Breezell, um servidor próprio ou seu próprio túnel, trabalhe direto no celular, deixe a IA operar o celular e conheça a versão web e as opções de solução de problemas.
outline: [2, 3]
---

# Aplicativo para celular e servidor próprio

O aplicativo do Breezell para celular pode ser usado de duas formas:

- **Operar os projetos do computador:** os arquivos, o terminal e o Agent rodam naquele computador; o celular serve para consultar conteúdo, enviar mensagens e realizar operações. Você pode adicionar vários computadores e gerenciar separadamente os projetos e as conversas de cada um.
- **[Trabalhar direto no celular](#on-phone) (aplicativo Android):** os projetos, os arquivos e as conversas ficam no celular, o Agent trabalha no próprio aparelho e os modelos vêm do seu computador.

Se quiser usar seu próprio VPS, consulte primeiro [Servidor próprio](#own-server): ele encaminha a conexão do celular para um computador que você já tem, por isso o computador original precisa continuar ligado com o Breezell em execução.

## Onde ficam as configurações do celular no Box? {#box}

O caminho completo no computador é: **Box ▸ <BzWenben jian="box.title" /> ▸ <BzWenben jian="tab.phone" />**.

1. Clique em “Box”, à esquerda da barra de título, ou execute `Breezell: Open Settings` pela paleta de comandos.
2. No lado esquerdo do Box, expanda <BzWenben jian="box.title" /> e clique em <BzWenben jian="tab.phone" />.
3. Primeiro, ative <BzWenben jian="box.phone.allow" />, na parte superior. A opção vem desativada; depois de ativá-la, o status deve mudar para <BzWenben jian="box.phone.status.on" />.

Mais abaixo na mesma página, você encontra as configurações a seguir. Os cartões só aparecem quando a conexão do celular está ativada ou sua conta oferece o serviço correspondente.

| Configuração | Finalidade |
| --- | --- |
| <BzWenben jian="box.phone.addresses" /> | Endereços da rede local e código QR de conexão |
| <BzWenben jian="box.phone.remote" /> | Conectar-se a este computador por um nó remoto do Breezell |
| <BzWenben jian="box.phone.servers.title" /> | Implantar e gerenciar seus próprios servidores de retransmissão remota |
| <BzWenben jian="box.phone.web" /> | Usar a interface do celular no navegador e consultar as URLs disponíveis |
| <BzWenben jian="box.phone.secrets" /> | Definir se o celular pode solicitar a exibição e a cópia das chaves armazenadas no computador |
| <BzWenben jian="box.phone.account.title" /> | Horas de acesso remoto, saldo, pacotes de horas e consumo |
| <BzWenben jian="box.phone.devices" /> | Celulares conectados, suas versões e botões para desconectá-los |
| <BzWenben jian="box.phone.port" />, <BzWenben jian="box.phone.external" /> | Alterar a porta local ou informar o endereço da sua VPN ou do seu túnel |

## Instalação, login e seleção do modo {#install}

### Aplicativo Android e navegador do iPhone

No Android, instale o APK oficial do Breezell compatível com a versão atual do computador. Na primeira instalação ou em uma atualização, se o Android perguntar se você permite que o Breezell instale aplicativos, conceda a permissão conforme as instruções do sistema e continue a instalação.

No iPhone, iPad ou em dispositivos nos quais não seja prático instalar o aplicativo, você pode usar a [versão web](#web) fornecida pelo computador. Primeiro, ative a versão web no computador e depois abra a URL indicada no cartão. Este guia não fornece um link de download da App Store cuja disponibilidade pública ainda não tenha sido confirmada; a versão web também não é um aplicativo offline.

A interface do celular oferece atualmente English, 繁體中文, 简体中文, 日本語 e 한국어. Quem usa outro idioma pode escolher English; a documentação estar disponível em oito idiomas não significa que a interface do celular também esteja.

### Primeiro login

1. Ao abrir o aplicativo pela primeira vez, escolha a aparência e o idioma e toque em “Continue”.
2. Toque em “Sign in with browser”, faça login no site do Breezell que se abre e volte ao aplicativo do celular.
3. Se o navegador não voltar automaticamente, escolha “Reopen sign-in page” ou informe o código de login fornecido pelo site. O código tem 8 letras ou números, no formato `XXXX-XXXX`; ele não é o PIN de pareamento do computador. Se expirar, inicie o processo de login novamente.
4. Depois de entrar, toque em “Get started”, escolha uma opção na página de modo (no aplicativo Android, o título é **Where do you want to work?** (onde você quer trabalhar)) e toque em “Continue”. Marque “Remember my choice” para pular a seleção de modo na próxima vez.

Para se conectar a um computador, escolha “Remote device mode”; para manter os projetos no celular, escolha “[**This phone** (este celular)](#on-phone)”.

O outro modo, “GitHub mode”, permite navegar pelos repositórios e alterá-los usando seu próprio token do GitHub, além de operar o GitHub Actions. Ele não se conecta ao seu computador nem oferece o terminal do computador ou um Agent local.

### Atualizar o aplicativo Android

Depois de se conectar, abra “Computer settings ▸ Updates” na barra lateral do celular. Verifique as atualizações em “This phone” e siga as instruções para baixar o APK e concluir o instalador do Android. Se a nova versão do aplicativo exigir uma atualização do computador, atualize o computador primeiro. Se as permissões nativas forem negadas, ajuste-as nas configurações do sistema.

Uma versão de teste e uma versão oficial com assinaturas diferentes não podem ser instaladas diretamente uma sobre a outra. Não desinstale o aplicativo apenas para tentar o download novamente: a desinstalação apaga o login e as configurações do celular. As versões oficiais disponíveis e os arquivos de instalação são os oferecidos pelo Breezell no momento.

## Trabalhar direto no celular {#on-phone}

O próprio celular vira o espaço de trabalho: você pode ver arquivos, alterar código, usar o terminal e o Git, e também pedir que o Agent cuide das coisas. Os projetos, os arquivos e as conversas ficam salvos no celular.

| O que é preciso | Condição |
| --- | --- |
| Celular | Aplicativo do Breezell em Android 8 ou mais recente (a partir da 1.0.30). A versão web e o iPhone não têm este recurso |
| Computador | Breezell 1.4.777 ou mais recente, para fornecer os modelos |
| Opção | No computador, **Box ▸ <BzWenben jian="tab.phone" /> ▸ <BzWenben jian="box.phone.models" />**, ativada por padrão |

### Começar a usar {#on-phone-start}

1. Depois do login, em **Where do you want to work?**, escolha **This phone** (este celular). Se você já está operando um computador, pode escolher **This phone** na lista de computadores da barra lateral.
2. Crie um projeto ou abra uma pasta existente.
3. Na conversa, diga ao Agent o que fazer.

O Agent usa os modelos configurados no computador, incluindo as suas chaves de API, as contas conectadas e os modelos do Breezell. As solicitações são enviadas pelo computador, o uso é registrado no computador e as chaves não vão para o celular. Por isso, para o Agent trabalhar, o computador precisa estar online.

A partir do aplicativo 1.0.31, não é preciso mudar antes para o computador: ao enviar uma mensagem, o celular se conecta sozinho ao computador, inclusive pelo acesso remoto do Breezell. Quando o celular ainda não tem nenhum modelo, no primeiro uso ele também se conecta sozinho para obtê-los e mostra **Connecting to the computer…** (conectando ao computador). Uma conexão remota do Breezell criada assim termina depois de cerca de um minuto sem uso e não fica contando tempo.

Nestes casos, você ainda precisa agir:

- Você nunca escolheu um computador: conecte-se uma vez a um computador.
- O computador está offline: ligue o computador e o Breezell.
- As horas de acesso remoto acabaram: veja [Usar o acesso remoto do Breezell](#breezell-remote).
- Outro celular está conectado no momento: siga as instruções da tela.

### Onde os projetos ficam? {#on-phone-files}

| Forma | Descrição |
| --- | --- |
| Criado dentro do Breezell | Outros aplicativos não o veem. Desinstalar o Breezell apaga o projeto junto |
| **Phone storage** (armazenamento do celular) | Abra ou crie um projeto em pastas como downloads e documentos, lendo e gravando direto os arquivos originais. É preciso permitir, nas configurações do Android, que o Breezell acesse todos os arquivos |
| **Import a folder…** (importar uma pasta) / **Import files…** (importar arquivos) | Usa arquivos copiados para dentro; os originais não mudam |

::: warning Antes de desinstalar
Os projetos guardados dentro do Breezell existem só neste celular. Antes de desinstalar, copie-os para o computador ou salve-os fora com **Save a copy…** (salvar uma cópia), no menu do arquivo.
:::

### Copiar entre o celular e o computador {#on-phone-copy}

- No menu do arquivo, você pode escolher **Copy to this phone** (copiar para este celular) ou **Copy to** (copiar para) um computador.
- No menu da conversa, você pode escolher **Continue on this phone** (continuar neste celular) ou continuar em um computador.
- Arquivos com mais de 20 MB, que não podem ser lidos ou que acabaram de ser alterados no destino não são copiados, e a tela lista os nomes.

Em **Box ▸ This phone ▸ Phone workspace** (espaço de trabalho do celular), você pode ver os modelos e o espaço usado, recuperar arquivos excluídos há pouco e apagar todos os projetos e conversas. A opção **Work while the app is out of view** (trabalhar com o aplicativo fora da tela) define se o Agent continua depois que você muda para outro aplicativo; enquanto ele trabalha, uma notificação é exibida.

## Primeira conexão: confirme primeiro o funcionamento na mesma rede {#first-connection}

### Preparar o computador e o celular

- Mantenha o Breezell em execução no computador, entre na sua conta do Breezell e ative <BzWenben jian="box.phone.allow" />.
- No celular, use o aplicativo do Breezell ou a [versão web](#web) apresentada abaixo. Entre na mesma conta do Breezell nos dois dispositivos; o plano da conta precisa incluir os recursos para celular.
- Na configuração inicial, mantenha o celular e o computador na mesma rede local. O computador pode estar conectado por cabo, enquanto o celular usa o Wi-Fi do mesmo roteador.
- Se o Windows perguntar se você permite que o Breezell acesse a rede, permita redes privadas. O isolamento de dispositivos em um Wi-Fi de visitantes pode impedir que o celular se conecte ao computador.

### Escanear o código ou informar o endereço

1. No computador, consulte o endereço em <BzWenben jian="box.phone.addresses" />, por exemplo, `192.168.1.20:7421`.
2. Adicione um computador à lista de computadores do celular e escolha escanear o código QR ou informar manualmente o endereço mostrado na tela.
3. Selecione esse computador e entre na mesma conta. Quando a conexão for estabelecida, acesse os projetos dele.
4. Volte a <BzWenben jian="box.phone.devices" /> no computador e confirme que o celular aparece como <BzWenben jian="box.phone.signedIn" />.

`7421` é a porta padrão do computador para conexões do celular. Se você a alterou no Box, use o novo endereço. No celular, `localhost` e `127.0.0.1` se referem ao próprio telefone e não podem ser usados para indicar seu computador.

::: tip A rede local também exige login na conta
A conexão local leva as operações do projeto diretamente ao computador, mas o login ainda depende do serviço de contas do Breezell. O tráfego da rede local não é criptografado; use essa conexão em uma rede confiável.
:::

## Qual método usar fora da mesma rede Wi-Fi? {#connection-options}

| Método | Quando usar | O computador original precisa continuar em execução? | Custos e condições |
| --- | --- | --- | --- |
| Rede local | O celular e o computador estão na mesma rede | Sim | Não consome horas de acesso remoto do Breezell |
| Acesso remoto do Breezell | Você quer se conectar diretamente ao computador de fora da rede | Sim | Depende da elegibilidade da conta, dos preços e das horas de acesso remoto vigentes |
| Servidor próprio | Você já tem um VPS Linux e quer gerenciar seu próprio nó de retransmissão | Sim | Não consome horas de acesso remoto do Breezell; o VPS é cobrado à parte |
| VPN ou túnel próprio | Você já tem Tailscale, frp ou um túnel HTTPS | Sim | Depende do serviço de rede utilizado; não consome horas de acesso remoto do Breezell |

### Usar o acesso remoto do Breezell {#breezell-remote}

1. Ative <BzWenben jian="box.phone.remote" /> na mesma página de configurações do celular no computador.
2. Aguarde a tela informar que a conexão com o nó remoto foi estabelecida. Se ela for recusada, consulte primeiro a elegibilidade da conta e o motivo da recusa; depois de corrigir a causa, desligue e ligue a opção para tentar novamente.
3. Entre na mesma conta no celular e selecione esse computador e a rota “Breezell remote” na lista de computadores.

Em <BzWenben jian="box.phone.account.title" />, consulte a forma de cobrança atual, as horas restantes e o saldo. Em <BzWenben jian="box.phone.account.packs" />, você pode comprar os pacotes de horas oferecidos na tela; em <BzWenben jian="box.phone.account.detail" />, pode consultar o consumo e o histórico de cobrança.

O tempo das conexões remotas sujeitas a cobrança é acumulado conforme o número de celulares conectados: dois celulares conectados ao mesmo tempo consomem horas ao dobro da velocidade. Se o computador apenas estiver online e nenhum celular tiver se conectado, o tempo não é contado. A versão web também usa as mesmas horas ao se conectar pelo acesso remoto do Breezell. Os preços, os prazos de validade e os critérios dos planos são os indicados na tela da conta.

## Configurar um servidor de retransmissão no seu próprio VPS {#own-server}

### O que será configurado?

<BzWenben jian="box.phone.servers.title" /> implanta uma ponte remota no seu próprio servidor Linux por SSH, permitindo que um celular fora da rede se conecte a este computador. Os projetos, as chamadas aos modelos e o terminal continuam sendo executados no computador. Depois de implantar o VPS, o computador original precisa continuar ligado, com o Breezell em execução e as conexões do celular permitidas.

Atualmente, esse formulário não oferece uma opção para instalar um host independente do Agent no seu VPS. Também não é um sistema de contas totalmente offline: o login, a vinculação do servidor, a seleção de rotas e a autorização das conexões continuam usando os serviços do Breezell.

### Preparação antes da implantação

- Um servidor Linux com acesso SSH e arquitetura x64 ou arm64.
- O endereço do servidor, a porta SSH e uma senha ou chave privada válida.
- Para instalar automaticamente um serviço do sistema e ajustar o firewall do sistema, recomenda-se usar `root` ou uma conta com `sudo` sem senha. Ter a senha de login SSH não significa ter permissão de sudo.
- O servidor precisa conseguir baixar o programa e se conectar ao Breezell. Se o download direto não for possível, o programa de implantação tentará baixar o arquivo no computador e enviá-lo ao servidor.
- Libere as portas de tráfego indicadas na tela nos grupos de segurança da nuvem e no firewall. O ajuste automático do firewall do sistema não altera os grupos de segurança da nuvem.
- Se usar um domínio, aponte primeiro o DNS para o servidor e deixe a porta TCP 443 acessível pela Internet para a conexão criptografada e a validação do certificado.

Não é necessário instalar o Node manualmente antes: o programa de implantação prepara o ambiente de execução necessário. Se não houver permissão para criar um serviço do sistema, ele poderá usar um processo em segundo plano. Confira se o resultado da implantação informa que será necessário iniciá-lo novamente após reiniciar o servidor.

### Preencher o formulário para adicionar um servidor {#server-form}

Em **Box ▸ <BzWenben jian="box.title" /> ▸ <BzWenben jian="tab.phone" /> ▸ <BzWenben jian="box.phone.servers.title" />**, clique em <BzWenben jian="box.phone.servers.add" />.

| Campo | Como preencher |
| --- | --- |
| <BzWenben jian="box.phone.servers.host" /> | Nome do host ou IP, por exemplo, `server.example.com`; não informe um caminho de site nem uma URL completa com `https://` |
| <BzWenben jian="box.phone.servers.sshPort" /> | O padrão é `22`; informe a porta SSH real do servidor |
| <BzWenben jian="box.phone.servers.username" /> | O padrão é `root`; você também pode usar outra conta Linux que tenha as permissões necessárias |
| <BzWenben jian="box.phone.servers.auth" /> | Escolha senha ou chave privada |
| <BzWenben jian="box.phone.servers.password" /> | A senha de login SSH, se usar autenticação por senha |
| <BzWenben jian="box.phone.servers.privateKey" /> | Cole a chave privada completa em formato PEM ou OpenSSH; não é a chave pública `.pub` nem o caminho de um arquivo |
| <BzWenben jian="box.phone.servers.passphrase" /> | Preencha apenas se a própria chave privada for criptografada |
| <BzWenben jian="box.phone.servers.name" /> | Opcional; serve para identificar esse servidor na lista |
| <BzWenben jian="box.phone.servers.domain" /> | Opcional, por exemplo, `relay.example.com`; informe apenas o nome do domínio |
| <BzWenben jian="box.phone.servers.remember" /> | Ativado por padrão; se você desativar, terá que informar as credenciais novamente ao atualizar, alterar o domínio ou desinstalar no futuro |

::: tip Não confunda os três tipos de porta
O SSH normalmente usa `22`; o computador aguarda conexões do celular em `7421` por padrão; o nó de retransmissão no VPS procura automaticamente uma porta livre a partir de `9100`. Libere as portas efetivamente usadas conforme o resultado da implantação e não informe `7421` como porta SSH.
:::

### Implantar, verificar e se conectar pelo celular {#server-connect}

1. Depois de preencher o formulário, clique em <BzWenben jian="box.phone.servers.deploy" /> e mantenha o computador e a conexão de rede ativos.
2. Acompanhe o cartão da implantação: o programa entra por SSH, verifica instalações existentes, escolhe uma porta, vincula a conta, baixa e inicia o serviço e, por fim, verifica a conectividade e o primeiro envio de status.
3. Se houver um aviso de problema com porta, DNS ou envio de status, corrija a causa usando os endereços e as portas indicados na tela. O processo ter iniciado não basta para garantir que o celular conseguirá se conectar de fora da rede.
4. Ao terminar, confirme que <BzWenben jian="box.phone.servers.use" /> esteja ativado e que o status do servidor permita conexões do celular por ele.
5. Entre na mesma conta no celular, selecione o computador original na lista e escolha a rota “Your server”.

O servidor de retransmissão é uma rota de conexão ao computador original. Selecione-o na lista de computadores da sua conta; não informe `server.example.com:9100` como se fosse um endereço de conexão direta a um computador comum.

Quando houver uma rota própria e uma rota remota do Breezell, o celular permite escolher e memoriza sua escolha. Se a rota escolhida falhar, ele pedirá que você selecione outra; não mudará silenciosamente para outro computador nem começará a usar o acesso remoto oficial sujeito a cobrança.

Depois de conectar o celular a um computador com capacidade de gerenciar servidores, você também pode abrir o mesmo formulário em “Computer settings ▸ Phone ▸ Your own servers”. É esse computador que executa a implantação por SSH, por isso ele precisa continuar online. O celular não tem um campo genérico “Server URL” para alterar o servidor de login da conta do Breezell; o endereço da sua retransmissão também não é o endereço do serviço de login.

### Instalações existentes e manutenção posterior {#server-maintenance}

| Operação ou situação | Resultado |
| --- | --- |
| A conta atual já tem um nó funcionando corretamente | A instalação existente é reutilizada; para alterar o domínio, use a configuração de domínio separadamente após a implantação |
| Outra conta já tem um nó próprio | Se a configuração existente puder ser lida, o nó será compartilhado; sem permissão de leitura, o processo para e você deve usar uma conta SSH com os acessos necessários |
| Um nó remoto oficial é encontrado | Primeiro é perguntado se você quer assumir sua gestão ou desinstalá-lo e substituí-lo; a substituição remove o serviço anterior, então confira o impacto nos usuários existentes |
| <BzWenben jian="box.phone.servers.pause" /> / <BzWenben jian="box.phone.servers.resume" /> | Pausa ou retoma o uso por esta conta, sem desinstalar |
| <BzWenben jian="box.phone.servers.update" /> | Atualiza e reinicia o serviço do nó; também permite tentar o reparo novamente depois de resolver uma falha |
| <BzWenben jian="box.phone.servers.setDomain" /> | Altera o domínio e reinicia o serviço; se o certificado ainda não estiver pronto, consulte o status real da conexão |
| <BzWenben jian="box.phone.servers.rename" /> | Altera apenas o nome exibido na lista da conta |
| <BzWenben jian="box.phone.servers.remove" /> | Remove a vinculação da conta; <BzWenben jian="box.phone.servers.uninstall" /> vem ativado na tela de confirmação, então confira primeiro se também deseja remover o serviço remoto |

Quando várias contas compartilham o nó, a remoção desvincula apenas sua conta e não desinstala o serviço para as outras pessoas. Já as atualizações e alterações de domínio podem afetar outras conexões no nó compartilhado. Depois de adicionar vários servidores, use <BzWenben jian="box.phone.servers.strategy" /> para escolher a estratégia de menor latência, menor número de conexões ou ordem da lista.

## Usar sua própria VPN ou um túnel HTTPS {#tunnel}

Se você já usa uma VPN ou um túnel para acessar sua rede privada, talvez não precise implantar outro nó de retransmissão.

1. Conecte a VPN ou o túnel ao computador que executa o Breezell, apontando para a porta do celular mostrada no Box, `7421` por padrão.
2. Volte a **Box ▸ <BzWenben jian="tab.phone" /> ▸ <BzWenben jian="box.phone.external" />** e informe um endereço acessível pelo celular.
3. Clique em <BzWenben jian="box.phone.apply" /> e escaneie o código QR atualizado ou adicione o endereço manualmente no celular.

| Método de rede | Exemplo de endereço externo |
| --- | --- |
| VPN como Tailscale | `100.88.1.2:7421` |
| frp ou túnel TCP | `frp.example.com:6000` |
| Túnel HTTPS | `https://phone.example.com` |

O túnel precisa oferecer suporte a WebSocket e encaminhar o tráfego das páginas e da conexão para a mesma porta do celular. Informe apenas o endereço raiz, sem acrescentar `/host` ou outro caminho. O código QR inclui o endereço local e o externo para que o celular tente primeiro a rede local quando estiver em casa e use o endereço externo quando estiver fora.

`host:port` não oferece criptografia por si só; ao usar uma VPN, é ela que protege a conexão. Endereços HTTPS usam transporte criptografado. Essas conexões não consomem horas de acesso remoto do Breezell, mas o serviço de VPN ou túnel pode ter sua própria cobrança. Para remover o endereço externo, deixe o campo vazio e aplique a alteração.

## Usar a versão web no navegador {#web}

1. No computador, ative primeiro <BzWenben jian="box.phone.allow" /> e depois <BzWenben jian="box.phone.web" />.
2. Aguarde a conclusão do download e da inicialização. A versão web é baixada e executada por esse computador; não é necessário instalar o Docker separadamente.
3. Abra uma das URLs indicadas no cartão no navegador de um celular, tablet ou outro computador. Uma URL local pode ter o formato `http://192.168.1.20:7421/`.
4. Para acessar de fora da rede, use a URL remota ou do servidor próprio exibida no cartão, ou aponte seu próprio túnel HTTPS para a mesma porta.
5. Para procurar uma nova versão, clique em <BzWenben jian="box.phone.web.check" />. A opção <BzWenben jian="box.phone.web.open" />, ao lado da URL, abre a página no computador atual.

A versão web ainda depende do computador original em execução. Ao se conectar por uma página HTTPS, também é necessária uma rota de servidor criptografada disponível: o navegador não permite que uma página segura se conecte a um WebSocket sem criptografia. Se o certificado ainda não estiver pronto, consulte o motivo específico no cartão, como DNS, porta 443 ocupada ou impossibilidade de acesso pela Internet.

## O que você pode fazer pelo celular? {#using-phone}

A tabela abaixo descreve a situação quando você está conectado a um computador. No espaço de trabalho do próprio celular, o trabalho acontece no celular; veja [Trabalhar direto no celular](#on-phone).

| Tarefa | Operações e local de execução |
| --- | --- |
| Gerenciar projetos | Selecionar os projetos da máquina conectada, navegar por suas pastas e abri-las; o conteúdo fica separado por máquina quando você troca de computador |
| Conversas e Agent | Usar os modelos, modos e ferramentas do Breezell ao se conectar ao computador; o trabalho é executado nele |
| Arquivos e código | Navegar pelos arquivos da máquina conectada, abrir código e prévias compatíveis; as alterações são feitas nos arquivos daquela máquina |
| Git | Consultar alterações, diffs e operações de Git disponíveis na máquina conectada; o login do Git e os repositórios pertencem àquela máquina |
| Terminal | Abrir e usar o terminal da máquina conectada; os comandos são executados nela |
| Configurações do computador | Abrir “Computer settings” na barra lateral do celular para alterar as configurações do Box oferecidas pela máquina conectada; os itens variam conforme suas capacidades e versão |
| Plugins e prévias | Usar os plugins e visualizadores compatíveis com o celular; por exemplo, abrir PDFs depois de instalar um leitor de PDF para celular |

### Escolher projeto, conversa e modelo

Depois de se conectar, escolha um projeto primeiro. Na barra lateral, você pode alternar entre projetos existentes ou tocar em “Open folder”, encontrar uma pasta na máquina conectada e confirmar a abertura. Na primeira conexão com aquela máquina, será solicitado que você escolha um projeto; depois, o projeto e a conversa memorizados para ela serão restaurados, desde que ainda existam.

Em “Chat”, crie uma conversa ou abra uma existente para continuar. As opções de modo e modelo na caixa de entrada vêm do computador; os parâmetros compatíveis e os modos de plugins também dependem da versão do computador. Quando o Agent solicitar aprovação de uma ferramenta ou uma resposta, você pode agir diretamente no cartão do celular. Para interromper, use o botão de parada da conversa.

O clipe permite adicionar fotos, tirar uma foto ou anexar arquivos, e você também pode mencionar arquivos do projeto. Os anexos são enviados primeiro ao computador e o envio precisa terminar antes de você mandar a mensagem. Atualmente, cada mensagem aceita no máximo 10 anexos, com limite de 20 MiB por arquivo.

### Entrada por voz e contas {#voice-accounts}

Toque no microfone da caixa de entrada (**Voice input**, entrada por voz) para digitar falando; o seu computador transforma a fala em texto. Na primeira vez, pode ser preciso esperar o computador baixar o modelo de voz. No navegador, só páginas abertas com `https` podem usar o microfone.

A página de provedores em “Computer settings ▸ Models” lista as várias contas conectadas no computador; você pode tocar em **Use** (usar), **Remove** (remover) ou **Add account** (adicionar conta) e também definir o nome, a rede e os modelos de cada conta. Contas com o login expirado são sinalizadas.

### Arquivos de escritório, PDF e imagens {#office-files}

O aplicativo do celular e a versão web (a partir da 1.0.28) abrem, editam e salvam diretamente Excel, Word, PowerPoint, PDF e imagens, tanto os arquivos do computador quanto os do GitHub. Para ter o mesmo no computador, veja o Breezell Office no mercado de plugins.

### Editar arquivos, usar Git e operar o terminal

Navegue ou pesquise na página de arquivos. Toque e segure um arquivo para exibir ações como criar, renomear, excluir, copiar o caminho ou adicionar à conversa. Depois de abrir o código, toque em “Edit”, faça as alterações e toque em “Done” para salvar, ou em “Revert” para descartar o rascunho. Se o arquivo já tiver sido alterado no computador, reabra a versão mais recente antes de editar e não force a substituição. Arquivos que não estejam em UTF-8 não podem ser editados diretamente.

Na página de Git, consulte alterações e diffs e use as operações de commit, push, histórico e branches oferecidas pela máquina conectada. O celular usa o ambiente do Git e a sessão daquela máquina; o repositório não é transferido automaticamente para o celular.

Em “Terminal”, na barra lateral, você pode adicionar abas, escolher um shell disponível, digitar comandos e tocar em “Run”. Os comandos podem continuar ao sair da página do terminal, mas os terminais criados pelo celular são fechados quando a conexão daquele celular termina. Esse recurso serve para executar comandos e consultar a saída; não deve ser tratado como um TTY completo de um desktop remoto.

### Distinguir as configurações do computador das do celular

“Computer settings” altera o Box do computador conectado, incluindo modelos, opções de recursos, memória e conexões do celular. “This phone” gerencia a aparência, o idioma, as notificações, as conexões, as permissões e os plugins do próprio celular; as configurações ficam salvas nele.

Em “This phone ▸ Plugins”, você pode consultar os plugins para celular instalados e os disponíveis no mercado. Os plugins do celular controlam sua aparência e a exibição de arquivos e são separados dos plugins do computador. A Super Memory do computador é acessada por “Computer settings”; conforme as capacidades disponíveis, você pode pesquisar, consultar ou editar memórias. Se a máquina oferecer esse recurso, a barra lateral também permite abrir o navegador do computador; as operações são executadas no computador.

“Computers”, na barra lateral, permite trocar de computador, escanear códigos ou adicionar o endereço de um computador. Vários computadores podem permanecer na lista ao mesmo tempo; adicionar um não substitui os anteriores. A conexão e a reconexão são direcionadas à máquina que você escolheu. Se ela estiver offline, selecione outra manualmente.

### Notificações, conexão em segundo plano e permissões

Em “This phone ▸ Notifications”, configure as notificações e o som de conclusão do Agent; as duas opções vêm ativadas. No Android, “This phone ▸ Connection ▸ Stay connected in the background” mantém a conexão sempre que você estiver conectado por padrão. Você também pode escolher manter apenas enquanto o Agent trabalha ou nunca manter. Quando o recurso está ativado, uma notificação permanente é exibida.

Em “This phone ▸ Permission center”, verifique as permissões de notificações, câmera e, no Android, execução em segundo plano. Escanear códigos exige acesso à câmera. Fotos e arquivos são escolhidos pelo seletor do sistema, com acesso apenas ao conteúdo selecionado. Se uma permissão já tiver sido negada, siga as instruções da tela para abrir as configurações do sistema.

As notificações de conclusão dependem do recebimento contínuo de eventos da máquina conectada. Não há garantia de recebê-las quando o celular estiver offline, o aplicativo tiver sido encerrado à força ou o computador estiver desligado. O iPhone e os navegadores também não têm o mesmo serviço de manutenção da conexão em segundo plano do Android.

Apagar a tela do celular, alternar para outro aplicativo, mudar de rede ou suspender o computador pode interromper a conexão. Ao abrir o aplicativo novamente, confira primeiro a máquina selecionada e o status da conexão. O celular desconectar não significa que o Agent da máquina conectada tenha parado.

## Deixar a IA operar a tela do celular {#screen-control}

Basta dizer na conversa o que fazer, e a IA abre aplicativos, toca, desliza e digita no celular por você.

### Versão e permissões {#screen-control-setup}

- **Android:** requer o aplicativo do Breezell em Android 11 ou mais recente. Não funciona no navegador.
- **iPhone:** a IA só pode abrir aplicativos para você; depois disso, é você quem opera.
- Quando uma permissão é necessária, o celular pergunta por conta própria. Você também pode ir a **This phone ▸ Screen control** (este celular ▸ controle da tela) para ver os passos que ainda faltam.
- O principal é ativar, nas configurações do Android, o **Breezell screen control** (controle de tela do Breezell). Quando o aplicativo não foi instalado por uma loja de aplicativos, pode ser preciso antes **Allow restricted settings** (permitir configurações restritas). Em algumas versões do Android, também é preciso ativar o teclado **Breezell typing** (digitação do Breezell).

### Escolher qual tela operar {#screen-target}

Escolha ao lado da caixa de entrada do celular; a IA só mexe na tela que você escolheu:

| Opção | Resultado |
| --- | --- |
| **This phone** (este celular) | Opera os aplicativos do celular e não mexe no computador |
| **The computer** (o computador) | Opera com o mouse e o teclado do computador e não mexe no celular; o “Computer control” é ativado junto no computador |
| **No screen** (nenhuma tela) | Responde e trabalha no projeto normalmente |

Ao abrir aplicativos, em **How apps open** (como os aplicativos abrem) você pode escolher **Full screen** (tela cheia) ou **Small window** (janela pequena). Quando a janela pequena não é compatível, é usada a tela cheia.

### Controle em tempo real {#live-control}

A partir do aplicativo 1.0.30 e do computador 1.4.777, o Agent consegue acompanhar conteúdo que se move na tela, como um pequeno jogo. Requer Android 11 ou mais recente; antes de começar, o celular pergunta se você permite a captura da tela. Se você tocar na tela ou em parar, ele solta o controle.

::: warning Atenção ao usar
- Antes de pagar, excluir ou enviar (incluindo deslizar para pagar ou deslizar para confirmar), ele pergunta a você.
- Enquanto trabalha, a imagem da tela e os nomes de botões e campos são enviados ao modelo que você escolheu; um aviso fica o tempo todo no alto da tela, e você pode tocar em **Stop** (parar) a qualquer momento.
- As senhas são sempre digitadas por você.
:::

## Configurações comuns e como interromper as conexões {#settings}

| Configuração | Padrão | Descrição |
| --- | --- | --- |
| <BzWenben jian="box.phone.allow" /> | Desativado | Define se o computador inicia o serviço de conexão do celular |
| <BzWenben jian="box.phone.remote" /> | Desativado | Define se o computador aguarda celulares pelo acesso remoto oficial do Breezell |
| <BzWenben jian="box.phone.web" /> | Desativado | Define se a versão web é oferecida na mesma porta |
| <BzWenben jian="box.phone.port" /> | `7421` | Pode ser alterado para um número inteiro entre `1024–65535`; clique em <BzWenben jian="box.phone.apply" /> para salvar |
| <BzWenben jian="box.phone.external" /> | Vazio | Endereço da sua VPN ou do seu túnel; não é o endereço da API de um modelo |
| <BzWenben jian="box.phone.secrets" /> | Desativado | Permite que o celular solicite, a cada vez, a exibição ou cópia das chaves armazenadas no computador; o computador mostra uma notificação a cada envio |
| <BzWenben jian="box.phone.models" /> | Ativado | Define se os projetos no celular podem usar os modelos deste computador; desativar não afeta o trabalho pelo celular nos projetos do computador |

Com <BzWenben jian="box.phone.secrets" /> desativado, alterar pelo celular o endereço de um serviço de modelos exige digitar a chave de novo, e uma chave já salva não é enviada ao novo endereço; para fazer pelo celular um backup das configurações, também é preciso ativá-lo antes.

Em <BzWenben jian="box.phone.devices" />, você pode consultar o status de login e a versão dos celulares e clicar em <BzWenben jian="box.phone.disconnect" /> para desconectar um dispositivo específico. Quando o login do celular termina, ou o computador sai da conta ou troca de conta, os celulares conectados são desconectados automaticamente.

Desativar <BzWenben jian="box.phone.allow" /> interrompe o serviço de conexão do celular e fecha imediatamente os terminais iniciados pelo celular neste computador e as janelas abertas para ele. Você pode desativar quando não precisar dos recursos para celular, mas salve seu trabalho primeiro.

Se você optar por salvar as credenciais SSH, elas serão armazenadas com criptografia no computador. A vinculação da conta, os endereços, o status e as estatísticas das máquinas das rotas próprias continuam sendo gerenciados pelo serviço de contas do Breezell. Transporte criptografado não equivale a criptografia de ponta a ponta. Antes de ativar <BzWenben jian="box.phone.secrets" />, considere também que a conexão local em si não é criptografada.

## Solução de problemas {#troubleshooting}

| Situação | O que verificar |
| --- | --- |
| Não encontra as configurações do celular | Abra o Box, expanda <BzWenben jian="box.title" /> e procure <BzWenben jian="tab.phone" />; atualize a versão do computador se necessário |
| Não aparece um endereço local | Confirme que o computador esteja conectado por Wi-Fi ou cabo e que as interfaces de rede estejam funcionando |
| Não consegue se conectar após escanear | Primeiro, teste manualmente o endereço local mostrado na tela; verifique o firewall de redes privadas, o isolamento da rede de visitantes e se os dois dispositivos realmente estão na mesma rede local |
| Não consegue usar a câmera | Permita a câmera no centro de permissões do celular ou nas configurações do sistema, ou informe o endereço do computador manualmente |
| O navegador não volta depois do login | Volte ao aplicativo e reabra a página de login ou informe o código de 8 caracteres fornecido pelo site; se tiver expirado, comece novamente |
| A conexão cai ou as notificações não chegam ao ir para segundo plano | No Android, verifique a manutenção da conexão em segundo plano e as permissões de notificações e execução em segundo plano; o iPhone e os navegadores têm restrições diferentes |
| A porta já está em uso | Altere <BzWenben jian="box.phone.port" /> para uma porta livre, aplique e escaneie novamente ou atualize o endereço salvo no celular |
| Conecta, mas o login falha | Confirme que os dois dispositivos usem a mesma conta, que o serviço de login esteja acessível e que a conta inclua os recursos para celular |
| O acesso remoto oficial recusa a conexão | Leia o motivo da recusa, confira a elegibilidade para acesso remoto, as horas restantes e o saldo; depois de corrigir a causa, reative a opção de acesso remoto |
| Não consegue conectar ao VPS por SSH | Verifique o host, a porta SSH, o usuário, a chave privada ou senha e os grupos de segurança; não use a porta do celular como porta SSH |
| O VPS está em execução, mas o celular não conecta | Libere a porta TCP real do nó conforme o resultado da implantação; o nó enviar status não significa que a porta de tráfego esteja acessível de fora |
| O domínio ou a criptografia não estão prontos | Verifique o DNS, o acesso externo à porta TCP 443, serviços que já ocupem a porta e os avisos da implantação; depois atualize o nó ou aplique o domínio novamente |
| Aparece um aviso de alteração da chave de host SSH | Primeiro, confirme se o servidor foi reinstalado ou substituído; só depois informe as credenciais novamente |
| A versão web não mostra uma URL | Aguarde a conclusão do download e do certificado; siga os avisos do cartão para verificar a versão, o DNS, a porta 443 e o status do nó remoto |
| Para de funcionar ao desligar o computador | A rede local, o acesso remoto do Breezell, a retransmissão própria e os túneis dependem de o computador original continuar ligado com o Breezell em execução. No [espaço de trabalho do celular](#on-phone) ainda dá para ver arquivos e alterar código, mas o Agent precisa que o computador forneça o modelo |
| O espaço de trabalho do celular está sem modelos | Atualize o computador para a 1.4.777 ou mais recente e deixe-o online, confirme que <BzWenben jian="box.phone.models" /> está ativado e que os dois lados usam a mesma conta |
| Uma configuração não aparece no celular | O tipo de máquina, a versão do celular, a versão do computador e as capacidades oferecidas variam; verifique primeiro as atualizações |
| Não sabe como tentar novamente após falhar a implantação | Para um servidor novo, corrija a causa e adicione novamente; em um nó existente, clique em <BzWenben jian="box.phone.servers.update" />. Fechar o cartão de resultado não desinstala o serviço |

Para configurar modelos e chaves de API, consulte [API personalizada](./custom-api). Para aprovação de ferramentas, notificações e comportamento do Agent, consulte [Visão geral das opções de recursos](./feature-options-overview).
