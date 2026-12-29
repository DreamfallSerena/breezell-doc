---
title: Pool de contas
description: Coloque chaves de API e contas conectadas no pool de contas para que outros agentes e programas as usem, e emita chaves com limites e data de validade.
---

# Pool de contas

O pool de contas reúne em um só lugar as suas chaves de API e os seus logins de assinatura. Quando o mesmo modelo tem várias origens, se uma falhar ou se esgotar, passa-se para a próxima. Ele também pode abrir neste computador um gateway para o Claude Code, o Codex ou outros aplicativos, além de emitir chaves para outras pessoas ou outros computadores.

Abra Box ▸ <BzWenben jian="tab.models" /> ▸ <BzWenben jian="settings.accountPool" />. Não é preciso instalar nenhum plugin.

| Aba | Para que serve |
| --- | --- |
| <BzWenben jian="box.accountPool.tab.start" /> | Colocar chaves e assinaturas no pool em poucos passos; cada passo pode ser pulado. |
| <BzWenben jian="box.accountPool.tab.routes" /> | Gerenciar canais, chaves e rotas. |
| <BzWenben jian="box.accountPool.groups" /> | Fazer várias origens dividirem o trabalho ou assumirem umas pelas outras conforme uma estratégia. |
| <BzWenben jian="box.accountPool.tab.connect" /> | Iniciar o gateway e conectar os agentes. |
| <BzWenben jian="box.accountPool.tab.share" /> | Emitir chaves para outras pessoas, computadores ou ferramentas. |
| <BzWenben jian="box.models.tab.monitor" /> / <BzWenben jian="box.models.tab.logs" /> | Ver o status e o registro das solicitações. |

## Colocar chaves e contas {#add}

- Clique em <BzWenben jian="box.accountPool.newChannel" /> e cole o endereço e a chave do provedor. O básico de como adicionar um serviço personalizado está em [API personalizada](./custom-api).
- Várias chaves do mesmo provedor podem ser coladas de uma vez, uma por linha.
- Clique em <BzWenben jian="box.accountPool.import.open" /> para listar os provedores configurados no Claude Code, no Codex, no CC Switch ou no Magpie deste computador. Nada é adicionado antes de você marcar e confirmar.
- Para contas conectadas, entre antes como explicado em [Contas e uso](./accounts-and-usage#add). Contas Claude conectadas não podem ser colocadas no pool.

## Grupos de roteamento {#groups}

Um grupo de roteamento faz várias origens do mesmo modelo serem usadas conforme a estratégia que você escolher, por exemplo em ordem, em rodízio, pela menor carga ou pelo primeiro token mais rápido. Também dá para criar apelidos de modelos e definir o grupo padrão. Depois de alterar, simule com <BzWenben jian="box.accountPool.preview" />: isso não se conecta a nada nem consome cota.

## Conectar agentes ou programas {#connect}

1. Abra <BzWenben jian="box.accountPool.tab.connect" /> e clique em <BzWenben jian="box.accountPool.connect.save" />.
2. Escolha a ferramenta que você usa: Claude Code, Codex, OpenCode, Gemini CLI ou outro aplicativo em que se possa informar o endereço base e a chave no formato OpenAI ou Anthropic.
3. Deixe o Breezell alterar o arquivo de configuração (ele pergunta antes de gravar, o original é preservado e você pode clicar em <BzWenben jian="box.accountPool.agentFiles.restore" />) ou copie o que aparece na tela e configure por conta própria.

Pontos de atenção:

- O gateway funciona enquanto o Breezell está aberto. Para continuar atendendo depois de fechar o Breezell, instale o plugin “Breezell Model Gateway”.
- Para agentes que rodam via WSL ou SSH, é preciso copiar o conteúdo e configurar manualmente.
- Para o gateway oferecer também os modelos das contas em que você entrou no Breezell, ative à parte “<BzWenben jian="box.accountPool.connect.signIns" />”.

## Emitir chaves para outras pessoas {#share}

Em <BzWenben jian="box.accountPool.tab.share" />, crie uma chave para cada pessoa, computador ou ferramenta. A chave só é mostrada no momento da criação, então copie-a na hora. Cada chave permite configurar:

| Item | Descrição |
| --- | --- |
| <BzWenben jian="box.accountPool.share.models" /> | Todos os modelos, ou só os marcados. |
| <BzWenben jian="box.accountPool.share.limits" /> | Solicitações por minuto e por dia, tokens por dia e por mês e o total de solicitações e de tokens. Vazio significa sem limite. |
| <BzWenben jian="box.accountPool.share.expires" /> | Data de validade. Vazio significa que vale até ser revogada. |
| <BzWenben jian="box.accountPool.share.account" /> | Usar sempre uma única conta conectada. Quando ela não puder ser usada, a chave recebe um erro, sem passar para outra conta. |

As contagens diárias recomeçam à meia-noite e as mensais, no dia 1º, pelo horário deste computador. Uma chave pode ser pausada ou retirada com <BzWenben jian="box.accountPool.sharing.revoke" />; a revogação vale na hora, e as respostas em andamento são interrompidas.

As chaves sempre funcionam neste computador. Para outros computadores se conectarem, é preciso ativar uma destas opções:

- **Rede local:** <BzWenben jian="box.accountPool.sharing.title" />. O tráfego não é criptografado; ative só em uma rede confiável.
- **Túnel ou proxy reverso:** aponte o Cloudflare Tunnel, o ngrok, o frp ou o nginx para o gateway. Use um endereço HTTPS.

## Riscos a conhecer antes de usar {#risks}

::: warning Quem tem a chave está usando a sua conta
- O uso e os custos dessa pessoa recaem sobre as suas chaves e assinaturas. Defina limites e validade e revogue a chave quando não for mais necessária.
- Alguns provedores não permitem que outras pessoas usem a sua conta. Antes de compartilhar modelos de contas conectadas, leia os termos do provedor e ative só quando for permitido, por exemplo apenas para os seus próprios dispositivos.
- As chaves e os arquivos de contas colocados no pool são dados sensíveis; não os envie a ninguém.
:::

Com <BzWenben jian="box.accountPool.redact" /> ativado, as chaves e os endereços de e-mail reconhecidos são substituídos antes do envio, mas não há garantia de que todos sejam reconhecidos.
