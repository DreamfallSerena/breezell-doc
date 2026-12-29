---
title: Contas e uso
description: Entre com várias contas no mesmo provedor, alterne entre elas e troque de conta automaticamente, veja o uso de cada uma e exporte e importe contas conectadas.
---

# Contas e uso

Nos provedores em que você entra com uma conta (por exemplo, OpenAI Codex e GitHub Copilot), dá para estar conectado a várias contas ao mesmo tempo. Quando uma se esgota, passa-se para a próxima, e você vê quanto cada conta usou. Para conectar os seus próprios serviços com uma chave de API, veja [API personalizada](./custom-api).

Todos os provedores em que você entra com uma conta aceitam várias contas; a lista está em [API personalizada](./custom-api#account-sign-in).

## Adicionar uma conta {#add}

1. Abra Box ▸ <BzWenben jian="tab.models" /> ▸ <BzWenben jian="box.models.nav.providers" /> e clique no provedor com login que você quer usar.
2. Na lista “<BzWenben jian="box.accounts.title" />”, clique em <BzWenben jian="box.accounts.add" />.
3. Conclua o login como a tela indicar: entre pelo navegador ou digite o código na página que se abrir. Em alguns provedores, é preciso escolher antes <BzWenben jian="box.accounts.region" />.

A conta que já estava é mantida. Se você entrar com uma conta que já está na lista, não é criada uma nova entrada. Espaços de trabalho diferentes do ChatGPT com o mesmo e-mail contam como contas diferentes.

No aplicativo do celular e na versão web, Box ▸ Modelos também permite listar, trocar, remover e adicionar contas.

## Alternar e gerenciar {#switch}

- Clique em <BzWenben jian="box.accounts.switch" /> em uma conta, e ela passa a ser “<BzWenben jian="box.accounts.inUse" />”. A próxima solicitação de todas as conversas usa essa conta.
- As contas que você não quer podem ser retiradas com <BzWenben jian="box.accounts.remove" />; na conta em uso, a ação é <BzWenben jian="box.accounts.signOut" />.
- Para tratar várias de uma vez, marque-as com <BzWenben jian="box.accountManage.selectMany" /> e clique em <BzWenben jian="box.accountManage.removeSelected" />. Remover apaga os dados de login guardados no Breezell.

Clique em <BzWenben jian="box.accountManage.edit" /> para configurar cada conta:

| Configuração | O que faz |
| --- | --- |
| <BzWenben jian="box.accountManage.name" /> | Aparece na lista no lugar do e-mail. Se ficar vazio, mostra o e-mail. |
| <BzWenben jian="box.accountManage.network" /> | Por qual rede esta conta se conecta: a mesma da assinatura, conexão direta, o proxy do computador ou um endereço de proxy próprio. |
| <BzWenben jian="box.accountManage.models" /> | Os modelos desmarcados não são oferecidos por esta conta. Você também pode adicionar IDs de modelos que só ela tem. |

Uma conta com o login expirado é mantida, mas não é usada; clique em <BzWenben jian="box.accountManage.signInAgain" />. Com <BzWenben jian="box.accountManage.alerts" /> ativado, você é avisado quando a conta em uso é desconectada, uma única vez por conta.

## Trocar de conta automaticamente quando se esgota {#auto-switch}

Quando a conta em uso esgota a cota ou é limitada, a solicitação passa automaticamente para a conta seguinte e continua, e um aviso diz para qual conta mudou.

O bloco “<BzWenben jian="settings.accountPool" />”, abaixo da lista de contas, tem mais algumas opções:

- Quando ativado, as solicitações são distribuídas entre as contas habilitadas, e você pode escolher a estratégia de distribuição. Nesse caso, <BzWenben jian="box.accounts.switch" /> só muda a conta padrão.
- Quando desativado, só a conta padrão é usada.
- <BzWenben jian="box.accountManage.atOnce" />: limita o número de contas que atendem solicitações ao mesmo tempo. Vazio ou 0 significa sem limite.

Para o pool de contas completo e a distribuição de chaves, veja [Pool de contas](./account-pool).

## Ver o uso {#usage}

- **No Box:** a tabela de contas na página do provedor mostra quanto cada conta usou e quando é renovada, e permite trocar direto.
- **Na conversa:** clique no uso, ao lado da caixa de entrada, para listar todas as contas. Quando a conta atual está quase no fim, é sugerida a conta para a qual mudar.

| Texto na tela | Significado |
| --- | --- |
| <BzWenben jian="box.accounts.usedShare" canshu="…" /> | Quanto da cota deste período já foi usado. |
| <BzWenben jian="box.accounts.resetsIn" canshu="…" /> | Quanto falta para essa cota ser contada de novo. |
| <BzWenben jian="box.accounts.usedUp" /> | Não resta nada dessa cota. Ainda é possível mudar para a conta manualmente. |
| <BzWenben jian="box.accounts.waitsFor" canshu="…" /> | Qual cota precisa ser renovada para esta conta voltar a ser usada. |
| <BzWenben jian="box.accounts.suggested" /> | A conta que se sugere usar no lugar. |

Os números que aparecem dependem do que o provedor informa. A hora de atualização na lista indica quão recentes eles são, e você pode atualizar quando precisar. Quando a conta conectada esgota a cota, é mostrada a hora aproximada da renovação; se faltarem menos de dois minutos, o Breezell espera automaticamente e continua.

::: tip Salas compartilhadas
Quando os membros de uma sala compartilhada usam modelos da sua conta conectada, o uso conta na sua conta.
:::

## Exportar e importar {#export-import}

Serve para levar contas conectadas para outro computador ou trazê-las de outras ferramentas. Os botões ficam no bloco “<BzWenben jian="settings.accountPool" />” da página do provedor.

::: warning Contas Claude não podem ser exportadas nem importadas
As contas Claude conectadas não podem ser exportadas, importadas nem colocadas no pool de contas.
:::

### Exportar {#export}

1. Clique em <BzWenben jian="box.accountPort.export" /> e marque as contas.
2. Escolha o formato do arquivo. O formato próprio do Breezell serve para todos os tipos de conta; para contas ChatGPT há também os formatos Sub2API e CLIProxyAPI.
3. Se quiser, preencha <BzWenben jian="box.accountPort.passphrase" />. Na importação, é preciso digitar a mesma senha.
4. Clique em <BzWenben jian="box.accountPort.doExport" /> para salvar.

O arquivo contém um login válido. Quem o tiver em mãos pode entrar como se fosse você. Guarde-o com cuidado e apague-o depois de importar.

### Importar {#import}

Clique em <BzWenben jian="box.accountPort.import" /> e depois em <BzWenben jian="box.accountPort.chooseFiles" />. Você pode escolher vários arquivos de uma vez.

- Para logins do ChatGPT, são lidos o auth.json do Codex, arquivos do codexbar, Sub2API, CLIProxyAPI e Cockpit Tools e os arquivos exportados pelo Breezell.
- Para os outros tipos, só são lidos arquivos que o Breezell exportou do mesmo tipo de login.
- Uma chave de API não é um login; adicione-a como chave.

::: warning Importar uma conta ChatGPT desconecta a ferramenta de origem
Ao importar, o login é renovado junto ao ChatGPT, e a partir daí só o Breezell o possui. A ferramenta de onde veio o arquivo (por exemplo, o Codex em outro computador) é desconectada. Se não quiser isso, marque “<BzWenben jian="box.accountPort.accessOnlyOption" />”; quando o token de acesso expirar, a conta não poderá mais ser usada.
:::

### Entregar uma conta ao Codex {#use-in-codex}

Nas contas do OpenAI Codex, clique em <BzWenben jian="box.accountPort.codex" /> e escolha uma conta; a linha de comando e a extensão do Codex passam a usá-la. Antes, é feito um backup do arquivo de login original. Um login do ChatGPT só pode ser renovado em um lugar: depois disso, quem renovar primeiro, o Breezell ou o Codex, faz o outro ser desconectado dessa conta.
