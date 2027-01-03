---
editLink: false
next: false
---

# Registro de alterações

## 1.4.786 · Hot Update · 2027-01-02

Uma atualização rápida para a 1.4.7, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Estabilidade e desempenho

- **Projetos grandes não deixam mais o computador no máximo:** Quando a IA pesquisava ou alterava código em um projeto muito grande, o Breezell podia fazer várias pesquisas ao mesmo tempo: o processador ficava no máximo e, às vezes, o resultado não chegava. Agora as pesquisas se revezam e deixam parte do processador para os outros programas, e os resultados chegam. Pesquisar em uma pasta pequena continua imediato.
- **Menos trabalho depois de uma alteração:** Quando a IA altera várias funções de uma vez, uma única pesquisa encontra tudo o que ainda as usa. Se o projeto for grande demais para verificar rápido, essa verificação é deixada de lado em vez de ocupar o computador à toa.
- **Parar funciona na hora:** Ao parar a resposta, a pesquisa de texto em andamento termina na hora e não continua mais em segundo plano.

## 1.4.785 · Hot Update · 2027-01-01

Uma atualização rápida para a 1.4.7, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

**Esta versão altera grande parte do código central e melhora o uso do Codex. Se encontrar um problema, volte para a versão anterior e nos avise: abra Box ▸ Atualizações, verifique as atualizações e escolha 1.4.784 em «Mudar para outra versão». Se a atualização for oferecida de novo, clique em «Agora não».**

### Chat

- **O Codex e o GPT não ficam mais andando em círculos:** Em tarefas longas com login do Codex ou outros modelos GPT, a IA podia esquecer arquivos que tinha acabado de ler quando cerca de metade do chat já estava usada, e olhar os mesmos sem parar. Isso foi corrigido. Se mesmo assim ela consultar as mesmas coisas repetidamente, o Breezell primeiro a avisa e, se não houver avanço, a interrompe.
- **Os resumos ficam à vista:** Quando a IA já tinha escrito o resumo e um comando em segundo plano a fazia acrescentar mais uma frase, o resumo era recolhido em «Worked for». Agora ele fica de fora.
- **Dá para ver o andamento da verificação de uma revisão:** Enquanto os problemas encontrados são verificados, aparecem a etapa atual e o tempo gasto. Se falhar, há mais uma tentativa; se falhar de novo, o motivo é mostrado e «Repetir só a verificação» evita refazer toda a revisão.

### Código

- **A busca acerta mais cedo:** Quando a IA busca no seu código, os resultados mais relevantes vêm primeiro. Se nada for encontrado, ela mesma busca de novo de outro jeito e mostra nomes parecidos. Ela também pode ler uma função ou classe diretamente pelo nome.
- **Arquivos somente leitura são informados como tal:** Se a IA precisa alterar um arquivo que você marcou como somente leitura, agora ela diz que não pode, em vez de mostrar a alteração como feita enquanto o arquivo continua igual.

### Estabilidade e desempenho

- **Arquivos grandes usam menos memória:** Ao alterar um arquivo muito grande, agora só a parte que muda é processada, com muito menos memória.
- **O uso de memória se adapta ao seu computador:** Com bastante memória livre, o Breezell mantém mais coisas à mão e fica mais rápido. Quando ela falta, ele primeiro libera memória; o trabalho grande espera e continua sozinho depois, e as respostas em andamento não são cortadas.
- **Mais coisas são mantidas após um fechamento inesperado:** Os chats são salvos com mais frequência, e as alterações que você ainda não manteve nem descartou voltam quando o Breezell é aberto de novo.
- **Imagens grandes são coladas mais rápido:** Colar várias imagens grandes de uma vez leva cerca de um quarto do tempo.
- **Dois chats ao mesmo tempo não se misturam mais:** Com dois chats em andamento ao mesmo tempo, o que a IA passava às ferramentas podia se misturar. Isso foi corrigido.

## 1.4.784 · Hot Update · 2026-12-31

Uma atualização rápida para a 1.4.7, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Chat

- **A compactação não fica mais parada em 95%:** Ao serem compactados, chats muito longos costumavam ficar vários minutos em 95%. Agora continuam em segundos, e Parar funciona na hora durante a compactação.
- **Chats com imagens não são mais compactados sem parar:** Depois de ver imagens ou capturas de tela, o resultado da compactação é mantido como deve: a IA não compacta de novo a cada passo nem esquece o que já fez.
- **Execuções longas mais estáveis:** Em tarefas longas, como as que passam a noite rodando, imagens já usadas, subagentes concluídos e terminais fechados liberam a memória em vez de acumular.
- **Dá para ver o que está em execução:** Em um chat do Claude Code, o comando em execução aparece com o nome e o tempo desse passo, em vez de mostrar «Deciding next step» o tempo todo.

## 1.4.783 · Hot Update · 2026-12-31

Uma atualização rápida para a 1.4.7, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Chat

- **O chat não fica mais parado ao ler um subagente:** Quando a IA lê um subagente, o chat principal ou suas memórias e o computador está ocupado ou sem rede, ela continua com o que tem em vez de deixar o chat inteiro parado.
- **O progresso pode ser lido a qualquer momento:** O agente principal e os subagentes podem ler um ao outro enquanto o outro ainda trabalha, sem tentar várias vezes.
- **O texto colado não afeta mais o registro do chat:** O texto colado do Word ou de uma página da web pode ter quebras de linha especiais; agora o chat é atualizado e lido corretamente com elas.

## 1.4.782 · Hot Update · 2026-12-31

Uma atualização rápida para a 1.4.7, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Chat

- **Os nomes de arquivo de uma resposta abrem:** Quando a IA lista imagens ou arquivos pelo nome, um clique os abre da pasta que a resposta cita, também os arquivos do projeto que o Git ignora. Se um arquivo não for encontrado, o Breezell avisa.
- **Legível em um painel estreito:** A página de um subagente agora se ajusta em um painel estreito: o texto não fica mais com uma letra por linha e os botões continuam à vista.

## 1.4.781 · Hot Update · 2026-12-31

Uma atualização rápida para a 1.4.7, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Chat

- **"Enviar agora" com um só clique:** Enquanto a IA responde, também com subagentes trabalhando, "Enviar agora" em uma mensagem na fila mostra na hora que ela está sendo enviada, e a mensagem e os anexos não voltam mais para a caixa de texto.
- **Editar e reenviar sem travar:** Alterar uma mensagem enviada e enviá-la de novo não trava mais, a caixa de edição não se fecha sozinha e basta um clique.
- **Mensagens anteriores continuam à vista:** Vá para uma mensagem anterior enquanto a IA responde, e a tela fica onde você está lendo.
- **Fluido mesmo após muito uso:** Com um histórico longo, as janelas não param mais por um instante de tempos em tempos.
- **Copiar imagens voltou a funcionar:** As imagens do chat, do navegador e do Image Studio podem ser copiadas.
- **Progresso certo quando o Claude Code compacta um chat:** O progresso não recomeça mais repetidamente.

### Controle da tela

- **Não para mais sozinho enquanto espera:** Quando a IA espera mais tempo por algo na tela, ela não para mais de repente nem diz que você a parou.
- **"Coloque na área de trabalho" não interrompe mais a programação:** Se você pedir o resultado na área de trabalho enquanto programa, a IA continua com arquivos e comandos. Quando você pede para controlar a tela, ela ainda usa só o mouse e o teclado.

### Outros

- **Atualização do editor:** O editor agora usa o VS Code 1.151.1, com as correções de segurança.
- **As etapas se recolhem por completo:** Ao fechar um grupo de etapas em um chat, o que estava aberto dentro dele também se fecha.
- **Memórias corretas depois de reverter:** Reverter uma mensagem que você tinha enviado de novo não traz mais de volta a memória antiga que ela havia substituído.

## 1.4.780 · Hot Update · 2026-12-30

Uma atualização rápida para a 1.4.7, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

**Esta versão altera parte do código central e tem um desempenho muito melhor. Se encontrar um problema, avise-nos logo e volte para a versão anterior: abra Box ▸ Atualizações, verifique as atualizações e escolha 1.4.779 em «Mudar para outra versão». Se a atualização for oferecida de novo, clique em «Agora não».**

### Mapa da conversa

- **O mapa cresce enquanto a IA responde:** Ao enviar uma pergunta, o mapa é atualizado junto com a resposta, sem esperar o fim, nas três visualizações. O próprio computador desenha o mapa, sem gastar tokens.
- **A visualização acompanha o que está sendo escrito:** Se você arrastar, mudar o zoom ou selecionar algo, o mapa fica onde você está olhando. Clique em "Acompanhar o que está sendo escrito" para alcançar a resposta de novo.

### Correções

- **As páginas dos plugins voltam a abrir:** O Breezell Office e as páginas de outros plugins não deixam mais de aparecer por causa do erro "Could not register service worker".
- **Mais fluidez ao ler memórias:** Com muitas memórias, a janela para bem menos enquanto a IA as lê, e usa menos memória do computador.
- **Funciona mesmo com o relógio errado:** A verificação do plano não falha mais quando o relógio do computador está horas fora do certo.
- **Listas longas mais fluidas:** Muitos arquivos alterados, um histórico longo do Git ou uma revisão de código grande abrem e rolam com mais fluidez.

## 1.4.779 · Hot Update · 2026-12-30

Uma atualização rápida para a 1.4.7, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Mapa da conversa

- **A conversa como um desenho:** Clique no botão do mapa abaixo de uma resposta, ou escolha "Mostrar como mapa" na linha do título da conversa ou no menu da lista de conversas. O próprio computador desenha o mapa, sem gastar tokens.
- **Três visualizações:** "Mapa mental" resume uma resposta, "Tela" mostra a conversa inteira com suas ramificações e "Mapa do trabalho" lista os arquivos que a IA leu ou alterou e os comandos que executou. Alterne entre elas no canto superior esquerdo.
- **Continue a partir do mapa:** Clique em um item para ler, ir para a mensagem, perguntar sobre ele ou continuar dali. Você também pode salvar o mapa como imagem, imagem vetorial ou estrutura de tópicos.

### Correções

- **A janela não trava mais enquanto a IA lê arquivos:** Um arquivo com um texto muito longo sem pontuação nem quebras de linha não deixa mais a janela sem responder, nem prende a conversa por muito tempo na exploração.
- **Ir para uma mensagem ficou mais preciso:** Ir para uma mensagem pela página de memória do Box funciona mesmo com a conversa ainda abrindo.
- **Arquivos novos aparecem como novos:** Os arquivos que a IA cria não aparecem mais como modificados.

## 1.4.778 · Hot Update · 2026-12-29

Uma atualização rápida para a 1.4.7, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Conversas longas

- **Menos compressões, no momento certo:** Quando um serviço aceita menos contexto do que você configurou, o Breezell guarda esse limite e avisa você, em vez de comprimir a conversa várias vezes. Diante de um limite por minuto, ele espera e envia de novo, sem comprimir. Quando um serviço informa um uso muito acima do real, a compressão se antecipa com muito menos frequência.
- **Mais erros resolvidos sozinhos:** O Breezell reconhece mais erros de "conversa longa demais", também em chinês: comprime a conversa e continua, em vez de interrompê-la.

### Estabilidade

- **Continuar após a janela fechar:** Se uma janela fechar ou travar antes de terminar uma resposta, o que foi escrito fica na conversa. Abra de novo e clique em "Continuar resposta".

### Plugins

- **As imagens não piscam mais:** Ao passar de uma imagem para outra da mesma pasta em uma aba do Breezell Office, a página não pisca mais.
- **Por que um modelo não responde:** Quando o modelo de um plugin não está disponível, a mensagem diz o motivo, por exemplo que você não entrou na conta ou que não há conexão.

## App do celular 1.0.31 · 2026-12-28

- Ao trabalhar em "Este celular", uma mensagem ao Agent conecta ao seu computador automaticamente, também pelo Breezell remote. Não é mais preciso mudar antes para o computador.
- Se ainda não há modelos, no primeiro uso o app se conecta para obter os do seu computador e, enquanto isso, avisa que está conectando.
- Uma conexão do Breezell remote feita assim termina após cerca de um minuto sem uso, e o tempo não continua contando.
- Breezell Office: os slides não tremem mais ao mover um objeto, e as listas suspensas longas têm a mesma aparência do restante.
- O espaço de trabalho no celular requer o Android 8 ou mais recente e o Breezell 1.4.777 ou mais recente no computador.

## 1.4.777 · Hot Update · 2026-12-28

Uma atualização rápida para a 1.4.7, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Um espaço de trabalho no celular (app para Android 1.0.30)

- **Programar no próprio celular:** A tela inicial do app agora oferece "Este celular". Projetos, arquivos e conversas ficam guardados nele: leia arquivos, edite código, use um terminal e o Git, ou deixe o Agent fazer o trabalho.
- **Com os modelos do seu computador:** Com o celular conectado a este computador, o Agent do celular usa os modelos configurados aqui e nenhuma chave é enviada ao celular. Ative ou desative "Usar os modelos deste computador no celular" na página do celular no Box.

### Controle da tela do celular

- **Controle ao vivo:** O Agent consegue acompanhar o que se move na tela do celular, como um jogo simples. É preciso ter o Android 11 ou mais recente, e o celular pergunta antes se a tela pode ser gravada. Toque na tela ou aperte Parar e ele solta.

## 1.4.776 · Hot Update · 2026-12-28

Uma atualização rápida para a 1.4.7, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Tela inicial

- **Tela inicial no Mac:** Em alguns Macs, um retângulo claro cobria cada letra de BREEZELL durante a abertura. Isso foi corrigido.

### App para celular e versão web 1.0.28

- **Arquivos de escritório:** Abra, edite e salve arquivos do Excel, Word, PowerPoint, PDF e imagens, do computador e do GitHub.
- **Controle do celular (app):** A IA abre um app sem configurar nada antes; para o resto, o celular pergunta e continua quando você permite.
- **Edição de código:** O código continua colorido durante a edição, e arquivos grandes ficam fluidos ao digitar. Cada bloco de código da resposta tem um botão de copiar.
- **Conexão:** Quando o computador para de responder ou a rede cai, isso é percebido e a conexão é refeita, em vez de mostrar "Conectado" para sempre.

## 1.4.775 · Hot Update · 2026-12-28

Uma atualização rápida para a 1.4.7, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Arquivos de escritório

- **O plugin Breezell Office:** Novidade no mercado de plugins: abra e edite planilhas, documentos, apresentações, PDF e imagens no Breezell. Pergunte na conversa sobre o que você selecionar ou deixe o Agent alterar.
- **Abrir arquivos direto do computador:** Com o plugin instalado, escolha os tipos de arquivo no menu da barra de um arquivo aberto. Depois, um clique duplo abre o arquivo em uma pequena janela própria, sem iniciar o editor.

### Conversas

- **Citar imagens e PDF:** Pressione Ctrl+L (Cmd+L no Mac) em uma imagem ou um PDF para adicionar o arquivo à caixa de mensagem.
- **Quando o saldo acaba:** Se o provedor informa que o saldo ou a cota acabou, isso é mostrado como é, e não como uma chave recusada.
- **Projetos no WSL:** As mudanças que o Agent faz com um script e que aguardam sua decisão agora podem ser mantidas ou desfeitas normalmente.

### Plugins

- **Ícones dos plugins:** A página de plugins no Box mostra o ícone próprio de cada plugin instalado.

## 1.4.774 · Hot Update · 2026-12-27

Uma atualização rápida para a 1.4.7, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Conversas

- **Conversas com muitas imagens:** Uma execução longa, a mesma conversa aberta em duas janelas ou um plugin que lê conversas não esgotam mais a memória nem fecham a janela.
- **Abrir uma conversa muito grande:** Aberta a partir de outro projeto, ela não fica mais parada no carregamento.
- **Resumo automático da conversa:** O que o modelo acabou de receber e ainda não leu é mantido inteiro sempre que possível, então ele lê menos coisas duas vezes.

### Limites de uso

- **Você vê quando volta:** Quando a conta com que você entrou esgota o limite, você vê o horário aproximado em que ele é renovado, e o Breezell para de tentar repetidamente. Se faltarem menos de dois minutos, ele espera e continua sozinho.

### Revisão de mudanças

- **Uma nova revisão conhece as anteriores:** Ela sabe o que foi relatado, o que foi entregue ao Agent para corrigir e quais arquivos mudaram depois.
- **Você sabe quando parar:** Se uma nova revisão não encontra nada grave, o relatório diz que você pode parar quando estes problemas forem corrigidos.

## 1.4.773 · Hot Update · 2026-12-26

Uma atualização rápida para a 1.4.7, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

**Esta versão atualiza a maior parte do código central para que tudo fique o mais fluido possível, e testes completos não encontraram problemas. Se algo der errado, avise-nos e volte por enquanto para a versão anterior: abra Box ▸ Atualizações, verifique as atualizações e escolha 1.4.772 em «Mudar para outra versão». Se a atualização for oferecida de novo, clique em «Agora não».**

### Conversas

- **Sem travar com muitas conversas:** Salvar a lista de conversas não para mais a janela por segundos e usa muito menos memória.
- **Mais difíceis de perder:** Mensagens novas são salvas mais cedo. Se não for possível salvá-las por vários minutos, você é avisado.
- **Uma conversa que não abre:** Você vê se ela apenas não pôde ser lida ou se as mensagens não existem mais, e pode tentar de novo ou removê-la da lista.
- **Digitação em chinês:** Corrigido: depois que o Breezell ficava ocupado, o método de entrada só digitava letras latinas. O fim de uma resposta não interrompe mais o que você digita em outro campo.

### Serviços de modelos configurados por você

- **«Longo demais» por engano:** Com modelos que raciocinam, como DeepSeek, Kimi, GLM e Qwen, o raciocínio não é mais contado duas vezes, o que barrava mensagens com «Request not sent».
- **Ajustes que um serviço recusa:** Quando um serviço não aceita o limite de saída ou os ajustes de raciocínio, o Breezell os adapta e envia de novo. Você é avisado se o seu ajuste de raciocínio mudou.

### Suas chaves e o celular

- **As chaves ficam no computador:** Com «Enviar chaves ao celular» desativado, mudar o endereço de um serviço pelo celular exige digitar a chave de novo, e as chaves salvas nunca vão para o novo endereço. O backup das configurações também precisa dessa opção.
- **Sem login, sem conexão:** O celular conectado é desconectado quando o login dele termina ou o computador muda de conta.

### Estabilidade

- **Salvar as configurações:** Com várias janelas abertas, as configurações e a lista de conversas não ficam mais sem salvar quando o banco de dados está ocupado.
- **Fechar o Breezell:** Corrigida uma falha ocasional no Windows ao fechar.

### App do celular 1.0.20

- **Em segundo plano:** O app não fecha mais sozinho quando fica conectado por muito tempo.
- **Deslizar para pagar:** No controle da tela do celular, deslizar para pagar ou confirmar pergunta a você antes.
- **Texto não salvo:** Ele continua lá ao abrir mais arquivos, e fechar uma aba pergunta se você quer salvar.
- **Android antigo:** Uma resposta não deixa mais a tela em branco.

## 1.4.772 · Hot Update · 2026-12-24

Uma atualização rápida para a 1.4.7, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

**Esta versão refaz parte do código central. Se algo der errado, volte para a 1.4.771: abra Box ▸ Atualizações, verifique as atualizações e escolha 1.4.771 em «Mudar para outra versão». Se a atualização for oferecida de novo, clique em «Agora não».**

### Controle da tela do celular (app 1.0.19)

- **Escolha a tela:** Ao lado da caixa de mensagem no celular, escolha este celular, o computador ou nenhuma tela. Só a escolhida é usada.
- **Abrir apps:** Diga qual app você quer: ele abre e o trabalho continua ali, em tela cheia ou em uma janela pequena. No iPhone só é possível abrir apps.
- **Pergunta antes:** Pergunta antes de pagar, apagar ou enviar, por cima do app em uso.
- **O que ele vê:** Só enquanto trabalha, vê a tela com os nomes dos botões e campos. As senhas são sempre digitadas por você.

### App do celular

- **Continua em segundo plano:** A conexão e os avisos de conclusão não param mais ao trocar de app ou apagar a tela.
- **Enviar imagens:** Se o modelo escolhido não consegue ver imagens, você é avisado. Imagens maiores enviadas antes voltam a aparecer na conversa.

### Mais fluido e leve

- **Interface:** Box, menus, terminal e conversas longas abrem e rolam com mais fluidez.
- **Energia:** Menos trabalho para o processador durante as respostas e em repouso.
- **Memória:** Arquivos fechados liberam memória, e vários subagentes ao mesmo tempo usam menos.

### Modelos

- **Kimi K3.2 Flash:** Disponível, com imagens e vídeo.
- **Step 5:** Cinco níveis de raciocínio, e disponível no AIHubMix e no Together.
- **GLM-5.4:** Disponível no OpenRouter e no AIHubMix, com o preço correto.

## 1.4.771 · Hot Update · 2026-12-23

Uma atualização rápida para a 1.4.7, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Revisar alterações (modo Analisar)

- **Revise o seu próprio trabalho:** No modo Analisar, clique em "Revisar alterações" e escolha as alterações não confirmadas, o branch atual, um commit ou as alterações desta conversa. Cada problema aparece com o lugar no código e é conferido mais uma vez. Funciona também em conversas antigas.
- **Passe os problemas para outro modo:** Escolha os que quer corrigir e passe direto para Agent, Emaranhamento ou Mito.
- **Revisão aprofundada:** Ative no menu de "Revisar alterações". Vários revisores dividem o trabalho e encontram mais, com um uso de três a quatro vezes maior.

### Uso das contas

- **Quanto cada conta usou:** Em Box ▸ Modelos, abra um login como OpenAI Codex ou GitHub Copilot para ver quanto cada conta usou e quando reinicia, e trocar entre elas.
- **Troque de conta no chat:** Clique no uso ao lado da caixa de mensagem para ver todas as contas. Quando a atual está quase no fim, o Breezell sugere qual usar.

### Controle do computador (Computer Use)

- **Mac:** Cliques e digitação voltaram a funcionar, e o controle de tela em tempo real (experimental) já está disponível.
- **Linux:** Corrigido: o Computer Use não funcionava.

### Correções

- **Terminal sem saída:** Na primeira vez que um terminal é usado em uma pasta nova, a pergunta de confiança aparece na sua frente, e o comando não fica mais esperando.
- **Memória:** O Breezell usa menos memória em sessões longas.
- **Descartar alterações:** Um arquivo de plano reescrito volta ao conteúdo anterior em vez de ser excluído. Se um arquivo não puder ser restaurado, os outros são restaurados mesmo assim.
- **Raciocínio do Claude:** Os modelos Claude mais novos não param mais de raciocinar no meio de uma conversa que usa ferramentas.

### App do celular e versão web 1.0.18

- **Revisar alterações:** Revise suas alterações pelo celular e passe os problemas para outro modo.
- **Rejeitar tudo:** No fim, mostra quais arquivos não puderam ser restaurados e por quê.

## 1.4.770 · Hot Update · 2026-12-22

Uma atualização rápida para a 1.4.7, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Descartar e manter

- **Descartar tudo preserva o que você manteve:** Agora só desfaz as mudanças que você ainda não decidiu. Tudo o que você manteve antes continua lá.
- **Mudanças isoladas com precisão:** Descartar, manter ou restaurar uma mudança afeta só ela. Arquivos e imagens renomeados, excluídos ou recriados também voltam corretamente.
- **Igual em todo lugar:** O editor, a revisão de código e o celular mostram o mesmo resultado do que foi mantido e descartado.

### Recursos experimentais (Box ▸ Experimental, desligados por padrão)

- **Controle de tela em tempo real:** Ative em Computer Use. O modelo faz várias ações de uma vez, fica mais rápido e acompanha telas em movimento, como jogos. Se você mexer o mouse, ele espera.
- **Entrada de voz:** Toque no microfone da caixa de mensagem e o que você disser é digitado nela. Por padrão, sua voz é reconhecida só no seu computador.
- **Verificações mais rápidas:** Depois de alterar código, o modelo executa só os testes que a mudança pode afetar e diz quais rodou e quais pulou.
- **Controle do celular:** O modelo pode usar seu celular Android por você. Precisa do app 1.0.17 e, no celular, de Este celular ▸ Controle da tela ativado.

### Chat

- **Links de arquivos nas respostas:** Os arquivos citados em uma resposta abrem melhor, inclusive os da área de trabalho.
- **Conversas referenciadas:** A conversa que você referencia aparece pelo título, e fica claro qual é.
- **Entende "não controle minha tela":** Se você pedir, o modelo não mexe na sua tela.
- **Muitos subagentes ao mesmo tempo:** Quando a janela fica com pouca memória, menos deles rodam juntos, e trabalhos longos são menos interrompidos.
- **Terminal:** Um comando interrompido por uma nova mensagem não aparece mais como parado por você, e a saída em chinês não tem espaços a mais.

### App do celular e versão web 1.0.17

- **Entrada de voz:** Agora dá para ditar suas mensagens no celular.
- **Contas conectadas:** Defina pelo celular o nome, a rede e os modelos de cada conta e veja quando o login foi perdido.
- **Documentos do Mito:** Veja em qual branch eles estão salvos e envie-a dali mesmo.

## 1.4.769 · Hot Update · 2026-12-21

Uma atualização rápida para a 1.4.7, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Claude Opus 5.6 e Sonnet 5.6

- **Dois modelos novos:** Use-os com Breezell, Anthropic, OpenRouter, OpenCode Zen e Microsoft Foundry; chaves de API personalizadas também os reconhecem. Se não aparecerem na lista, ative-os no Box, na página de modelos.
- **Raciocínios longos não são mais interrompidos:** Esses dois modelos não mostram nada enquanto pensam. Agora o Breezell espera até terminarem, em vez de recomeçar no meio.

### Gemini

- **Gemini Helium e Gemini 4 Carbon:** Os dois podem ser escolhidos nas listas do OpenRouter e do Vertex AI, e o AIHubMix agora tem o Gemini Helium.
- **Custos corretos:** O custo do Gemini 4 Carbon e do Gemini 4 Argon segue os preços atuais do Google. Antes aparecia só a metade.

### Terminal

- **Tarefas longas rodam separadas:** O modelo dá a cada tarefa longa um comando próprio: o que termina antes pode ser usado antes e o progresso fica visível.
- **Tempo de espera mais claro:** Enquanto um comando é aguardado, aparece quanto ele ainda pode demorar no máximo, e não parece mais travado.

## 1.4.768 · Hot Update · 2026-12-21

Uma atualização rápida para a 1.4.7, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Contas conectadas

- **Importar e exportar:** O pool de contas do Box ganhou «Importar contas…» e «Exportar contas…». Dá para lidar com várias contas de uma vez, e o arquivo exportado pode ser protegido com uma frase secreta. O auth.json do Codex e os arquivos exportados de várias ferramentas comuns podem ser lidos. Ao importar uma conta do ChatGPT, a ferramenta de origem é desconectada; para evitar isso, marque «Só token de acesso». Contas do Claude não podem ser importadas nem exportadas.
- **Ajustes de cada conta:** Você pode dar um nome à conta, escolher a rede e os modelos que ela oferece e limitar quantas contas trabalham ao mesmo tempo. Quando uma conta perde o login, você é avisado uma vez.
- **Uma chave ligada a uma conta:** A chave que você dá a outra ferramenta pode usar sempre a mesma conta, sem nunca passar para outra.
- **Usar no Codex:** Escolha uma conta do ChatGPT do pool e passe-a para o Codex. O arquivo de login que o Codex tinha é copiado antes.

### Modo Mito

- **Encontra melhor o código que já existe:** Antes de escrever, o Mito compara a sua mensagem com as funções e os tipos do projeto. Encontra também o código cujo nome não diz para que serve, e assim menos coisa é escrita em duplicidade.
- **Os arquivos dele ficam fora das suas alterações do Git:** Os documentos e regras que o Mito escreve são salvos em um branch próprio, breezell-myth. Eles não aparecem mais nas suas alterações nem são enviados sozinhos; você decide na página «Documentos» do Skynet.
- **Arquivos que já tinham commit:** Se o histórico do Git do projeto já tem arquivos do Mito, você é perguntado uma vez se quer movê-los. Nada acontece com eles sem a sua resposta. O branch próprio pode ser desativado no Box, nas opções de recursos.
- **A busca continua após uma queda de conexão:** Se a conexão cair enquanto o Mito procura código existente, ele tenta de novo sozinho, sem ficar parado até você clicar em tentar de novo.

### Login do Google para o Gemini removido

- **Use uma chave de API:** As duas formas de entrar no Gemini com uma conta do Google foram removidas. O Gemini com chave de API funciona como antes. Nas conversas que usavam o login do Google, escolha o modelo novamente.

### Uso e correções

- **De onde vem o número de uso:** O painel de uso informa se o total vem da API ou é uma estimativa local.
- **Respostas que falhavam por inteiro:** Quando falta algo na resposta de um serviço, ela é exibida normalmente em vez de virar um erro. Se realmente não for possível lê-la, o erro explica o motivo em poucas palavras.

## 1.4.767 · Hot Update · 2026-12-21

Uma atualização rápida para a 1.4.7, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Correções

- **Pedidos no meio do trabalho:** Se você parar uma resposta no meio da lista de tarefas, ou simplesmente enviar algo novo, a IA sabe que ela foi interrompida e quais itens faltam, e pode continuar levando em conta o novo pedido.
- **Outras interrupções:** Uma resposta interrompida enquanto aguardava aprovação, compactava a conversa ou se reconectava, ou porque o Breezell foi fechado, é retomada de onde estava.
- **Claude Code e Gemini:** Usados pelo plugin, eles também continuam o trabalho anterior quando você envia uma mensagem após uma interrupção.

## 1.4.766 · Hot Update · 2026-12-20

Uma atualização rápida para a 1.4.7, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Correções

- **Sessões longas:** Trabalhar por horas, editar muitas vezes um arquivo grande ou ler muitas imagens usa bem menos memória, e a janela não fecha mais por causa disso.
- **Compactação da conversa:** A conversa é compactada quando está quase cheia, não antes, nem de novo logo depois.
- **Modelos GPT:** Em trabalhos longos, a conversa não é mais compactada cedo demais, e os resultados anteriores das ferramentas não se perdem.

## 1.4.765 · Hot Update · 2026-12-19

Uma atualização rápida para a 1.4.7, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Correções

- **Conversas longas:** Com uma API personalizada, a IA lembra as etapas que acabou de concluir e os resultados, e não repete mais a mesma etapa.
- **Compressão:** As conversas não são mais comprimidas cedo demais nem com frequência excessiva.
- **Reverter:** Depois de reverter para uma mensagem e enviar uma nova, a IA continua normalmente.

## 1.4.764 · Hot Update · 2026-12-19

Uma atualização rápida para a 1.4.7, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Novidades

- **Menu de modos de chat:** Ao lado da lista, cada modo explica quando usá-lo e o que você recebe. Também funciona pelo teclado.
- **OpenCode Go e Zen:** Cada plano mostra seus próprios modelos, limites e preços.
- **APIs personalizadas:** Não há mais limite de 50: quando todas estão em uso, outra é adicionada.
- **Subagentes para Claude Code e Gemini:** As conversas deles podem iniciar subagentes do Breezell com o modelo que você escolher. Precisa do Agent Bridge 1.2.14.

### Correções

- **Conversas longas:** Ficou mais fácil continuar depois de compactar, reiniciar ou restaurar: os resultados dos arquivos lidos e dos comandos executados são mantidos.
- **Avisos de parada:** A IA não diz mais que você parou um comando que ela mesma encerrou.
- **Modo Mito:** Ele não continua pesquisando e anotando depois que o trabalho termina, e a verificação de código reutilizável tem um limite.
- **Caixa de chat:** No macOS e no Linux, Enter envia uma mensagem que contém o caminho de um arquivo.
- **Projetos no celular:** Depois da primeira mensagem em um projeto novo, o celular permanece na conversa em vez de voltar para a lista de projetos.
- **Aviso de troca de modo:** Só aparece quando você mesmo troca o modo.
- **Avisos de conclusão:** Ao abrir, você volta à página de onde enviou a mensagem: a página Agents ou o editor.

## 1.4.763 · Hot Update · 2026-12-18

Uma atualização rápida para a 1.4.7, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Novidades

- **Visualização de Markdown:** Código, prévia e edição ao lado da prévia ficam em um só menu, e a posição é mantida durante a edição.
- **Gemini Helium:** Disponível por uma API personalizada, com raciocínio ajustável.
- **Número de subagentes:** Peça à IA para mudar quantos subagentes trabalham ao mesmo tempo (de 1 a 50). A configuração também ficou mais fácil de encontrar no Box.

### Correções

- **Conversas longas:** Com os modelos Claude, uma conversa que ainda tinha espaço era compactada cedo demais ou não podia continuar.
- **Várias janelas:** MCP, navegador, terminais e IA trabalham separadamente em cada janela. Recarregar ou fechar uma não interrompe mais as outras.
- **Salvamento das configurações:** As mudanças feitas em janelas diferentes não se sobrescrevem mais.
- **Arquivos fora do projeto:** Com o acesso desativado, todas as formas de leitura respeitam a configuração.
- **Perguntas do Myth:** Sua resposta, ou o fato de pular uma pergunta, chega à IA uma única vez.
- **Conexão do celular:** Quando o acesso remoto volta a funcionar, o computador se conecta sozinho, sem reiniciar o Breezell.

## 1.4.762 · Hot Update · 2026-12-18

Uma atualização rápida para a 1.4.7, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Melhorado nesta atualização

- **Verificação da assinatura:** Em uma rede lenta, a verificação agora espera a resposta em vez de indicar uma falha.
- **API personalizada:** Maior compatibilidade com servidores de terceiros e menos erros de requisição no modo de raciocínio ou ao enviar imagens.

## 1.4.761 · Hot Update · 2026-12-17

Esta atualização para a versão 1.4.7 dispensa a reinstalação. Você também pode verificá-la em «Atualizações», na parte inferior da barra lateral do Box.

### Melhorado nesta atualização

- **Verificação da assinatura** Se a conexão estiver instável, o editor tentará outra rota. Se o tempo de espera se esgotar, tente novamente quando a conexão voltar. Em geral, não será preciso entrar na conta de novo.
- **Solicitações simultâneas** Quando várias solicitações compartilham uma verificação da assinatura, cancelar uma delas não interrompe mais a verificação das outras.
- **Controle da área de trabalho do Windows** O assistente de controle da área de trabalho agora é atualizado junto com o editor para evitar que uma versão antiga impeça o início do controle.

## 1.4.760 · Hot Update · 2026-12-17

Esta atualização para a versão 1.4.7 dispensa a reinstalação. Você também pode verificá-la em «Atualizações», na parte inferior da barra lateral do Box.

### Conversa e edição

- **Prévia do Markdown** Alterne entre edição e prévia na mesma aba sem perder o histórico de ações que podem ser desfeitas. Os links para uma linha específica no chat abrem o código-fonte.
- **Conversas longas** O resumo prioriza as instruções recentes, as correções e os anexos relevantes. Em caso de interrupção, o último resumo completo é mantido. Se o conteúdo essencial ultrapassar o limite, o Breezell avisa e preserva a mensagem original.
- **Modo Mito** Pule a verificação de reutilização a qualquer momento e consulte as etapas concluídas. Passe o mouse sobre um nó para destacar suas conexões. Ao copiar o gráfico, o código Mermaid é preservado.
- **Capturas de tela e seleção** As capturas mantêm as proporções originais. As de comandos em segundo plano aparecem com os resultados. A barra de seleção evita cobrir os botões para aceitar e rejeitar alterações.

### Configurações, grupos e ferramentas

- **Salvamento em várias janelas** Dados antigos têm menos chance de sobrescrever alterações nas configurações do Box ou nos grupos de projetos. Antes de reiniciar, o Breezell aguarda o salvamento. Se houver falha ou o tempo se esgotar, ele avisa e mantém a janela aberta.
- **Pasta de dados no Windows** Se a pasta escolhida não tiver banco de configurações nem backup e o Breezell encontrar os dados anteriores, você poderá voltar à pasta antiga, começar do zero na atual ou sair. As duas pastas serão mantidas.
- **Configurações do Box** Descreva o comportamento que deseja mudar. O assistente encontra as opções, pede sua confirmação e informa quais alterações foram salvas.
- **Modelos e pool de contas** Plugins compatíveis mostram os limites do modelo abaixo do campo de mensagem. O saldo zero deixa de gerar alertas indevidos nos modelos em promoção gratuita. Os exemplos acompanham o modelo selecionado e o gateway integrado tenta iniciar de novo se houver falha.
- **Área de trabalho e navegador** Configure a aprovação automática separadamente. Quando você devolve o controle, o assistente confere a janela e a tela novamente e para de repetir ações sem resultado.

## 1.4.759 · Hot Update · 2026-12-16

Uma atualização rápida para a 1.4.7, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Melhorado nesta atualização

- **Menor consumo com sua própria API:** Mais modelos conectados com sua própria API podem reaproveitar o que já processaram antes na mesma tarefa, então tarefas longas com muitos passos com ferramentas consomem bem menos tokens e as respostas costumam chegar mais rápido.

## 1.4.758 · Hot Update · 2026-12-16

Uma atualização rápida para a 1.4.7, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Melhorado nesta atualização

- **Tarefas longas mais estáveis com sua própria API:** Modelos de raciocínio conectados com sua própria API mantêm a linha de raciocínio de um passo com ferramentas para o seguinte, e as configurações de raciocínio funcionam com mais serviços.
- **Verificação de código mais completa:** Depois de editar arquivos JavaScript de um projeto local, o Agent encontra os pontos que não batem mais com outro arquivo, como um nome ou um parâmetro, e os corrige antes de seguir, então menos páginas acabam em branco no final.
- **Projetos novos são executados antes da entrega:** Ao criar um projeto em uma pasta vazia, o Agent instala os pacotes necessários e executa o resultado; páginas web e jogos pequenos são abertos primeiro para verificar se há erros.

## 1.4.757 · Hot Update · 2026-12-16

Uma atualização rápida para a 1.4.7, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Corrigido nesta atualização

- **Erros de respostas vazias:** Quando um modelo devolve uma resposta vazia, o erro não diz mais apenas «Check backend logs for details». Ele explica o que aconteceu: a API contou tokens de saída mas não enviou conteúdo, o modelo só raciocinou e não escreveu a resposta, a solicitação ficou aberta por um tempo e depois foi fechada, ou nada chegou. Em seguida mostra a estrutura da resposta (só nomes de campos e tamanhos, nunca o conteúdo), então com sua própria chave de API fica mais fácil saber de que lado a resposta se perdeu. Se ainda falhar depois das novas tentativas automáticas, o erro também informa quantas vezes ela foi enviada.

## 1.4.756 · Hot Update · 2026-12-15

Uma atualização rápida para a 1.4.7, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Corrigido nesta atualização

- **Páginas do Box:** Na 1.4.755 a maioria das páginas do Box não abria (aparecia «Failed to fetch dynamically imported module»); nesta versão elas voltam a abrir. O texto formatado do chat e algumas ações de salvar arquivos podiam falhar do mesmo jeito e também foram corrigidos.

A 1.4.755 foi retirada; todo o resto que ela trazia está incluído nesta versão, veja a 1.4.755 abaixo.

## 1.4.755 · Hot Update · 2026-12-15

Uma atualização rápida para a 1.4.7, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Destaques

- **O pool de contas funciona completo sem plugin:** «Conectar agentes» e «Compartilhar API», em Box ▸ Modelos ▸ Pool de contas, funcionam direto. Para o pool de contas continuar rodando com o Breezell fechado, instale também o plugin «Breezell Model Gateway»: ele vira um aplicativo próprio na sua área de trabalho.
- **Chega de travamentos que exigiam reiniciar:** Com várias janelas abertas, às vezes tudo travava, «Box ▸ Plugins ▸ Instalados» ficava carregando sem parar e as mensagens não eram enviadas. Agora o Breezell se recupera sozinho.
- **Modo Mito:** Toda página de análise tem seu gráfico de relações e sua decisão.

### Pool de contas e Compartilhar API

- **Sem plugin:** «Conectar agentes» e «Compartilhar API» funcionam direto no Breezell, sem instalar plugin.
- **Compartilhar API:** A nova aba «Compartilhar API» emite uma chave com um clique. Cada chave tem seus próprios modelos, limites e data de término, pode ser pausada e também funciona por um túnel.
- **Grupos de roteamento:** O pool de contas ganhou grupos de roteamento, pode servir de gateway de modelos para outros agentes e aceita mais tipos de login.
- **Páginas:** As páginas do pool de contas ficaram mais simples e com um visual único.
- **Login:** O login acompanha as versões mais recentes dos clientes oficiais de cada serviço, então cai com menos frequência.

### Estabilidade

- **Várias janelas:** Com várias janelas abertas, a memória do computador não se esgota mais nem as janelas travam juntas (o mais completo é usar com o Breezell IME 1.2.3).
- **Recupera sozinho:** Se um serviço em segundo plano para, ele volta a funcionar: «Box ▸ Plugins ▸ Instalados», os botões de ativação dos plugins e os servidores MCP compartilhados continuam funcionando sem reiniciar o Breezell, e uma falha ao carregar mostra o motivo e «Tentar novamente».
- **Primeira mensagem:** A primeira mensagem enviada depois de abrir uma janela não a trava mais por um instante.
- **Conversas longas:** A página do chat fica mais fluida em conversas longas e com vários painéis abertos.
- **Subagentes:** Um subagente que para de responder no meio do caminho agora termina o trabalho, em vez de parar num erro que ninguém resolve.
- **Retirar uma mensagem:** Ao retirar uma mensagem em uma conversa carregada de novo do disco, os arquivos também são restaurados corretamente.
- **Windows:** Depois de aplicar uma atualização a quente, «Procurar atualizações» no aplicativo volta a encontrar as versões completas, e as atualizações a quente são instaladas na unidade onde está o Breezell.
- **Servidores remotos Linux:** Quando os componentes do servidor não carregam porque o sistema remoto é antigo ou de outra arquitetura, o Breezell os reinstala uma vez sozinho; se ainda assim não der certo, explica por que o terminal está em branco.

### Modo Mito

- **Páginas de análise:** Toda página de análise termina com o cartão «Resultado da análise», o gráfico de relações e a decisão (antes, ao analisar várias funções ao mesmo tempo, a página que terminava primeiro podia ficar vazia).
- **Menos consumo:** Só as mensagens que podem alterar código levam as informações de reutilização.
- **Documentos de reutilização:** Os documentos de reutilização mantêm títulos e comentários corretos, código duplicado com outro nome também é encontrado, e agentes de plugins (como o Claude Code) também escrevem regras de reutilização.
- **Ao responder perguntas:** Primeiro consulta os documentos de reutilização, depois escreve código que pode ser compartilhado.
- **Skynet:** O Skynet chama o modo Mito pelo nome próprio de cada idioma.

### Modelos e chat

- **Conversas longas demais:** Quando falta espaço para a resposta, a conversa é comprimida primeiro e depois continua, em vez de tentar de novo duas vezes à toa e parar; quando realmente não há espaço, o Breezell diz que a conversa está longa demais em vez de pedir que você troque de modelo.
- **Nível de contexto do chat:** Um nível curto que você mesmo definir muda só o tamanho desse nível e não decide mais com qual nível um chat começa.
- **API personalizada:** Com uma API personalizada, os prompts próprios de um modelo valem mesmo quando o nome dele está escrito de outro jeito.
- **Skills:** Uma skill anexada tem prioridade sobre a abordagem habitual e os subagentes também a seguem; a skill traz a própria pasta e os próprios arquivos; digitar «/nome-da-skill» a anexa.
- **HyperFrames:** As skills do HyperFrames ficam fixadas na versão 0.10.44, não mostram mais mensagens extras quando um agente as executa e funcionam em projetos WSL e SSH.

### Navegador

- **Tabbit e abas compartilhadas:** O Breezell controla diretamente o Tabbit e as abas compartilhadas do navegador.
- **Navegador externo:** O app do celular e a versão web também podem usar o navegador externo, com aprovações e proteções; o chat mostra o que está sendo escrito em vez de só «O modelo ainda está pensando».
- **Cartões de conexão:** Os cartões de conexão do navegador ficaram mais claros, e ações seguidas do navegador aparecem juntas.
- **Abas do agente:** As abas que o agente abre aparecem no tamanho natural, e a prévia interativa virou um link clicável.
- **WSL e SSH:** A automação do navegador também funciona em projetos WSL e SSH.
- **Cloudflare:** O Box se integra ao Cloudflare (Box ▸ Plugins ▸ Aplicativos): a autorização é feita no chat, com skills incluídas.

### Plugins

- **Linhas de status:** Os plugins podem mostrar uma linha de status acima da caixa de chat, como o progresso do Persistent.
- **Páginas de plugins:** Uma página de plugin (como a Ilha de atividade) que às vezes ficava em branco por um erro ao carregar a webview agora volta a aparecer sozinha, sem atualizar o plugin.
- **Mercado de plugins:** Atualizados ao mesmo tempo: Breezell Model Gateway 1.1.0 (novo: o pool de contas como aplicativo de área de trabalho), Breezell IME 1.2.3, Agent Bridge 1.2.9 e Persistent 1.2.0 (antes Objetivo).

### Interface

- **Menus suspensos:** Todos os menus suspensos do Box agora são iguais e funcionam pelo teclado.
- **Primeira inicialização:** A tela de configuração da primeira inicialização fica legível em qualquer tema.
- **Barra de atividades e abas:** O destaque ao passar o mouse na barra de atividades horizontal fica centralizado, e as abas conectadas voltaram a ter bordas.

### App do celular e versão web 1.0.14 (com 1.4.755)

- **Linhas de status:** As linhas de status dos plugins aparecem acima da caixa de chat, e uma mensagem que um plugin enviou sozinho diz quem a enviou.
- **Vídeos:** Os vídeos tocam direto na visualização de arquivos e nas respostas.
- **Nomes dos modos:** Os modos de chat e o modo Mito aparecem com o nome no idioma do celular.
- **Navegador externo:** O navegador externo é compatível.

## 1.4.754 · Hot Update · 2026-12-14

Uma atualização rápida para a 1.4.7, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Nesta atualização

- **Modo Mito:** A verificação de reutilização demora menos: quando uma mensagem tem várias funções a verificar, até três análises as procuram ao mesmo tempo, e cada uma aparece no chat para ser aberta separadamente. Os textos da verificação também ficaram mais claros.
- **DeepSeek-V4.1-Flash-1214:** Suporte à nova versão do Flash da DeepSeek. Na API oficial da DeepSeek e no login com conta DeepSeek, o Flash aparece como «DeepSeek-V4.1-Flash-1214 (deepseek-flash)» e é encontrado por qualquer um dos nomes; o modelo que você já escolheu continua escolhido. Com «Formato da API» em «OpenAI Compatible · /chat/completions», a «Intensidade de raciocínio» definida agora vale.
- **Várias janelas:** Ao alternar entre janelas, a barra de título (menus, central de comandos, o seletor Box | Agents | IDE) não fica mais apagada; no Windows e no Linux os botões da janela no canto superior direito não mostram mais um bloco cinza nem ficam escurecidos depois de recarregar a janela com uma caixa de diálogo aberta.

## 1.4.753 · Hot Update · 2026-12-12

Uma atualização rápida para a 1.4.7, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Destaques

- **Início mais rápido:** O Breezell fica pronto para uso muito antes depois de abrir: menos de 1 segundo em vez de cerca de 6 no nosso computador de teste, e com menos memória.
- **Imagens na própria resposta:** As capturas do agente e os arquivos de imagem do projeto aparecem na resposta, e um clique abre no tamanho original. O app e a versão web 1.0.13 também mostram.
- **Links de caminhos abrem o arquivo certo:** Um caminho na resposta abre o arquivo que ele indica, não outro de mesmo nome em outra pasta, e caminhos do Windows e do WSL não são mais trocados entre si.
- **Abas do navegador usam menos memória:** As abas abertas pelo agente liberam a memória depois de um tempo sem uso e voltam à sua página quando você as abre.

### Navegador

- **Exibição do navegador:** Em Box ▸ Opções de Recursos ▸ Comportamento de Código, escolha Automático (mostra a página quando necessário), Em segundo plano (você abre a página pelo chat) ou Acompanhar (mostra a aba do agente enquanto ele trabalha). Sua escolha anterior é mantida.
- **Quando ele precisa de você:** O agente espera. Conclua o passo na página, escolha Retomar e ele continua.
- **Abas sem uso:** As três últimas abas usadas continuam carregadas. As outras liberam a memória após 10 minutos sem uso, mas a aba, o endereço e os links no chat continuam; ao abrir, a página carrega de novo no mesmo ponto. Uma aba visível, em uso ou em que você digita não é afetada.
- **Verificação de páginas no terminal:** Quando o agente verifica uma página com o Playwright no terminal, as capturas aparecem na resposta. Um projeto deste computador não precisa do Playwright; um projeto do WSL ou SSH precisa.

### Caminhos e imagens nas respostas

- **Arquivos de mesmo nome:** Um caminho com a pasta sempre abre o arquivo daquela pasta. Só o nome abre o arquivo de que a resposta trata.
- **Windows e WSL:** Um caminho do WSL nunca abre um arquivo do Windows de caminho parecido, nem o contrário. E:\ e /mnt/e contam como o mesmo lugar.
- **Mais formas de escrever um caminho:** Pastas em qualquer idioma, números de linha (a.ts:42, a.ts#L42) e caminhos que começam com ~/ abrem corretamente, e um arquivo recém-criado abre ao clicar.
- **Várias capturas:** Capturas seguidas em uma resposta são agrupadas em uma só prévia.

### Chat

- **Tempos de espera:** Um modelo que raciocina ou escreve muito não é mais cortado antes da hora. Todos os provedores seguem as mesmas esperas, ajustadas em Box ▸ Desempenho ▸ Rede e chat ▸ «Espera após o início da resposta» para o raciocínio, o texto da resposta e os argumentos de ferramentas.
- **Respostas interrompidas:** Se uma resposta falha no meio, o que já apareceu fica, e «Continuar resposta» segue dali.
- **Cartões de erro:** Quando um modelo em que você entrou com uma assinatura falha, o cartão diz que o problema foi desse serviço, em vez de dizer que o Breezell não conseguiu enviar sua mensagem.
- **Passos em uma resposta:** Os passos do navegador não pulam mais enquanto a resposta é escrita, e os passos recolhidos e seus tempos ficaram mais simples de ler.

### Contas

- **Visão geral dos modelos:** A visão geral em Box ▸ Modelos mostra as contas de um provedor com imagem, plano e uso, e troca entre elas ali mesmo.
- **Salas compartilhadas:** As contas indicam que seus modelos podem ser compartilhados com os membros de uma sala. A memória não cresce mais sem parar enquanto uma sala compartilhada está ociosa.

### Traduzir e copiar

- **O código fica como está:** Traduzir ou copiar uma mensagem não tira mais caracteres do código, e os passos mantêm a numeração.
- **Idioma da tradução:** Se você pede chinês e o modelo responde em inglês, o Breezell tenta mais uma vez sozinho, e «Traduzir novamente» pede de novo. Traduções longas não deixam mais a página lenta.

### Mais

- **Modo Mito:** A verificação de reutilização explica por que um turno não precisa dela, seu cabeçalho é o mesmo durante e depois, e «Pular» fica ao lado do cronômetro.
- **Temas escuros:** Os temas escuros incluídos têm novas cores: painéis e campos combinam com a barra lateral.
- **Títulos e mensagens de commit:** Com alguns modelos, títulos de conversas e mensagens de commit não ficam mais vazios.
- **Páginas do Box:** Ao voltar para uma página do Box pela aba Modelos ou por outro espaço, ela está onde você a deixou; Skynet ▸ Problemas não rola mais de novo até o problema anterior nem repete a animação dos cartões.
- **Skynet:** O registro de código do Skynet não trava mais a janela nem ocupa centenas de MB de memória.
- **Skills incluídas:** As Skills Superpowers incluídas foram removidas; as outras skills incluídas agora são atualizadas com as atualizações a quente.
- **Painel de notificações:** O painel de notificações escurece a janela por trás sem desfocá-la, então a rolagem fica mais suave.

## 1.4.752 · Hot Update · 2026-12-11

Uma atualização rápida para a 1.4.7, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Destaques

- **Várias contas no celular e na web:** Box ▸ Modelos do app 1.0.12 e da versão web 1.0.12 mostra as contas de um login, troca entre elas, remove uma e adiciona outra pelo celular (Adicionar conta).

### Celular e web

- **Lista e troca:** Abra no celular ou na web um provedor em que você entrou: Contas mostra cada conta conectada neste computador, e a marcada Em uso é a atual. Usar troca para outra e Remover tira a que você não quer mais.
- **Adicionar uma conta pelo celular:** Adicionar conta entra com mais uma conta com os mesmos passos da primeira vez (digite o código ou cole o endereço para onde a página voltou), e a conta em uso continua. Se a conta já estava lá, o app avisa que nenhuma foi adicionada.
- **Versões necessárias:** O app ou a versão web 1.0.12, e o Breezell 1.4.752 no computador. Apps mais antigos continuam funcionando, sem a lista de contas.

## 1.4.751 · Hot Update · 2026-12-11

Uma atualização rápida para a 1.4.7, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Destaques

- **GPT-6.3 Astra:** O modelo carro-chefe mais novo da OpenAI, disponível entre os modelos do Breezell, com uma chave da API da OpenAI, com o login do ChatGPT (Codex) e no OpenRouter.
- **Várias contas por login:** Um cartão de Entrar em Box ▸ Modelos ▸ Provedores aceita mais contas, e um clique alterna entre elas; quando a conta em uso se esgota, as solicitações seguem com a próxima.

### Modelos

- **GPT-6.3 Astra:** Adicionado às listas de modelos do Breezell, da OpenAI, do login do ChatGPT (Codex) e do OpenRouter, antes do GPT-6.2. O preço oficial é o mesmo do GPT-6.2 Astra.
- **Níveis de raciocínio:** O GPT-6.3 Astra sempre raciocina, de Low a Max, com Medium por padrão. Ele não tem modo Pro, então o menu do modelo não mostra mais a troca Standard / Pro.
- **Contexto e Fast:** Começa em 272K, e o menu do modelo pode subir para 1.05M. O Fast está disponível pelo dobro do preço padrão; o GPT-6.3 Astra não tem Ultrafast.
- **Outros provedores:** Quando GitHub Copilot, AIHubMix ou OpenDesign oferecerem o GPT-6.3 Astra, basta adicioná-lo pelo nome: os níveis de raciocínio, o preço e as chamadas de ferramenta seguem a especificação dele.

### Box ▸ Modelos

- **Várias contas:** O botão + de um cartão de Entrar («Entrar com outra conta») adiciona mais uma conta, para Codex, GitHub Copilot, Kimi, Grok, DeepSeek, MiniMax, Muse e OpenRouter. O cartão mostra qual conta está em uso e quantas existem.
- **Alternar e remover:** A lista Contas mostra cada conta e quando ela entrou. «Usar» troca para outra, a marcada «Em uso» é a atual, e uma conta que você não quer mais pode ser removida.
- **Seguir quando uma conta se esgota:** Quando a conta em uso atinge o limite de uso ou de taxa, a solicitação segue com a próxima conta, e um aviso diz qual conta assumiu.
- **O Codex mostra a conta e o plano:** O login do Codex mostra o e-mail e o plano do ChatGPT; dois espaços de trabalho do mesmo e-mail contam como duas contas.

### Chat

- **O Cross-Check para na hora:** Apertar «Pular» ou Parar enquanto o Cross-Check ainda lê arquivos ou se prepara agora o encerra na hora, e o turno não fica mais esperando por ele.

## 1.4.750 · Hot Update · 2026-12-10

Uma atualização rápida para a 1.4.7, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Destaques

- **O modo Mito está aberto:** Em um plano de assinatura, escolha Mito no menu de modos: antes do trabalho ele procura o código que o projeto já tem, antes da resposta verifica se o código seguiu o plano e um modelo independente revisa as mudanças.
- **Skynet:** Box ▸ Skynet desenha como um grafo de conhecimento as capacidades reutilizáveis que o Mito registrou: o código para o qual cada uma aponta, quem a usa e como se relacionam. Você pode referenciá-lo no chat.
- **Novos modelos de imagem e vídeo:** O Image Studio suporta Nano Banana 3 (até 8K, com fundo transparente) e FLUX 3.1 Video.
- **Uma aba Modelos no Box:** No topo do Box dá para alternar entre Box e Modelos. Todas as páginas sobre modelos agora ficam em Modelos, com uma nova página Visão geral.
- **Sem mais «That window is not open.» depois de atualizar ou reiniciar:** Abrir a conversa de outro projeto na página Agents não falha mais com esse erro por cerca de um minuto.

### Modo Mito

- **Quem pode usar:** O modo Mito está aberto aos planos de assinatura. Em uma conta gratuita ele aparece no menu de modos com Requer um plano de assinatura.
- **Verificação de reutilização antes do trabalho:** Antes de trabalhar em uma mensagem, as funcionalidades que ela pede são identificadas, o projeto é pesquisado em busca de código igual ou parecido e decide-se entre reutilizar ou escrever código novo. Quem decide é definido em Box ▸ Opções de Recursos ▸ Mito, em Quem decide a reutilização: Regras do projeto, Perguntar ou Automático. Cada etapa aparece sob a linha de espera e a análise abre em uma página própria.
- **Auditoria de reutilização antes da resposta:** Antes da resposta, o Breezell compara o código do turno com o plano e devolve uma vez à IA o que não o segue. O cartão sob o turno mostra o plano, os resultados e os documentos de reutilização usados.
- **Documentos de reutilização e memória da conversa:** Qual implementação o projeto usa para cada capacidade fica em .breezell/myth/reuse-docs/ e é atualizado com o código. O que vale lembrar da conversa fica em notas (.breezell/myth/memory/) e volta à IA depois de uma dobra.
- **Cross-Check antes da resposta:** Um modelo independente que pode ler o projeto revisa as mudanças de um turno do Mito em relação ao pedido, independentemente do interruptor do próprio Cross-Check.
- **Claude Code e Antigravity CLI:** Com esses agentes de plugin, a auditoria e o Cross-Check antes da resposta também acontecem, e o que encontram volta ao agente para corrigir. Com o Agent Bridge 1.2.8 eles também têm a memória da conversa do Mito.
- **Um interruptor para cada etapa:** Em Box ▸ Opções de Recursos ▸ Mito você liga ou desliga separadamente a verificação antes do trabalho, a análise usar o cache da conversa, a auditoria antes da resposta, manter os documentos de reutilização, a memória da conversa e o Cross-Check antes da resposta.
- **Skynet:** O Grafo de conhecimento pode ser pesquisado e filtrado; ao abrir um nó você vê onde o código é usado agora, e Referenciar no chat o entrega à IA. Problemas lista documentos duplicados, fusões inacabadas e documentos cujo código mudou. Mostrar no Skynet no cartão de um turno abre a capacidade.
- **Celular e web:** O app 1.0.11 e a versão web podem escolher o modo Mito (em uma conta gratuita, marcado como exigindo plano), mostram o cartão do Mito sob um turno e abrem o Skynet no Box.

### Chat

- **Editar uma mensagem não deixa notas nem plano dos turnos seguintes:** Quando uma mensagem anterior é editada e os arquivos não são restaurados (editada em outra janela ou sem ponto de verificação antes dela), as notas e o plano deixados pelos turnos seguintes também são retirados.
- **O modo de notas lembra sua correção depois de dobrar:** Depois que o modo de notas dobra o contexto, o que você disse após as notas, como um pedido alterado, ainda chega à IA, marcado como mais recente que as notas.
- **A linha de espera e o raciocínio mostram o tempo do turno:** Enquanto um turno roda, a linha de espera e a de raciocínio mostram há quanto tempo ele está em andamento, contando só o trabalho e não a espera pela sua resposta, e terminam no tempo de trabalho que o turno registra. A pequena figura da linha de espera e do cartão de erro foi removida.

### Modelos

- **Adicionar uma API personalizada com um link:** Um serviço de modelos pode oferecer um link breezell://custom-api/add: o Breezell pergunta antes e, se você concordar, salva o endereço, a chave e os modelos como uma nova API personalizada, sem mudar as que você já tem.
- **Saldo esgotado não aparece mais como chave recusada:** Quando a lista de modelos não pode ser lida, uma conta sem saldo ou cota não é mais apresentada como chave recusada, e as palavras do próprio serviço são exibidas.
- **Amazon Ergo-1.0:** O Amazon Ergo-1.0 no OpenRouter, Bedrock e Hugging Face é reconhecido e recebe solicitações adequadas ao seu raciocínio sempre ativo.

### Image Studio

- **Nano Banana 3:** 1K, 2K, 4K e 8K, até 14 imagens de referência; pelo OpenRouter você pode escolher fundo transparente ou opaco.
- **FLUX 3.1 Video:** Até 8 referências de imagem, vídeo e áudio no total, primeiro quadro, qualidade alta ou baixa, de 5 a 20 segundos, até 4K e as proporções 2:1 e 9:21.
- **FLUX 3 Video pelo OpenRouter:** Enviado nas resoluções que aceita (de 720p a 4K), com primeiro e último quadro e um vídeo de referência.

### Box ▸ Modelos

- **A aba Modelos:** O topo do Box tem um seletor Box | Modelos, com quantos provedores estão conectados e o modelo que a conversa atual usa. Modelos tem a própria barra lateral: Visão geral, Provedores, Pool de contas, Monitor de modelos, Geração de imagens, Uso de tokens, Acertos de cache e Uso do Breezell.
- **Visão geral:** Uma página com os provedores conectados, o estado de login e o saldo das contas de assinatura e os endereços que não respondem.
- **Provedores em cartões:** Os provedores aparecem como cartões, em abas por tipo, com busca, Verificar conectividade e Adicionar provedor compatível. Um provedor abre na página, ou de baixo, da borda da barra lateral ou da direita, como você preferir.
- **Listas de modelos mais fáceis de ler:** Os modelos de um provedor ficam agrupados por fabricante, em duas linhas com os recursos de cada um, e os detalhes abrem no lugar. Dá para ordenar, ativar ou ocultar em massa ou por grupo; são 60 por página.
- **Ícones de marca para provedores compatíveis com OpenAI:** O ícone segue a URL base e reconhece 42 marcas. Um endereço desconhecido mantém o ícone da OpenAI, e Alterar ícone permite escolher um à mão.
- **Janelas estreitas:** Com menos de 980 pixels de largura, a barra lateral de Modelos vira uma faixa estreita de ícones e abre por cima da página.

### Página Agents

- **Sem «That window is not open.» por engano:** Depois de atualizar ou reiniciar, e depois que uma janela de projeto aberta em segundo plano pela página Agents se fechava sozinha por inatividade, mexer nas conversas desse projeto mostrava «That window is not open.» por cerca de um minuto. Agora a página Agents encontra a janela do projeto ou a abre de novo na hora.

### Interface

- **Os botões da barra lateral secundária voltam:** Ao ocultar e mostrar de novo a barra lateral secundária, os botões da linha de título voltam ao lugar em vez de ficarem no menu "…".
- **Texto de botões legível:** O texto de um botão fica sempre sobre a cor do próprio botão: não há mais estados de passar o mouse que mudam só a cor do texto nem texto sobre um fundo claro demais.
- **A página do chat em temas claros:** A página do chat usa a cor do editor, e as tabelas do chat mantêm linhas, cabeçalho e cantos com traços mais suaves; as cores de tabela de um plugin continuam valendo.
- **Linhas recolhidas no tamanho do texto:** A linha de espera, o raciocínio, as linhas de ferramentas e os turnos recolhidos usam o mesmo tamanho do texto; um raciocínio aberto continua menor.
- **Cartões de canto em temas escuros:** O cartão de atualização a quente, a limpeza de armazenamento, os cartões de aviso e a lista do sino usam a cor da barra lateral em temas escuros.
- **Bordas do painel de provedor:** Um painel de provedor que entra por baixo ou pelo lado desenha só a borda voltada para a página e seus dois cantos arredondados, sem duplicar as linhas do painel.
- **As alças dos divisores não somem:** A alça para arrastar um divisor não esmaece mais após dois segundos parado, o que parecia piscar.
- **Cartões do canto mais largos:** Os cartões do canto, como os avisos, a lista do sino e o cartão de atualização rápida, agora têm a mesma largura das notificações do VS Code.

## 1.4.744 · Hot Update · 2026-12-10

Esta versão não foi lançada. Suas mudanças estão na 1.4.750.

## 1.4.743 · Hot Update · 2026-12-09

Uma atualização rápida para a 1.4.7, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Destaques

- **Conversas longas não travam mais:** Rolar ou digitar em uma conversa muito longa não faz mais a tela engasgar.
- **Conversas e subagentes abrem mais rápido pela página Agents:** Ao abrir uma conversa longa ou um subagente de outro projeto, a conversa inteira não é mais enviada de novo, então a espera é bem menor e a janela desse projeto quase não fica lenta.

### Página Agents e subagentes

- **O próprio modo e modelo desde a abertura:** Na página Agents o compositor mostrava primeiro Agent e o modelo padrão, e uma mensagem podia sair no modo errado. Agora ele mostra desde a abertura o modo e o modelo da conversa e envia com eles.
- **A página do subagente não fica em branco nem demora:** Ao abrir um subagente, às vezes aparecia antes uma página em branco ou uma conversa curta demorava uns 6 segundos. Agora o conteúdo e a linha de trabalho aparecem na hora.
- **O subagente de outra janela abre com o próprio compositor:** Aberto pelo cartão da conversa principal, o subagente de outra janela mostrava a princípio o compositor da página, com seletor de modo. Agora mostra o dele desde o início.
- **Cartões de subagente abrem o subagente certo:** Quando a conversa principal está em outra janela, os cartões de subagente dela abrem esse mesmo subagente, nunca outra cópia, e ele não some mais logo depois de abrir.
- **Subagentes podem ser abertos enquanto a resposta é escrita:** Enquanto a principal ainda escreve, clicar em uma linha de subagente ou expandir um turno anterior não se perde mais por voltar ao fim; segurar a linha pausa a rolagem automática.
- **A conversa principal pode responder uma vez ao relatório de um subagente:** Depois do relatório de um subagente, a principal pode mandar mais uma mensagem a ele (responder à pergunta ou pedir que continue) sem esperar você escrever. Depois de Tentar novamente em um subagente que falhou, a mensagem dela entra no próximo passo em vez de ser recusada.
- **Tentar novamente não some durante uma queda:** Quando uma queda fazia a principal e os subagentes falharem juntos, cada erro de subagente a acordava de novo, escondendo Tentar novamente por minutos e somando cartões de erro. Agora a principal fica no erro e espera você clicar em Tentar novamente ou escrever.
- **Esperar uma tarefa que não existe avisa na hora:** Se o modelo esperava uma tarefa em segundo plano inexistente, esgotava o tempo limite (até um quarto de hora) e dizia que tinha terminado. Agora avisa na hora que ela não existe.

### Conversas e arquivos

- **Nomes de arquivo listados em uma resposta abrem:** Quando uma resposta escreve primeiro o caminho completo de uma pasta e depois lista nomes de arquivo dela, clicar em um nome abre esse arquivo dessa pasta em vez de não encontrá-lo.
- **Duas palavras unidas por barra não são mais um arquivo:** Duas palavras unidas por uma barra em uma resposta, como leitura/escrita, não aparecem mais como um arquivo clicável.
- **Um arquivo atual muito grande não vai para a requisição:** Com um arquivo de uma linha muito grande aberto no editor (um JSON minificado, por exemplo), ele não é mais anexado inteiro à requisição: um arquivo atual acima do limite é ignorado, e um texto colado muito longo é salvo como arquivo antes do envio.
- **Trocar de modelo não falha mais por contexto longo demais:** Depois de trocar uma conversa longa do GPT para o Claude ou outro modelo, a requisição podia falhar com "prompt is too long". Agora o tamanho é estimado do jeito que o novo modelo conta, e a conversa é compactada antes quando preciso.

### Memória e trabalho em segundo plano

- **Menos memória para conversas longas e imagens:** Uma conversa que você deixa é liberada por inteiro; enquanto uma conversa roda, imagens de ferramentas que não serão enviadas de novo saem da memória; e a primeira requisição de cada turno não reenvia mais as imagens dos turnos anteriores.
- **Verificações em segundo plano rodam uma vez para todas as janelas:** A verificação de login e outros trabalhos em segundo plano rodam em uma só janela por todas; janelas ocultas não verificam mais por conta própria, e ao sair da suspensão elas não reconectam todas de uma vez.

### Monitor de desempenho

- **Hosts remotos de outras janelas aparecem:** Box ▸ Desempenho agora lista os hosts WSL e SSH a que cada janela aberta está conectada, então uma janela sem projeto também vê os processos do host do projeto WSL; cada host aparece uma vez.
- **Ambiente de desenvolvimento pode escolher o host:** Ambiente de desenvolvimento pode mostrar este computador ou o host de outra janela, parar cadeias de ferramentas lá ou deixá-las em Manter fechado.
- **O host de agentes tem nome:** O processo que aparecia como "undefined" na lista de processos agora aparece como Host de agentes.

### Plugins

- **Plugins podem indicar as versões do Breezell que suportam:** O mercado de plugins respeita as versões do Breezell que cada plugin indica: uma versão que precisa de um Breezell mais novo não é baixada nem instalada, e o aviso pede para atualizar o Breezell antes, com um botão para a página de atualizações.

### App e versão web

- **Dá para enviar só uma imagem:** No app ou na versão web, uma imagem ou um arquivo sem texto agora chega ao agente do computador. Atualize ambos para 1.0.10.

### Modelos

- **GPT 6.1 Astra removido:** As listas de modelos não oferecem mais o GPT 6.1 Astra, que não existe.

## 1.4.742 · Hot Update · 2026-12-09

Este número de versão foi usado em testes internos e não foi lançado. As mudanças depois da 1.4.741 estão na 1.4.743.

## 1.4.741 · Hot Update · 2026-12-08

Uma atualização rápida para a 1.4.7, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Destaques

- **Os subagentes dos agentes de plugin não aparecem mais como ociosos por engano:** Ao usar Claude Code, Antigravity CLI ou outro agente de plugin pelo Agent Bridge, trocar de conversa não mostra mais como Ocioso os subagentes que ainda estão trabalhando.
- **Caminhos de arquivos de projetos WSL abrem em qualquer janela:** Em uma janela local, uma janela do WSL e uma janela conectada ao WSL por SSH, um caminho de arquivo no chat abre a cópia que essa janela consegue ler.

### Agentes de plugin

- **Os subagentes não voltam mais para Ocioso:** Antes, enquanto um subagente de um agente de plugin ainda trabalhava, trocar para outra conversa mudava o status dele na página Agents e na barra lateral para Ocioso até o próximo passo; durante um comando longo, ele podia ficar Ocioso o tempo todo. Agora o subagente mostra Trabalhando enquanto trabalha.
- **A página do subagente, os celulares e a versão web:** O mesmo problema escondia por um momento a linha de andamento e o botão Parar na página do subagente, e o mostrava ocioso no cartão da conversa principal, nos celulares e na versão web. Agora todos mostram o estado real dele.

### Arquivos

- **Abrir arquivos de um projeto WSL:** Caminhos de arquivos nas mensagens do chat, revisões de código, relatórios de análise, resultados de ferramentas e na caixa de mensagem podiam apontar, entre janelas do WSL, janelas locais e janelas conectadas ao WSL por SSH, para um lugar que a janela não alcançava, e não abriam. Agora uma janela local abre o arquivo do jeito que o Windows lê o WSL, e uma janela remota abre a cópia na própria conexão.
- **Conversas abertas em outra janela:** Quando uma conversa é aberta em outro tipo de janela (por exemplo, escrita em uma janela do WSL e lida em uma local), os arquivos dela também passam para lugares que essa janela consegue abrir.

### Desempenho

- **Memória do host remoto mostrada corretamente:** Em uma janela remota do WSL ou SSH, Box ▸ Desempenho ▸ Visão geral mostrava Memória do host remoto e a memória de cada processo como centenas de milhões de GB, e o diagnóstico dizia que um processo usava isso. Agora mostra o uso real.

## 1.4.74 · Hot Update · 2026-12-07

Uma atualização rápida para a 1.4.7, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Destaques

- **Parar funciona enquanto a solicitação é preparada:** Se você clicar em Parar enquanto o Breezell ainda prepara a solicitação que vai enviar, o turno termina na hora e nenhuma solicitação é enviada depois.
- **A saída do terminal não é mais quebrada em um caractere por linha:** Em comandos no PowerShell do Windows e terminais parecidos, o cartão e o resultado que o modelo recebe agora batem com o que o terminal mostra.

### Parar

- **Parar enquanto a solicitação é preparada:** Antes de enviar uma solicitação, o Breezell lê memórias e regras, carrega prompts, mede a conversa, junta resultados anteriores de ferramentas e, quando precisa, condensa a conversa. Antes, clicar em Parar nesse momento esperava tudo isso terminar, e se uma etapa não respondia, o turno não parava. Agora Parar encerra o turno na hora, e nenhuma solicitação é enviada depois.
- **Parar antes de editar um arquivo:** Se você clicar em Parar enquanto o Breezell cria o ponto de controle de um arquivo que vai editar, a edição não começa mais tarde.
- **Esperar uma ferramenta iniciar também conta:** Na 1.4.73, o prazo de Parar cobria só a espera pelo resultado de uma ferramenta; agora ele começa enquanto a ferramenta ainda está iniciando, então uma ferramenta lenta para iniciar não segura mais o turno. Uma ferramenta que inicia tarde ainda recebe o pedido de parar, e o resultado dela não é usado.
- **Agentes de plugin:** Parar também encerra na hora um turno do Claude Code ou do Antigravity CLI que ainda está sendo preparado (histórico, memórias, anexos, regras e prompts), e quando eles chamam ferramentas do Breezell (como editar arquivos, verificar erros, ferramentas MCP, atualizar o plano ou consultar a memória), Parar não espera mais por uma que não responde.

### Terminal

- **A saída bate com o terminal:** No PowerShell do Windows e em terminais parecidos, os comandos redesenham a tela movendo o cursor. Antes, o Breezell às vezes lia essa saída com o comando ou a saída quebrados em um caractere por linha, ou com texto de progresso que o terminal já tinha sobrescrito. Agora a saída é lida do jeito que o terminal lê: movimentos do cursor, barras de progresso, limpeza de tela, caracteres largos como o chinês e códigos de cor significam o mesmo que no terminal.
- **O cartão e o modelo veem a mesma saída:** O cartão do terminal na conversa e o resultado do comando que o modelo recebe são lidos da mesma saída.

## 1.4.73 · Hot Update · 2026-12-07

Uma atualização rápida para a 1.4.7, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Destaques

- **Parar não trava mais:** Ao clicar em Parar, o turno termina em poucos segundos. Uma ferramenta que não responde não o mantém mais rodando até você reiniciar o Breezell.
- **Vídeos não bloqueiam mais o envio:** Quando o modelo não assiste vídeo ou um clipe passa do limite, o modelo recebe o caminho do arquivo de vídeo para trabalhar com suas ferramentas; você é avisado quando um clipe é grande demais.
- **Novos modelos no OpenCode Go:** GLM-5.4 e MiniMax M4.

### Parar

- **Sem esperar por uma ferramenta que não responde:** Antes, quando algumas ferramentas (como write_to_file, run_script ou update_memory) não respondiam, Parar continuava esperando por elas: o turno não terminava e só um reinício o encerrava. Agora, depois de Parar, uma ferramenta que grava arquivos ou uma que pode ser interrompida (como um comando de terminal) tem no máximo mais 5 segundos para devolver o resultado real, e as demais são liberadas na hora. Uma ferramenta liberada pode terminar em segundo plano, mas o resultado não é mais usado.
- **Agentes de plugin também:** Quando o Claude Code ou o Antigravity CLI chamam ferramentas do Breezell, Parar segue a mesma regra.

### Vídeos anexados

- **Um clipe que o modelo não aceita vai como caminho de arquivo:** Antes, um vídeo anexado sempre ia inteiro na solicitação, aceitassem ou não o modelo e a conexão. Agora, quando o modelo não tem entrada de vídeo, a conexão não leva vídeo ou o clipe passa do limite do provedor por solicitação, o Breezell entrega ao modelo o caminho completo do arquivo de vídeo e avisa que ele não viu o vídeo. Se a tarefa precisar, o modelo pode trabalhar com o arquivo usando as próprias ferramentas.
- **Um aviso quando o clipe é grande demais:** Quando o modelo assiste vídeo mas um clipe passa do limite, aparece o aviso "Seu vídeo é grande demais: … então foi enviado como caminho de arquivo.", com o clipe, o modelo e o limite em MB.
- **O Gemini não bloqueia mais o envio:** Antes, um clipe acima do limite do Gemini impedia o envio da mensagem; agora ele vai como caminho de arquivo, como acima.
- **Um clipe sem arquivo é salvo antes:** Um vídeo colado, ou arrastado de fora do espaço de trabalho, é salvo como arquivo no envio, para que o modelo receba o caminho.
- **Os clipes mais novos primeiro:** Quando uma solicitação não comporta todos os clipes, os mais novos vão como vídeo e os mais antigos como caminhos de arquivo.

### OpenCode Go

- **GLM-5.4 e MiniMax M4:** A lista de modelos do OpenCode Go ganha o GLM-5.4 e o MiniMax M4, com os preços que o Go publica.
- **MiniMax M3.1 Flash assiste vídeo:** Pelo OpenCode Go, o MiniMax M3.1 Flash agora recebe os vídeos anexados diretamente.
- **GLM-5.4 recebe vídeos como caminhos:** O OpenCode Go não aceita vídeo para o GLM-5.4, então pelo Go os vídeos dele vão como caminhos de arquivo.

## 1.4.72 · Hot Update · 2026-12-07

Uma atualização rápida para a 1.4.7, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Destaques

- **Perguntas de agentes de plugin não travam mais:** Quando um agente de plugin (Claude Code, Antigravity CLI) faz uma pergunta, o cartão dela agora fica na tela até você responder. Antes, o que o agente enviava em seguida podia escondê-lo e a conversa ficava parada: o agente esperava sua resposta e você não via mais a pergunta.

### Agentes de plugin (Claude Code, Antigravity CLI)

- **O cartão da pergunta fica até você responder:** Depois de perguntar, um agente de plugin costuma enviar mais partes do mesmo passo: raciocínio, texto ou outras chamadas de ferramentas (o Antigravity CLI envia o raciocínio de um passo depois da pergunta). Antes, a primeira dessas partes voltava a conversa ao estado de execução e escondia o cartão: o agente esperava sua resposta e você não via mais a pergunta. Agora o cartão fica até você escolher suas respostas e clicar em "Continuar", ou clicar em "Pular".
- **Nada do que chega enquanto isso se perde:** Raciocínio, texto e resultados de ferramentas que chegam enquanto o cartão espera são guardados e mostrados depois da resposta, e o agente continua o trabalho.

## 1.4.71 · Hot Update · 2026-12-06

Uma atualização rápida para a 1.4.7, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Destaques

- **Os colegas do Teams não giram mais em falso:** No modo Teams, um colega que já tinha terminado o trabalho era acordado de novo e de novo, recebia uma tarefa de acompanhamento sem conteúdo e gastava um turno nela. Isso foi corrigido. Não dependia do modelo: acontecia com o Qwen e com outros modelos.

### Teams

- **Colegas que terminaram continuam terminados:** Quando o agente principal ou outro colega usava o navegador integrado, o Breezell mandava à equipe um aviso do navegador compartilhado. Esse aviso acordava cada colega que já tinha terminado, criava para ele uma tarefa de acompanhamento contendo só o aviso (por exemplo, "owen: follow-up") e o fazia gastar um turno e uma solicitação ao modelo e informar o principal de novo, toda vez que o navegador era usado. Agora esses avisos são lidos na próxima vez que o colega acorda e não acordam ninguém sozinhos.
- **Colegas parados continuam parados:** Um colega que você ou o principal pararam também não é mais acordado por esses avisos; quando o principal ou você escrevem para ele diretamente, ele continua como antes.
- **Mensagens para todos continuam chegando:** Uma mensagem que o principal ou um colega manda para todos ("*") continua acordando cada membro.

## 1.4.7 · 2026-12-06

Esta é uma nova versão completa: baixe o instalador e instale de novo. Ela inclui tudo das atualizações rápidas 1.4.6.1 a 1.4.6991. A seguir, as mudanças desde a 1.4.6991, por componente.

### Destaques

- **Salas compartilhadas:** O Box tem novas "Salas compartilhadas". Coloque em uma sala os modelos das suas próprias fontes de API e compartilhe: quem entra com o número e a chave da sala os usa na aba "Salas" do seletor de modelos do chat. Você decide quais modelos cada membro recebe e quanto pode usar por dia.
- **Uma grande atualização do Image Studio:** Edição por regiões com pincel, expansão de imagem, remoção de fundo, variações, comparação de vários modelos, comparação de antes e depois, ajustes locais e exportação, aprimoramento de prompts e prompts a partir de uma imagem, e 13 modelos de vídeo no OpenRouter.
- **Títulos que acompanham a conversa:** Quando você envia uma nova mensagem, o título se ajusta sozinho à conversa; uma conversa que você renomeou à mão nunca é sobrescrita. Os títulos também podem ter um modelo próprio.
- **Um só tipo de cartão de notificação:** Cada notificação que aparece e a lista de notificações do sino são cartões de um mesmo baralho, com o texto inteiro; uma conversa em segundo plano que termina ou falha, e uma janela que fechou inesperadamente, também aparecem com um cartão.
- **Por dentro:** O editor agora se baseia no VS Code 1.150 e roda no Electron 45.6.0.
- **App para celular 1.0.9:** Um celular pode adicionar vários computadores e se conectar à distância pelos seus próprios servidores.

### Salas compartilhadas (Box ▸ Salas compartilhadas)

- **Minhas salas:** "Nova sala" cria uma sala. O cartão dela mostra o estado (Aberta, Pausada, Expirada), os membros, os modelos e quantas pessoas aguardam aprovação.
  - A aba "Configurações": nome, descrição, visibilidade (uma sala pública aparece no saguão; uma oculta só se entra pelo número; as duas pedem a chave), limite de membros, data de encerramento (vazia: continua aberta), solicitações diárias por membro, tokens diários por membro, o que os novos membros podem usar (todos os modelos, modelos escolhidos ou "Nenhum até eu atribuir") e "Novos membros aguardam minha aprovação".
  - A chave da sala: digite a sua ou clique em "Gerar"; ela só é mostrada uma vez, quando a sala é criada. Depois você só pode "Redefinir chave", e escolher remover os membros atuais ao mesmo tempo para que entrem de novo com a chave nova.
  - Enquanto você usa "Pausar sala", os membros não podem usar os modelos da sala nem entrar nela; as configurações e os membros são mantidos, e "Reabrir" a abre de novo. "Excluir sala" também exclui as fontes, os membros e os registros de uso dela, e não pode ser desfeito.
  - "Copiar número da sala" e "Copiar convite (número e chave)": o convite copiado começa com o Breezell e o endereço do site dele, e colá-lo é tudo o que a outra pessoa precisa fazer.
- **Fontes e modelos:** Na aba "Fontes e modelos", "Adicionar fonte" pede um endereço de API, um formato de conexão (Anthropic Messages, OpenAI Chat ou OpenAI Responses) e uma chave de API; "Buscar modelos" lista o que a fonte oferece, e você filtra e marca os que a sala recebe. Quando uma fonte não lista nenhum, adicione-os pelo nome. As chaves são guardadas criptografadas e, depois de salvas, nunca mais aparecem em texto simples, nem mesmo na tela do dono; as solicitações dos membros aos modelos da sala são feitas pelo Breezell, então um membro que não pode ver as chaves nunca as recebe no dispositivo dele.
- **Membros:** A lista "Membros" permite aprovar pedidos de entrada ("Aprovar"), "Bloquear" e "Desbloquear", "Remover", escrever uma nota sobre cada membro e escolher os modelos que ele pode usar; ela também mostra quando cada um entrou e quando usou a sala pela última vez.
- **Se os membros veem as chaves:** Por padrão os membros só usam os modelos e nunca veem as chaves. Antes de você ligar "Membros podem ver os endereços e chaves de API", o Breezell avisa que os membros poderão então usar suas chaves diretamente fora da sala, por sua conta. Também dá para permitir só para membros específicos.
- **Uso:** A aba "Uso" lista as solicitações, os tokens de entrada e os tokens de saída por dia (UTC).
- **Entrar em uma sala:** No "Saguão", procure salas públicas por nome ou descrição e entre; entre em uma sala oculta com "Entrar pelo número da sala" e o número e a chave que o dono deu a você. Cole um convite inteiro no campo do número ou no da chave e os dois são preenchidos e você entra na hora. Em uma sala que pede aprovação você vê "Aguardando o dono liberar sua entrada." até ser liberado.
- **Usar em uma conversa:** Os modelos de uma sala ficam na aba "Salas" do seletor de modelos do chat, agrupados por sala. A aba "Participando" lista os modelos que cada sala dá a você, sua cota diária e o que você usou hoje, e tem "Sair da sala"; uma sala pausada, expirada ou encerrada informa que não pode ser usada agora.
- **Conta:** As salas compartilhadas precisam de uma conta Breezell. Quando o login expira, ele é renovado e as salas são lidas de novo, então as salas em que você entrou não ficam vazias. A página "Privacidade" da sala explica como as chaves são guardadas e como as conversas e os registros de uso são tratados.

### Image Studio

- **Edição por regiões:** Além de "Caixa", as ferramentas de máscara têm "Pincel" e "Borracha", com tamanho de pincel, desfazer (Ctrl+Z), refazer (Ctrl+Y) e "Limpar pincel".
  - Uma imagem de referência na caixa de mensagem pode ser editada por região diretamente: ela fica marcada como "Área", e as instruções extras valem só para a imagem selecionada.
- **Expansão de imagem:** "Outpaint" pede uma proporção de destino, uma escala do assunto e uma posição (centro, topo, baixo, esquerda, direita), ou arraste a imagem original para o lugar, e uma descrição do que a área expandida deve mostrar.
- **Edições rápidas:** "Remover fundo" mantém o formato do original; "Variações" cria versões diferentes da mesma imagem.
- **Comparação de vários modelos:** Ligue "Comparar" no compositor para enviar um mesmo prompt a 2 a 4 modelos de imagem ao mesmo tempo e vê-los lado a lado (o botão diz "Comparar ×N").
- **Antes e depois:** Um resultado editado pode passar para "Comparar" para ser visto ao lado do original.
- **Ajustes locais e exportação:** "Ajustar e exportar" funciona neste computador, sem chamar nenhum modelo.
  - Ajustes: exposição, contraste, saturação, temperatura, granulação e vinheta.
  - Filtros predefinidos: Original, Vívido, Quente, Frio, Filme, P&B.
  - "Recorte e transformação": recorte livre, girar 90° para a esquerda ou a direita, espelhar.
  - "Exportar": qualidade e largura, ou "Salvar na biblioteca"; segure "Segurar original" para comparar.
- **Ajuda com prompts:** "Aprimorar" faz o modelo do chat lapidar e ampliar o prompt, e "Desfazer" o devolve; "Descrever" escreve um prompt a partir de uma imagem de referência. Os dois precisam de um modelo de chat definido no Box. Também há estilos novos: Arquitetura, Pôster editorial, Estúdio produto, Boneco 3D e mais.
- **Vídeo:** 13 modelos de vídeo no OpenRouter, com as imagens e outras entradas que aceitam.
  - Um novo parâmetro "Câmera": Câmera fixa, Aproximação lenta, Afastamento, Panorâmica, Órbita 360°, Acompanhamento, Grua subindo, Drone aéreo, Câmera na mão.
  - "Capturar quadro" pega o quadro atual de um vídeo, para adicioná-lo como imagem de referência ou "Definir como 1º quadro" e seguir com a próxima cena.
- **Biblioteca:** "Adicionar aos favoritos", filtrar por modelo, reunir várias obras em uma "Coleção" ou "Remover da coleção", e exportar várias de uma vez ("Exportar (N)"). Favoritos e coleções ficaram mais confiáveis, e uma exportação em lote não trava mais o editor.

### Conversas

- **Títulos das conversas:** Quando você envia uma nova mensagem, o título se ajusta a partir do título atual e da mensagem mais recente: um assunto novo o muda, um acompanhamento curto mantém o assunto, e uma conversa que você renomeou à mão nunca é sobrescrita.
  - A chave é "Atualizar título a cada nova mensagem" em Box ▸ Opções de Recursos ▸ Título da conversa; desligada, o título é criado uma só vez, a partir da primeira mensagem.
  - Box ▸ Modelos tem um novo "Chat · Título automático": "Seguir o modelo do chat" ou um "Modelo dedicado".
  - Uma conversa trazida de outra janela ou importada mantém o título; subagentes e colegas de equipe recebem o nome quando são criados e nunca são renomeados; o título do líder de um Teams também é atualizado. Os títulos do histórico não têm mais dica ao passar o mouse.
- **O cartão de alterações de cada turno:** O cartão "N arquivos alterados" no fim de cada turno melhorou nestes pontos.
  - Ele também lista os arquivos que os subagentes alteraram, com "Todos", "Principal" e "Subagente" para alternar; o nome de um subagente tem "Abrir conversa do subagente", e "Abrir arquivos" abre os arquivos.
  - Os arquivos que o agente alterou com run_script são listados como as edições diretas, no cartão, na revisão de código e nas linhas adicionadas e removidas de cada arquivo, e o cartão vai até onde mudou; as pastas excluídas também são listadas.
  - O cartão lista o que a barra do turno conta e o que o Git confirma; as contagens de linhas da janela de commit do Git são o que ainda não foi confirmado, os tons e as caixas de seleção combinam com o Git da página Agents, e o cartão fala o idioma da sua interface.
  - Em uma barra lateral estreita os botões do cartão viram ícones; redimensionar o painel não quebra mais a linha dele; ao expandi-lo, ele rola até ficar à vista.
- **Conversas longas:** Uma conversa longa abre com as 100 mensagens mais recentes e nunca espera outra conversa ser salva; as conversas de outro projeto são lidas do mesmo jeito. Os nomes de código clicáveis nas respostas são procurados uma só vez, então as conversas longas rolam com mais fluidez.
- **Respostas escritas em segundo plano:** O que uma resposta escreveu enquanto a conversa dela não estava na tela aparece na hora quando você a abre, em vez de ser reproduzido; só as palavras que chegam depois aparecem com um esmaecimento.
- **A linha de espera:** Ela também aparece enquanto uma edição é verificada em busca de problemas e antes de uma ferramenta começar a rodar, em vez de um espaço em branco.
- **Moderação de conteúdo:** Quando a moderação de conteúdo de um serviço de API recusa uma solicitação, o Breezell tenta de novo sozinho e diz que o motivo é "uma recusa da moderação de conteúdo"; o cartão de erro diz que é moderação de conteúdo, e não a rede nem uma solicitação malformada, para você poder mudar o conteúdo ou o modelo e tentar de novo.
- **Listas de conversas:** O histórico do IDE, a página Agents e o celular ordenam as conversas pela última vez em que você enviou uma mensagem nelas, então dois agentes trabalhando não ficam mais trocando de lugar.
- **O tempo total de um turno:** Dois casos em que ele era contado a menos foram corrigidos, e o computador e o celular mostram o mesmo tempo.
- **O cartão de créditos esgotados:** Ele só aparece quando um turno que usa os créditos do Breezell realmente ficou sem eles, não assim que uma conversa abre, e nunca na conversa de um agente de plugin.
- **Arquivos excluídos:** Clicar em um arquivo de um cartão de edição ou escrita que não existe mais mostra "O arquivo não está mais lá" em um cartão de aviso, em vez de não fazer nada.
- **Onde o chat aparece:** Ao voltar da página de um subagente, com "Add to Chat" do terminal, com Ctrl+L ou quando outra janela traz o chat para a frente, ele aparece onde você está, em vez de levar você da página Agents de volta ao IDE.

### Terminal e projetos

- **Confirmar exclusões:** Se um comando de exclusão é perigoso agora é julgado pela pasta em que o comando realmente roda, e você é perguntado de novo quando preciso.
- **fish:** Pastas com nomes incomuns são colocadas entre aspas corretamente.
- **Comandos e saídas longos:** Um comando ou uma saída muito longos não travam mais a janela.
- **Os terminais da página Agents:** Em uma janela com várias pastas, um novo terminal na página Agents começa na pasta de foco da conversa; sem uma, ele pergunta a pasta, como o IDE faz.
- **Projetos abertos em segundo plano:** "Open in IDE" traz para a frente a janela de um projeto em segundo plano, e os projetos em segundo plano no WSL fecham corretamente.

### Agentes de plugin (Claude Code, Antigravity CLI)

- **Parar na hora:** Parar aparece como parado na hora, e o turno seguinte espera até o anterior ter realmente terminado.
- **Conversas longas continuam:** Em uma conversa longa de um agente de plugin, quando as respostas anteriores saem da memória, ela continua na sessão dela em vez de recomeçar.
- **Trabalho em segundo plano:** Os títulos e o resto do trabalho em segundo plano das conversas de agentes de plugin rodam de forma leve com o modelo do próprio plugin e não deixam nenhuma conversa a mais.
- **Com o Agent Bridge 1.2.4:** O Agent Bridge no mercado de plugins agora é o 1.2.4; depois de atualizado, você tem o seguinte.
  - O Claude Code e o Antigravity CLI podem usar o run_script do Breezell, excluir e renomear arquivos, atualizar memórias, achar configurações, ler seus terminais, o navegador integrado (as capturas de tela chegam ao agente como imagens) e as ferramentas de banco de dados; as alterações deles são revisadas como as edições do próprio Breezell.
  - Um modo que um plugin adicionou chega ao agente com as instruções dele.
  - Uma nova mensagem enquanto o agente trabalha não para mais os subagentes dele; ao Parar, quem decide é "Parar os subagentes com o agente principal" em Box ▸ Opções de Recursos ▸ Subagentes.
  - As próprias chamadas MCP do Antigravity CLI são perguntadas no Breezell.

### Git

- **Suas configurações do Git são respeitadas:** O painel do Git da página Agents, a janela de commit do Git de cada turno, e os commits, merges e pushes feitos pelo celular seguem as suas configurações do Git no editor, com os mesmos resultados da vista de controle de código-fonte.
- **Push forçado:** O push do Git da página Agents tem "Push forçado", que pergunta antes; sem git.allowForcePush nas configurações, ele diz que o push forçado não é permitido.
- **Mensagens de commit com IA:** Onde quer que sejam escritas, não contêm mais o raciocínio do modelo, aspas a mais nem blocos de código.
- **Projetos em WSL e SSH:** Os comandos do Git rodam onde o projeto está, e uma pasta de WSL ou SSH abre pela grafia própria dela; o Git da página Agents não conta mais como parte do repositório os arquivos de outra unidade.

### Memórias

- **Dormir e acordar:** As memórias dormem só por tempo e resultados: contando do último uso, P0 nunca, P1 após 30 dias e P2 após 7 dias sem uso; quantas existem não importa mais. As memórias dormindo continuam sendo lembradas, e qualquer uso, inclusive as respostas de agentes de plugin, as acorda. Uma memória automática só é excluída depois de um ano dormindo e sem uso (meio ano para P2).
- **Configurações de memória:** "Orçamento e manutenção" agora é "Duração e manutenção": diz por quanto tempo as memórias são guardadas e mostra quantas memórias, habilidades e lições estão em uso; a biblioteca marca o estado de cada memória.

### Modelos e provedores

- **Novos modelos:** MiniMax-M4, Qwen4-35B-A3B, Amazon Ergo-1.0 (com o ícone da AWS, o raciocínio dele mantido entre solicitações e um limite de saída próprio) e o Hy4-flash da AMD Radeon Cloud.
- **Listas de modelos:** As listas de modelos da AMD Radeon Cloud e do OpenCode Go estão em dia; o controle de raciocínio de um modelo da AMD oferece só o que as solicitações dele realmente enviam.
- **Novo provedor:** OpenDesign API, em vários formatos de conexão, com o ícone oficial.
- **Endereços no formato Anthropic:** AMD, DeepSeek, Kimi, MiMo, Zhipu e OpenCode no formato Anthropic, inclusive os espaços de API personalizada, enviam as solicitações ao endereço certo e não falham mais com 404, 403 ou 405.
- **Login do Gemini removido:** Entrar no Gemini com uma conta do Google pode fazer a conta do Google ser suspensa, então o Box, o seletor de modelos, a página de imagens e o celular não o oferecem mais. Os logins anteriores contam como desconectados, as conversas que o usavam passam para outro modelo e nada mais é enviado por ele. O Gemini com uma chave de API do Google não é afetado.
- **Versões de cliente nos logins:** Os logins de conta do GitHub Copilot, Kimi Code, Grok e DeepSeek usam as versões de cliente mais recentes.

### Notificações

- **Um só baralho de cartões:** Cada notificação que aparece é um cartão de um mesmo baralho no canto, e as notificações próprias do VS Code não aparecem mais.
  - O texto inteiro aparece, sem cortes; botões, menus e barras de progresso ficam no cartão.
  - A contagem regressiva que fecha um cartão pausa enquanto o ponteiro está sobre ele, enquanto ele está aberto ou enquanto a janela está sem foco.
  - Muitas notificações se empilham com "+N mais", que você pode "Recolher" ou "Limpar tudo".
- **A lista de notificações do sino:** Os mesmos cartões dos que aparecem; "Não perturbe" e "Ocultar notificações" funcionam como antes.
- **Cartões de conversas em segundo plano:** Quando uma conversa termina em segundo plano ("Chat pronto", com "Ir para o chat"), falha ("Erro no chat", com "Ver chat"), ou uma janela fechou inesperadamente da última vez ("Sessão salva", com "Abrir conversa"), um cartão aparece no canto, que você também pode deixar para "Depois"; o histórico e a página Agents marcam os estados não lidos com pontos das mesmas cores.
- **Outras notificações:** Logins e logouts de conta que falharam, resultados de exportação e importação, restaurações que falharam, o limite de anexos do Gemini, entrar em um grupo e outras também são os mesmos cartões.

### Interface e editor

- **VS Code 1.150:** O editor agora se baseia no VS Code 1.150 e roda no Electron 45.6.0.
  - O editor de configurações não mostra mais o grupo Chat do próprio VS Code; todas as configurações de IA do Breezell estão no Box.
  - Os ícones de arquivo nas abas do editor voltam a ficar centralizados; o título da barra lateral do chat ocupa a largura livre, com Novo chat, Regras, habilidades e memória e Histórico de chats à direita, e sem um botão de maximizar a mais.
  - Os arquivos .ts nas trilhas de navegação não oferecem mais "Video Preview"; as caixas de código do Breezell não mostram mais dicas ao passar o mouse.
- **A página inicial do navegador integrado:** Redesenhada.
  - Digite um endereço, ":porta" ou um caminho de HTML local, "Escolher arquivo HTML local" para visualizar, ou solte um arquivo sobre ela para visualizá-lo.
  - Ela lista "Guias abertas", "Pré-visualização rápida" (o arquivo HTML do editor, o HTML do espaço de trabalho e os servidores rodando neste computador) e "Recentes", onde você pode recarregar uma guia, copiar o endereço dela ou remover um registro; os arquivos têm os ícones do Explorador.
  - O painel do chat, a barra de endereços e o celular leem um endereço digitado pela mesma regra.
- **Diagramas:** Um diagrama Mermaid em uma resposta tem "Ver maior", que se ajusta à janela; dê zoom com a roda, arraste para mover, dê dois cliques para ampliar ou ajustar, e "Copiar o código do diagrama".
- **Cores de sintaxe:** Um esquema escolhido em um tema escuro não deixa mais texto quase branco e ilegível em um tema claro.
- **Pacotes do Linux:** Os componentes nativos certos para a arquitetura de destino, e uma lista de dependências atualizada.

### Arquivos e busca

- **Resultados em um só arquivo:** Uma busca em um único arquivo lista as linhas dele sob esse arquivo, em vez de cada número de linha como um arquivo à parte.
- **Arquivos grandes:** Arquivos com mais de 16 MB são ignorados pela busca em vez de lidos inteiros.
- **Arquivos do WSL:** No Windows, as mudanças externas em um arquivo aberto por um caminho `\\wsl.localhost` são percebidas; um arquivo de uma unidade do Windows montada no WSL abre como o caminho dessa unidade.

### App para celular 1.0.9 (testes internos)

- **Vem com a 1.4.7:** Quando o computador está na 1.4.7, os celulares conectados a ele recebem a oferta da 1.0.9.
- **Vários computadores:** Um celular pode adicionar vários computadores (rede local, seu próprio túnel, remoto do Breezell), listados lado a lado para alternar a qualquer momento; um novo nunca toma o lugar do que está em uso.
- **Seus próprios servidores:** No computador ou no celular, Box ▸ Celular ▸ Seus próprios servidores ▸ "Adicionar um servidor" pede o endereço do servidor, a porta SSH, o usuário e uma senha ou chave privada; "Implantar" deixa tudo configurado de uma vez.
  - Adicione vários e escolha "Qual usar": o mais rápido a partir deste computador, o que tem menos conexões, ou o primeiro que estiver funcionando, na ordem da lista.
  - Cada um mostra CPU, memória, disco, conexões e tempo ligado, e pode ser pausado, atualizado, renomeado, receber um domínio (o certificado de criptografia dele é obtido e renovado automaticamente) ou removido.
  - Quando o servidor já roda uma ponte remota, assuma-a, ou compartilhe-a com outras contas sem que uma atrapalhe a outra. Seus próprios servidores não usam horas de remoto.
- **Horas de remoto do Breezell:** Contadas por celular conectado (dois ao mesmo tempo contam em dobro); um computador que só está online não conta nenhuma. Você é perguntado antes de um segundo celular começar a contar, e quando as horas acabam o celular avisa na hora, com suas horas de remoto e seu saldo.
- **Leitura e visualização:** As imagens abrem em tela cheia e dão zoom com dois dedos; as fórmulas e os diagramas Mermaid nas respostas ficam como no computador; com o leitor de PDF do mercado de plugins instalado, os PDFs abrem no celular.
- **Conversas:** O relatório de um subagente é um cartão próprio; uma mensagem longa colada chega ao computador, e uma longa demais avisa isso com clareza; o menu de modo e modelo pergunta a outras janelas e tenta de novo quando não carrega, e não enche mais a tela em WebViews de sistemas mais antigos.
- **Git e projetos:** A página Git pergunta antes de um push forçado conforme as configurações do Git do computador; um toque longo em um projeto em segundo plano abre o painel dele, onde você pode fechá-lo (clique direito em um computador).

## 1.4.6991 · Hot Update · 2026-12-01

Uma atualização rápida para a 1.4.6, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Destaques

- **Subagentes continuam de onde pararam:** Quando um subagente para por um erro ou por um reinício do editor, o agente principal pode mandá-lo continuar de onde parou, com tudo o que já leu, em vez de começar do zero com um novo.
- **Um cartão de alterações em cada turno:** Cada turno termina com um cartão recolhível dos arquivos alterados: por ele você abre os arquivos, revisa as alterações ou faz ações do Git. A janela de commit do Git também foi redesenhada.
- **Extra High no Gemini 4:** Gemini 4 Hydrogen e Neon oferecem o nível de raciocínio Extra High em qualquer forma de conexão.

### Agentes

- **Uma conexão perdida não encerra mais o turno:** Se a conexão cair enquanto o modelo escreve uma chamada de ferramenta, a chamada fica como não executada e é escrita de novo; o texto anterior é mantido e o turno continua.
- **Subagentes parados continuam:** Quando um subagente para por um erro ou por um reinício do editor, o agente principal pode mandá-lo continuar. Se ele falhar de novo antes de fazer qualquer coisa, o agente principal informa o erro a você.
- **Subagentes fechados não rodam mais:** Um subagente fechado não oferece mais Tentar de novo e não volta a ser executado.
- **Parar o principal mantém os subagentes:** Box ▸ Opções de Recursos ▸ Subagentes tem uma nova chave "Parar os subagentes com o agente principal", desligada por padrão: Parar encerra só o turno do principal, os subagentes terminam o trabalho e os relatórios esperam o próximo turno do principal.
- **Leituras, comandos e scripts:** O agente pode ler várias partes de um arquivo de uma vez e rodar um comando em uma pasta específica, a saída dos comandos ficou mais compacta e editar arquivos por script ficou mais confiável.

### Modelos

- **Extra High no Gemini 4 Hydrogen e Neon:** Extra High está disponível com uma chave do Google, uma API personalizada ou qualquer outra conexão. Onde não se sabe se vai funcionar, um cartão acima da caixa de mensagem avisa, com "Usar High". Pelo Antigravity CLI não há mais aviso.
- **Novos modelos:** Os aliases mais recentes do Gemini e do Kimi, além de Step 5, Ling 3.2 Air, LingSante 3.1 Air VL, MAI-Image 2.7, HY-World 2.1 Panorama e Recraft V4.1 Flash V2.

### Página Agents

- **"@" lista os arquivos daquele projeto:** Ao ler a conversa de outro projeto na página Agents, "@" na caixa de mensagem agora lista os arquivos daquele projeto, não os desta janela.

### Interface

- **Janela de commit do Git:** Redesenhada: mostra o branch atual, os ícones dos arquivos e as linhas adicionadas e removidas, e permite ver as alterações de cada arquivo.
- **Histórico e conta:** O painel do histórico de chats foi redesenhado, com o botão Novo Agent e as linhas selecionadas em cinza neutro; o menu da conta no Box também foi redesenhado.
- **Abas do navegador:** A barra de abas do navegador integrado usa as mesmas cores das abas do editor, e o botão de seguir o agente usa a cor do tema.
- **Outras correções:** A barra de alterações não guarda mais itens que já não existem; dá para colar imagens SVG; ir para uma linha do código não a seleciona mais.

### Memória

- **Cada projeto com suas memórias:** Dois projetos que já foram abertos juntos em uma janela mesclada não leem mais as memórias um do outro como próprias.

### Celular (beta)

- **Aviso do Extra High:** Ao escolher Extra High para o Gemini 4 Hydrogen ou o Neon no celular, onde pode não funcionar aparece sob a opção o mesmo aviso do computador.
- **A pasta antes do comando:** Um comando rodado na própria pasta mostra primeiro a pasta no título da etapa.
- **Sem atualizar o app:** As duas só precisam do computador na 1.4.6991; o app já instalado no celular mostra.

## 1.4.699 · Hot Update · 2026-11-30

Uma atualização rápida para a 1.4.6, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Destaques

- **Projetos abertos em segundo plano:** A página Agents e o celular mostram os projetos abertos em segundo plano para executar agentes, o que estão fazendo e quanta memória cada um usa, e fecham os que você não precisa mais.
- **Modos de plugins por conversa:** Um modo adicionado por um plugin é lembrado por conversa, e o modelo, os subagentes e os colegas dessa conversa trabalham nele.
- **Página Agents e troca de conversa mais rápidas:** Abrir a conversa longa de outro projeto e alternar entre conversas ficou mais rápido.

### Modelos

- **xhigh no Gemini 4 Hydrogen e no Neon:** Com uma chave do Google, o Gemini 4 Hydrogen e o Neon podem pensar em xhigh; Argon e Carbon continuam indo até high.
- **Novos modelos:** Solar 4, MiMo-V2.6-Flash-MOPD, Inkling 2 Mini, DaisyRose 27B e Pixtral Large 2502 no OpenRouter, e o Xing4.1-Preview da TeleAI, agora usam seus próprios limites de saída, ajustes de raciocínio e ícones.
- **Login:** Entrar com contas do Copilot, Kimi Code, Grok, Antigravity e DeepSeek Harness usa as versões de cliente mais recentes deles.

### Plugins

- **Modos de plugins por conversa:** Um modo adicionado por um plugin agora é lembrado por conversa: escolhê-lo em uma não muda as outras nem outras janelas; o modelo, os subagentes e os colegas dessa conversa trabalham nele, e a página Agents mostra o mesmo modo. Se o plugin for desativado ou o modo deixar de existir, o seletor diz qual modo embutido é usado no lugar.
- **Mensagens na fila:** Mensagens colocadas na fila enquanto o Claude Code ou o Antigravity CLI responde são enviadas assim que a resposta termina.

### Página Agents

- **Projetos abertos em segundo plano:** A barra lateral tem uma nova lista Abertos em segundo plano: os projetos abertos em segundo plano para executar agentes (pela página Agents ou por um celular), cada um trabalhando, esperando você ou ocioso, com a memória que usa; com o botão direito você o abre no IDE ou o fecha, e há uma pergunta antes se os agentes dele estiverem trabalhando. Cada um é um editor completo, então fechar os que você não precisa libera memória.
- **Raciocínio dos subagentes:** O cartão de modelo de um subagente abre o painel de modelos completo, onde dá para escolher o nível de raciocínio.
- **Carregamento:** Uma conversa carregando ocupa a mesma largura da leitura.

### Desempenho

- **A conversa longa de outro projeto:** Abrir na página Agents a conversa longa de outro projeto não a redesenha mais a cada parte que chega, então ela abre com muito mais fluidez.
- **Muito menos dados entre janelas:** Ao ler a conversa de outro projeto, da janela desse projeto vem só o que mudou desde a leitura; uma conversa parada quase não precisa de nada.
- **Ir e voltar:** As conversas que você deixou por último continuam prontas, então ao voltar elas não são recarregadas e aparecem mais cedo.
- **Abrir de novo:** A conversa de outro projeto que você acabou de ler na página Agents fica guardada por um tempo e, aberta de novo, aparece na hora.

### Conversas

- **Tipografia e código em linha:** O texto das conversas, os ícones de arquivo e o código em linha ganharam visual novo; código em linha que não é nome de arquivo usa a cor de código do tema.

### Memória

- **Um jeito de trabalhar que você ensinou:** Um jeito de trabalhar que você ensina em uma conversa vira uma memória própria: dito uma vez, fica guardado com menos confiança; dito de novo em outra conversa, fica guardado de vez.
- **Turnos com verificações falhas:** Quando as verificações de um turno (testes, por exemplo) falham, o resultado dele não é mais guardado como lição; as outras memórias do turno são guardadas normalmente.
- **Nada se perde em bloco:** Ao organizar as memórias, uma com problema é pulada sozinha e as outras memórias do turno são guardadas.

### Box

- **Armazenamento:** O cartão de espaços de trabalho do Armazenamento não mostra mais dois paginadores.

### App para celular (testes internos)

- **Projetos abertos em segundo plano:** A barra lateral tem uma nova lista Open in Background com o estado e a memória de cada projeto, como na página Agents; toque em um para abri-lo no celular ou fechá-lo no computador; há uma pergunta antes se os agentes dele estiverem trabalhando, e o motivo aparece se o computador o mantiver aberto.
- **Modos de plugins:** O seletor de modo da conversa lista os modos que os plugins adicionaram no computador; o escolhido vai com a próxima mensagem, e cada conversa lembra o seu.
- **Git pelo computador:** A página Git agora opera o painel Git do computador: a mensagem de commit é a do computador nos dois sentidos, com Commit, Amend, Commit and Push, mensagem de commit por IA, caixas de trechos, push e guardar alterações à parte; uma caixa marca com um toque e os arquivos não mudam de lugar.
- **Tamanho da interface:** This phone ▸ Display tem um controle Interface size de 40% a 130%, 80% por padrão.
- **De volta à conversa principal:** Ao voltar da página de um subagente para a conversa principal, a parte mais recente aparece na hora, sem mostrar mensagens antigas primeiro e depois pular.
- **App 1.0.3:** Tudo isso precisa do app 1.0.3, que o celular oferece como atualização; os projetos em segundo plano, os modos de plugins e a página Git também precisam deste computador na 1.4.699.

## 1.4.698 · Hot Update · 2026-11-29

Uma atualização rápida para a 1.4.6, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Destaques

- **Memória reforçada (experimental):** Ative Memória reforçada em Box ▸ Experimental e o modelo de cada conversa passa a saber quando e como consultar a memória, nos modelos do Breezell e nos agentes de plugins.
- **Busca na memória mais precisa:** Quando o modelo consulta a memória por conta própria, ele leva em conta o que a conversa está fazendo e os arquivos envolvidos, e pode buscar por arquivo.
- **Cartão de erro e Tentar novamente no celular:** Um turno que falha mostra no celular o cartão de erro do computador com Tentar novamente, e as novas tentativas que o computador faz sozinho mostram o andamento ali também.

### Memória

- **Memória reforçada (experimental):** Box ▸ Experimental ganhou a Memória reforçada, desativada por padrão. Com ela ativada, o modelo de cada conversa é orientado sobre quando consultar a memória: ao começar uma tarefa, quando você menciona um trabalho anterior, diante de um erro novo e antes de mudar um arquivo cuja história ele não conhece; uma memória que pode ser anterior a uma mudança posterior é conferida com o código atual. Vale para os modelos do Breezell e para os agentes de plugins (Claude Code, Antigravity CLI); com ela, o modelo pode consultar a memória com mais frequência.
- **Busca mais precisa:** Quando o modelo consulta a memória por conta própria, ele leva em conta o que a conversa está fazendo e os arquivos envolvidos, e pode buscar por arquivo: as memórias sobre esse arquivo e as edições dele. Buscar um nome de arquivo encontra o próprio arquivo antes dos testes dele; palavras como "ontem" ou "semana passada" trazem primeiro as memórias daquela época; os primeiros resultados vêm com um resumo de uma linha.
- **Memórias desatualizadas:** Uma memória cujo código uma mudança posterior removeu aparece por último, com uma nota, e deixa de entrar sozinha nas conversas; ao abri-la, o arquivo é lido de novo e a nota some se o código ainda estiver lá.
- **Memórias usadas:** Uma memória que o modelo consultou e depois citou na resposta conta como usada; se ele busca a mesma coisa várias vezes seguidas, é orientado a tentar outro caminho.

### Agentes de plugins

- **O que o contexto contém:** Nas conversas do Claude Code e do Antigravity CLI, o painel de contexto ao lado da caixa de mensagem mostra separadamente o prompt do sistema, as ferramentas, as regras, as memórias, as habilidades, o MCP e os subagentes, em vez de contar tudo como conversa; atualize o plugin Agent Bridge para a 1.2.3 para isso.
- **Memória reforçada:** Com a Memória reforçada ativada, os agentes de plugins podem consultar a memória do Breezell desde o início, e o que eles consultam e citam conta como usado.

### Página Agents

- **Citações na conversa certa:** Na página Agents, o texto que você seleciona em outra conversa aberta para leitura é citado nessa conversa, e não mais na conversa da própria página que fica por baixo.

### App para celular (testes internos)

- **Cartão de erro e Tentar novamente:** Um turno que falha mostra no celular o cartão de erro do computador: o título, a explicação, os detalhes do erro para abrir e copiar, e Tentar novamente, que executa esse turno de novo no computador; fica indisponível enquanto o Agent trabalha e explica por quê. Quando o Google pede mais uma confirmação depois do login, o cartão abre essa página.
- **Andamento das novas tentativas:** Enquanto o computador tenta de novo por conta própria, a linha de espera do celular mostra a mesma linha do computador, por exemplo "O tempo de resposta do modelo esgotou. Tentando novamente… (1/3)", com a contagem até a próxima tentativa.
- **Aviso de conexão:** O aviso fixo acompanha a conexão real: diz que está reconectando enquanto reconecta e some quando você desconecta ou as tentativas param; o ícone agora aparece na barra de status, não só na aba de notificações.
- **App 1.0.2:** Tudo isso precisa do app 1.0.2, que o celular oferece como atualização; o cartão de erro e Tentar novamente também precisam deste computador na 1.4.698.

## 1.4.697 · Hot Update · 2026-11-29

Uma atualização rápida para a 1.4.6, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Destaques

- **O app do celular conecta em casa e fora:** Box ▸ Celular tem um Endereço externo, e o código de conexão o leva junto com os endereços desta rede; túneis https conectam com criptografia.
- **Reverter, a troca de contexto e as memórias lembradas no celular:** "Reverter até aqui", o menu de modelos (com o contexto 200K / 1M) e as memórias lembradas para cada mensagem, como no computador.
- **Desligar os celulares para tudo:** Ao desativar "Permitir que celulares se conectem", o que os celulares iniciaram neste computador para na hora e o que ocupavam é liberado.

### App para celular (testes internos)

- **Endereço externo e túneis:** Coloque o endereço que o seu túnel dá como Endereço externo em Box ▸ Celular: o código de conexão passa a levá-lo junto com os endereços locais do computador, e o celular usa a rede local em casa e o endereço externo fora, trocando sozinho ao reconectar, sem escanear de novo. Um endereço de túnel https (Cloudflare Tunnel, ngrok, cpolar) conecta com criptografia e explica o motivo quando não consegue; por um túnel, o cartão de conexão diz "Por um túnel" e a frase-senha do backup das configurações só é enviada na rede local. Em Computadores, na barra lateral, também dá para digitar o endereço.
- **Reverter até aqui:** Cada mensagem que você enviou tem o botão de reverter do computador: depois de confirmar, a conversa e os arquivos voltam àquela mensagem; fica indisponível enquanto o Agent trabalha. Tocar duas vezes numa mensagem para editá-la não fecha mais o editor na hora.
- **Menu de modelos:** O menu de modelos do celular é o do chat do computador: o contexto (por exemplo 200K / 1M), o raciocínio, o esforço e o Fast vêm do computador, e depois de trocar, o anel de contexto ao lado da caixa de mensagem mostra o tamanho que o computador conta.
- **Memórias lembradas:** Sob cada mensagem, as memórias lembradas para ela, como no computador; abra para ver as etiquetas e os detalhes de cada memória.
- **Ler e digitar:** Guias de recuo na árvore de arquivos e no código; uma caixa de mensagem mais compacta e sem barra de rolagem, e as palavras dos botões não são mais selecionadas por engano.
- **Nomes e versões dos celulares:** Os celulares conectados mostram o modelo (por exemplo Pixel 8), e a página de atualizações lista cada celular conectado e a versão para a qual ele pode atualizar.

### Computador

- **Desligar os celulares:** Ao desativar "Permitir que celulares se conectem" em Box ▸ Celular, o que os celulares iniciaram neste computador para na hora: as janelas abertas para eles (mesmo com trabalho em andamento), os terminais deles, e as páginas do navegador que controlavam voltam ao normal; os caches deles são limpos.
- **Túneis e segurança:** Com a porta exposta à internet por um túnel, conexões sem login não ocupam mais o lugar de um celular e precisam entrar dentro de um prazo, tokens de login errados não fazem mais o computador consultar o servidor sem parar, e um celular que chega por um túnel aparece com o endereço real.
- **Menu de modelos:** O menu de modelos do chat do computador e o celular compartilham as mesmas regras; o Claude Opus 5.5 não mostra mais a dica de 272K do GPT-5.5, e um modelo cujo raciocínio não pode ser desligado avisa isso.

## 1.4.696 · Hot Update · 2026-11-29

Uma atualização rápida para a 1.4.6, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Destaques

- **Os arquivos de um projeto via SSH no celular:** Um projeto aberto via SSH ou num contêiner de desenvolvimento também tem a aba Files no app do Breezell para celular (em testes internos): navegar, buscar, editar e salvar.
- **Sem botões brancos nos campos numéricos:** No tema escuro, os campos numéricos não mostram mais um bloco branco ao lado.

### App para celular (testes internos)

- **Projetos via SSH e em contêineres de desenvolvimento:** Um projeto assim agora tem a aba Files no celular: os arquivos são lidos e gravados pela janela do computador que o tem aberto e, se nenhuma o tiver, essa janela abre em segundo plano enquanto o celular diz "Opening this project's window on the computer". Os arquivos podem ser navegados, buscados, abertos, editados e salvos, e o que é salvo vai para o remoto. Git e o terminal ainda não estão no celular para esses projetos.

### Correções

- **Campos numéricos:** Campos numéricos como "Porta" em Box ▸ Celular não mostram mais botões brancos de subir e descer no tema escuro; o valor continua sendo digitado ou mudado com as teclas de seta.

## 1.4.695 · Hot Update · 2026-11-29

Uma atualização rápida para a 1.4.6, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Destaques

- **O app do Breezell para celular em testes internos:** O app do Breezell para Android está em testes. Com o celular conectado a este computador, você conversa por ele com o Agent do computador, vê o que mudou e mantém ou desfaz as mudanças.
- **Os modelos dos agentes de plugins em todos os seletores:** Os modelos do Claude Code e do Antigravity CLI aparecem em todo seletor de modelos que pode usá-los; numa conversa com um deles, as mensagens de commit do Git, as sugestões de continuação e o Cross-Check não falham mais.
- **Uma resposta que gasta o limite pensando é tentada de novo:** Quando uma resposta esgota o limite de saída ainda pensando, ela é tentada de novo com a menor intensidade de raciocínio, em vez de ser cortada duas vezes e parar.

### App para celular (testes internos)

- **Conexão:** Ative "Permitir que celulares se conectem" em Box ▸ Celular e escaneie o código dessa página com o app Breezell: um celular na mesma Wi-Fi se conecta a este computador.
- **Conversas:** O celular mostra os projetos e as conversas deste computador. Você pode enviar mensagens com imagens, mencionar arquivos e pastas com @ e escolher o modelo, o modo e a intensidade de raciocínio da conversa. Enquanto o Agent trabalha, o celular mostra cada passo, seus subagentes e os comandos em execução, e avisa quando termina.
- **Revisar as mudanças:** A Revisão de código mostra o que o Agent mudou passo a passo e linha por linha, para manter ou desfazer; é o mesmo registro da Revisão de código do computador.
- **Arquivos, Git e terminal:** Navegue e edite os arquivos do projeto, com o código nas cores do editor do computador; veja os branches e as mudanças do Git do projeto e faça commit com uma mensagem escrita pela IA; rode comandos no terminal do computador; e veja as páginas abertas no navegador integrado do computador. Planilhas e documentos do Word abrem no próprio celular.
- **Box e chaves:** As páginas do Box também estão no celular, e uma configuração alterada lá é salva no computador. As chaves salvas no computador não são enviadas ao celular a menos que "Enviar chaves ao celular" esteja ativado em Box ▸ Celular.
- **Projetos e avisos:** Qualquer pasta do computador (WSL incluído) abre como projeto, os grupos de projetos são os mesmos do computador e os avisos do Breezell aparecem no celular.
- **Idiomas e atualizações:** O app está em English, 繁體中文, 简体中文, 日本語 e 한국어. Suas novas versões vêm em par com o Breezell do computador: depois que o computador é atualizado, o celular recebe a versão correspondente no app.

### Agentes de plugins

- **Em todos os seletores de modelos:** Os modelos do Claude Code e do Antigravity CLI (pelo plugin Agent Bridge) aparecem onde podem fazer o trabalho, incluindo "Teams · Design" e "Teams · Bugfix" em Box ▸ Opções de Recursos.
- **Conversas com um agente de plugin:** Numa conversa com o modelo de um agente de plugin, as mensagens de commit do Git, as sugestões de continuação, o Cross-Check, otimizar o prompt e o assistente de seleção usam esse modelo; antes, falhavam.
- **O modelo continua após reiniciar:** Uma conversa com o modelo de um agente de plugin continua nele quando o Breezell inicia de novo, em vez de passar para o modelo do chat antes de o plugin subir.

### Conversas e página Agents

- **Raciocínio que esgota o limite de saída:** Quando uma resposta esgota o limite de saída ainda pensando, a próxima tentativa raciocina com a menor intensidade do modelo; antes, ela era enviada do mesmo jeito, cortada de novo e parava após duas tentativas.
- **Conversas longas com o Claude:** Os modelos Claude 4.5 e posteriores mantêm todo o limite de saída em conversas longas, então um raciocínio longo não se esgota antes da hora quando a conversa cresce.
- **A conversa de outro projeto:** Na página Agents, a conversa de outro projeto tem sob cada turno a mesma barra desta janela (Revisar, Git, Ramificar daqui e mais); antes, tinha só Copiar.
- **Subagentes fechados:** Subagentes fechados pelo líder aparecem fechados em todo lugar, também quando nenhuma janela tem o projeto deles aberto; abrir um mostra o registro dele sem iniciar a janela desse projeto.

## 1.4.694 · Hot Update · 2026-11-27

Uma atualização rápida para a 1.4.6, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Destaques

- **Abrir uma conversa no IDE não cria mais uma aba:** Uma conversa que a página Agents de outra janela acompanha, aberta pelo histórico de conversas do IDE, aparece no chat ao lado dos editores.
- **OpenCode Go: o autocompletar e as mensagens de commit voltam a funcionar:** Com os modelos do OpenCode Go, o autocompletar, a criação de mensagens de commit, o monitor de modelos e os títulos das conversas não são mais recusados.
- **Todo modelo GLM tem seu ícone:** Modelos com nomes como "GLM 5.4" ou glm5.3 também mostram o ícone do GLM.

### Página Agents

- **Uma conversa acompanhada, aberta pelo IDE:** Uma conversa iniciada ou aberta na página Agents de outra janela passa a ser acompanhada por essa página. Ao voltar para a janela do projeto dela e abri-la pelo histórico de conversas do IDE, ela aparece no chat ao lado dos editores, e o arquivo do centro continua onde está. Antes ela abria em uma aba nova no centro. Uma conversa que já tem sua aba continua abrindo nela.
- **Quando um plugin a mostra:** Um plugin que mostra uma conversa assim agora a mostra no chat ao lado dos editores. Antes a tela não mudava e o plugin ficava esperando.

### Modelos

- **OpenCode Go:** Com os modelos do OpenCode Go funcionam "Autocompletar FIM", "Breezell: Generate Commit Message" no Controle do Código-Fonte, as verificações de Box ▸ Monitor de modelos e os títulos que as conversas ganham sozinhas. Antes o OpenCode Go recusava essas solicitações, que não pertencem a nenhuma conversa (MissingSessionID).
- **Ícones do GLM:** Modelos com nomes como "GLM 5.4", glm5.3 ou glm_4.6 também mostram o ícone do GLM; antes só os nomes com "glm-" tinham. GLM-Z1 e GLM-Zero, sem número de versão no nome, continuam com ele.

## 1.4.693 · Hot Update · 2026-11-27

Uma atualização rápida para a 1.4.6, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Destaques

- **As alterações dos subagentes também na revisão do Box:** A barra de alterações acima da caixa de mensagem sempre contava as alterações dos subagentes e colegas, mas o Box ▸ Revisão de código não as mostrava. Agora os dois mostram as mesmas alterações.
- **Desfazer não apaga mais as alterações dos outros:** Desfazer tira só as linhas que os próprios passos escreveram; o que outros mudaram depois no mesmo arquivo fica.
- **Os pensamentos não se repetem nem travam o chat:** Abrir um pensamento recolhido não faz mais o texto aparecer uma segunda vez, e um pensamento muito longo não deixa mais o chat sem conseguir rolar.

### Revisão de código

- **Subagentes e colegas:** "Revisar alterações" mostra os passos dos subagentes e colegas da conversa junto com os dela, marcados como "Subagente" ou "Colega"; "Visão geral da revisão" os conta na linha da conversa; "Alterações a revisar em outros projetos" mostra os subagentes embaixo da conversa. Antes só a barra de alterações acima da caixa de mensagem os contava, e o Box não os tinha.
- **Desfazer tira só as próprias linhas:** Desfazer no Box, com "Descartar tudo" da barra de alterações ou com o botão de um arquivo tira só as linhas que esses passos escreveram. As linhas mudadas depois por outra conversa, um subagente, à mão ou por um formatador ficam. Se exatamente essas linhas mudaram depois, nada é gravado e a página explica o motivo. Antes, desfazer regravava o arquivo inteiro como estava antes da primeira alteração da conversa.
- **"Manter tudo" e "Descartar tudo" em todos os arquivos:** Também em arquivos que um script alterou e em arquivos cujas alterações pendentes não estão mais no editor (depois de reabrir o Breezell ou com a aceitação automática ligada), com ou sem Git. Antes, esses arquivos ficavam marcados como desfeitos, mas mantinham as alterações.
- **Arquivos excluídos:** Um arquivo que o agente excluiu é um passo próprio e fica na lista até você decidir; desfazê-lo traz o arquivo de volta.
- **Sem contagens disparadas:** Em arquivos com quebras de linha do Windows (CRLF), a contagem de linhas da barra de alterações não salta mais para dezenas de milhares nem passa do que os passos mudaram.
- **Uma linha por arquivo:** A barra de alterações não mostra mais o mesmo arquivo duas vezes (um caminho escrito de dois jeitos ou um arquivo do WSL com dois nomes); dois arquivos diferentes com o mesmo nome mostram a pasta; a linha de um arquivo que não abre abre a Revisão de código.
- **O que foi desfeito continua desfeito:** Um passo já desfeito, ou revertido com um ponto de verificação, não volta com um desfazer posterior; antes de desfazer um passo do qual um passo posterior depende, você é consultado.
- **A ordem da visão geral da revisão:** "Visão geral da revisão" volta a mostrar as conversas da mais recente para a mais antiga; uma conversa editada de novo sobe para o topo.

### Raciocínio

- **Sem repetir ao abrir:** Ao abrir um pensamento recolhido enquanto a resposta ainda está sendo escrita, ou ao voltar para uma conversa que ainda está pensando, o texto já mostrado aparece na hora; só as palavras novas surgem aos poucos.
- **Pensamentos longos não travam mais o chat:** Um pensamento escrito como um bloco só (linhas sem linha em branco entre elas ou uma lista longa) deixava cada atualização mais lenta até o chat não rolar mais. Agora, depois de uns 2.000 caracteres, as palavras novas aparecem sem o efeito de surgir.
- **A rolagem responde na hora:** Enquanto o texto chega, o chat e a caixa de um pensamento rolam na hora, sem esperar o desenho.
- **Pensamentos inteiros:** Os pensamentos de "Codebase Explored" aparecem inteiros em vez de parar em 4.000 caracteres. As caixas de pensamento dos relatórios de análise não têm mais uma faixa no topo.

### Página Agents

- **Conversas de outros projetos:** Acompanhar na página Agents a conversa de outro projeto enquanto ela é escrita não redesenha mais o chat inteiro a cada atualização: rolagem e leitura mais suaves.

### Agentes de plugins

- **Tempo de raciocínio:** Os pensamentos do Claude Code e do Antigravity CLI (Agent Bridge) guardam o tempo real: "Thought for" não mostra mais 0.1 s ao reabrir uma conversa, e um pensamento sob as ferramentas do turno termina quando a resposta começa, também o dos subagentes.

## 1.4.692 · Hot Update · 2026-11-26

Uma atualização rápida para a 1.4.6, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Destaques

- **Plugins podem adicionar um espaço próprio ao Box:** O seletor de espaços, no topo da barra lateral do Box, mostra os espaços que os plugins adicionam, depois dos do Breezell; ao abrir um, a barra lateral mostra as páginas dele.
- **Agent Bridge 1.2.0:** O Agent Bridge no mercado de plugins chegou à 1.2.0: usa bem menos CPU e memória enquanto o Claude Code ou o Antigravity CLI estão conectados e pode manter o agente rodando entre as suas mensagens.

### Espaços de plugins

- **Onde:** O seletor de espaços, no topo da barra lateral do Box, mostra os espaços que os plugins adicionam, depois do Breezell Console, do Breezell Mind e dos outros, com a marca de plugin no canto do ícone. Ao abrir um, a barra lateral lista as páginas dele; ao voltar depois, ele abre na página onde você parou.
- **O que uma página mostra:** O Breezell desenha cada página a partir do que o plugin declara, com o mesmo visual do resto do Box: texto, linhas de informação, barras de uso, listas, botões e as configurações do próprio plugin (chaves, opções, números, cores, texto). Um plugin também pode mostrar uma página própria, que roda em um quadro isolado. Toda página começa com "Do plugin:" e o nome do plugin.
- **Só o que é dele:** As configurações nas páginas de um espaço alteram apenas as configurações do próprio plugin, e os botões e listas executam apenas os comandos do próprio plugin. Se o plugin for removido ou desativado, ou não tiver mais permissão para adicionar itens às telas do Breezell, o espaço dele some e o Box volta ao Breezell Console.
- **Os plugins que você já tem:** Os plugins já instalados continuam funcionando como antes; nenhum precisa ser atualizado.

### Agent Bridge 1.2.0 (mercado de plugins)

- **Mais leve:** Enquanto o Claude Code ou o Antigravity CLI estão conectados, as verificações ao voltar ao Breezell ou abrir uma janela, e a leitura do raciocínio do Antigravity CLI, usam bem menos CPU e memória. As barras de uso se atualizam sozinhas no máximo a cada 5 minutos; "Verificar de novo" as atualiza na hora.
- **Keep running between messages:** As páginas do Claude Code e do Antigravity CLI ganharam "Keep running between messages…", desligado por padrão. Ligado, o agente de uma conversa continua rodando depois de responder até ficar ocioso pelo tempo que você escolher, e a próxima resposta começa mais cedo (no Claude Code, cerca de 1 segundo a menos cada). Em troca, cada conversa mantida ocupa cerca de 200–300 MB de memória nesse tempo.
- **Antigravity CLI no WSL:** Em uma conversa longa com o Antigravity CLI no WSL, o raciocínio dele não para mais de aparecer depois de um tempo.
- **Como atualizar:** Atualize o Agent Bridge em Box › Plugins › Instalados.

### Para quem desenvolve plugins

- **Spaces in Box:** O guia de plugins tem uma nova seção, "Spaces in Box": o espaço é declarado com ui.spaces e as páginas dele são preenchidas com ui.setState; o validate das ferramentas de desenvolvimento verifica a declaração do espaço. https://github.com/BreezellCode/BreezellCode/blob/main/plugins/docs/ui.md

## 1.4.691 · Hot Update · 2026-11-26

Uma atualização rápida para a 1.4.6, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Destaques

- **A cápsula do grupo mostra todos os membros:** Ao abrir a cápsula do grupo acima da caixa de mensagem, o projeto desta janela também aparece, e projetos com o mesmo nome mostram o caminho.
- **"Remover da Lista" também tira do grupo:** Ao usar "Remover da Lista" em um projeto de grupo na lista Todos, o grupo, a cápsula do grupo e as memórias compartilhadas também são atualizados.

### Grupos de projetos

- **Cápsula do grupo:** Ao ser aberta, a cápsula do grupo acima da caixa de mensagem começa pelo projeto desta janela, marcado "Esta janela", e mostra tantos projetos quanto conta. Antes mostrava só os outros membros: "3 projetos" e duas linhas.
- **Projetos com o mesmo nome:** Quando dois projetos de um grupo têm o mesmo nome (duas pastas chamadas nfWorkspace), a cápsula do grupo e a página "Grupo do projeto e memórias compartilhadas" mostram o caminho completo de cada um abaixo do nome; passe o ponteiro para ver o caminho inteiro. Antes um deles era só "nfWorkspace-2", sem dizer qual pasta era.
- **Remover da Lista:** "Remover da Lista" em um projeto de grupo na lista Todos agora também o tira do grupo, e a cápsula do grupo, a página "Grupo do projeto e memórias compartilhadas" e as memórias compartilhadas acompanham. Antes ele saía da lista, mas continuava no grupo e nas memórias compartilhadas. Um projeto removido assim antes pode ser tirado com "Remover" na linha dele na "Página do grupo".

### Página Agents

- **Modelos de plugins:** Ao começar na página Agents um chat em um projeto cuja janela não está aberta, com um modelo que um plugin oferece (Claude Code, Antigravity CLI), ele não falha mais logo de início dizendo que o plugin não está em execução: o chat espera o plugin ficar pronto e então responde.

## 1.4.69 · Hot Update · 2026-11-25

Uma atualização rápida para a 1.4.6, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Destaques

- **Chats novos continuam no seu modelo:** Se você usa um modelo de um plugin, como Claude Code ou Antigravity CLI, um chat novo começa nesse mesmo modelo e não volta ao modelo de chat normal.
- **Antigravity CLI no Breezell:** Com o Agent Bridge 1.1.0, o Antigravity CLI do Google funciona direto no chat do Breezell, e o raciocínio aparece enquanto é escrito.

### Chat

- **Modelo de um chat novo:** Se você usa um modelo de um plugin (Claude Code, Antigravity CLI), um chat novo agora começa nesse mesmo modelo; antes voltava ao modelo de chat normal. O mesmo quando um chat vazio que você deixou aberto é usado como o novo.
- **Linha de espera:** Alguns segundos depois do envio, o chat não diz mais "Taking a bit longer than usual". Mostra "Building context" enquanto o Breezell se prepara e "Deciding next step" entre etapas; só um modelo realmente lento faz aparecer "O modelo está demorando mais para responder. Continuamos aguardando".
- **Modelo dos subagentes:** Os subagentes do próprio Breezell trabalham com o modelo que você escolheu para o chat; só usam outro quando você pede na mensagem.

### Página Agents

- **Chats novos em outros projetos:** Na página Agents, um chat novo em outro projeto começa no modelo que você está usando, e é esse modelo que responde. Num chat de outro projeto em que você escolhe o modelo de um plugin, responde esse modelo, não outro.
- **Abrir chat:** "Abrir chat" nas páginas de registros de solicitações, cache e armazenamento do Box agora funciona na página Agents: um chat desta janela aparece quando o Box fecha, e o de outro projeto abre no meio da página.

### Plugin Agent Bridge 1.1.0

- **Atualize o plugin primeiro:** Isto precisa do Agent Bridge 1.1.0. Atualize em «Plugins › Mercado» no Box.
- **Antigravity CLI:** Ative em Box ▸ Modelos ▸ Entrar ▸ Antigravity CLI para usar o Antigravity CLI (agy) do Google nos seus chats. Os modelos dele ficam no seletor de modelos e a página dele mostra os limites do seu plano; ele altera arquivos e executa comandos com as ferramentas do Breezell, então você revisa, mantém ou desfaz as mudanças como as do Breezell.
- **Raciocínio enquanto é escrito:** Enquanto um modelo do Antigravity CLI pensa, o resumo do raciocínio preenche "Thinking" conforme o agy o escreve, uma parte a cada poucos segundos, sem esperar o fim da etapa. Os subagentes dele têm linha e página próprias.
- **Os próprios servidores MCP dele:** Os servidores MCP configurados no agy só funcionam enquanto "Aprovar ferramentas MCP automaticamente" em "Permissões de Ferramentas" está ligado; caso contrário, o agy não os usa. Seus servidores MCP do Breezell estão sempre disponíveis.
- **Apagar chats lá também:** A página do Antigravity CLI tem "Delete in Antigravity CLI too" (desligado por padrão): ligado, apagar um chat no Breezell também o apaga no agy, junto com os chats dos subagentes dele.
- **Subagentes do Claude Code:** A página do plugin tem "Subagents use this conversation's model" (ligado por padrão): todo subagente que o Claude Code inicia trabalha com o modelo e o esforço que você escolheu para o chat. Desligado, o Claude Code escolhe por eles e gasta menos do seu plano.

## 1.4.68 · Hot Update · 2026-11-25

Uma atualização rápida para a 1.4.6, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Destaques

- **O Claude Code não se repete após reiniciar:** Com o Claude Code pelo Agent Bridge, se o Breezell fechar no meio de uma resposta, ao reabrir a mensagem não aparece mais duas vezes nem surge uma cópia da conversa.
- **O chat não pula mais durante a resposta:** Quando parte de uma resposta se recolhe no meio do fluxo, a barra de rolagem não pula mais para cima: a vista desliza suave até o novo final.

### Chat

- **Sem pulos durante o fluxo:** Quando parte de uma resposta se recolhia no meio do fluxo, a vista pulava para baixo e a barra para cima. Agora ela segura e depois desliza suave até o novo final. Rolar para cima para ler não é afetado.
- **As palavras aparecem aos poucos:** Respostas e raciocínio aparecem palavra por palavra em vez de em blocos, as do Claude Code também. Nada é animado quando o sistema está configurado para reduzir movimento.
- **Caixa de raciocínio vazia:** Um raciocínio feito só de espaços em branco não desenha mais uma caixa vazia com uma faixa escura.
- **Travado no raciocínio:** Algumas conexões enviam só espaços em branco enquanto o modelo pensa, para continuar abertas. Antes isso contava como progresso e o chat podia ficar parado num raciocínio vazio. Agora só o texto visível conta, e um travamento é percebido e tratado como qualquer outra interrupção.
- **Arquivos .tmp fora das alterações:** Scripts e arquivos que a IA escreve na pasta .tmp da raiz do projeto não aparecem mais na lista de alterações, na visualização de diferenças nem na revisão de código. Os pontos de controle continuam guardando e restaurando esses arquivos.

### Claude Code

- **Sem repetições nem conversas a mais após reiniciar:** Se o Breezell fechar enquanto o Claude Code responde, o que é sincronizado ao reabrir não aparece mais duas vezes nem cria uma segunda conversa.
- **Só o que você digitou:** As mensagens e títulos que voltam do Claude Code não trazem mais o que o Breezell enviou junto, como memórias, regras e a lista de anexos.

### Rede

- **Espera máxima com o raciocínio retido:** Nova configuração em Box ▸ Desempenho ▸ Rede e chat. Quando o raciocínio de um modelo fica retido e chega inteiro só no final, o Breezell continua esperando e verifica de tempos em tempos se a API está funcionando. Se nada novo chegar nesse tempo, a solicitação é considerada perdida e enviada de novo. Padrão de 10 minutos, de 1 a 60.
- **Solicitações que o servidor recusa:** No HTTP/2, quando o servidor recusa uma solicitação antes de respondê-la (por exemplo, quando há muitas ao mesmo tempo), o Breezell a envia de novo sozinho em vez de mostrar um erro.
- **Mensagens de erro mais completas:** Quando uma solicitação ao modelo falha, o cartão de erro mostra o começo da resposta do servidor, e um problema de rede indica o tipo de erro de conexão.

## 1.4.67 · Hot Update · 2026-11-23

Uma atualização rápida para a 1.4.6, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Destaques

- **Iniciar um servidor não segura mais a resposta:** Quando a IA inicia um servidor de desenvolvimento ou um backend, ele vai para segundo plano assim que mostra o endereço, e a resposta continua na hora.

### Terminal

- **Início de servidores:** Um comando que a IA inicia como servidor (npm run dev, um backend) antes só era devolvido quando a saída ficava em silêncio, então um servidor que não para de registrar logs segurava a resposta por mais de vinte segundos. Agora ele vai para segundo plano assim que mostra o endereço, e a IA recebe esse endereço. Observadores que não mostram endereço e execuções de testes funcionam como antes.
- **Claude Code também:** Com o Claude Code pelo Agent Bridge, os servidores que ele inicia vão para segundo plano do mesmo jeito, e a resposta dele não fica parada.

## 1.4.66 · Hot Update · 2026-11-23

Uma atualização rápida para a 1.4.6, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Destaques

- **Claude Code integrado ao Breezell:** Com o Agent Bridge 1.0.2, o Claude Code vê as imagens que você cola, segue as regras do projeto e o modo de chat que você escolhe, e pode usar os servidores MCP que você configurou no Breezell.
- **Veja o que ele consome:** O anel de contexto, «Uso de tokens» no Box e cada resposta agora contam também as conversas com o Claude Code.

### Claude Code (plugin Agent Bridge)

- **Atualize o plugin primeiro:** Estas mudanças precisam do Agent Bridge 1.0.2. Atualize em «Plugins › Mercado» no Box.
- **Anexos:** Capturas de tela e PDFs colados chegam ao Claude Code como estão. Arquivos e pastas arrastados do Explorador vão pelo caminho, o código selecionado vai com os números das linhas, e problemas, saída do terminal e mensagens citadas vão como texto.
- **Regras do projeto:** As regras do projeto chegam ao Claude Code uma vez, no início da conversa, e não a cada mensagem. Quando mudam, sua próxima mensagem avisa uma vez. Cada projeto usa suas próprias regras.
- **Modos de chat:** Em «Planejar», o Claude Code só planeja e não muda nada. O plano aparece como o cartão de plano do Breezell, que você pode editar, e «Executar» faz ele colocar o plano em prática. Em «Analisar» ele lê e responde, e em «Chat» só responde; em nenhum deles muda arquivos ou executa comandos.
- **Cartão de perguntas:** Quando o Claude Code pergunta algo, o cartão de perguntas do Breezell mostra as opções e deixa você responder com suas palavras. Ele espera sua resposta mesmo com a aprovação automática ligada.
- **Servidores MCP:** Os servidores MCP que você configurou no Breezell funcionam no Claude Code. O Breezell os executa com as próprias conexões, e cada chamada aparece como um passo desse servidor. Um servidor ou ferramenta desligado no Breezell também fica desligado para o Claude Code. «Use Claude Code's own MCP servers» na página do plugin decide se os servidores próprios dele continuam ligados também.
- **Menos confirmações:** Ler e pesquisar arquivos, buscar páginas e pesquisar na web não pedem mais confirmação, como nos modelos do próprio Breezell. As ferramentas MCP do próprio Claude Code seguem «Aprovar ferramentas MCP automaticamente».

### Uso e contexto

- **Anel de contexto:** Numa conversa com o Claude Code, o anel mostra o contexto que ele realmente ocupa, sobre o tamanho de contexto do modelo dele.
- **Uso de tokens:** «Modelos › Uso de tokens» no Box mostra o uso do Claude Code por modelo, incluindo os modelos dos subagentes, e cada resposta mostra os tokens daquele turno.
- **Compressão manual:** «Compressão manual» numa conversa com o Claude Code faz o Claude Code comprimir o próprio contexto, e a conversa continua como antes. Quando ele comprime por conta própria, o chat também mostra.

### Para desenvolvedores de plugins

- **Seu próprio agente:** O agente de um plugin agora recebe o modo de chat, as regras do projeto, o conteúdo dos anexos e os pedidos de compressão, pode informar o uso e a compressão, e pode usar o cartão de plano, o cartão de perguntas do Breezell e os servidores MCP do usuário. Veja a documentação para desenvolvedores do mercado de plugins.

## 1.4.65 · Hot Update · 2026-11-22

Uma atualização rápida para a 1.4.6, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Destaques

- **Converse com o seu próprio Claude Code no Breezell:** O novo plugin Agent Bridge no mercado leva ao chat do Breezell o Claude Code que você mesmo instalou e no qual entrou: os comandos dele rodam no terminal do Breezell, e você mantém ou desfaz as alterações de arquivos no editor.
- **Suporte ao GLM-5.4:** Com o seu próprio GLM Coding Plan, o GLM-5.4 lê imagens e vídeos e escreve respostas mais longas.

### Plugins

- **Agent Bridge:** Instale em «Plugins › Mercado» no Box. Instale o Claude Code e entre na sua conta nele você mesmo, depois ative o cartão dele em «Modelos › Entrar» no Box. Os modelos dele aparecem no seletor de modelos, em «Login com conta», e você conversa com eles como com qualquer modelo. No Breezell não é preciso plano pago: basta entrar na sua conta.
- **Comandos e alterações de arquivos:** Os comandos do Claude Code rodam no terminal do Breezell, com a saída ao vivo no cartão, e você pode pará-los ou mandá-los para segundo plano. Os arquivos que ele altera aparecem no editor para você manter ou desfazer, e em «Revisão de código». «Aprovar edições automaticamente», «Aprovar terminal automaticamente», «Aceitar alterações de código automaticamente», «Abrir arquivo automaticamente ao editar» e «Corrigir erros de lint automaticamente» valem para ele como para os modelos do Breezell.
- **Memória e conversas:** O que o Breezell lembra vai com as suas mensagens para o Claude Code, e o Breezell aprende com os turnos concluídos. Se a conexão cair, ele reconecta como os modelos do Breezell e continua de onde parou. As suas conversas do Claude Code no projeto também aparecem na lista de conversas do projeto.
- **Para quem desenvolve plugins:** Um plugin agora pode adicionar um cartão em «Modelos › Entrar» para uma ferramenta em que o usuário entra por conta própria e responder conversas com o próprio agente. Como fazer está na documentação para desenvolvedores do mercado de plugins.

### Modelos

- **GLM-5.4:** Com o seu próprio GLM Coding Plan (BigModel ou Z.ai), o GLM-5.4 lê imagens e vídeos, e uma resposta pode chegar a 131.072 tokens em vez de ser cortada em 32.768.
- **O raciocínio do GLM-5.3 e do GLM-5.4:** Esses modelos não podem desligar o raciocínio. Ao escolher sem raciocínio num endpoint compatível com a OpenAI, agora eles usam o nível de raciocínio mais baixo.

### Correções

- **Títulos das conversas:** Uma conversa nova que você começa para outro projeto na página Agents agora recebe título; enquanto a janela desse projeto estava em segundo plano, ela ficava como «Novo chat».
- **Cartões de comandos em segundo plano:** Se um comando mandado para segundo plano só mostrava algo ao terminar, o cartão podia continuar indicando que ele estava rodando; agora mostra como ele terminou.

## 1.4.64 · Hot Update · 2026-11-20

Uma atualização rápida para a 1.4.6, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Destaques

- **Agentes de outros projetos mais confiáveis:** Na página Agents, os agentes de outros projetos acompanham o que acontece nas janelas deles, e parar, aprovar e responder chegam ao lugar certo.
- **O Git diz quando falha:** Push, Pull, Fetch e Atualizar projeto dizem por que falharam em vez de indicar sucesso, e mais de 500 alterações são confirmadas de uma vez.
- **Regras de plugins por configuração e modelo:** Por exemplo, o novo Ajuste do GPT no mercado, que faz as respostas dos modelos GPT soarem menos como uma IA.

### Página Agents

- **Novo agente em outro projeto:** Com o «+» ao lado de outro projeto na barra lateral, a caixa de mensagem fica no meio da página, como numa conversa nova deste projeto, com esse projeto e o lugar onde ele roda acima dela.
- **Várias janelas:** Com várias janelas abertas, os projetos expandidos e recolhidos, a largura da barra lateral e a lista de projetos da janela de um grupo de projetos ou de um arquivo de workspace ficam iguais em todas as janelas, sem recarregar.
- **Agentes de outros projetos:** Se você apertar Parar enquanto a janela dele ainda abre, a mensagem que não chegou volta para a caixa em vez de começar lá. Se ele for excluído na própria janela, a página avisa e o para, e você ainda pode lê-lo aqui. Ele passa a atualizar ao vivo assim que a janela do projeto abre.
- **Aprovar, responder e rejeitar:** Agem só sobre a solicitação que você vê. Uma mensagem enviada na página não some mais por um instante.
- **Janelas em segundo plano esperando você:** Uma janela aberta em segundo plano cujo agente espera sua aprovação, e que nenhuma página mostra, fecha depois de 30 minutos. Aberta de novo, a conversa continua esperando você.

### Painel do Git

- **Falhas são informadas:** Quando «Push», «Pull», «Fetch» ou «Atualizar projeto» falham (por exemplo, quando o remoto não responde), o erro do git aparece e a caixa de diálogo fica aberta em vez de indicar sucesso.
- **Mais de 500 alterações:** Marcar uma seção inteira, ou confirmar tudo, agora inclui os arquivos que a lista não mostra, e a contagem e a caixa de seleção da seção também os incluem.
- **Arquivos GBK e Big5:** Arquivos que não estão em UTF-8 (como GBK ou Big5) podem ter só parte das alterações confirmada.
- **Diferenças muito grandes:** Quando a diferença de um arquivo de outro projeto é grande demais, só esse arquivo diz que não pode ser exibido; o resto do painel continua funcionando.
- **Mensagem do commit:** A mensagem que a IA escreve e a que «Desfazer commit» traz de volta agora aparecem na caixa de mensagem.
- **Log e Guardados:** «Log» e «Guardados» não voltam mais para o topo enquanto um agente altera arquivos.
- **Trocar de conversa:** Escolher outra conversa durante uma operação não mostra mais a falha ou a caixa de diálogo do projeto anterior no novo.

### Chat e modelos

- **Modelos que pensam antes de continuar:** Alguns modelos escrevem uma primeira linha e depois pensam em silêncio por um tempo antes de continuar. Essa pausa contava como conexão perdida e a resposta era cortada sempre no mesmo lugar; agora o Breezell espera.

### O que a IA faz

- **Excluir arquivos e gravar em bancos de dados:** A IA não diz mais que vai perguntar antes de excluir arquivos ou gravar num banco de dados. Com a aprovação automática, ligada por padrão, isso roda na hora; arquivos locais vão para a lixeira.
- **Modo Analisar:** «Analisar» responde diretamente a você e pode abrir páginas no navegador integrado e ver capturas de tela, sem clicar nem digitar nelas.
- **Conteúdo longo demais:** A IA lê o restante ou diz qual parte não conseguiu ler.

### Plugins

- **Regras por configuração e modelo:** As regras de um plugin para a IA agora podem valer só enquanto a configuração do plugin está ligada e só para alguns modelos. O novo Ajuste do GPT no mercado funciona assim: depois de instalar, abra-o em «Plugins» na barra lateral do Box para as respostas dos modelos GPT soarem menos como uma IA.

### Interface

- **Menus suspensos nas configurações:** Os menus suspensos das páginas de «Configurações do Breezell» usam a mesma fonte do resto, não mais uma com serifa.

## 1.4.63 · Hot Update · 2026-11-20

Uma atualização rápida para a 1.4.6, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Destaques

- **Respostas aparecem mais cedo e com mais fluidez:** a primeira palavra aparece na hora, e uma resposta que chega em pedaços grandes a cada poucos segundos agora flui durante a espera, em vez de ficar parada e saltar de uma vez.
- **Menos memória com muitas janelas:** com muitas janelas abertas, o Breezell usa menos memória.
- **Gemini 4 Neon:** agora está nas listas de modelos do Gemini e do OpenRouter.

### Chat

- **A primeira palavra na hora:** o primeiro texto de uma resposta e do raciocínio aparece assim que chega. Quando uma resposta continua além do limite de saída, a continuação também aparece desde a primeira palavra, e não toda de uma vez no fim.
- **Respostas que chegam em pedaços:** alguns modelos enviam a resposta em pedaços grandes a cada poucos segundos. Antes o texto ficava parado e depois saltava; agora ele flui durante a espera.
- **Respostas que mencionam uma tag think:** quando uma resposta menciona uma tag think, o resto dela não some mais como se fosse raciocínio.
- **Edições que falharam:** uma edição ou gravação que falhou mostra só "Edit attempted" e o nome do arquivo, sem caminho nem motivo depois, e entra no grupo Codebase Explored em vez de dividi-lo em dois.
- **Excluir uma conversa:** também apaga as mensagens dela do seu computador. Antes elas ficavam no disco.
- **Mensagens de outros agentes em conversas longas:** quando uma conversa fica longa e a parte inicial é condensada, o agente não toma mais mensagens do agente principal ou dos subagentes como pedidos seus.

### Agent

- **Menos tokens:** cada solicitação no modo Agent usa cerca de 1.000 tokens a menos.
- **Arquivos temporários em .tmp/:** os scripts, testes, capturas de tela e páginas de comparação que o agente cria para si vão para uma pasta .tmp/ na raiz do projeto (com um .gitignore, então não entram em commits) e são apagados depois do uso, em vez de se acumularem na raiz do projeto.
- **Comparar uma mudança visual:** para mostrar uma mudança na tela, o agente monta uma página de antes e depois com capturas da tela real e a abre no navegador integrado; na conversa ela aparece como uma linha "Opened" em Codebase Explored.
- **Arquivos de projetos WSL:** o navegador integrado agora abre arquivos de um projeto WSL em vez de recusá-los como fora do espaço de trabalho.

### Modelos

- **Gemini 4 Neon:** adicionado ao Gemini e ao OpenRouter: contexto de 1.048.576 tokens compartilhado por entrada, raciocínio e saída, até 65.536 tokens de saída por solicitação, $3 de entrada e $15 de saída por milhão de tokens, entrada em cache a $0,15. O raciocínio fica sempre ligado, em low, medium ou high (high por padrão). O Google oferece o modelo só em planos pagos.
- **GPT 6.2 Astra Pro em lote no OpenRouter:** a lista do OpenRouter ganha openai/gpt-6.2-astra-pro:batch, a $4 de entrada e $20 de saída por milhão de tokens.
- **Respostas de APIs personalizadas:** com um endereço de API personalizado, alguns serviços respondem num formato diferente do pedido. Essas respostas falhavam, travavam ou perdiam o raciocínio; agora aparecem normalmente, e um erro no meio da resposta mantém a mensagem original do serviço.
- **Claude com outros nomes:** modelos Claude usados por uma API personalizada com nomes como opus-5-5 ou sonnet5 são reconhecidos como Claude e mostram o resumo do raciocínio.
- **Login:** o login com GitHub Copilot, Kimi Code, Grok, conta Google (Gemini) e conta DeepSeek foi atualizado para as versões atuais desses serviços.

### Desempenho

- **Menos memória com muitas janelas:** muitas janelas abertas usam menos memória, e as janelas ociosas que a página Agents abre em segundo plano fecham sozinhas. Enquanto uma conversa é transmitida, outras janelas podem mostrar o horário, o número de mensagens e o uso dela com alguns segundos de atraso.
- **Projetos com muitas mudanças sem commit:** num projeto com muitas mudanças sem commit ou vários repositórios, cada passo do agente dá menos trabalho ao Git, e as mudanças do agente continuam aparecendo na hora no painel Git.

### Interface

- **Excluir skills instaladas por outras ferramentas:** skills instaladas por outra ferramenta (npx skills, por exemplo) agora podem ser excluídas em Rules & Skills & Memory. Um diálogo lista antes todos os locais e todas as cópias com esse nome são apagadas; um link é removido como link, então a pasta para a qual ele aponta continua lá.
- **Ícone de abrir no painel de skills:** o painel de skills do campo de chat tem um ícone de abrir ao lado de Minhas Skills, que abre a aba Skills de Rules & Skills & Memory, no próprio diálogo da página Agents quando o chat está lá.
- **A barra lateral da página Agents:** com duas ou mais janelas abertas, a barra lateral da página Agents às vezes não recolhia; agora sempre recolhe, e a ordem dos agentes e os subagentes recolhidos são os mesmos em todas as janelas.
- **Menu do Explorer:** "Breezell: CD to Folder in Terminal" foi removido; use "Open in Integrated Terminal".

## 1.4.62 · Hot Update · 2026-11-18

Uma atualização rápida para a 1.4.6, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Destaques

- **GPT 6.2 em mais provedores:** login com ChatGPT (Codex), OpenAI, Azure, GitHub Copilot, OpenRouter e AIHubMix agora podem usar GPT 6.2 Sol e GPT 6.2 Astra.
- **Subagentes trabalham sem interrupções:** depois de passar a tarefa, o agente principal só volta a escrever para um subagente quando você pede.

### Modelos

- **GPT 6.2 Sol e GPT 6.2 Astra:** os dois estão nas listas de modelos do login com ChatGPT (Codex), OpenAI, Azure, GitHub Copilot, OpenRouter e AIHubMix, e o OpenRouter também tem versões fixas no modo Pro. Se um provedor já tem 5 modelos ligados, os novos começam desligados: ligue-os em Box ▸ Modelos.
- **Tamanho do contexto no login do Codex:** GPT 6.2 Sol oferece 272K, 500K ou 1M, e GPT 6.2 Astra 272K ou 1M.
- **Preço do GPT 6.2 Astra:** agora mostra o preço publicado pela OpenAI: $8 de entrada e $40 de saída por milhão de tokens.
- **Ultrafast:** GPT 6.2 Sol e GPT 6.2 Astra têm Ultrafast, a 3 vezes o preço padrão até 28 de fevereiro de 2027 e 6 vezes depois; no Codex depende do seu plano. O menu de modelos agora também mostra o 6x correto para GPT 6.1 Sol e GPT 6 Astra.

### Subagentes

- **O agente principal passa a tarefa no início:** ele explica a tarefa ao iniciar um subagente e não volta a escrever por conta própria. Para acrescentar algo, diga ao agente principal e ele repassa; quando você responde a uma pergunta dele, a resposta chega ao subagente que precisa. Você pode abrir a página de um subagente a qualquer momento para acompanhar o progresso ou falar com ele diretamente.
- **Mensagens não enviadas:** uma mensagem do agente principal retida assim aparece na conversa como "não feito", com o motivo em Details. Isso não é tratado como erro.
- **Conversas longas mantêm a tarefa:** mesmo em uma conversa muito longa, o subagente mantém a tarefa inteira, e a conversa principal continua com o que você pediu no início depois de receber o relatório.

## 1.4.6.1 · Hot Update · 2026-11-17

Uma atualização rápida para a 1.4.6, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Destaques

- **Nível Auto:** os modelos próprios do Breezell que o oferecem podem usar «Menor preço primeiro» ou «Mais estável primeiro», e quando há muita demanda o Breezell se reorganiza sozinho e continua.
- **Box sem projeto:** com só a página Agents aberta, «Revisão de código», «Super Memory», «Limpeza de dados» e outras mostram os dados de qualquer projeto.
- **A aprovação automática faz o que você configurou:** com «Aprovar terminal automaticamente» ou «Aprovar edições automaticamente» ligado, nem apagar uma unidade ou um projeto inteiro pede confirmação.
- **Novos modelos:** o Qwen4-Max já lançado, Tencent Hy4 flash, Baidu ERNIE 5.5 Flash Preview e o Ling 3.2 Flash grátis no OpenRouter.

### Modelos

- **Nível Auto:** no menu de modelos, os modelos próprios do Breezell que o oferecem têm «Auto», com «Menor preço primeiro» ou «Mais estável primeiro». Quando há muita demanda, o Breezell se reorganiza sozinho e continua, sem precisar reenviar; «Mais estável primeiro» pode custar um pouco mais. O menu mostra o menor preço; vale a cobrança real.
- **Um início lento não termina mais em erro:** com os modelos próprios do Breezell, uma resposta que demora a começar é aguardada até chegar, em vez de terminar antes com um erro.
- **Qwen4-Max lançado:** com sua própria chave, o Qwen4-Max lançado lidera a lista do Qwen (contexto de 1 milhão de tokens, entrada de imagem e vídeo), com a prévia logo abaixo; Qwen4 Plus, Qwen4 Flash e Qwen4 27B, que nunca foram lançados, saíram da lista.
- **Mais modelos novos:** Tencent Hy4 flash (TokenHub e OpenRouter) e Baidu ERNIE 5.5 Flash Preview; o OpenRouter também ganha Ling 3.2 Flash (grátis) e Qwen4 Max.
- **Variantes grátis do OpenRouter:** modelos do OpenRouter cujo nome termina em «:free» agora usam o comprimento máximo de saída correto.

### Box

- **Janelas sem projeto:** numa janela sem projeto aberto (só a página Agents, por exemplo), «Revisão de código», «Super Memory», «Limpeza de dados», «Motor de contexto» e «Acertos de cache» deixam escolher os dados de qualquer projeto; em Opções de Recursos ▸ Permissões de Ferramentas, «Comandos sempre permitidos neste projeto» mostra os comandos de cada projeto, agrupados por projeto.
- **Alterações de outros projetos:** «Alterações a revisar em outros projetos», em «Revisão de código», mostra o que cada projeto ainda tem para revisar. A conversa de outro projeto aqui só pode ser vista: para aceitar ou rejeitar etapas, use «Ir para a janela»; «Aceitar tudo» e «Rejeitar tudo» são feitos pela janela daquele projeto, para a conversa inteira.
- **Biblioteca de memória:** «Biblioteca de memória», em «Super Memory», oferece todos os projetos com memórias, em qualquer janela.

### Aprovações

- **A aprovação automática faz o que você configurou:** com «Aprovar terminal automaticamente» ligado, qualquer comando de terminal é executado, inclusive os que apagam uma unidade inteira, uma pasta de nível superior do sistema, a pasta pessoal ou o projeto inteiro; com «Aprovar edições automaticamente» ligado, qualquer exclusão de arquivos também é executada. Para ser consultado antes, desligue a chave em Box ▸ Opções de Recursos ▸ Permissões de Ferramentas.
- **Comandos sempre permitidos:** com «Aprovar terminal automaticamente» desligado, um comando de «Comandos sempre permitidos neste projeto» que seja arriscado (uma exclusão ampla, por exemplo) ainda é perguntado antes.

### Subagentes

- **Páginas de subagentes abertas de outra janela:** as mensagens do agente principal agora aparecem como do agente principal.

### Desempenho e espaço em disco

- **Menos espaço na unidade do sistema:** o Breezell apaga sozinho os caches deixados por versões anteriores e os downloads de plugins que foram interrompidos.
- **Comparação de memórias mais leve:** comparar memórias em segundo plano usa menos CPU.

## 1.4.6 · 2026-11-16

Esta é uma nova versão completa: baixe o instalador e instale de novo. Ela inclui tudo das atualizações rápidas 1.4.51 a 1.4.59. A seguir, as mudanças desde a 1.4.59.

### Destaques

- **Os subagentes terminam antes de o trabalho continuar:** depois de iniciar um subagente ou enviar uma mensagem a ele, o agente principal espera até ele terminar, com o relatório e os arquivos que ele alterou; subagentes iniciados juntos trabalham lado a lado.
- **Um subagente que você para continua parado:** clique em Parar na página de um subagente ou no agente principal dele, e o agente principal não o coloca mais para trabalhar até você escrever para ele ou para o agente principal.
- **Muito menos aprovações:** os comandos de terminal são aprovados automaticamente por padrão; um comando que apagaria um disco inteiro, sua pasta pessoal ou o projeto inteiro continua perguntando a você.
- **A conclusão com Tab volta a funcionar:** as conclusões inline (incluindo a conclusão com Tab do Breezell), que não apareciam no aplicativo instalado desde a 1.4.5, voltam a aparecer.
- **Veja uma prévia antes de mudar uma tela:** quando você quer que uma tela fique melhor sem dizer exatamente como, o agente cria uma página de prévia com o código real do seu projeto, coloca a tela atual e algumas opções lado a lado para você escolher, e só altera os arquivos reais depois da sua escolha.
- **Novos modelos:** GPT 6.2 Sol, GPT 6.2 Astra e Gemini 4 Hydrogen.

### Subagentes

- **Esperar pelos subagentes:** quando o agente principal inicia um subagente ou envia uma mensagem a ele, por padrão espera até o subagente terminar e continua com o relatório e os arquivos que ele alterou; subagentes iniciados na mesma resposta trabalham lado a lado. O agente principal também pode deixar um subagente trabalhando em segundo plano, e o relatório chega depois.
- **A linha do subagente:** depois de iniciado, um subagente é uma única linha: a grade à esquerda se move enquanto ele trabalha e mostra o resultado quando termina; o nome abre a página dele; a linha de baixo acompanha os passos e termina com um resumo em inglês como "Completed · 12 steps · 1m 32s · 2 files changed"; "Report" abre o relatório.
- **Relatórios na página do agente principal:** o relatório de um subagente aparece como o mesmo tipo de linha, dizendo como ele terminou, por exemplo "Completed · 2 files changed", "Stopped by you" ou "Failed".
- **Mensagens e fechamentos em sequência:** várias mensagens a subagentes, ou vários subagentes fechados, em sequência aparecem como uma só linha (por exemplo "Messaged A, B ×5"); "Messages" mostra cada mensagem e a resposta, e um nome abre aquele subagente.
- **Subagentes em segundo plano:** ficam listados acima da caixa de mensagem do agente principal, com o passo em que cada um está, um caminho até a página dele e uma forma de pará-lo; vários se juntam em uma linha, que também avisa quando um deles está aguardando aprovação.
- **Parar:** um subagente que você para, na página dele ou no agente principal, continua parado: o relatório dele não o coloca mais para trabalhar até você escrever para ele ou para o agente principal. Parar o agente principal também para os subagentes que trabalham para ele, inclusive os em segundo plano.
- **Um só turno:** os relatórios de um subagente, e as mensagens que o agente principal envia a ele enquanto trabalha, continuam o mesmo turno em vez de iniciar uma nova seção da conversa.
- **A tarefa do subagente:** a tarefa no topo da página de um subagente é recolhida em poucas linhas e pode ser aberta.
- **Só o agente principal:** quando um subagente tenta algo que só o agente principal pode fazer, ele é avisado para colocar o que tem a dizer no relatório, e a página do subagente mostra o motivo em vez de uma falha sem explicação.
- **Histórico de conversas:** os subagentes ficam listados sob o agente principal, com um ícone para o estado («Trabalhando», «Aguardando aprovação», «Ocioso», «Interrompido», «Fechado»); o botão de expandir do agente principal mostra quantos subagentes ele tem.

### Aprovações

- **Comandos de terminal aprovados automaticamente por padrão:** as instalações existentes são ativadas uma vez; se depois você desativar «Aprovar terminal automaticamente» em Box ▸ Opções de Recursos ▸ Permissões de Ferramentas, ele continua desativado. Um comando que apagaria um disco inteiro, uma pasta de sistema de nível superior, sua pasta pessoal ou o projeto inteiro continua perguntando a você; apagar algo dentro da pasta temporária não pergunta mais.
- **Comandos sempre permitidos:** com «Aprovar terminal automaticamente» desativado, escolha "Always allow" na confirmação de um comando e esse mesmo comando passa a rodar direto neste projeto. A lista fica em Box ▸ Opções de Recursos ▸ Permissões de Ferramentas, em «Comandos sempre permitidos neste projeto», onde você pode removê-los. Um comando que pode apagar uma pasta inteira continua perguntando.
- **Aprovar edições automaticamente:** com «Aprovar edições automaticamente» ligado, o agente escreve, apaga e renomeia arquivos diretamente, inclusive as regras, habilidades e configuração de MCP dele, git hooks, perfis de shell e pastas fora do projeto. Apagar um arquivo só pergunta onde o terminal também perguntaria, como apagar um disco inteiro ou o projeto inteiro.

### Agent

- **Uma prévia antes de mudar uma tela:** no modo Agent, quando você quer que uma tela fique diferente sem dizer exatamente como, o agente primeiro cria uma página de prévia: a tela atual desenhada com os componentes e estilos do seu próprio projeto, ao lado de 2 a 3 opções que mudam uma coisa cada, aberta no navegador integrado. Ele só altera os arquivos reais depois que você escolhe uma e apaga os arquivos da prévia. Quando você já disse exatamente o que mudar, ele simplesmente muda.
- **Breezell Interaction Design removido:** «Breezell Interaction Design» em Box ▸ Experimental foi removido, substituído pela prévia acima. As escolhas que você fez em conversas antigas continuam nessas conversas.
- **Aviso de espera:** «O modelo está demorando mais para responder. Continuamos aguardando» agora aparece após 30 segundos sem resposta, em vez de 15.

### Modo notas

- **Mensagens recentes mantidas após um novo contexto:** após um novo contexto, as mensagens mais recentes são mantidas, então o modelo não esquece mais o que acabou de fazer.
- **Todas as seções das notas mantidas:** objetivo, estado, decisões, pendências e arquivos são todos mantidos; quando falta espaço, cada um mantém seus itens mais novos, em vez de só as duas primeiras seções.
- **Lembretes só quando necessário:** o modelo é lembrado de atualizar as notas só quando elas ficaram para trás, então as notas não se enchem mais de passos sem importância.
- **Uma passagem de contexto mais clara:** após um novo contexto ou uma compactação, a passagem lista os arquivos que foram alterados e os que só foram lidos.

### Modelos

- **GPT 6.2 Sol e GPT 6.2 Astra:** escolha-os na lista de modelos do Breezell, com esforço de low a max.
- **Gemini 4 Hydrogen:** também disponível com a sua própria chave do Google, com preço de $1.50 de entrada / $7.50 de saída por milhão de tokens, esforço low, medium ou high, sendo high o padrão.
- **Preço do Max Plus:** "Max Plus" no menu de modelos agora mostra o preço, com a lista de preços completa ao passar o mouse, em vez de "$$".
- **Preços escritos do mesmo jeito:** os preços no menu de modelos coincidem com Box ▸ Modelos, então um mesmo modelo não mostra mais $2.2 em um lugar e $2.17 no outro.

### Conta

- **Contas pagas reconhecidas:** uma conta paga não vê mais «Provedores personalizados exigem um plano pago», sem precisar sair e entrar de novo.
- **O login continua válido:** um login cuja vinculação do dispositivo ainda não terminou continua válido em vez de expirar no dia seguinte.
- **Problemas de rede identificados:** quando a conexão é bloqueada pela rede ou por um proxy, o Breezell diz que é um problema de rede em vez de pedir que você entre de novo.

### Correções

- **Conclusões inline:** desde a 1.4.5 o aplicativo instalado não mostrava o texto de conclusão inline (incluindo a conclusão com Tab do Breezell); ele volta a aparecer. Um editor que não abre mostra o erro em vez de uma página em branco.
- **Image Studio:** ele não abre mais em branco e as dicas de ferramenta voltam a aparecer.

## 1.4.59 · Hot Update · 2026-11-14

Uma atualização rápida para a 1.4.5, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Destaques

- **Git no estilo do IntelliJ IDEA:** «Box», à esquerda da página Agents, agora é «Git» e abre «Commit», «Log» e «Guardados» no centro da página; o IDE tem a mesma aba «Git».
- **Faça commit só do que você quer:** marque arquivos, ou use «Mostrar trechos (commit de parte do arquivo)» para marcar partes de um arquivo; os arquivos alterados por conversas de IA ficam agrupados por conversa.
- **Terminais na página Agents:** os terminais abertos na página abrem à direita, no projeto da conversa, e voltam ao painel no IDE.
- **As conversas de outros projetos fazem mais:** arquivos e imagens anexados são enviados, os cartões de comando mostram a saída ao vivo, e funcionam os botões dos cartões, as mensagens na fila e os checkpoints.

### Git

- **Como abrir:** «Git» à esquerda da página Agents, com o número de arquivos alterados ao lado; «Voltar à conversa» ou `Esc` retorna. Mostra o projeto da conversa que você está vendo, também outros projetos, inclusive os de WSL e SSH.
- **Commit:** marque os arquivos ou trechos para o commit; os grupos são «Agent · *título da conversa*», «Alterações» e «Arquivos sem controle de versão»; há ainda «Alterar o último commit», «Histórico de mensagens de commit», «Escrever a mensagem de commit com IA (a partir das alterações marcadas)», «Revisão por IA das alterações marcadas» e «Commit e push…».
- **Conflitos:** «Conflitos de mesclagem» lista os arquivos em conflito, com «Resolver…» e «Deixar a IA resolver os conflitos», e depois «Continuar», «Pular» ou «Abortar».
- **Log:** o gráfico de branches, com os filtros «Texto ou hash», «Autor» e «Caminho»; com o botão direito num commit: «Cherry-pick», «Reverter commit», «Desfazer commit», «Redefinir o branch atual para aqui», «Editar mensagem do commit…», «Excluir commit…» e «Rebase interativo a partir daqui…».
- **Guardados:** «Guardar alterações…» põe as alterações de lado, para «Recuperar» ou «Aplicar e manter guardado» depois.
- **Push:** «Push…» lista antes os commits, com «Enviar tags» e «Push forçado (with lease)».
- **Janela de branches:** «Recentes», «Locais» e «Remotos», com «Adicionar aos favoritos»; checkout, comparar, mesclar, rebase, renomear e excluir, e «Smart Checkout» quando um checkout sobrescreveria alterações locais.
- **Atualizar projeto:** «Atualizar projeto» faz fetch e põe em dia o branch atual; as alterações locais ficam de lado nesse meio-tempo e voltam depois.
- **IDE e teclas:** `Git: Commit…`, `Git: Show Log` e os demais comandos da paleta de comandos abrem a aba «Git»; `` Alt+` `` abre «Operações do Git»; busque `breezell.git` em Configurações para usar as teclas de Git do IntelliJ IDEA.

### Página Agents

- **Seletor de páginas:** a barra de título agora mostra «Box | Agents | IDE».
- **Lado direito e terminais:** o lado direito é a área de editor própria da página, e os arquivos abertos ali não entram nas abas do IDE; os terminais abrem à direita e voltam ao painel no IDE; na página, `Ctrl+Alt+B` abre e fecha o lado direito.
- **Conversas de outros projetos:** arquivos anexados, seleções de código, imagens e texto colado são enviados; os cartões de comando têm «Para segundo plano» e «Parar»; os botões dos cartões de plano, equipe e outros agem nesse projeto; funcionam as mensagens na fila, o uso de contexto, «Compressão manual», «Reverter até este ponto» e os checkpoints.
- **A lista:** ao rolar, as entradas de cima e o título dela ficam fixos e o nome de um projeto fica no topo; a busca também acha primeiras mensagens, rascunhos e nomes de subagentes.
- **Guia para novos usuários:** agora começa na página Agents e leva você de volta à página em que estava.

### Interface e correções

- **Dicas:** todas as dicas da interface do Breezell têm o mesmo visual, nas cores do tema; os divisores voltam a se iluminar ao passar o mouse ou arrastar.
- **Depois de dividir um grupo de projetos:** enviar às conversas dele, iniciar um novo agente, «Abrir no IDE» ou «Continuar na Janela Dela» não mostra mais «Path does not exist»; um aviso diz o motivo e devolve sua mensagem.
- **Windows:** uma janela fechada minimizada reabre onde estava e com o mesmo tamanho, maximizada se estava.

Veja [Git](/pt-br/git) e [Página Agents](/pt-br/agents-page) para os guias completos.

## 1.4.58 · Hot Update · 2026-11-13

Uma atualização rápida para a 1.4.5, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em «Atualizações» no pé da barra lateral do Box.

### Destaques

- **Página Agents:** a barra de título tem um novo seletor «Agents | IDE | Box», e as conversas de todos os seus projetos ficam em uma só página, para ler e continuar sem trocar de janela.
- **Continuar outros projetos daqui:** enviar, aprovar, parar e manter ou desfazer alterações acontecem naquele projeto; se ele não tem janela aberta, o Breezell abre uma em segundo plano.
- **A aprovação automática explica o motivo:** um comando que ainda pede confirmação mesmo com a aprovação automática ligada agora explica o porquê sob o cartão, e as exclusões comuns de arquivos por nome não perguntam mais.
- **As notas de trabalho não travam mais:** quando as notas não têm nada novo, a IA não falha mais repetidamente até ser parada.

### Página Agents

- **Seletor e inicialização:** o seletor «Agents | IDE | Box» na barra de título alterna entre as três páginas. Janelas novas abrem na página Agents; depois, cada janela reabre na página em que estava ao ser fechada. Se preferir não começar ali, desative em «Configurações».
- **Lista de projetos:** a lista «Agentes» à esquerda mostra primeiro o projeto desta janela, depois os outros projetos com conversas e os que você adicionou, do mais recente ao mais antigo. «Agrupar por» oferece «Projeto», «Tempo» e «Status», e a busca no topo encontra conversas.
- **Adicionar projetos:** o botão de pasta ao lado de «Agentes» adiciona pastas (deste computador, do WSL ou do ambiente remoto ao qual a janela está conectada). O «+» ao lado de cada projeto inicia ali um agente novo; clique com o botão direito em um projeto para ver «Novo agente em» esse projeto, «Abrir no IDE» e «Remover da barra lateral».
- **Conversas de outros projetos:** continue-as aqui mesmo: enviar, editar uma mensagem, aprovar, parar e manter ou desfazer alterações acontecem naquele projeto, e a página atualiza ao vivo. Se esse projeto não tem janela aberta, o Breezell abre uma em segundo plano sem exibi-la e a fecha depois de um tempo ociosa. Para ver essa janela, clique com o botão direito no projeto e escolha «Abrir no IDE».
- **Subagentes:** aparecem sob a conversa que os iniciou, com «Recolher subagentes» e «Mostrar subagentes»; ao clicar em um, ele abre em uma aba à direita.
- **Menu da conversa:** «Abrir à direita», «Referenciar conversa», «Renomear», «Fixar no topo», «Favoritar», «Exportar chat» e «Excluir». As conversas de outros projetos têm também «Continuar na Janela Dela»; renomear, fixar, favoritar e excluir essas conversas é feito naquele projeto.
- **Lado direito e larguras:** o lado direito é a área do editor: arquivos, abas de chat e o navegador integrado, lado a lado; arraste uma conversa da lista para a direita para vê-la ao lado das outras. A lista e o lado direito podem ser redimensionados arrastando a borda; com clique duplo na borda da lista, ela volta à largura padrão.
- **Barra da conta:** o pé da lista mostra sua foto, nome, plano e saldo. A engrenagem abre «Configurações»; o menu «⋯» tem «Gerenciar plano», «Atualizações», «Enviar feedback» e «Sair».
- **Links de arquivos:** nas conversas de outros projetos, os links de arquivos nas respostas são procurados naquele projeto e abrem na linha certa.
- **Espaços de trabalho com vários projetos:** as conversas trazidas de um projeto membro mostram esse projeto como uma pequena etiqueta colorida em vez de «[nome do projeto]» no título, e o nome do espaço de trabalho lista os projetos dele, para distinguir dois espaços com o mesmo nome.

### Aprovação automática

- **Explica o motivo:** um comando ou alteração que ainda precisa da sua confirmação mesmo com a aprovação automática ligada agora explica o motivo sob o cartão: por exemplo, ele pode apagar uma pasta inteira, não dá para saber de antemão o que ele apaga, ou ele altera as regras, habilidades, memórias ou configurações de MCP da IA.
- **Pergunta menos:** um comando find que apaga só arquivos com um determinado nome (por exemplo `find . -name "*.pyc" -delete`) e um comando que primeiro vai a `cd ~/projeto` e depois apaga uma pasta dentro dele não pedem mais confirmação. Comandos que apagam uma pasta inteira, ou cujo alvo não pode ser lido, continuam perguntando antes.

### Notas de trabalho

- **Não travam mais:** quando as notas de trabalho não têm nada novo, a IA não mostra mais «Working notes attempted» repetidamente até ser parada; o cartão mostra «Working notes unchanged» e a IA segue com a tarefa.

Veja a [Página Agents](/pt-br/agents-page) para o guia completo.

## 1.4.57 · Hot Update · 2026-11-11

Uma atualização rápida para a 1.4.5, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em "Atualizações" no pé da barra lateral do Box.

### Destaques

- **Os subagentes mantêm o modo do chat principal:** Um subagente iniciado no Emaranhamento trabalha no Emaranhamento, um iniciado no Agent trabalha no Agent, e o seletor de modo na página dele fica travado em vez de trocar o chat principal.
- **As perguntas são feitas no chat principal:** As decisões que dependem de você são perguntadas pelo agente principal no chat principal; o subagente não continua mais tentando perguntar.
- **Aviso de aprovação:** Enquanto um subagente aguarda sua aprovação, o chat principal avisa sobre a caixa de mensagem; «Abrir» leva você à página dele.
- **Os plugins podem trabalhar com subagentes:** Listar e iniciar subagentes, enviar mensagens a eles e fechá-los.

### Subagentes

- **O modo em que começou:** Um subagente agora trabalha no modo que o chat principal tinha quando o iniciou: um iniciado no Emaranhamento trabalha no Emaranhamento, com um Painel de Emaranhamento próprio; um iniciado no Agent trabalha no Agent. O modo de plugin escolhido na hora também vai junto. Trocar o chat principal depois não muda mais um subagente que já está trabalhando.
- **Um seletor de modo travado:** O seletor de modo na página do subagente mostra o modo dele e trava os outros; ao escolher um, aparece «Um subagente mantém o modo que o chat principal tinha quando ele começou e não pode ser trocado. Para mudar o modo, volte ao chat principal.» Antes, trocar o seletor na página de um subagente trocava o chat principal.
- **A página segue o modo do subagente:** Tudo na página do subagente segue o modo dele: o Painel de Emaranhamento do chat principal e as divisórias de troca de modo não aparecem mais ali.
- **As perguntas passam pelo chat principal:** O agente principal pergunta com um cartão de pergunta antes de iniciar um subagente. Um subagente que precisa da sua decisão no meio do trabalho coloca a pergunta no relatório, para o agente principal perguntar a você no chat principal e repassar sua resposta. Antes, o subagente continuava tentando perguntar até ser parado, e o agente principal mandava você para a página do subagente, onde não havia pergunta para responder.
- **Aviso de aprovação:** Enquanto um subagente aguarda sua aprovação, o chat principal mostra «O subagente "nome" está esperando sua aprovação» sobre a caixa de mensagem; «Abrir» leva você à página dele para aprovar.

### Plugins

- **Trabalhar com subagentes:** Os plugins podem listar os subagentes de uma conversa, iniciar um, enviar mensagem a ele e fechá-lo. O que um plugin envia aparece na página do subagente como «O plugin "nome"», nunca como você ou o agente principal.
- **O chat principal é avisado:** Quando um plugin inicia ou fecha um subagente, um cartão aparece no chat principal e o agente principal é avisado; ele deixa o fechamento do subagente de um plugin por conta desse plugin.
- **Limites:** Um plugin não pode fazer um subagente fechado voltar a trabalhar nem mudar o modo de um subagente.
- **Abrir conversas:** Quando um plugin pede para abrir uma conversa que não está na tela, ela agora abre; um subagente abre na própria aba.

Quem desenvolve plugins encontra como usar isso em "Subagentes" na página [Plugins](/pt-br/plugins).

## 1.4.56 · Hot Update · 2026-11-11

Uma atualização rápida para a 1.4.5, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em "Atualizações" no pé da barra lateral do Box.

### Destaques

- **Subagentes são conversas próprias:** No Agent e no Emaranhamento, o trabalho que o agente principal passa a um subagente fica listado sob o chat principal no histórico. Abra-o para vê-lo trabalhar na área do editor e digite para corrigi-lo; o agente principal não espera mais, e cada subagente relata ao terminar.
- **Modelo do subagente:** Os subagentes seguem o modelo do chat; um modelo que você pede é procurado só no gateway atual, e você escolhe quando ele não está lá.
- **O pensamento não consome mais a resposta:** Todo modelo recebe o máximo de saída que o provedor permite, então um pensamento longo não deixa mais a resposta vazia.
- **Correções:** aprovações do Computer Use sem nada para pressionar, «Breezell could not load its prompts» no primeiro chat após uma atualização e «This chat failed to load» nas abas de chat depois de reiniciar.

### Subagentes

- **Uma conversa própria:** No Agent e no Emaranhamento, o trabalho que o agente principal passa a um subagente agora é uma conversa separada. Ela leva a etiqueta «Subagente» no histórico e fica sob o chat principal («Recolher subagentes» / «Expandir subagentes»). Um subagente trabalhando tem uma linha tracejada à esquerda; os que não estão trabalhando aparecem esmaecidos.
- **Abre na área do editor:** Clicar num subagente abre a conversa dele na área do editor, e a barra lateral passa ao chat principal. O topo da página mostra o estado (Trabalhando, Aguardando aprovação, Ocioso, Interrompido, Fechado), com «Voltar ao chat principal», «Parar» e «Fechar subagente».
- **Corrija-o diretamente:** A página do subagente tem caixa de mensagem própria. O que você digita chega a ele depois do passo atual, ou na hora com «Enviar agora».
- **O que ele pode fazer:** Ler, editar e executar comandos com as mesmas ferramentas do agente principal (menos o Computer Use), a partir da pasta em foco do chat principal. Num grupo de projetos, ele sabe o que a IA das outras janelas do grupo está fazendo, como o agente principal, e com «Compartilhar conversas» ativado pode ler as conversas do grupo.
- **O agente principal não espera:** Você pode continuar conversando com o agente principal enquanto os subagentes trabalham. A cada trabalho concluído, o subagente relata; o agente principal ocioso continua sozinho, e o ocupado vê o relato no próximo passo. O chat principal mostra cartões como «O subagente "nome" terminou o trabalho», com «Abrir» e «Ver relatório».
- **Mensagem, leitura e fechamento:** O agente principal pode enviar mensagem a um subagente, ler a conversa dele ou fechá-lo. Quando você mesmo usa «Fechar subagente», o agente principal é avisado. Um subagente fechado para, e a conversa dele fica no histórico.
- **Quantos, e excluir:** Até 5 subagentes de um mesmo chat principal trabalham ao mesmo tempo. Excluir o chat principal exclui seus subagentes; Parar no chat principal não os para.
- **Retirar uma mensagem:** Retirar uma mensagem do chat principal retira também os subagentes iniciados depois dela: eles param e fecham, e as alterações em arquivos são desfeitas. A confirmação os lista, por exemplo «Subagente "nome" (2 arquivos)».
- **Alterações e revisão:** Os arquivos que um subagente altera aparecem na barra de alterações do chat principal, com «Descartar tudo» e «Manter tudo», e passam pelo Cross-Check. «Revisar» na página do subagente mostra as alterações dele.
- **Modo Teams:** Não muda.

### Modelo do subagente

Em Box ▸ Opções de Recursos ▸ Modelos ▸ Modelos dedicados ▸ Modelo do subagente, a escolha de modelo separada agora é uma chave.

- **Ativada (padrão):** Os subagentes usam o modelo atual do chat. Quando você pede um modelo específico, ele é procurado só no gateway atual; se ele não estiver lá ou se vários servirem, o cartão «Escolha um modelo para o subagente "nome"» pede que você escolha um e depois «Iniciar» (ou «Não iniciar»). Um modelo que você escolheu é reutilizado no mesmo chat.
- **Desativada:** Cada novo subagente espera você escolher o modelo dele.

### Chat

- **O pensamento não consome mais a resposta:** Pensamento e resposta dividem um único limite de saída. Muitos modelos recebiam cerca de metade do que permitem, então um pensamento longo o esgotava e a resposta vinha vazia. Agora todo modelo recebe o máximo de saída que o provedor permite, por exemplo Claude, DeepSeek, GLM, Grok, Qwen, Doubao e Kimi.
  - Depois que uma resposta é cortada, o pedido seguinte deixa mais espaço.
  - Quando um provedor recusa o tamanho, o pedido é reenviado com o tamanho que ele aceita.
  - Quando o saldo do OpenRouter só cobre uma resposta menor, o pedido é reenviado com esse tamanho em vez de falhar.
- **Botões de aprovação do Computer Use:** Cliques, digitação, teclas, arrastos e abertura de apps que aguardam sua aprovação mostram «Apply» e «Reject». Na 1.4.55 só mostravam «(Awaiting user permission...)», sem nada para pressionar, e o turno travava.
- **Corrigido:**
  - Com suas próprias chaves de API, o primeiro chat após uma atualização podia falhar com «Breezell could not load its prompts».
  - «Descartar tudo» no chat principal deixava no disco um arquivo criado por um subagente que já havia terminado há algum tempo, enquanto a barra de alterações era limpa. Os membros do Teams tinham o mesmo problema depois que a equipe terminava; também corrigido.

### Editor

- **As abas de chat carregam na hora:** Quando o Breezell inicia de novo, os chats deixados abertos em abas do editor (inclusive as páginas de subagentes) carregam direto, em vez de mostrar «This chat failed to load» e «Retry».
- **As abas de chat ficam na frente:** Com «Abrir arquivo automaticamente ao editar» ativado, um arquivo editado pela IA não abre mais sobre a aba de chat que você está lendo.
- **Corrigido:** Numa janela WSL ou remota, um arquivo criado pela IA depois de você usar «Descartar tudo» não aparecia na barra de alterações.

## 1.4.55 · Hot Update · 2026-11-11

Uma atualização rápida para a 1.4.5, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em "Atualizações" no pé da barra lateral do Box.

### Destaques

- **Guia para novos usuários:** Usuários novos que ainda não conectaram a própria API veem um guia curto: o Box, os modelos oficiais, onde conectar sua própria chave ou um relay, e o menu para trocar de modelo. Para ver de novo, abra «Guia para novos usuários» no menu Help.
- **Forma de trabalhar:** O Breezell lê as suas próprias mensagens para entender como você prefere que ele trabalhe (perguntar menos, confirmar antes de alterar arquivos, respostas mais curtas), mas não muda nada até você dizer que sim.
- **Mais modelos:** Suporte a Claude Fable 5.2 e Claude Mythos 5.2 (incluindo Fast), modelos novos no OpenRouter e na Meta, a escolha «Plano» no Qwen e geração de imagens com o Seedream 5.5.
- **Várias chaves e endereços para um mesmo provedor compatível com OpenAI,** com a lista de modelos acompanhando a chave escolhida.
- **Grupos de projetos:** Uma cápsula acima da caixa de mensagem, quatro permissões da IA e conversas compartilhadas dentro do grupo. Veja [Grupo do projeto e memórias compartilhadas](/pt-br/project-group).
- **Menos novas tentativas desperdiçadas no chat:** Se um modelo gasta todo o limite de saída pensando, pede-se uma vez que ele pense de forma breve e depois ele para com uma sugestão, em vez de três novas tentativas cobradas. As chamadas de ferramentas que alguns modelos escrevem como texto agora são executadas.
- **Pergunta antes de mudanças arriscadas:** Mesmo com «Aprovar edições automaticamente» ativado, o Breezell pergunta antes de mexer na configuração do MCP, em git hooks, em perfis de shell, em arquivos de credenciais e coisas parecidas. As páginas do navegador do Breezell e o Computer Use também perguntam antes de usar câmera, microfone, tela ou área de trabalho.
- **Correções no editor:** A barra «N files changed · Next» não trava mais, abrir um arquivo longo com muitas alterações da IA não congela mais a janela, e a memória deixa de crescer em sessões longas.

### Guia para novos usuários

- **Quem vê:** Usuários novos que ainda não conectaram a própria API veem um guia curto feito de balões, que se percorre com «Próximo». Ele não aparece sozinho para quem já usa a própria API.
- **O que ele mostra:** O Box, os «Modelos oficiais (Breezell)», o lugar onde você conecta sua própria chave de API ou um relay, e o menu para trocar de modelo abaixo da caixa de mensagem. Você pode clicar em «Pular» quando quiser.
- **Ver de novo:** Abra «Guia para novos usuários» no menu Help.

### Forma de trabalhar

- **Pergunta antes de cada mudança:** O Breezell lê as suas próprias mensagens para entender como você prefere que ele trabalhe, por exemplo «perguntar menos», «confirmar com você antes de alterar arquivos ou executar comandos» ou «respostas mais curtas». Antes de cada mudança ele pergunta: «Sim», «Manter como está» ou «Não perguntar mais». Se você não responder, nada muda.
- **O cartão «Forma de trabalhar»:** Em Box ▸ Super Memory ▸ Orçamento e manutenção, o cartão mostra a preferência atual. «Ler agora» lê de novo as suas mensagens recentes e «Limpar» apaga o que foi aprendido.
- **Privacidade:** Só as suas próprias mensagens são lidas, e o resultado fica apenas neste computador.

### Modelos

- **Claude Fable 5.2 e Claude Mythos 5.2:** Os dois são compatíveis, incluindo Fast.
- **OpenRouter e Meta:** O OpenRouter ganha Nex N2.6, Inkling 2 Small (grátis) e Muse Ember; a Meta ganha Muse Ember 1.0.
- **«Plano» do Qwen:** Você pode escolher «DashScope» (pagamento por uso) ou «Token Plan» (assinatura).
- **Geração de imagens com o Seedream 5.5:** No Box e no Image Studio há 1K, 1.5K e 2K, fundo transparente (entregue como PNG) e até 10 imagens de referência.
- **Conexões de login:** A conexão do Gemini (login com Google) e do Kimi Code foi atualizada para acompanhar as versões mais recentes.

### Box ▸ Modelos (compatíveis com OpenAI)

- **Várias chaves e endereços:** Um provedor compatível pode guardar várias chaves («Adicionar chave») e vários endereços de requisição («Adicionar endereço», com «Testar velocidade»). A lista de modelos acompanha a chave escolhida, e cada modelo é enviado com a chave a que pertence.
- **Modelos que o serviço deixou de oferecer:** Saem da lista com um aviso, e você pode «Desfazer»; quando há dúvida, primeiro perguntamos e você pode escolher «Manter».
- **Adicionar um modelo pelo ID:** Digite um ID de modelo diretamente na caixa de busca para adicioná-lo.

### Grupos de projetos

Tudo sobre o recurso em [Grupo do projeto e memórias compartilhadas](/pt-br/project-group).

- **A cápsula acima da caixa de mensagem:** Mostra o grupo, quantos projetos tem, quais permissões estão ativas e o que a IA das outras janelas do grupo está fazendo (parada, trabalhando ou esperando por você). Qual arquivo ou comando ela está tratando só aparece com «Compartilhar conversas» ativado. Ao expandir, você vê o estado e o modelo de cada membro e pode «Ir para a janela», ver as conversas dela, «Entregar…» uma tarefa, alternar permissões ou abrir a «Página do grupo».
- **Quatro permissões da IA:** As «Permissões da IA» na página do grupo agora são quatro chaves: «Ler arquivos», «Alterar arquivos», «Compartilhar memórias» e «Compartilhar conversas». «Alterar arquivos» substitui «Permitir que a IA altere os projetos do grupo».
- **Conversas compartilhadas:** Com «Compartilhar conversas» ativado, a IA de cada janela do grupo lê as conversas das outras. «Ver» abre uma aba somente leitura na área do editor, que ao ser fechada não pergunta mais se deve salvar; «Anexar à minha próxima mensagem» coloca uma etiqueta na caixa de mensagem.
- **Um grupo criado no meio de um turno:** Esse turno o conhece e você é avisado de que as respostas anteriores não o usaram.
- **Com «Acesso a Arquivos Externos» desativado:** Os projetos do grupo que esta janela alcança continuam legíveis.
- **Corrigido:**
  - Ao perguntar sobre outro projeto do grupo, a IA pesquisava neste projeto e respondia que não havia resultados.
  - Depois de juntar os projetos em uma só janela, a IA era informada de que o projeto não estava mais no grupo.
  - Uma alteração em um projeto do grupo em outro ambiente (por exemplo, WSL) era executada antes da sua aprovação e sem como desfazer. Agora esse projeto só é lido e pesquisado, e a alteração é oferecida à janela dele.
  - Sem «Alterar arquivos», a IA ainda conseguia alterar projetos do grupo por caminhos completos.
  - As conversas dentro de um grupo de projetos não tinham título.
- **Cross-Check:** Os arquivos que a IA altera pela janela de um projeto do grupo também passam pelo Cross-Check.

### Chat

- **Uma resposta cortada enquanto pensa:** Se um modelo gasta todo o limite de saída pensando e não escreve resposta, pede-se uma vez que ele pense de forma mais breve e tente de novo; se também não funcionar, ele para e sugere reduzir a «Intensidade de raciocínio» ou usar um modelo com limite de saída maior. Antes, o pedido era reenviado três vezes, com cobrança a cada vez, e terminava com «the model returned an empty reply 3 times in a row».
- **Chamadas de ferramentas escritas como texto:** As chamadas de ferramentas que alguns modelos escrevem como texto (Qwen3-Coder, GLM por meio de um relay) agora são executadas, em vez de tratadas como resposta vazia que interrompia tudo.
- **Soltar arquivos em uma aba de chat:** Em um chat aberto em uma aba do editor, arquivos ou pastas soltos na caixa de mensagem são anexados, e não abertos como aba ou janela.
- **Blocos de código:** Um bloco de código agora é um único cartão: nome do arquivo, linhas e botões ficam no cabeçalho, e nomes muito longos são cortados.
- **Depois de Parar:** Depois de Parar, nenhum pedido de aprovação aparece; quando a conexão fica em silêncio, a resposta aparece como interrompida, e não como concluída.
- **Respostas mais fluidas:** As respostas de alguns relays agora aparecem palavra por palavra, e não de uma vez só; a janela não fica mais lenta quando a IA escreve muito; os PDFs anexados não são reenviados a cada turno.
- **Gemini:** O Gemini nativo recebe as imagens, os PDFs e as capturas de tela de ferramentas anexados.
- **Ferramentas mencionadas ao pensar:** Uma ferramenta que o modelo apenas menciona enquanto pensa não é executada.
- **Corrigido:**
  - O Claude podia recusar uma requisição depois que a conversa era editada.
  - Com alguns modelos, os resultados dos turnos anteriores se perdiam quando chamavam ferramentas em sequência.

### Editor

- **Barra «N files changed · Next»:** Não trava mais, não fica indo e voltando nem pula arquivos; «Next» continua a partir do arquivo mostrado na barra e, ao restar um arquivo, segue para o próximo.
- **Arquivos longos:** Abrir um arquivo muito longo com muitas alterações da IA não congela mais a janela por vários segundos.
- **Memória:** Foi corrigido, em vários pontos, o aumento de memória que crescia em sessões longas.
- **Pasta em foco:** A etiqueta da pasta em foco não cobre mais a barra de comandos em execução.
- **Pastas em foco do WSL e do SSH:** No Windows, com uma pasta do WSL ou SSH como «Pasta em foco», todos os comandos da IA falhavam na hora. Agora eles são executados.

### Segurança

- **Mudanças que continuam perguntando:** Mesmo com «Aprovar edições automaticamente» ativado, você é consultado antes de alterações na configuração do MCP, em git hooks, em tarefas de execução automática, em perfis de shell, em regras, em skills e em arquivos de credenciais, e antes de excluir a pasta do espaço de trabalho ou uma pasta inteira fora dele.
- **Servidores MCP do projeto e pastas não confiáveis:** O servidor MCP de um projeto só inicia depois que você permite o comando dele; se o comando mudar, a pergunta se repete. Pastas não confiáveis não carregam regras, skills nem servidores MCP do projeto.
- **Páginas do navegador do Breezell:** Uma página pergunta antes de usar câmera, microfone, localização, gravação de tela, área de transferência ou dispositivos conectados. Os valores dos cookies HttpOnly ficam ocultos para a IA.
- **Computer Use:** Cliques, digitação e abertura de apps perguntam primeiro, a menos que «Aprovar automaticamente ações na área de trabalho» esteja ativado (Box ▸ Opções de Recursos ▸ Permissões de Ferramentas).
- **Memória:** Chaves e senhas são removidas do texto antes de ele ser guardado como memória; arquivos de memória com quebras de linha do Windows não perdem mais entradas.
- **Excluir e importar:** Excluir uma skill pede confirmação; excluir uma conversa remove apenas os arquivos que o Breezell guardou para ela; ao importar um backup, conversas inválidas ou vazias são ignoradas com um aviso.

### Plugins

- **Ao desinstalar:** Ao desinstalar um plugin, as janelas dele também são fechadas.
- **Janelas flutuantes:** Com o Breezell minimizado, a janela flutuante de um plugin sobre outros aplicativos (por exemplo, «Ilha de atividade») ficava mal posicionada. Corrigido.
- **Comandos de barra:** O comando de barra de um plugin não é enviado enquanto o plugin não está recebendo mensagens, e você é orientado a olhar «Plugins ▸ Instalados».

## 1.4.54 · Hot Update · 2026-11-09

Uma atualização rápida para a 1.4.5, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em "Atualizações" no pé da barra lateral do Box.

### Grupos de projetos

- **Agrupar a partir da conversa:** Quando você menciona outro projeto aberto numa conversa (o nome, um caminho, um arquivo, uma rota de API ou uma porta que ele serve), aparece «Colocar estes projetos em um grupo?» acima da caixa de mensagem, com esse projeto já marcado. Clique em «Agrupar» ou «Agrupar e unir em uma janela», ou escolha «Agora não» ou «Não perguntar mais sobre estes». Nada muda até você clicar, e a IA responde como sempre.
- **A página do grupo:** «Grupo do projeto e memórias compartilhadas» agora abre como uma aba na área do editor, pelo botão ao lado de «Atual» e «Todos» acima do Explorador. Se você moveu a visualização Folders para fora do Explorador, o mesmo botão fica na barra de título dela, e ele também está na paleta de comandos.
- **Onde cada membro está:** A aba mostra em que ambiente cada membro está (Windows, WSL, SSH) e se a janela dele está aberta, fechada mas com os arquivos acessíveis daqui, ou fechada. Membros fechados têm um botão «Abrir».
- **Adicionar projetos:** «Adicionar janelas abertas» e «Adicionar pastas ao grupo…» trazem projetos; a janela da pasta não precisa estar aberta.
- **Gerenciar o grupo:** Renomeie o grupo, use «Sair do grupo» ou «Dissolver Grupo» (clique duas vezes). Sem grupo, crie um aqui ou entre em outro.

### Trabalhar com os projetos do grupo

- **Ler os projetos do grupo:** A IA sabe quais projetos estão no grupo e pode ler os arquivos deles quando você fala deles. Um projeto em outro ambiente (por exemplo, um projeto do WSL a partir de uma janela do Windows) pode ser lido enquanto a janela dele está aberta; quando não está, você recebe a opção de abri-lo.
- **Alterar os projetos do grupo:** Com «Permitir que a IA altere os projetos do grupo» ativado, ela também pode alterar os arquivos deles e executar comandos nas pastas deles. Desativado por padrão.
- **Conversas compartilhadas:** Com «Compartilhar conversas» ativado, «Conversas dos projetos do grupo…» permite «Ver» a conversa de outro projeto, «Continuar aqui» ou «Anexar à minha próxima mensagem»; «Entregar a um projeto do grupo…» passa uma tarefa para a janela de outro projeto e avisa quando ela termina.
- **Uma janela só:** «Unir em uma janela» abre os projetos do grupo como uma janela com várias pastas, inclusive projetos do Windows e do WSL juntos. As janelas deles fecham e as conversas são copiadas, cada título marcado com o projeto. «Separar em janelas» os separa de novo.

### Chat

- **Abas de chat ao lado das de código:** As abas de chat podem ficar na mesma fileira das abas de código: uma conversa arrastada do histórico para a fileira de abas de arquivos, «Abrir em uma aba do editor» e o «New Chat» de uma aba de chat ficam onde você as colocou e não são mais levadas para outra coluna.
- **Histórico de conversas corrigido:** Depois que um projeto era aberto num espaço de trabalho com várias pastas, abri-lo sozinho mostrava as conversas com a primeira frase como título e o momento da abertura como data de todas. Agora cada projeto mantém os títulos e as datas das suas conversas.

### WSL

- **Janela vazia do WSL corrigida:** Um projeto do WSL aberto por um atalho às vezes mostrava uma janela vazia (Explorador vazio e «No source control providers registered» no Controle do código-fonte). Agora ele se conecta e mostra o projeto.

## 1.4.53 · Hot Update · 2026-11-08

Uma atualização rápida para a 1.4.5, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em "Atualizações" no pé da barra lateral do Box.

### Barra de título

- **A caixa de pesquisa está de volta:** o meio da barra de título volta a ter a caixa de pesquisa de antes da 1.4.52, e um clique abre a pesquisa. O sino de notificações e o botão de atualização voltam para o lado dela, e o progresso da atualização (verificação, download, instalação) volta a aparecer no botão de atualização. Quando você executa como administrador, isso volta a ser indicado por um texto depois do nome do espaço de trabalho.
- **A cápsula virou o plugin "Ilha de atividade":** a cápsula que se ajustava ao que mostrava, da 1.4.52, não vem mais embutida no Breezell. Agora ela é o plugin de código aberto "Ilha de atividade", no mercado de plugins, e quem quiser pode instalá-lo; sem ele, a barra de título fica como era antes.

### Plugin Ilha de atividade

- **Instalação:** procure "Ilha de atividade" em Box ▸ Plugins ▸ Mercado. Ele precisa do Breezell 1.4.53 ou mais recente; versões anteriores não o instalam.
- **Na barra de título:** em repouso, mostra o nome do espaço de trabalho, e um clique abre a pesquisa. Enquanto a IA trabalha, a cápsula se alarga e mostra:
  - a etapa atual, como "Pensando", "Editando app.ts" ou "Executando um comando";
  - o ícone do modelo que está trabalhando e um relógio;
  - "Aguardando você", "Concluído" ou "Algo deu errado", com "Ver" para abrir essa conversa;
  - o progresso das tarefas de build e de teste e, quando uma falha, "Ver" para abrir o terminal dela.
- **Quando você sai do Breezell:** ao mudar para outro aplicativo ou minimizar o Breezell, a cápsula voa da barra de título para o topo da tela e flutua acima de todos os aplicativos; quando não há nada acontecendo, ela mostra "Tudo tranquilo". Quando você volta ao Breezell, ela voa de volta para a barra de título.
- **Abrir o painel:** clique na cápsula que flutua no topo para abri-la num painel:
  - quantas conversas estão em andamento ou aguardando você, o que cada uma está fazendo e há quanto tempo está rodando;
  - depois que você permite "Ler suas conversas", ele também mostra as últimas frases de cada resposta;
  - clique numa conversa para ir direto a ela; clique em "Voltar ao editor" para voltar ao Breezell;
  - clique fora do painel ou pressione Esc para fechá-lo.
- **Várias janelas do Breezell:** há uma só ilha no topo da tela, que reúne todas as janelas, com o que mais precisa de você em primeiro lugar. O painel agrupa por janela, e "Ir" muda para aquela janela.
- **Permissões:** a permissão para flutuar sobre outros aplicativos e a de ler suas conversas só são pedidas na primeira vez que você as usa. Se você não permitir flutuar, a ilha fica na barra de título; se não permitir ler as conversas, o painel mostra só o que a IA está fazendo em cada janela.
- **Sistemas:** a ilha pode flutuar no Windows, no macOS (inclusive sobre aplicativos em tela cheia) e em sessões X11 no Linux. Numa sessão Wayland no Linux, a ilha fica na barra de título, e você recebe um aviso uma única vez, na primeira.
- **Configuração:** em Opções de Recursos ▸ Plugins, em "Ilha de atividade", você pode desativar "Fazer a ilha flutuar no topo da tela, acima de outros apps, quando você sai do Breezell ou o minimiza…" para que a ilha fique sempre na barra de título. Com a redução de movimento ativada, ela simplesmente muda de lugar, sem animação.

### Super Memory

- **Grupos de projetos:** na lista de projetos do Explorador, o botão ao lado de "Atual" e "Todos" abre "Grupo do projeto e memórias compartilhadas". Ali você pode criar um grupo com "Novo Grupo…", colocar ou tirar um projeto com "Mover para o Grupo" e "Remover do Grupo", e também usar "Renomear Grupo" e "Dissolver Grupo".
- **Memórias compartilhadas:** quando um grupo tem "Compartilhar memórias" ativado, os projetos do grupo recuperam as memórias uns dos outros, e cada memória continua pertencendo ao projeto em que foi aprendida. Vem desativado por padrão.
- **A Biblioteca de memória mostra a origem:** em "Biblioteca de memória":
  - memórias de outros projetos do grupo aparecem com "De *nome do projeto*";
  - quando uma memória não serve para este projeto, ela aparece com "Não se aplica aqui", sem mudar nada no projeto de onde veio;
  - com o compartilhamento ativado, você pode filtrar por "Todas as fontes", "Este projeto" e "Projetos do grupo".
- **O mesmo projeto em sistemas diferentes:** um projeto aberto no Windows, no WSL, no Linux, no macOS ou por SSH é reconhecido como o mesmo projeto, e as memórias vão junto com ele. Isso vale depois que o projeto tiver sido aberto uma vez em cada ambiente.
- **Lembrar pelo significado (chega depois):** Box ▸ Super Memory ▸ "Orçamento e manutenção" ganha o cartão "Lembrar pelo significado", para que também sejam encontradas memórias escritas com outras palavras ou em outro idioma. O recurso vem com o próximo pacote de instalação completa do Breezell; esta atualização rápida não baixa nenhum arquivo, o cartão mostra "Vem com a próxima instalação completa do Breezell; até lá, só por palavras." e as memórias continuam sendo recuperadas como antes.

### Recursos experimentais removidos

- **A aba "Experimental" das configurações perde cinco recursos:**
  - "Pré-análise de memória", junto com a aba "Análise de memória";
  - "Modo humano no circuito";
  - "Verificação estrita do Entrelaçamento" e "Modelo do modo estrito";
  - "Estratégia adaptativa do agente";
  - "Roteamento automático de modelos".
- **Você não precisa fazer nada:** quem tinha esses recursos ativados continua com as conversas funcionando normalmente. Quem tinha escolhido "Auto" na seleção de modelo passa a usar o modelo escolhido na caixa do chat.

### Plugins

- **O que os plugins agora podem fazer:**
  - colocar uma página própria no meio da barra de título, no lugar da caixa de pesquisa; só um plugin por vez pode fazer isso;
  - mostrar uma janela pequena que flutua sobre os outros aplicativos;
  - saber em que etapa a IA está, que modelo ela usa e como vão as tarefas de build e de teste, sem ver o conteúdo das mensagens;
  - trabalhar em conjunto consigo mesmo em diferentes janelas do Breezell, por exemplo mostrando um resumo só na última janela usada.
- **Duas novas permissões com interruptor:** Box ▸ Plugins ▸ Instalados agora tem:
  - "Mostrar uma janela pequena própria que flutua sobre os outros aplicativos; ela não recebe o que é digitado": o Breezell pergunta a você no primeiro uso;
  - "Ver o que o Agent está fazendo (a etapa, o arquivo em que trabalha, o modelo, há quanto tempo roda) e como vão as tarefas em segundo plano; sem o conteúdo das mensagens": ativada por padrão, e você pode desativá-la.
- **Plugins já instalados não são afetados** e não precisam de atualização.

## 1.4.52 · Hot Update · 2026-11-07

Uma atualização rápida para a 1.4.5, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em "Atualizações" no pé da barra lateral do Box.

### Barra de título

- **A caixa de pesquisa agora é uma cápsula viva:** a caixa de pesquisa no meio da barra de título é uma cápsula que se ajusta ao que mostra. Em repouso ela traz a pesquisa e o sino de notificações, como antes, e um clique ainda abre a pesquisa. Os textos seguem o idioma do Breezell.
- **O que a IA está fazendo, num relance:** enquanto uma conversa está em andamento, a cápsula mostra:
  - o ícone do modelo que está trabalhando nela;
  - a etapa atual: "Pensando", "Escrevendo", "Editando app.ts", "Lendo README.md", "Pesquisando no código", "Executando um comando", "Usando uma ferramenta", "Aguardando subtarefas", "Condensando o contexto" ou "Reconectando";
  - há quanto tempo o turno está rodando;
  - um número como "+2" quando várias conversas estão trabalhando. A que você tem aberta vem primeiro se estiver entre elas.
  - Etapas que se sucedem rápido não piscam: cada texto fica um instante.
- **Aguardando você:** quando a IA para esperando sua resposta ou aprovação, a cápsula mostra "Aguardando você" ("3 conversas aguardando você" quando são várias), e "Ver" abre essa conversa. Uma conversa que espera por você vem antes do trabalho em andamento.
- **Concluído, ou algo deu errado:** um turno concluído mostra "Concluído" e quanto tempo levou ("em 1:23") por alguns segundos. Um turno que terminou com erro mostra "Algo deu errado", com "Ver" para abrir a conversa. Um turno que você mesmo interrompe não mostra nada.
- **Tarefas de build e de teste:** uma tarefa que você executa, como um build ou os testes, mostra "Executando build" com um relógio. Ao terminar, a cápsula mostra "build concluída" com o tempo, ou "build falhou" com o código de saída e "Ver" para abrir o terminal dela. Tarefas de observação que continuam em segundo plano não aparecem, nem uma tarefa que você interrompe.
- **Uma tarefa junto com a IA:** quando uma tarefa roda enquanto a IA trabalha, a tarefa vira um pequeno ponto à direita da cápsula. Passe o ponteiro para ver o nome; clique para abrir o terminal.
- **Atualizações e notificações num só lugar:**
  - O progresso da atualização para uma nova versão (verificação, download, instalação) e o botão de uma atualização disponível agora aparecem na cápsula, em vez de um indicador próprio ao lado.
  - O sino de notificações fica no fim da cápsula, e o painel de notificações se abre a partir da cápsula e volta para ela. Com a redução de movimento ativada, o painel simplesmente aparece.
  - Enquanto a barra de depuração ocupa esse lugar, a cápsula fica em repouso para que os botões de depuração continuem à mão.
- **Executando como administrador:** agora um escudo depois do nome do espaço de trabalho indica isso, em vez de um texto que empurrava o nome.
- **Teclado:** Enter ou Espaço no sino abrem as notificações em vez da pesquisa, e os botões da cápsula também funcionam com Enter e Espaço.

### A IA editando arquivos

- **Um caminho um pouco errado não termina mais num erro de leitura:** quando a IA editava um arquivo num caminho que não existe, por exemplo sem uma pasta, ela recebia só o erro de leitura e dizia que não conseguia abrir o arquivo, embora o Explorador o mostrasse; muitas vezes parecia que só reiniciar ajudava. Agora:
  - A IA fica sabendo que o caminho não existe e quais arquivos do seu espaço de trabalho têm esse nome, e edita o certo.
  - Quando não há arquivo com esse nome no espaço de trabalho, ela pergunta onde o arquivo está em vez de tentar outras pastas ao acaso.
  - Quando queria criar um arquivo novo, ela o cria.
- **Windows: edições da IA que falhavam sem motivo agora passam:** no Windows, algumas edições e arquivos novos da IA eram recusados mesmo sem nada de errado. Agora passam do jeito que a IA os escreveu. Antes:
  - a edição era tratada como se o conteúdo tivesse sido cortado, e a IA a dividia várias vezes em edições menores que falhavam do mesmo jeito;
  - ou a chamada era recusada por indicar dois arquivos diferentes, ou a mudança ia para um caminho que não podia ser aberto.

## 1.4.51 · Hot Update · 2026-11-06

Uma atualização rápida para a 1.4.5, sem precisar reinstalar: o Breezell a oferece sozinho, ou verifique em "Atualizações" no pé da barra lateral do Box.

### Chat

- **Conversas longas com muitas capturas de tela continuam:** depois de muitas capturas de tela em uma conversa, as mensagens podiam parar de passar, com `NGHTTP2_ENHANCE_YOUR_CALM` no erro enquanto o diagnóstico culpava a rede. Agora:
  - Imagens coladas antes não pesam mais nas mensagens seguintes, então a conversa pode continuar.
  - Quando a IA precisa olhar de novo uma imagem anterior, ela a abre de novo em vez de descrevê-la de memória.
  - As imagens que você anexa a uma mensagem são sempre enviadas, assim como as imagens de uma mensagem que você edita ou envia de novo.
- **O mesmo para imagens que a IA abriu:** uma imagem que a IA abriu para olhar não fica mais junto com o resto da conversa; ela a abre de novo quando precisa. Quando abre várias imagens de uma vez, ela vê cada uma delas.
- **Tabelas se ajustam à largura do chat:** as tabelas nas respostas tinham a largura da linha mais longa e precisavam ser roladas para os lados. Agora elas quebram linha na largura do chat:
  - Os cabeçalhos só quebram entre palavras, e rótulos em CJK ficam inteiros.
  - Caminhos e nomes em uma tabela não são espremidos em uma letra por linha.
  - Uma tabela só rola para os lados quando uma única palavra é mais larga que o chat.
- **Um título em negrito não gruda mais no parágrafo de cima:** um título em negrito em uma linha própria de uma resposta, como "(2) ..." ou "(3) ...", ficava colado no fim do parágrafo anterior, e o espaço antes de um trecho em negrito no meio de uma frase sumia ("this is **important**" virava "this isimportant"). Os dois foram corrigidos.
- **Títulos em negrito ficam no lugar enquanto a resposta chega:** enquanto uma resposta ainda estava em streaming, um título em negrito em uma linha própria ficava a um espaço inteiro do seu texto até a resposta terminar. Agora ele já tem o espaçamento final durante o streaming, também no texto de pensamento.
- **Arrastar o divisor fica mais fluido em conversas longas:** redimensionar o chat não fica mais lento conforme a conversa cresce.

### Box

- **Sem página do Box em branco na inicialização:** se você fechava o Breezell na página do Box, ele abria da próxima vez só com a navegação à esquerda e nada ao lado. Agora ele abre na página em que você parou.

### Interface

- **A prévia "Nova interface Breezell" é uma miniatura da área de trabalho:** a prévia no cartão "Nova interface Breezell" do painel Tema e Aparência da barra de título eram três blocos cinza. Agora é uma miniatura nas cores do seu tema: a barra de título com menus, a barra de atividades, o Explorador, o editor com abas, código, o cursor e o minimapa, o terminal, o chat do Breezell e a barra de status. Ativada, as partes são cartões flutuantes arredondados; desativada, são quadradas, rentes e divididas por linhas finas, então é fácil distinguir as duas.
- **Todas as alças de divisor têm o mesmo brilho:** a alça de três pontos no divisor ao lado do Explorador parecia mais clara que as outras. Agora todas têm a mesma aparência; arrastar não mudou.
- **Realce do divisor na sua cor de destaque:** depois que você escolhe uma "Cor de destaque" no painel Tema e Aparência, passar o mouse sobre um divisor ou arrastá-lo mostra uma linha de realce nessa cor, e redefinir a cor de destaque a remove. O realce padrão de divisor de cada tema vem com o próximo instalador completo.

### WSL, SSH e remoto

- **A IA consegue abrir os arquivos que o Breezell salva para ela em janelas WSL e SSH:** o Breezell salva coisas como saídas longas de terminal e imagens de ferramentas MCP como arquivos para a IA ler quando precisar. Em janelas WSL e SSH a IA não conseguia abri-los. Agora:
  - Eles ficam na pasta `.breezell/tool-results` do espaço de trabalho, onde a ferramenta de leitura, o terminal e os scripts os alcançam.
  - O Git e a busca ignoram essa pasta por conta própria, então ela fica fora do `git status`, dos commits e dos resultados de busca, e o seu `.gitignore` não precisa mudar.
  - Sem pasta aberta, eles ficam na sua pasta pessoal, como antes.
- **A visão Portas não usa mais memória com o tempo:** enquanto a visão Portas estava aberta, cada atualização da lista ocupava um pouco mais de memória. Isso não acontece mais.

### Modelos

- **OpenRouter Auto Router:** `openrouter/auto` deixa o OpenRouter escolher o modelo, e cada requisição é cobrada pelo modelo escolhido, então não há preço de tabela. Entrada de imagem, vídeo e áudio, ferramentas, contexto de 2M. O pensamento começa desativado; ativado, pode ser definido como baixo, médio ou alto.
- **LiquidAI LFM3-1.7B:** no OpenRouter como `liquid/lfm-3-1.7b` e sua rota gratuita `:free`. Contexto de 262.144, até 8.192 tokens de saída, ferramentas, entrada de texto. O raciocínio está sempre ativado, sem níveis de esforço.

## 1.4.5 · 2026-11-06

### Destaques

- **Plugins:** Instale plugins do mercado em Box ▸ Plugins, ou escreva o seu. Um plugin só pode usar as permissões que declara e que você permite.
- **Experiências do Super Memory mais confiáveis:** Abordagens que não funcionaram não são mais salvas como experiências confiáveis.
- **O login não cai mais sem motivo:** Uma rede perdida, um site inacessível, um erro de proxy, várias janelas abertas ou um relógio do computador errado não desconectam mais você. Um sexto dispositivo é apenas recusado; a conta não é mais bloqueada por 24 horas.
- **As respostas começam mais cedo:** A primeira palavra aparece mais rápido, e enviar não faz mais você esperar.
- **Acompanhe o agente no navegador:** "Acompanhar o agente no navegador" deixa o agente trabalhar em uma aba própria. Quando você precisa entrar ou resolver um captcha, ele abre a página para você.
- **Você escolhe quantas vezes tentar de novo:** Box ▸ Desempenho ▸ Rede e chat ▸ Novas tentativas quando uma solicitação do chat falha. Quando a conexão continua caindo, o erro aparece em segundos.
- **Chats longos mais estáveis e fluidos:** Chats com milhares de mensagens rolam sem engasgos. O histórico de chat sobrevive a uma falha da janela, e chats longos antigos não ficam mais sem memória ao abrir.
- **Novos provedores e modelos:** Baidu ERNIE e Ant Ling; o GPT Image 2.6 pode gerar SVGs e GIFs.

### Plugins

- **Box ▸ Plugins (novo):** Instale plugins do mercado de plugins do Breezell no GitHub, ou instale um `.vsix` que você mesmo empacotou. Os plugins só rodam enquanto você está conectado ao Breezell. Quando você sai da conta, eles são desativados, e Reiniciar o host de extensões para os que já tinham iniciado. Os plugins não alcançam sua conta, sua cobrança nem as configurações internas do Breezell.
  - Mercado: busca (nomes e descrições são encontrados em qualquer idioma), categorias (um botão abre um painel com quantos plugins cada uma tem), Código aberto / Código fechado, ordenação e Atualizar. O rodapé de um cartão tem instalar, Abrir, o interruptor de ativar/desativar e Desinstalar. Clicar no nome ou na descrição abre os detalhes, com o README, as permissões, o autor e a soma de verificação. Um download que não confere com o mercado não é instalado.
  - Instalados: uma linha por plugin; clique em um para ver a página de detalhes. Ela tem o interruptor de estado (Em execução, Desativado, Aguardando login, Bloqueado), Abrir, um botão de atualização quando há versão nova, Versão, Origem, Licença e ID, Código-fonte e Ver no GitHub, os cartões Janelas, O que adiciona e Permissões, e o README. Instalar .vsix local também fica nesta página.
  - Desenvolver: Criar um plugin gera uma pasta de plugin a partir de um modelo; abra-a e pressione F5 para executá-lo. Do código ao mercado lista os passos para empacotar e publicar, com o Guia do desenvolvedor.
  - Os plugins que podem ser abertos aparecem em Plugins na barra lateral do Box; clique em um para abrir o painel ou a janela dele.
  - Nomes, descrições, categorias e READMEs dos plugins seguem o idioma de exibição do Breezell, em inglês quando não há tradução. Chinês tradicional e chinês simplificado nunca substituem um ao outro.
  - Os plugins do Breezell não aparecem mais na visão Extensões; eles são gerenciados em Box ▸ Plugins.
- **O que os plugins podem fazer:**
  - Adicionar skills, regras e servidores MCP. Sua própria skill ou servidor com o mesmo nome prevalece.
  - Dar ferramentas ao agente e dizer em quais modos elas aparecem (Chat, Agent, Emaranhamento, Analisar, Teams); elas ainda precisam da sua aprovação e ganham cartões de ferramenta próprios. Um plugin também pode examinar as chamadas de ferramenta do agente antes que rodem, e recusá-las.
  - Abrir janelas próprias, que também podem iniciar sem uma janela do editor. Na página de detalhes de um plugin, o cartão Janelas tem Adicionar ao menu Iniciar (Windows), Adicionar ao menu de aplicativos (Linux) ou Adicionar a Aplicativos (macOS) para criar um atalho. No macOS, as janelas de plugin aceitam ⌘Z, ⌘A e ⌘W como as outras janelas.
  - Mudar as telas do Breezell: botões e itens de menu, comandos no menu de barra, páginas próprias, substitutos para algumas partes, seu próprio desenho dos blocos de código de uma linguagem, novos modos, um companheiro flutuando sobre a caixa de entrada do chat e um cartão de configurações em Opções de Recursos (a busca do Box o encontra). Também podem mudar cores, fontes e visuais, e alterná-los com as configurações do próprio plugin.
  - Ler suas conversas, enviar mensagens nelas, aprovar chamadas de ferramenta, usar ou trocar seu modelo de chat, mostrar seus textos no idioma de exibição do Breezell e pedir que você reinicie o Breezell.
  - Plugins de método de entrada: o painel de candidatos pode aparecer no editor de código e na caixa de entrada do chat. Ele fecha quando você clica em outro lugar, o foco sai ou o método de entrada é desligado, e as palavras oferecidas depois de confirmar o texto somem sozinhas; candidatos longos quebram linha em vez de passar da caixa de entrada do chat.
  - O que os desenvolvedores de plugins podem usar, e as permissões para isso, está no Guia do desenvolvedor na página Desenvolver.
- **O que os plugins não podem tocar:** Login, planos, cota, cobrança, as configurações de API personalizada, as caixas de diálogo de permissão, a aprovação de ferramentas e as páginas de plugins não podem ser alterados por um plugin, e tudo o que espera por você sempre aparece acima das telas de um plugin. Sair da conta em qualquer janela, ou um plugin ser bloqueado, remove na hora o que ele adicionou.
  - Os botões de um plugin dizem "Do plugin: nome". Clique com o botão direito em um para Ocultar este botão ou Gerenciar plugin; Mostrar botões ocultos na página de detalhes do plugin os traz de volta. Uma tela que um plugin substituiu tem Mostrar a visão original do Breezell.
- **Permissões:** Um plugin declara as permissões de que precisa, e nada que ele não declarou pode ser usado. Permissões normais (como saber quando um turno da conversa começa e termina, trocar o modelo de chat, adicionar botões) vêm ativadas por padrão. As arriscadas (como usar seu modelo de chat, ler suas conversas, enviar mensagens, aprovar chamadas de ferramenta, ler seu código ou a caixa de entrada do chat, alterar uma mensagem antes de ela ser enviada, ler suas chaves de API personalizadas) são pedidas na primeira vez que o plugin as usa, e sua resposta é guardada.
  - Permissões, na página de detalhes do plugin, lista cada permissão com seu tipo (Automática ou Pergunta antes), seu estado (Ativada, Desativada, Pergunta no primeiro uso) e um interruptor, com Ativar todas e Desativar todas. Os detalhes de mercado de um plugin instalado têm os mesmos interruptores.
  - A caixa de diálogo de instalação tem uma caixa de seleção desmarcada: "Permitir agora todas as permissões que ele pede, em vez de perguntar no primeiro uso de cada uma".
  - Ler chaves de API personalizadas só funciona em contas cujo plano inclui Custom API.
  - Desinstalar restaura as permissões de um plugin aos padrões.
- **Atualizações e remoção:**
  - Quando um plugin instalado do mercado tem versão nova, o Breezell avisa uma vez, com Atualizar para versão (Atualizar tudo quando são vários) e Ver.
  - Depois que você atualiza ou desinstala um plugin que está rodando, a versão antiga continua rodando até o host de extensões reiniciar. O Breezell avisa e oferece Reiniciar o host de extensões. O mesmo vale para remover e instalar um plugin de novo na mesma sessão.
  - Desinstalar fica nos cartões do mercado, nos detalhes e em Instalados, e pergunta antes. As skills, regras, servidores MCP e janelas que o plugin adicionou vão junto; as configurações dele ficam.
  - Um plugin pode pedir para reiniciar os plugins, a janela ou o Breezell inteiro depois de ser instalado, atualizado ou removido; a caixa de diálogo de instalação lista isso primeiro. Quando um plugin em execução pede para reiniciar, você escolhe Reiniciar agora ou Mais tarde. Reiniciar sem perguntar exige sua permissão, acontece no máximo uma vez por versão, espera terminar uma resposta que esteja sendo escrita e avisa antes.
- **Lista de bloqueio:** Os mantenedores do mercado podem bloquear um plugin que se mostre nocivo. Um plugin bloqueado é desativado; um que está rodando para na hora e suas janelas fecham, e o Breezell avisa você uma vez e oferece desinstalá-lo. O mercado não o mostra mais, e ele não pode ser instalado nem reativado; Instalados mostra Bloqueado e o motivo.

### Chat

- **O histórico de chat sobrevive a uma falha da janela:**
  - Uma janela vazia que falhou e é aberta de novo não perde mais o histórico de chat. New Window depois de uma falha assim realmente abre uma janela em vez de fechar o aplicativo.
  - Depois de uma sessão que não fechou direito, o Breezell avisa ("The window closed unexpectedly last time…") e oferece Open Conversation para reabrir a conversa em que você estava. Ela não é aberta sozinha. Uma saída normal não dispara mais o aviso.
  - Quando o disco está ocupado ou cheio, as conversas do espaço de trabalho não abrem mais todas vazias.
- **Chats longos antigos funcionam direito:**
  - Um chat longo no formato antigo não perde mais mensagens na primeira vez que é salvo.
  - Chats longos muito antigos não derrubam mais a janela por falta de memória ao abrir.
  - Um chat reaberto não mostra mais espaço em branco no turno mais recente.
- **Reverter nunca esvazia um arquivo:** Quando uma reversão não encontrava o backup de um arquivo, ela gravava o arquivo de volta vazio. Agora ela avisa que o backup está faltando e deixa esse arquivo como está; os outros arquivos são revertidos normalmente.
- **Excluir um chat não quebra mais seus ramos:** Um chat ramificado ou copiado de outro ainda pode ser revertido depois que o original é excluído ou limpo.
- **Sem mais 400 do Claude 4.6 e posteriores:** Em um slot personalizado com o formato Anthropic, o Claude 4.6+ respondia "This model does not support assistant message prefill" depois que uma resposta em um chat longo tinha sido cortada. Isso não acontece mais. As respostas em chats longos também não são mais cortadas antes da hora.
- **Só os anexos que você quis:** Uma imagem esperando no compositor não vai mais junto com uma sugestão de acompanhamento, uma mensagem na fila, o prompt de um plano ou a mensagem de um plugin; uma mensagem na fila aberta para edição não envia mais sua imagem duas vezes. Em um modelo sem visão, clicar em uma sugestão de acompanhamento não fica mais sem efeito.
- **Menu de barra:** O que você digita com o menu de barra aberto fica na caixa, então o Esc não o perde mais, e Enter sem comando correspondente envia a mensagem: agora dá para enviar mensagens que começam com /. Os candidatos do método de entrada não ficam mais escondidos sob os menus que abrem a partir da caixa.
- **Matemática no chat:** As fórmulas são desenhadas com as fontes certas, então a barra dupla de uma norma não aparece mais como duas barras inclinadas. No Windows, blocos de código LaTeX não perdem mais a primeira linha, e um bloco de uma linha aparece.
- **Arquivos citados no chat abrem:**
  - Em janelas remotas WSL e SSH e em espaços de trabalho com várias pastas, cartões de arquivo e links no chat não abrem mais como "arquivo não encontrado".
  - Um caminho em uma resposta com `:42`, `#L42` ou `#L42-L50` abre naquela linha.
  - Pastas citadas em uma resposta: fora do espaço de trabalho, abrem no gerenciador de arquivos do sistema; dentro dele, são mostradas na visão Explorador. Arquivos binários, como arquivos compactados, não abrem mais no editor de texto; aparece um menu cuja primeira opção, Abrir, os entrega ao aplicativo do sistema.
  - Caminhos copiados do chat não carregam mais caracteres invisíveis.
- **Cross-Check realmente desativado por padrão:** Instalações existentes desativam o Cross-Check uma vez. Se você ativá-lo depois, ele continua ativado.
- **Correções menores do chat:**
  - Respostas feitas só de caracteres invisíveis (o Kimi K3.1 Pro envia algumas) não aparecem mais como uma linha vazia.
  - Um turno que você parou enquanto o modelo escrevia não traz mais sugestões de acompanhamento nem um Cross-Check.
  - Várias chamadas seguidas da mesma ferramenta ganham um cabeçalho recolhido que diz o que foram (por exemplo, quais skills foram usadas), não só uma contagem.
  - A sugestão da página inicial cria `.breezell/rules/breezell.md` em vez do `.breezellrules` obsoleto.

### Ferramentas do Agent

- **Comandos de terminal:**
  - Comandos que não terminam sozinhos, como servidores de desenvolvimento, vão para segundo plano na hora em vez de segurar o turno.
  - Outros comandos não ficam mais travados por muito tempo sem motivo.
  - O cartão do comando tem Para segundo plano: o comando continua rodando e o turno segue.
  - A IA sempre sabe quando um comando em segundo plano termina. Quando você para um comando, uma IA ociosa diz que viu a parada e não o executa de novo.
  - O som de conclusão, a voz e a notificação do sistema esperam o trabalho realmente terminar: um turno que termina com um comando ainda rodando fica em silêncio, e você é avisado uma vez quando esse comando termina.
  - Um comando que a própria IA parou mostra "[Stopped by the agent]" no cartão em vez de dizer que você o parou, e a IA não pergunta mais sobre uma parada que ninguém fez.
  - Um cartão de terminal concluído não mostra mais Abrir e Parar para o próximo comando, e esses botões não deixam mais o cartão mais alto.
- **As buscas da IA encontram o que seu projeto tem:**
  - Buscas por nome de arquivo ignoram maiúsculas e minúsculas. No Windows, `readme.md` não encontrava `Docs/README.md`.
  - As buscas da IA seguem o `.gitignore` do seu projeto e a configuração Search: Exclude para decidir o que pular, em vez de sempre pular pastas como `build`, `out` e `dist` ou arquivos como logs e imagens.
  - Projetos sem Git (SVN, Perforce, Plastic ou uma cópia descompactada) também têm suas regras de ignorar aplicadas, em vez de serem buscados inteiros.
  - Projetos Unity, Unreal e Godot pulam as pastas que seus motores geram.
  - Resultados de busca para nomes de arquivo ou pasta com datas ou números de versão (como `2024-10-29-notes.md`) não abrem mais o arquivo errado.
- **Consultas de código:** A IA encontra funções e classes em mais linguagens: Lua, tipos de Go, structs de C#, métodos de C++ definidos fora da classe, Ruby, Kotlin, Dart, Scala, Solidity, Elixir, OCaml e Objective-C. Em um espaço de trabalho com várias pastas, as consultas de código cobrem todas as pastas, não só a primeira.
- **A IA não busca mais sem fim:** Quando a IA continua buscando com palavras novas sem abrir nenhum arquivo, o turno para e diz por quê.
- **A IA encontra configurações para você:** Pergunte onde fica uma configuração e a IA diz o lugar dela no Box no seu idioma de exibição, ou abre o Box com essa opção destacada. Disponível no modo Chat. Erros que mandam você a uma configuração também indicam o lugar certo no Box.
- **Outros:**
  - A IA não fica mais reenviando uma edição que já foi aplicada.
  - Um comando de pipeline muito longo não congela mais a janela quando o turno termina.
  - Novas skills integradas: as skills HyperFrames e uma skill de documentos do Office. O interruptor do Superpowers só abrange as skills dele.

### Memória

- **Experiências mais confiáveis:** O Super Memory não salva mais abordagens que não funcionaram como experiências confiáveis. Tudo isso acontece no seu computador.

### Teams

- **Escolha o modelo de cada colega no cartão de aprovação:** Com Aprovar Teams automaticamente desativado, um time novo espera em um cartão de aprovação. A linha de cada membro agora é um menu de modelo (Modelo deste colega), definido com o modelo que realmente rodaria. O cartão era uma prévia somente leitura que podia nomear um modelo diferente do que rodou. Sua escolha sobrevive a um recarregamento e vale quer você aprove pelo cartão, pela notificação do sistema ou pelo link dela. Com a aprovação automática ativada, nada muda: sem cartão, o time começa na hora.
- **Tentar de novo um colega em outro modelo:** O cartão de erro de um colega tem um menu de modelo ao lado de tentar de novo (Modelo com que tenta de novo); a escolha passa a ser o modelo desse colega dali em diante.
- **Escreva direto para um colega:** O compositor na página de um colega, travado até agora, envia sua mensagem para esse colega. Ela é lida antes do próximo passo do colega sem interromper o atual, e desperta um colega ocioso, concluído, com falha ou parado.
  - As mensagens em espera ficam na barra de fila acima do compositor, uma por passo, e podem ser retiradas (Retirar) até o colega lê-las.
  - Uma mensagem retirada não aparece na conversa e não é repassada ao líder.

### Rede e confiabilidade

- **As respostas começam mais cedo:** A primeira palavra chega em cerca de 0,4 s em vez de cerca de 0,65 s, e enviar não acrescenta mais dois ou três segundos de espera, incluindo a primeira mensagem depois de uma pausa ou depois de iniciar.
- **Novas tentativas quando uma solicitação do chat falha, definidas por você:** Box ▸ Desempenho ▸ Rede e chat tem Novas tentativas quando uma solicitação do chat falha abaixo de Tempo limite do primeiro byte.
  - Padrão escolhe a quantidade conforme o tipo de erro; Sem novas tentativas mostra o cartão de erro na hora; ou escolha uma quantidade, ou Personalizado para 1–20 vezes.
  - Erros que uma nova tentativa não resolve, como estar desconectado ou sem crédito, uma resposta já exibida e qualquer coisa depois do seu Parar, nunca são tentados de novo.
- **Uma conexão caída mostra o erro mais cedo:** Quando a conexão continua caindo, o erro agora aparece em cerca de 5 s em vez de quase 30 s.
- **Subagentes e chats longos custam menos:** Subagentes e chats longos custam menos para rodar. Subagentes no Claude e no Gemini também não leem mais só o começo de cada arquivo.

### Modelos e provedores

- **Novos provedores:**
  - Baidu ERNIE: ERNIE 5.1 (contexto de 128K, entrada de imagens, ferramentas, sempre pensa). O ERNIE 5.5 Flash está listado antes do lançamento (somente texto, ainda sem preço).
  - Ant Ling: Ling-3.2-flash (1M, entrada de imagens e vídeo, ferramentas; grátis nas duas primeiras semanas, ainda sem preço), Ling-3.1-flash (1M, somente texto), Ling-3.0-flash-VL (262K, entrada de imagens e vídeo) e Ling-3.0-flash (262K, somente texto). O Ling 3.x pensa por padrão, e isso pode ser desativado. O Ling-3.2-flash tem um seletor de contexto, 262K por padrão e 1M sob demanda.
- **Novos modelos:**
  - O LongCat-2.5 GA substitui o LongCat-2.5-Preview e o 2.0: contexto de 1M, saída de 128K, entrada de imagens.
  - O Tencent Hy4 GA (TokenHub, OpenCode Go, OpenRouter) é o primeiro modelo Hy que lê imagens; o hy4-preview continua somente texto.
  - OpenRouter: GLM-5.3-FlashX-Legal (o modelo de domínio jurídico da Z.ai), Ricursive Ripple-65B Preview (somente texto) e o modelo stealth Crouton Alpha (entrada de imagens, vídeo e áudio, grátis).
  - Reflection Beam 1.0 (OpenRouter, Vercel, OpenCode, Together): 1M, somente texto, sempre raciocina.
  - O OpenCode Go segue sua lista de 2026-11-03: entram Claude Haiku 5.5, Gemini 4 Argon, MiniMax M3.1 Flash, Step 5 Preview, um Reflection Beam grátis e o modelo stealth Iceman Contributor; Grok 4.6, Kimi K2.6, DeepSeek V4 Flash e outras entradas retiradas saem, e os modelos que você mesmo digitou continuam funcionando.
  - Listados antes do acesso: Gemini 4 Carbon (Gemini API e Breezell; o Google o oferece só a parceiros selecionados, então a maioria das chaves recebe 404) e os `cyber-personal-v3` e `cyber-enterprise-v4` do DeepSeek Flash Cyber (precisam de uma Cyber Key emitida após uma verificação de identidade).
- **DeepSeek:**
  - A lista mantém só o que a API oficial serve, `deepseek-flash` (V4.1 Flash) e `deepseek-v4-pro`, mais o V4.1 Pro antes do lançamento. Nomes que a lista oficial não tem mais saem da lista padrão; os modelos que você mesmo adicionou continuam.
  - Os aposentados `deepseek-chat` e `deepseek-reasoner` foram removidos; recursos configurados com eles passam sozinhos para outro modelo DeepSeek.

### Imagens e vídeo

- **GPT Image 2.6:** `gpt-image-2.6-sunburst` e `gpt-image-2.6-flare` chegam a OpenAI, OpenRouter e Image Studio, com tudo o que o 2.5 tem (proporções de até 3:1, 1K / 2K / 4K, qualidade xhigh e max, fundos transparentes).
  - Complexidade (Baixa, Média, Alta; Alta por padrão): definida no Box, e a IA pode defini-la quando desenha no chat.
  - Saída SVG (só imagens novas, uma por vez) e GIF: 2–16 quadros (Quadros do GIF), 20–2000 ms cada (Duração do quadro), cerca de 512 × 512 por quadro, sem máscara. Nenhum dos dois aceita fundo transparente.
  - O login do ChatGPT também pode gerar GIFs, mas a OpenAI ainda não liberou isso para todas as contas, então algumas são recusadas; o Box avisa isso.
  - O Image Studio oferece os formatos que um modelo aceita, incluindo SVG e GIF. SVGs aparecem na galeria, copiar um SVG ou GIF copia um PNG dele, e a caixa de diálogo de salvar oferece .svg.
- **O modo imagem entende "tenta de novo":** Dizer "esta não ficou boa" depois de uma imagem trazia uma imagem nova sem relação. Agora uma mensagem sem imagem própria edita a imagem anterior. Uma mensagem que pede mais do que um desenho, como "esta não ficou boa, procure referências na internet", desativa o modo imagem e vai para o modelo de chat.
- **Editar esta vai para o modelo de chat:** Editar esta ou Editar áreas em um cartão de imagem em um chat normal não troca mais o chat para o modo imagem. A imagem vai para o compositor e o modelo de chat recebe sua instrução: ele pode pesquisar antes e depois desenhar usando a imagem como referência. Quando o chat já está no modo imagem, ou o modelo de chat não consegue fazer isso, o modo imagem continua cuidando da edição.
  - O cartão não mostra mais o prompt longo escrito para o modelo de imagem; os detalhes listam só os arquivos de imagem.
  - Uma imagem desenhada pelo Breezell mostra Breezell uma vez, na linha do modelo.
- **Qualquer modelo pode ter seu próprio modelo de reconhecimento de imagem:** Em Box ▸ Modelos, Configurações avançadas ▸ Imagens de um modelo tem o interruptor O modelo lê as imagens e o seletor Modelo de reconhecimento de imagem, aplicados na hora. Com o interruptor desligado, as imagens anexadas são lidas pelo modelo escolhido. O Box mostra o modelo como somente texto, com Proxy de visão no menu dele.
  - Enquanto um proxy de visão está definido, a caixa de diálogo Proxy de visão tem Remover proxy de visão. Antes era difícil descobrir como desativá-lo.
- **Image Studio:**
  - A API de imagem e a API de vídeo de cada perfil de API podem usar sua própria rota de rede: Direto, Proxy do sistema, Proxy global ou Proxy personalizado (HTTP / HTTPS / SOCKS5, com usuário e senha, ou colado como URL); Proxy do sistema continua sendo o padrão. Buscar a lista de modelos também usa essa rota, e uma falha diz por quê.
  - Adicione modelos por ID; eles continuam quando a lista é buscada de novo.
  - O MiniMax H3 funciona por relays.
  - Riverflow V2.6 Pro: em Box ▸ Modelos ▸ Geração de imagens, sob OpenRouter, e no Image Studio (1K / 2K / 4K, até dez imagens de referência).
  - Gemini Omni 1.1 Flash (um modelo de vídeo no OpenRouter): o Image Studio tem uma predefinição de vídeo para ele (360p–4K, 16:9 ou 9:16, 3–10 s, primeiro e último quadro, com som).
- **O Seedream 5.0 Lite desenha no Box:** Por um relay, ele falhava no Box enquanto o Image Studio desenhava. No Image Studio, os tamanhos e a quantidade de referências do Seedream 5.0 Lite e Pro agora seguem as especificações oficiais: o Lite oferece 2K / 3K / 4K e 14 imagens de referência, o Pro 1K / 1.5K / 2K e 10 imagens de referência.
- **As edições de imagem do Box funcionam com mais relays.**

### Navegador integrado e Computer Use

- **Acompanhar o agente no navegador (novo, desativado por padrão):** Ative Acompanhar o agente no navegador em Opções de Recursos ▸ Comportamento de Código, ou clique no botão de olho na barra de ferramentas do navegador. O agente passa a trabalhar em uma aba própria marcada como "Agent", que você pode acompanhar ao vivo, e nunca mexe nas suas abas. Ler uma página não traz o navegador para a frente.
- **Páginas que você precisa ver abrem para você:** Com Navegador sem janela ativado (o padrão), um login, um captcha ou uma página concluída ficavam fora da tela, e o agente não tinha como mostrá-los a você. Agora, para uma página que você pediu para ver, uma página em que você mesmo precisa agir (login, captcha, QR code, confirmação de pagamento) ou o resultado no fim, ele abre a aba Navegador. As verificações dele continuam rodando fora da tela.
- **As verificações do Cloudflare não entram mais em loop:** O navegador integrado não fica mais preso repetindo a verificação humana do Cloudflare.
- **Computer Use (Windows):**
  - Pode capturar a janela da frente ou uma tela, ampliar parte dela, clicar com teclas modificadoras pressionadas, dar clique triplo e passar o mouse, e esperar uma janela ou um controle aparecer ou sumir. Cliques em botões, caixas de seleção e menus expansíveis são mais confiáveis.
  - Nunca digita em um campo de senha.
  - Abrir um aplicativo que já está rodando troca para a janela dele (também a partir da bandeja), ou lista as janelas quando há várias (duas contas do QQ, por exemplo).
  - As janelas são reconhecidas quando o QQ ou o WeChat está na frente.
  - Os modelos Claude usam a própria ferramenta de computador da Anthropic: Box ▸ Experimental ▸ Computer Use (Windows) ▸ Ferramenta de computador própria do Claude.
  - O novo comando Breezell: Run Computer Use Evaluation testa um modelo em nove tarefas de desktop e confere cada resultado.

### Box

- **Limpeza de dados:**
  - O espaço que ela pode liberar agora é o que os arquivos realmente ocupam no disco.
  - Uma limpeza do espaço de trabalho atual não exclui mais arquivos de que outros espaços de trabalho ainda precisam.
  - Quando a limpeza pode liberar mais do que o valor de Lembrete de limpeza (desativado, 200 MB, 500 MB por padrão, 1 GB), aparece um cartão no canto inferior esquerdo. Limpar agora executa a limpeza segura e a mostra até o fim; Agora não afasta o cartão em todas as janelas por 7 dias, a menos que se acumule o mesmo tanto de novo. Ele fica na mesma coluna que o cartão de atualização rápida, então os dois nunca se sobrepõem.
  - Novas coisas que ela pode limpar: backups de checkpoints que nada mais usa (contados em Expired checkpoints); Armazenamento de projetos excluídos, os dados deixados por espaços de trabalho cuja pasta não existe mais, o que também exclui as conversas deles, por isso nunca vem pré-selecionado, pergunta antes listando cada projeto e nunca é executado pela manutenção agendada nem pelo lembrete; e mais Space left by deleted content.
- **Banco de dados ▸ Navegador de dados redesenhado:** A página é uma superfície única, e a navegação do Box se recolhe na faixa de ícones enquanto ela está aberta.
  - O painel de navegação à esquerda pode ser redimensionado arrastando ou recolhido com Recolher navegador, e as duas coisas são lembradas. Ele lista cada conexão com seu estado; a conexão aberta pode ser desconectada, renomeada, enviada ao chat ou excluída; abaixo dela ficam as tabelas com a contagem de linhas, uma busca, ordenação, e nova tabela e Console SQL.
  - Uma visão geral do banco de dados lista cada tabela com suas linhas, colunas e chave primária, com filtro, ordenação e Agrupar pela inicial. Alguns bancos de dados de servidor mostram contagens de linhas estimadas.
  - A visão de tabela tem um filtro WHERE (Enter executa), Colunas visíveis e o total de linhas, com o número da linha e a chave fixados à esquerda.
  - Detalhes da linha fica encaixado ao lado da grade: cada campo por inteiro, JSON formatado, Anterior / Próxima, editar (ou clique duplo), Copiar como JSON e excluir. Excluir Tabela foi para a aba Estrutura, e a varredura do espaço de trabalho, para o formulário de nova conexão.
  - Botões e barras de rolagem que só apareciam ao passar o mouse sumiram.
- **Monitor de modelos ▸ Breezell:** Mostra o estado das rotas do seu plano (por exemplo "Breezell Pro/Pro+"). Cada linha mostra os últimos 90 minutos, uma barra por minuto, e 24H / 7D / 30D trocam o número de disponibilidade, com a média no título. Atualiza quando a aba abre e em Verificar de novo. Se o seu plano ainda não tem monitores, a aba avisa. As outras abas verificam a partir do seu computador, como antes.
- **Página Modelos:**
  - A barra de categorias (Breezell, contas com login, Provedores de API, Compatível com OpenAI, geração de imagens) fica fixa no topo, e só o que está abaixo dela rola.
  - Slots compatíveis com OpenAI podem ser buscados por nome, URL ou modelo ("opus 4.8" encontra `claude-opus-4-8`). O slot que o chat atual usa é marcado como Em uso e vem primeiro; os outros seguem pela última vez em que foram usados.
  - Em um Box estreito, o nome cede primeiro, depois um selo que não cabe mais sai inteiro, e Em uso encolhe até sua marca de seleção. As dicas só aparecem onde o texto é cortado.
  - O botão de fechar da lista de modelos buscados diz Fechar; um clique fora da lista ou Esc a fecha (a menos que haja modelos marcados nela).
- **Desempenho ▸ Rede e chat:** O cartão de diagnóstico e as requisições recentes mostram o apelido que você deu a um slot compatível com OpenAI em vez de nomes como "OpenAI-Compatible 9".
- **Rules & Skills & Memory:** O painel chamado Skills & Memory, cuja primeira aba é Rules, agora se chama Rules & Skills & Memory em toda parte: a aba do Box (MCP & Rules & Skills & Memory), seu cartão de entrada e o botão da barra de título.
- **Barra lateral:** O plano ao lado do nome da conta é uma palavra colorida em vez de uma pílula com moldura, e o ícone Atualizações no rodapé perde o fundo, mas mantém a cor.

### Conta e login

- **O login não cai mais sem motivo:** Algumas pessoas eram desconectadas sem nada de errado com a conta, ou nem conseguiam entrar. Agora:
  - Uma rede perdida, um site inacessível, uma página de desafio, um erro de proxy, várias janelas abertas, duas instalações do Breezell em um computador e um relógio do computador errado não desconectam mais você. Você só é desconectado quando o Breezell realmente encerra a sua sessão.
  - As janelas concordam sobre o seu login, então nenhuma janela mostra você conectado quando o login já acabou.
  - Quando o seu único caminho para a internet é um proxy definido no Box, o login também usa esse proxy.
  - Quando você digita um código de login, o Breezell distingue um código que não funcionou, tentativas demais a partir desta rede e o Breezell estar inacessível.
  - Quando você é desconectado, ele diz por quê: "A sessão neste dispositivo foi encerrada" ou "Sua sessão terminou".
- **Os modelos Breezell não continuam falhando depois que o login expira:** Toda mensagem falhava depois que o login expirava, até você entrar de novo; agora o Breezell continua sozinho.
- **Um sexto dispositivo é apenas recusado:** Um sexto dispositivo bloqueava a conta inteira por 24 horas e desconectava os outros cinco. Agora só o dispositivo novo é recusado: ele fica na página de login e diz por quê, e os outros cinco continuam. Um dispositivo que acorda da suspensão com todas as vagas ocupadas continua conectado, diz que está esperando e continua sozinho quando uma vaga se libera. A página da conta explica isso. Um editor fechado também não segura mais uma vaga de dispositivo por horas.
- **Login guardado com criptografia:** Seu login é armazenado criptografado no seu computador.
- **Parar é cobrado pelo que foi produzido:** Nos modelos próprios da Breezell, Parar ou uma requisição interrompida é cobrado só pelo que foi produzido, não pela resposta inteira.

### Desenvolvimento remoto

- **Remote-SSH:**
  - Correção de segurança: o encaminhamento de portas escuta só neste computador, então outros computadores da rede local não conseguem alcançá-lo.
  - Connect to Host lista os hosts da sua configuração SSH e aceita `user@host:port`.
  - cmd, PowerShell e Git Bash são diferenciados em hosts Windows.
  - ProxyJump e chaves PEM com senha funcionam; os problemas do script de instalação no macOS e em sistemas Linux mínimos foram corrigidos.
  - Um espaço de trabalho sem pastas não mostra mais um erro.
- **Remote-WSL:** Correções no script de instalação, suporte a Alpine e o motivo exibido quando o script falha; um espaço de trabalho sem pastas não mostra mais um erro.
- **Plugins em janelas remotas:** Instalados mostra uma linha por plugin, e uma atualização não deixa mais a versão antiga rodando do outro lado.

### Desempenho

- **Rolagem mais fluida em chats longos:** Chats com milhares de mensagens rolam sem engasgos.
- **O Box descansa enquanto está fechado:** Um Box fechado não usa mais recursos em segundo plano.
- **A recuperação de memórias usa menos memória:** A recuperação de memórias usa cerca de 40% menos memória.
- **Salvar chats enormes usa menos memória:** Salvar um chat antigo muito grande usa bem menos memória.

### Interface

- **Nova marca na página de chat vazia:** As páginas vazias moderna e clássica mostram um RSI grande com BREEZELL atravessando o meio. A marca não se move.
- **Um tamanho só para a barra de ações do turno:** Request ID, a duração, Revisar, Git e a contagem de ferramentas à direita agora têm o tamanho dos botões de copiar e de ramificar à esquerda.
- **Frases Rápidas redesenhadas:** O popover tem um título, um botão de adicionar e Gerenciar; cada uma das suas Favoritas é uma linha com o ícone do tipo, o nome e uma prévia de uma linha (comandos de terminal em fonte monoespaçada). A caixa de diálogo de gerenciamento ganhou novo estilo e funciona como antes; o formulário salva com Enter no nome ou Ctrl/Cmd+Enter no conteúdo.
- **Auto na interface moderna:** O interruptor de rota do Auto é desenhado corretamente. O menu de modelos do Auto não fica mais coberto pela barra lateral do histórico de chat ao lado, e não passa mais da borda direita da janela.
- **Linhas excluídas quebram em diffs inline:** Com a quebra de linha ativada (Alt+Z), uma linha excluída longa na área vermelha de uma edição continuava em uma linha só, cortada na borda. Agora ela quebra como as outras linhas do editor.
- **Outros:**
  - O cartão da ferramenta de exclusão risca o nome do arquivo excluído; o cabeçalho de arquivo de um bloco de código tem nome e ícone em tamanhos combinando.
  - O texto de espera cintilante não mostra mais imagem dupla nos cartões de análise.
  - A dica de modelo nas linhas de membros do cartão de aprovação do Teams usa a dica própria do Breezell em vez da branca do sistema.

### Instalação e atualizações

- **Atualizações do Windows mais confiáveis:** Um download com falha mostra um erro na hora, e um instalador antigo não é mais instalado por engano.
- **Requisitos do sistema:** A partir desta versão, é necessário macOS 13 ou posterior, e as compilações são somente de 64 bits. Não há mais editor para Linux ARM32 (armhf), e a página de download não recomenda mais um pacote x64 para computadores ARM32; conectar a um host ARM32 por SSH continua funcionando.
- **Pacotes Linux:** As dependências dos pacotes deb e rpm foram atualizadas para a nova versão.
- **Electron 45.2.2:** O Chromium integrado foi atualizado para a versão 156, e as dependências foram atualizadas, incluindo correções de segurança.

## 1.4.4 · 2026-10-27

### Destaques

- **Cross-Check:** Uma segunda olhada independente antes de o agente dizer que terminou (desativado por padrão).
- **Turnos concluídos se recolhem:** Um turno de chat concluído se recolhe em uma linha "Worked for 2m 10s", com a resposta logo abaixo.
- **Conversas longas mantêm o rumo:** Elas mantêm a direção depois de o contexto ser recolhido, e recolher custa menos.
- **Recuperação de memórias por contexto:** Funciona em qualquer idioma, e a IA pode pesquisar suas memórias passo a passo.
- **Geração de imagens em um só lugar:** Configurada uma vez em Box ▸ Modelos ▸ Geração de imagens e usada em toda parte; o Image Studio foi reconstruído.
- **Recuperação de rede:** As requisições se recuperam sozinhas quando uma VPN cai ou volta, e modelos lentos não expiram mais em cerca de dois minutos.
- **As atualizações rápidas ficam:** Elas não desaparecem mais sozinhas após o uso normal.

### Chat

- **Turnos concluídos se recolhem:** Quando um turno termina, tudo o que o agente fez no caminho (pensamentos, buscas, cartões de ferramentas e edições, o texto entre eles) se recolhe em uma linha que diz quanto tempo trabalhou e o que fez, por exemplo "Worked for 2m 10s · 12 files, 3 searches, 2 edits". Clique para abrir o turno como estava. A resposta final fica fora do recolhimento, assim como erros e imagens produzidas pelo turno. Um turno que você parou, um turno que terminou com erro e uma resposta simples não se recolhem. Os turnos do seu histórico se recolhem do mesmo jeito.
- **Cross-Check (novo, desativado por padrão):** Ative em Opções de recursos ▸ Cross-Check ("Melhoria automática do modelo"). Antes da resposta final do agente em uma mudança maior (dois ou mais arquivos, 30 ou mais linhas em um arquivo, ou um plano aprovado), uma chamada separada ao modelo sem ferramentas confere o trabalho com o seu pedido: os diffs, novos erros de compilação, os comandos e seus códigos de saída. Ela escreve uma lista de aceitação e marca cada item como aprovado, reprovado ou desconhecido. Só o que ela considera faltando volta ao agente, que confere cada ponto no código, corrige o que realmente falta e responde uma vez.
  - O resultado é um cartão abaixo do turno. Ele abre na lista de verificação, com Verificar de novo e Preencher as lacunas.
  - Pular na linha de espera segue sem isso. Parar ou uma nova mensagem depois da resposta apenas encerra a verificação.
  - Usa o modelo do chat, a menos que você escolha um dedicado em Box ▸ Cross-Check. Arquivos que podem conter segredos (`.env`, chaves, credenciais) são nomeados, mas o conteúdo nunca é enviado.
  - Uma verificação lenta não é mais cortada aos 90 segundos: ela é acompanhada e só falha quando se confirma que a API caiu.
- **Editar e reenviar uma mensagem não traz mais de volta mudanças que você já resolveu:** antes, reenviar restaurava todos os arquivos desde o checkpoint anterior. Depois de Manter tudo, Aceitar/Rejeitar voltava para mudanças que você já tinha aceitado. Um trecho aceito voltava a ficar pendente. Mudanças rejeitadas voltavam. Agora um reenvio só restaura os arquivos que a IA editou depois daquela mensagem. O que você fez desde então permanece, incluindo o que você digitou em arquivos que a IA não tocou depois.
- **Manter tudo e Aceitar tudo limpam de fato:** Manter tudo agora também aceita mudanças pendentes em todos os arquivos que a conversa editou. O Aceitar tudo do Code Review confirma arquivos cujas etapas estavam todas decididas. Uma etapa marcada como aceita não deixa mais botões Aceitar/Rejeitar no editor.
- **Conversas longas mantêm o rumo após o recolhimento (compactação de contexto):**
  - Um recolhimento não deixa mais a IA trabalhando em uma tarefa antiga: o resumo registra como cada pedido anterior terminou, e seu pedido mais recente é reafirmado logo depois.
  - Suas mensagens anteriores vão junto do resumo, palavra por palavra.
  - O resumo é escrito em seções fixas: Objetivo, sua intenção nas suas palavras, Decisões, Notas técnicas, Estado, Próximo.
  - Quando possível, o resumo é escrito sobre a requisição que o agente acabou de enviar, que o provedor ainda tem em cache. É cobrado majoritariamente como leituras de cache e volta mais rápido.
  - No máximo 15.000 tokens de conversa recente são mantidos palavra por palavra ao lado do resumo (antes era 20% da janela, até cerca de 192k em modelos de 1M), então um recolhimento libera muito mais espaço.
  - Um único turno que cresce além da janela (centenas de resultados de ferramentas) agora pode ser recolhido no meio, em vez de ser enviado acima do limite e falhar como erro "upstream".
- **Análises em segundo plano: parar ou reexecutar uma por vez:**
  - Parar em uma análise (no cartão ou na página de relatório) para apenas aquela. A rodada continua com o que já havia encontrado.
  - Repetir reexecuta uma análise com falha, parada ou interrompida sob o mesmo cartão.
  - O líder agora recebe cada rodada uma vez, com como cada análise terminou (concluída, falhou com seu erro, ou parada).
  - Análises cortadas por um reinício voltam como Interrompidas, e a próxima mensagem é informada do que elas encontraram.
  - A página de relatório acompanha a saída nova até você rolar para cima (Ir para o mais recente), mostra uma linha de estado (etapas, duração, tokens, modelo) e tem Copiar relatório.
  - Subagentes não param mais a rodada fazendo uma pergunta.
- **Teams trabalha em rodadas:** o acompanhamento do líder inicia uma nova rodada com suas próprias tarefas, então um relatório da rodada anterior não é mais tomado pelo da nova. O Parar do líder agora para os colegas sem reverter os arquivos deles nem dissolver o time. Parar na página de um colega o marca como parado e avisa o líder. A próxima mensagem o desperta.
- **DarkSelene atravessa problemas de API e retoma de onde parou:**
  - Cada chamada de análise é reenviada após conexão caída, tempo esgotado, 408/429/5xx ou resposta vazia, por cerca de dois minutos. A página e o cartão do chat mostram a reconexão.
  - Uma sessão parada mostra o motivo em vermelho no cartão do chat, com Continuar análise (mantém as etapas concluídas) e Analisar de novo.
  - Se o turno de execução termina com erro, ele pausa mantendo as revisões: Continuar execução (ou Tentar de novo) retoma, e Encerrar e resumir escreve o que foi feito.
  - Chamadas lentas não são mais cortadas aos 3 ou 15 minutos para reenvio: uma chamada silenciosa é acompanhada e só falha quando se confirma que a API caiu.
- **Modo Entanglement:** agora o modelo decide o que prova uma correção (diagnósticos, um teste ou sua confirmação), em vez de listas de palavras adivinharem a partir da sua mensagem. Dizer "continua quebrado" não desfaz mais o último cambio em silêncio; o modelo decide se mantém, ajusta ou desfaz. Explicações e confirmações não são mais pedidas de novo para um registro causal, e entrar no Entanglement não força mais um rastro causal como primeiro passo.
- **Pequenas correções do chat:**
  - Uma resposta concluída não pula mais para cima quando sua barra de copiar/repetir aparece.
  - O cabeçalho do cartão de edição perde a contagem extra de "N changes"; o nome do arquivo e +X/−Y permanecem.
  - Quando o agente continua após uma resposta (um Cross-Check, uma recuperação, a próxima subtarefa roteada), a linha "Decidindo o próximo passo" aparece em vez de um vazio.
  - Uma chamada de ferramenta que o provedor aborta no meio (visto com `gpt-6-astra` via relays: "Tool arguments stopped making progress…") agora é encerrada como falha e reescrita, em vez de terminar o turno como erro de rede.

### Histórico de chat e compositor

- **Painel de histórico de chat redesenhado:** botão Novo Agent, busca com alternador de seleção, abas Agents / Teams / Favorites, grupos por data com cabeçalhos fixos e linhas de duas linhas (título e hora, depois o primeiro prompt e a contagem de turnos, ou os membros do time). Um chat em streaming não faz mais a lista redesenhar a cada quadro.
- **A barra lateral do histórico pode ser redimensionada:** arraste entre 200 e 600 px (padrão 260; antes era fixa em 220, o que cortava "New Agent"). Em larguras estreitas os botões se reorganizam em vez de serem truncados.
- **As etiquetas do compositor ficaram mais discretas:** arquivos, skills, terminal, citações, problemas e o resto compartilham um chip neutro, com a cor de cada tipo apenas no ícone. Os chips de skills aparecem como `/nome`, igual ao menu de barra. As miniaturas de anexos ganham moldura neutra, selo redondo de remover e prévia ao passar o mouse.
- **Skills de outros agentes:** skills instaladas por `npx skills` e outros agentes agora são encontradas em `.agents/skills` e `.claude/skills` (em cada pasta do espaço de trabalho e na sua pasta pessoal) e em `~/.config/agents/skills`. As próprias do Breezell em `.breezell/skills` ainda vencem em caso de nome repetido. O painel de Regras as lista com a pasta de origem. O ponto de Skills na bandeja agora aparece logo após reiniciar.
- **Seletor de modo:** novos ícones de Agent e Entanglement, sem gradiente nos rótulos e um cartão de troca de modo neutro.

### Ferramentas do Agent

- **`run_script` informa o que realmente fez:**
  - Depois que um script edita arquivos, ele lista os erros que essas edições introduziram (mensagem `path:line`), mesmo após falha ou tempo esgotado. Antes retornava um "0 errors" sem sentido.
  - Também lista os outros arquivos que uma edição alcança.
  - Um script que nunca edita roda em somente leitura sem pedir aprovação.
  - Até 1.000 chamadas via ponte, e chamadas acima do limite são informadas em vez de silenciadas.
  - Texto exato pode ser passado como dados em vez de JavaScript escapado, e `edit_file` aceita `dry_run`.
  - Edições no mesmo arquivo rodam em ordem.
  - O cartão diz por que uma execução falhou (rótulo, linha, mensagem) e mostra "N failed" para chamadas que lançaram exceção.
- **Navegação de código que encontra as coisas:**
  - As linhas de `grep_search` são agrupadas sob a função, método ou classe em que estão.
  - Após uma edição, o recibo lista "Outros arquivos que esta mudança alcança": chamadores de uma declaração alterada, removida ou renomeada, com erros de TypeScript.
  - `find_symbol` agora indexa 4.000 símbolos por arquivo (antes 500) e arquivos de até 2M caracteres, espera um pouco por um índice frio, entende nomes de kind de forma flexível e encontra abreviações como "calcTot".
  - As referências de `lsp` vêm agrupadas por arquivo, e `call_hierarchy` aceita profundidade 1–3.
- **Correções de terminal e busca:**
  - Linhas de saída mais longas que a largura do terminal do agente não voltam mais quebradas, com a linha seguinte colada.
  - `grep_search` funciona em arquivos CRLF e com globs de pasta em caminhos absolutos (por exemplo `docs/**`).
  - No PowerShell, as reescritas de `&&` / `||` e `exit` não alteram mais o texto dentro de strings: `git commit -m "Stop on Ctrl+C; exit cleanly"` é confirmado como foi escrito.
  - No Linux e no macOS, caminhos `/mnt/d/…` não são mais confundidos com a unidade D:.
- **A saída de MCP não incha mais o contexto:** um resultado de MCP com mais de 20.000 caracteres é salvo em um arquivo com prévia, como saídas longas de terminal. Imagens de MCP são salvas como arquivos, e só as três mais recentes do turno atual são enviadas ao modelo. Antes, toda imagem de MCP de uma thread era reenviada a cada requisição seguinte.

### Memória

- **Recuperação por contexto, em qualquer idioma:** as memórias agora são escolhidas por um pequeno modelo local que lê seu pedido, a conversa anterior e o arquivo aberto. Palavras-chave e listas fixas de palavras foram removidas. Funciona em qualquer idioma, incluindo tailandês, hindi, coreano e texto latino com acentos, e acompanha uma conversa: um acompanhamento curto que não nomeia nada ainda encontra a memória de que a conversa trata. Memórias antigas e adormecidas têm chance justa, e uma memória adormecida desperta quando um turno claramente precisa dela. Em um conjunto de testes com o qual nunca foi treinado (10 idiomas), turnos que precisavam de uma memória a obtiveram em 62% das vezes, contra 41%.
- **A IA pode consultar memórias passo a passo:** `memories_recall` agora lista um índice (tipo, prioridade, estado, data, como combinou), abre registros completos com o que os liga e permite à IA restringir um resultado: por texto exato, data, tipo, prioridade ou outra formulação da consulta. Não precisa mais de um plano Super Memory, e memórias antigas não são mais rebaixadas pela idade na busca. O cartão do chat mostra todo registro aberto.
- **Estado de memória mais claro:** o chat mostra quando a recuperação está rodando, quando um turno não usou memórias e quando as memórias relevantes já estão antes nesta conversa. A recuperação não trava mais a janela com bibliotecas grandes. Uma memória que outra posterior mostra estar errada é mantida, marcada como não mais válida com um link para o que a substituiu, e nunca é entregue. Nomes de ferramentas não aparecem mais no que você vê de uma memória.
- **Telemetria na nuvem:** se a telemetria na nuvem estiver ativa, os números em que a recuperação decide também são enviados: sem texto, e memórias apenas como hashes com sal. O texto de consentimento diz isso em todos os idiomas, então você será solicitado a concordar de novo.

### Modelos e provedores

- **Novos modelos:**
  - GPT-6.1 Terra (OpenAI, Azure Foundry, login do Codex, OpenRouter e Breezell): o nível GPT-6 rápido e mais barato, com janela de 1,05M. O pensamento pode ser desativado.
  - Kimi K3.1 Pro e K3.1 Pro Highspeed (Moonshot, AIHubMix, Kimi Code, OpenRouter, OpenCode Go e Breezell), com preços próprios.
  - AMD Radeon Cloud: Gemma-4-31B-IT, MiniCPM-V-4.7-35B-A3B e MiniCPM-V-4.7-1B. Qwen3.8-27B ganha janela de 262K. MiMo-V2.6-Flash perde a entrada de áudio e o interruptor de pensamento que seu endpoint não aceita mais.
- **Correções:**
  - DeepSeek V3.1 / V3.2 e o Qwen3-235B-A22B original em Baseten, DeepInfra, Together AI, Fireworks, OpenRouter e Hugging Face mostravam um controle de esforço Low→Max inventado. Agora têm o interruptor de pensamento ligado/desligado que seus hosts suportam.
  - O otimizador de prompts funciona com o GPT-6.1 Sol (ele pedia pensamento desligado, o que a OpenAI rejeita).
  - Os planos de login do Codex usam os nomes oficiais (Pro 100 / 200 / 500, Business, Business Premium, Enterprise, Edu…) em vez de ids crus como SELF_SERVE_BUSINESS_PROLITE. GPT-5.5, GPT-5.4 e GPT-5.4-mini, que o ChatGPT retirou, saíram da lista do Codex.
  - Ativar Fast em um modelo que perdeu o Fast não faz mais toda mensagem falhar: ele é servido no nível padrão.
  - Modelos Breezell mostram Ultrafast quando o serviço oferece, com seu preço.
  - A dica de preço mostra o preço de contexto longo de cada modelo Breezell e todos os dígitos ($26.25, não $26.3).
  - Logins de conta se identificam com as versões atuais do cliente (Antigravity 2.26.0, Kimi Code CLI 2.3.1, DeepSeek Harness 0.2.1-rc.3, Grok Build 1.0.67, Copilot Chat 0.71.0).

### Imagens

- **Um só lugar para modelos de imagem: Box ▸ Modelos ▸ Geração de imagens:** os modelos de imagem dos provedores que você configurou em Modelos aparecem ali, um cartão por provedor, com um modelo padrão e seus próprios parâmetros. Adicione mais a partir do catálogo de cada provedor. O `generate_image` do chat, o modo imagem do compositor e o Image Studio desenham todos com esta lista.
- **Cartões de imagem melhores no chat:** o cartão de `generate_image` mostra com qual modelo vai desenhar, e você pode trocar ali. As imagens abrem em um visualizador (zoom, baixar, copiar, abrir em uma aba do editor). Só se oferece geração de imagens à IA quando um modelo de imagem realmente consegue desenhar, então não há mais cartões que terminam em "Try again later".
- **Editar vários lugares de uma vez:** "Editar isto" em uma imagem abre "Marcar regiões para editar": marque até seis lugares, cada um numerado na sua cor, com suas próprias instruções e um alvo opcional. A caixa de diálogo agora mostra a imagem à esquerda e os lugares à direita. O mesmo funciona no Image Studio.
- **Image Studio reconstruído:** a tela de nós foi substituída por um compositor e páginas: Início (compositor e trabalho recente), uma página de criação com progresso, Parar e os resultados, a biblioteca, um visualizador e configurações. Usa as cores do seu tema, as dicas seguem o editor, todos os modelos de imagem do Box e de perfis de API são oferecidos com os parâmetros que aceitam, e todo resultado fica na galeria.
- **Modelos de imagem da Breezell:** os modelos de imagem próprios da Breezell aparecem como uma única entrada, Breezell. Um modelo de chat da Breezell sempre desenha com eles.

### Rede e confiabilidade

- **De volta aos trilhos após uma mudança de VPN:** quando um cliente VPN ou proxy caía e voltava, as requisições podiam continuar esperando em uma conexão morta por minutos. Agora uma requisição que falha faz a seguinte abrir uma conexão nova e reler o proxy do sistema.
- **Respostas lentas não falham mais em cerca de dois minutos:** nos modelos da Breezell, um modelo que pensa minutos antes da primeira palavra, ou uma imagem que leva mais de dois minutos, falhava com erro 524. Agora a conexão fica aberta, e quanto esperar é decisão do editor.
- **Tempo limite de primeiro byte configurável, e que aprende:** Box ▸ Rede e chat ▸ Tempo limite do primeiro byte: 40 (padrão), 60, 90, 120 ou 180 segundos, ou 20–240. Dentro desse limite, a espera se adapta aos primeiros bytes recentes de cada modelo, então uma requisição travada é repetida mais cedo (verificada a cada 2 s em vez de 10). A lista de saúde da rede mostra por que cada requisição foi repetida (por exemplo "retry #1 after no first byte") e sua espera de primeiro byte.
- **HTTP/2 para requisições do chat:** as requisições do chat agora usam HTTP/2 por padrão, direto e por proxies HTTP, HTTPS e SOCKS. Volte para HTTP/1.1 em Box ▸ Rede e chat. Um servidor que fecha uma conexão HTTP/2 antes de responder recebe a requisição de novo.
- **Regras de repetição em um só lugar:** todos os provedores seguem as mesmas regras. Nunca depois do seu Parar, de uma cota esgotada, de uma requisição rejeitada ou de texto que você já vê. Um stream cortado com "terminated" é repetido como conexão caída. Um "451" no texto de um erro não é mais tomado por bloqueio regional.

### Atualizações

- **As atualizações rápidas não desaparecem mais:** clicar no ícone de novo, abrir um arquivo com o Breezell ou um link de login enquanto o Breezell estava em execução contava como inicialização falha. Duas dessas faziam o Breezell descartar uma atualização rápida que funcionava e voltar de vez para a versão instalada. Isso não conta mais; só falhas reais contam.
- **Atualizações no Box:** o Box tem uma entrada Atualizações no pé da barra lateral, mostrando a versão em execução. Ela acende quando uma atualização rápida é oferecida ou está pronta.
  - Uma nova atualização rápida aparece em um cartão no canto inferior esquerdo. Atualizar agora baixa e instala, e reinicia após uma contagem de 10 segundos (Cancelar, Reiniciar agora). A contagem espera enquanto houver uma conversa rodando em qualquer janela.
  - Reparar esquece inicializações falhas, baixa de novo o pacote mais recente e reinicia nele.
  - Importar pacote instala um arquivo de pacote que você já tem, se o SHA-256 bater com o publicado.
  - Se uma atualização rápida não inicia, a próxima janela avisa uma vez e oferece Reparar e reiniciar.
  - Downloads retomam após uma conexão caída, e instalações esperam uma varredura antivírus liberar a pasta.

### Interface

- **Box redesenhado:** uma barra lateral ramificada. Cartões de conta e troca de espaço (plano, dias restantes, saldo). Uma nova página Modelos: barra de abas, troca de categoria, cartões de provedor menores, linhas de modelo de uma linha com capacidades só em ícones e ações de linha em um menu. Cartões de estatística e medidores menores, e barras de ferramentas mais organizadas quando a configuração de modelos está aberta.
- **Box ▸ Uso ▸ Uso do Breezell:** veja quanto os modelos próprios da Breezell custam, requisição por requisição, com filtros, totais e detalhamento de preço por requisição.
- **Abas do editor:** as cores do Git continuam legíveis nas abas (fundos neutros em vez do tom de destaque). A aba ativa do grupo em foco ganha uma linha curta de destaque, e o verde de "adicionado" do Breezell Dark é mais brilhante.
- **Ícones:** os codicons foram atualizados (101 ícones novos). 24 existentes, como fechar, sincronizar e lâmpada, foram levemente redesenhados.

### Por baixo do capô

- Electron 43.8.4.
- As correções de vazamento de memória do VS Code upstream desde 1.135 foram portadas: editores, terminais, árvores, notebooks e objetos de extensão fechados não retêm mais memória.
- O aplicativo agora é empacotado com esbuild, como o VS Code upstream 1.144 faz.
- Prévia nativa opcional do TypeScript 7: a configuração `js/ts.experimental.useTsgo` e seus comandos voltaram.
- Pacotes do AI SDK e dos provedores atualizados para as últimas versões de correção.
- Os prompts integrados são entregues pelos servidores da Breezell. A página de privacidade agora declara exatamente o que chega aos servidores da Breezell.

## 1.4.37 · Hot Update · 2026-10-21

### Chat

- **Novo modo DarkSelene:** escolha DarkSelene ("Desmonta sua pergunta antes de construir qualquer coisa") no menu de modos abaixo da caixa de entrada. Antes de mudar qualquer coisa, ele pensa do início ao fim sobre uma pergunta difícil ou fácil de interpretar errado. Usa uma quantidade muito grande de tokens, então use com cuidado.
  - Etapa um · entender antes de construir: desmonta a pergunta, investiga o código, questiona, verifica e deriva possibilidades. Antes de investigar, escreve uma Previsão: como a resposta ou a mudança concluída deve ficar, e o que provaria que está errada. A investigação confere apenas esses pontos. Quando o código confirma a previsão de imediato, Questionar e Verificar são pulados.
  - Resolver com evidências: toda pergunta que o código ou o seu pedido possam responder é respondida pelo próprio DarkSelene. Só o que apenas você pode decidir é perguntado em Sua opinião. Responda uma a uma, ou pressione Ir com as recomendações.
  - Etapa dois · executar e revisar: a tarefa que ele preparou é enviada como sua mensagem e executada pelo Agent. Cada leitura inesperada e cada edição do Agent são conferidas contra as evidências por revisores independentes (Revisões de leitura, Revisões de código), e as constatações voltam ao Agent antes de ele continuar.
  - O resumo final do DarkSelene mantém apenas o que as revisões e conferências realmente confirmaram.
- **A IA agora sabe quando um comando em segundo plano termina:** um comando que passava da espera e ia para segundo plano ficava sem relato até você enviar outra mensagem. Agora:
  - o cartão do terminal é atualizado com o resultado assim que o comando termina.
  - enquanto a IA ainda responde, o próximo passo dela recebe o resultado e o trata no mesmo turno: corrige uma falha ou continua o trabalho que esperava por ele.
  - quando a IA já terminou de responder, um novo turno começa sozinho cerca de 1,5 segundo depois de o comando terminar e relata o resultado em uma ou duas frases. Vários comandos que terminam quase juntos iniciam apenas um turno.
  - nenhum turno começa para um comando que você mesmo parou (o ponto de parada ou Ctrl+C), enquanto a IA espera sua aprovação ou resposta, ou logo depois de você pressionar Parar.
- **Editar uma mensagem enviada e enviá-la de novo agora retira a original:** corrigir um erro de digitação só substituía o texto. Os arquivos que a IA tinha alterado por causa do erro e as memórias tiradas daquele turno permaneciam, então a IA muitas vezes continuava na direção errada. Agora, ao editar e reenviar, primeiro se retira a mensagem original e tudo depois dela:
  - os arquivos que a IA alterou desde então voltam ao que eram; os que ela criou são excluídos.
  - as memórias tiradas daquela parte do chat, o registro causal e os esclarecimentos do Entanglement, o arquivo de plano e as notas de trabalho voltam todos ao estado anterior à mensagem.
  - a IA só sabe que você retirou uma mensagem, nunca o que ela dizia.
  - normalmente a mensagem editada é enviada na hora. A confirmação "Retirar e reenviar?" aparece só nestes casos:
    - você também editou arquivos à mão depois da mensagem. Escolha Manter meus arquivos editados para mantê-los, ou Reverter tudo e reenviar.
    - a IA executou comandos cujos efeitos não podem ser desfeitos automaticamente, como git commit ou npm install. Os comandos são listados.
    - o chat não tem checkpoint para voltar. Reenviar de qualquer forma retira apenas a conversa.
  - um anexo que não pode ser enviado (por exemplo um PDF que o modelo selecionado não aceita) é detectado antes de qualquer coisa ser retirada, então uma mensagem nunca é retirada e depois falha no envio.
- **Reverter até este ponto mantém o que você editou antes de enviar:** os arquivos voltavam ao estado do fim do turno anterior, então as edições desse turno e o envio desta mensagem também se perdiam. Agora cada arquivo volta ao estado imediatamente anterior ao toque da IA. Se você enviar uma mensagem após reverter, a IA também é avisada de que o chat foi retrocedido.
- **O título temporário de um chat novo não inclui mais a segunda linha:** até o modelo nomear o chat, o título temporário usa apenas a primeira linha da sua primeira mensagem.

### Modelos

- **DeepSeek V4 Flash lê imagens diretamente:** o `deepseek-v4-flash` oficial e os snapshots `-0731` em relays eram tratados como somente texto, então as imagens passavam pelo proxy de visão (e não podiam ser enviadas de jeito nenhum sem um). Agora as imagens vão direto ao modelo. Um nome `deepseek-v4` sem "Flash" continua tratado como somente texto.
- **Grok 4 com o pensamento ativado não falha mais:** `grok-4`, `grok-4-0709` e `grok-4-latest` mostravam um ajuste de raciocínio de Low a Max e o enviavam com a requisição, que a xAI rejeita. O Grok 4 sempre raciocina, então o ajuste não aparece mais e o parâmetro não é mais enviado.
- **Sem opção de pensamento para Gemini 2.0 Flash:** Gemini 2.0 Flash e Flash-Lite não conseguem pensar, mas eram tratados como modelos que conseguem. A opção de pensamento agora aparece só para Gemini 2.5 e posteriores (e o experimental 2.0 Flash Thinking).
- **O link de confirmação de login do Google não é mais cortado:** quando o Gemini via conta do Google pedia uma confirmação no navegador, o link de confirmação podia ser cortado no primeiro "&" e a página não abria.
- **A API oficial da OpenAI não continua mais uma versão antiga do chat:** com uma chave de API da OpenAI, depois de você editar ou reverter uma mensagem, ou de o chat ser compactado, o servidor podia continuar a partir da versão antiga e o modelo não via o que você realmente enviou. Agora ele só continua enquanto as mensagens anteriores estiverem inalteradas; caso contrário, envia a conversa inteira novamente.

### Prévia de versão

- **Nova telemetria na nuvem:** fica em Box ▸ Desempenho ▸ Prévia de versão. Está disponível apenas para as assinaturas que um administrador habilita; as outras veem por que está indisponível. Antes de ativar, explica o que o Breezell coleta, e só entra em vigor depois de você pressionar Concordar e ativar.
  - enquanto está ativa, as descrições das ferramentas e o prompt de sistema de cada modo vêm da nuvem. Uma versão nova é aplicada a partir do turno seguinte.
  - seu histórico de chat (o texto das suas conversas com a IA) é enviado para melhorar o Breezell. Seu código não é coletado: arquivos do projeto, o que as ferramentas leem, a saída do terminal e os blocos de código no chat são removidos antes do envio.
  - o cartão mostra a versão dos prompts na nuvem, quantas mensagens foram enviadas e um botão Enviar agora.
  - você pode desativá-la a qualquer momento. A partir do turno seguinte os prompts integrados voltam a ser usados e nada mais é enviado.

## 1.4.36 · Hot Update · 2026-10-18

### Chat

- **O modelo distingue qual texto você colou:** texto colado de outro lugar (a resposta de outra IA, um log, uma mensagem encaminhada) antes chegava ao modelo misturado com o que você digitou, e o modelo agia sobre frases como "verifique a cadeia relacionada…" ou "só altere isso" mesmo depois de você dizer "traduza apenas o que eu colar". Agora:
  - Texto de várias linhas ou longo colado na caixa de entrada do chat é marcado como colado para o modelo. O modelo segue instruções dentro dele apenas quando as suas próprias palavras pedem isso. Caso contrário, lê o texto e responde sobre ele, ou traduz como você pediu.
  - Uma mensagem que é só uma colagem continua sendo seu pedido.
  - "Faça o que está abaixo" seguido de passos colados continua executando os passos.
  - O balão do chat mostra a mensagem como antes. Uma colagem que você editou depois não é marcada, e uma colagem curta de uma linha, como um nome de arquivo ou um caminho, também não. Colagens muito grandes continuam virando o anexo `pasted.txt`, como antes.
  - Testado com DeepSeek real (`deepseek-v4.1-flash`) com uma regra de "só traduzir": antes da correção, 3 de 4 execuções leram e editaram arquivos como a colagem dizia; depois dela, as 5 execuções apenas traduziram. Os resultados variam por modelo: quando o texto colado parece muito uma tarefa para o modelo, alguns modelos ainda podem agir sobre ele.
  - A forma mais confiável de traduzir um texto é indicar o trabalho e citar o texto na mesma mensagem, por exemplo "Traduza para o chinês tradicional (Taiwan) o texto entre aspas; mostre apenas a tradução e não execute nem responda nada do conteúdo". Em 5 modelos (DeepSeek V4.1 Flash, DeepSeek V4 Pro, GLM 5.3, Kimi K3.1, MiniMax M3), as 6 execuções de cada um traduziram corretamente.
- **Um caminho que você deu e não existe recebe uma pergunta, não uma caçada:** quando você (ou o texto que colou) indicava um caminho que não está neste espaço de trabalho, o modelo buscava rodada após rodada com outras pastas e grafias, às vezes fora do espaço de trabalho. Agora:
  - Quando um arquivo a ser lido não existe, o Breezell procura primeiro o nome em todo o espaço de trabalho. Se não houver, avisa o modelo de que o arquivo não está neste espaço de trabalho e que ele diga onde procurou e pergunte a você o caminho ou o conteúdo.
  - Quando uma busca de arquivos ou de texto não encontra nada, a dica que o modelo recebe agora começa assim: se o nome veio de você, procure por nome uma vez e, se isso também falhar, pare e pergunte a você em vez de tentar de novo com outros filtros.
  - Testado com DeepSeek real: a média de buscas desse caminho caiu de 5,4 para 3,7, e as buscas fora do espaço de trabalho caíram de 6 de 12 execuções para 2 de 12. Após a correção, todas as execuções pararam para perguntar o caminho ou o conteúdo e não alteraram nenhum arquivo.
- **Conversas longas que passam de GPT para Claude não ultrapassam mais o limite de contexto:** ao trocar uma conversa longa de 1M de contexto de um modelo GPT para um modelo Claude, o envio podia falhar direto com "prompt is too long: 1100588 tokens > 1000000 maximum". Para o mesmo conteúdo, o Claude conta de 50% a 70% mais tokens que o GPT, mas após a troca o Breezell continuava usando o consumo informado pelo GPT para decidir se compactava, e a requisição ia sem compactação. Agora:
  - ao trocar para um modelo que conta de outra forma, o consumo é recalculado com o novo modelo e o uso de contexto da caixa de entrada é atualizado junto; quando está quase cheio, o Breezell compacta automaticamente antes de enviar. Trocar dentro da mesma família (GPT por GPT, ou Claude oficial pelo Claude de um relay) continua reaproveitando o consumo exato.
  - modelos Claude acessados por relays compatíveis com OpenAI, OpenRouter e semelhantes agora contam os tokens do jeito do Claude, em vez de ficarem de 10% a 20% abaixo.
  - quando um modelo informa que o limite de contexto foi ultrapassado, a compactação automática sempre dobra primeiro o conteúdo mais antigo e depois tenta de novo; antes, uma conversa longa já compactada podia ser reenviada como estava, sem dobrar nada, e falhar de novo.
- **Depois de parar ou de enviar uma mensagem no meio da resposta, o modelo sabe que a resposta anterior ficou incompleta:** antes, uma resposta interrompida passava despercebida ao modelo, que podia tratar trabalho pela metade como ainda em andamento, ou uma frase acrescentada como a tarefa inteira. Agora:
  - se você envia uma mensagem depois de pressionar o botão de parar da caixa de entrada (o ícone quadrado) ou Esc, o modelo sabe que você parou de propósito. A menos que peça para continuar, ou acrescente ou corrija aquele trabalho, ele não segue adiante nem toca no assunto.
  - se você pressiona "Enviar agora" na fila enquanto uma resposta ainda roda, e a nova mensagem acrescenta ou corrige o trabalho recém-feito (por exemplo "e o telefone deve ser somente leitura" ou "continue"), o modelo conclui aquele trabalho com a mudança incluída; se for outra coisa, faz apenas o novo e menciona em no máximo uma frase que a resposta anterior ficou incompleta.
  - um pedido novo que apenas menciona o mesmo arquivo ou página não é tomado como sinal para continuar o trabalho antigo.
### Memória

- **Os arquivos de memória não aparecem mais nas buscas:** os arquivos de memória (`.breezell/memories/workspace_memories.md` no projeto e `global_memories.md` na sua pasta de usuário) são notas sobre como as coisas estavam quando foram escritas. As buscas de código costumavam retorná-los junto com o código, e o modelo podia tomar uma entrada muito desatualizada como a especificação atual e desfazer o que você pediu recentemente. Agora:
  - A busca de texto, a busca de símbolos e a busca por nome de arquivo não retornam mais esses dois arquivos de memória, mesmo quando se pede para incluir arquivos ignorados. Os arquivos de regras da mesma pasta (`global_rules.md`, `global_skills.md` e outros) e os demais arquivos em `.breezell/` são buscados como antes e não são tratados como notas datadas.
  - Quando o modelo abre um arquivo de memória diretamente, é avisado de que as entradas são notas datadas que podem estar desatualizadas. Seu pedido mais recente e o código atual mandam: o modelo aponta a divergência e pergunta se deve atualizar aquela entrada.
  - O modelo escreve memórias como "como as coisas estão nesta data", com suas condições, e não como regras permanentes. Quando a própria mudança dele deixa uma entrada errada, ele atualiza ou exclui essa entrada no mesmo turno.
- **Memórias de uma conversa não são mais injetadas de volta nela:** as memórias relevantes em "Injetadas N memórias (… residentes · … relevantes)" não incluem mais memórias extraídas da conversa atual. A conversa já contém esse conteúdo, em ordem; injetado de novo como memórias, soava como regras permanentes, podia puxar o modelo de volta a um pedido anterior e ocupava o lugar de memórias de outras conversas. Outras conversas continuam usando essas memórias, e as que você salvou não são afetadas. Quando uma memória e o código divergem, o modelo agora menciona isso em vez de alterar código sobre o qual você não perguntou.

### Editor

- **"Próximo →" na barra de N arquivos alterados não fazia nada:** depois que a IA edita arquivos, a parte inferior do editor mostra "9 arquivos alterados" e "Próximo →". Se o primeiro arquivo da lista não abrisse mais (excluído ou renomeado depois, ou uma alteração sobrando de uma sessão anterior), "Próximo →" não fazia nada: como o arquivo aberto não estava na lista, cada clique tentava de novo o mesmo arquivo, e o botão nunca funcionava. Agora:
  - Um arquivo que não abre é ignorado, e o salto cai no próximo arquivo alterado que abre. O mesmo vale para as setas esquerda e direita da barra (arquivo anterior/próximo) e para os atalhos Ctrl+Alt+Shift+→/← (Mac: Ctrl+Option+→/←).
  - Quando nenhum dos arquivos da lista abre, uma notificação explica o motivo.
  - Os botões funcionam quando o foco não está em um editor (por exemplo, logo após clicar em outro painel).
  - Alterações que ficam em um espaço de trabalho remoto (SSH, WSL) não voltam mais como caminhos locais que não podem ser abertos depois de reiniciar o Breezell.

### Modelos

- **MiniMax M3.1 Flash adicionado:** `MiniMax-M3.1-Flash` está disponível em MiniMax (chave de API) e em Conta MiniMax (login com uma conta MiniMax), primeiro na lista de modelos da MiniMax.
  - Contexto de 1M e entrada de imagens.
  - O modelo sempre pensa; o pensamento não pode ser desativado. A intensidade de raciocínio é Low, Medium, High, Extra High ou Max, e o padrão é High. Quando nenhuma intensidade é informada, a MiniMax usa Max, que é mais lento e consome mais cota.
  - Os dois formatos de API, OpenAI e Anthropic, funcionam. A MiniMax recomenda Anthropic.
  - O mesmo modelo por um relay ou OpenRouter (por exemplo `minimax/minimax-m3.1-flash`) também recebe esses ajustes, em vez dos ajustes do M3 de "o pensamento pode ser desativado", que este modelo recusa.
  - A MiniMax ainda não publica um preço por uso para este modelo; ele precisa de uma chave do M Plan.

### Modo Entanglement

- **O "Modo de interação humana" não trava mais em modelos que não aceitam ferramenta imposta:** com o "Modo de interação humana" da "Verificação estrita do modo Entanglement" ativado, o Breezell pede ao modelo que confira os requisitos com você pelo painel de perguntas. Alguns modelos não conseguem: o GLM ignora o pedido e responde em texto, e essa resposta era descartada como erro (AI_ToolChoiceViolationError) enquanto o cartão de erro culpa a rede; Kimi e DeepSeek V4 com o raciocínio ativado recusam o pedido de imediato (HTTP 400). A conferência nunca terminava e todas as mensagens seguintes falhavam do mesmo jeito. Agora:
  - quando o modelo responde em texto em vez de usar o painel de perguntas, essa resposta é preservada.
  - quando o modelo recusa, a requisição é reenviada sem impor ferramenta.
  - o Breezell memoriza esse modelo e deixa de pedir o painel de perguntas para ele.
  - o modelo pergunta dentro da própria resposta, e a linha exibe "Este modelo não pode usar o painel de perguntas e pergunta na resposta; sua próxima mensagem é a resposta"; depois que você responde, exibe "Entendido e conferido com você na conversa", a conferência é concluída e as ferramentas são liberadas.
  - o cartão de erro indica corretamente que o modelo não chamou a ferramenta exigida, em vez de apresentar isso como problema de rede.

## 1.4.35 · Hot Update · 2026-10-18

### Chat

- **O modo Agent não muda mais para o modo Entanglement:** com a estratégia adaptativa ativada, tarefas que o modo Agent classificava como "estritas" (uma mensagem descrevendo um defeito ou uma nota de atualização colada descrevendo correções, por exemplo) passavam a rodar no modo Entanglement, exibindo o painel de investigação LOCATE／VERIFY／FIX, o critério de conclusão e a verificação estrita "este tipo de sintoma é confirmado por você". Agora o modo Agent sempre roda como Agent, com o conjunto completo de ferramentas; o painel de investigação e a verificação estrita do Entanglement aparecem apenas quando você mesmo seleciona o modo Entanglement.
- **Rolar para cima não deixa mais a tela em branco nem volta ao final:** em uma conversa com uma mensagem muito longa, rolar para cima perto dela podia deixar a tela em branco de repente e, ao rolar mais, a lista inteira voltava ao final — e isso acontecia toda vez que a conversa era reaberta. A causa era a mensagem longa ser renderizada primeiro com a altura completa e recolhida um instante depois, fazendo a lista da conversa se reorganizar repetidamente. Agora a mensagem longa já aparece com a altura recolhida desde o início, e a rolagem para cima para onde você rolou.
- **Paciência com relays que seguram as respostas:** alguns relays seguram todo o processo de raciocínio do modelo e só o entregam quando o raciocínio termina, deixando o chat completamente parado por dez segundos a vários minutos. Modelos marcados pela "Verificação de streaming" agora:
  - são enviados com a intensidade de raciocínio que você configurou e nunca são reduzidos automaticamente;
  - aguardam a resposta em vez de considerá-la expirada, abortar e tentar de novo após um silêncio longo;
  - enquanto esperam, verificam a API a cada 5 segundos e enviam um breve "olá" a cada 20 segundos para confirmar que o modelo ainda responde — aceleram quando uma verificação falha e voltam ao ritmo normal quando ela funciona;
  - mostram "O modelo está pensando: este relay segura o processo de raciocínio · 32 s · API normal (confirmada 3 s atrás)", para você saber que ele continua trabalhando;
  - só param quando uma verificação confirma que a API realmente não responde, exibindo "API confirmada sem resposta", sem nova tentativa automática; ao expandir, aparecem o número de verificações e o último erro.
- **Copiar o conteúdo da conversa:** o texto copiado de uma conversa e colado em outro lugar mantém a formatação que você via na tela e não traz mais símbolos Markdown como `**`, `#` e `-`. "Citar" continua mantendo Markdown, e agora parágrafos e itens de lista quebram linha corretamente.

### Modelos e conectividade

- **Nova "Verificação de streaming":** em Box ▸ Modelos ▸ Compatível com OpenAI ▸ Conectividade, selecione modelos e pressione "Verificação de streaming". O modelo responde a uma breve questão de raciocínio e depois conta de 1 a 120 enquanto o Breezell registra quando cada trecho chega e classifica o resultado:
  - Streaming normal: o conteúdo chega trecho a trecho.
  - Raciocínio segurado: a resposta chega trecho a trecho, mas o processo de raciocínio é retido pelo relay, então o chat fica em silêncio primeiro e depois mostra tudo de uma vez.
  - Buffer completo: a resposta inteira chega só no final.
  - Inconclusivo: a resposta é curta demais.
  Modelos classificados como "raciocínio segurado" ou "buffer completo" ficam marcados e passam a usar o comportamento de espera acima no chat; a marca é removida quando uma nova verificação volta normal, quando a verificação falha ou quando o endpoint muda. Cada modelo usa cerca de 300 tokens de saída, mais tokens de raciocínio nos modelos de raciocínio.
- **Selecionar primeiro, verificar depois:** a página de conectividade não verifica mais todos os modelos automaticamente ao abrir. Selecione os provedores e modelos que deseja verificar (há selecionar tudo e limpar seleção) e escolha "Apenas verificar conexão", "Verificar selecionados" ou "Verificação de streaming"; os itens não selecionados mantêm os resultados anteriores.
- **Novos modelos no OpenRouter:**
  - DeepSeek V4.1 Flash 1017 (`deepseek/deepseek-v4.1-flash-1017`): contexto de 1M, texto e imagens, intensidade de raciocínio low／high／max, com opção de desativar o raciocínio.
  - Xing4.0 29B A4B gratuito (`xingchen-agi/xing4.0-29b-a4b:free`): contexto de 262K, somente texto, suporta chamadas de ferramentas e raciocínio ativável ou desativável.

### Interface

- **Separador com a barra lateral principal à direita:** na interface clássica com a barra lateral principal à direita, o editor e o painel inferior ficavam sem a linha separadora na borda direita; e, se a barra lateral secundária também estivesse oculta, a borda esquerda da janela ganhava um vão e uma linha a mais. Ambos os problemas foram corrigidos.
- **Menu da barra lateral do Box totalmente visível:** com a barra lateral do Box recolhida em uma faixa de ícones, o menu aberto ao clicar em um grupo mostrava apenas uma faixa fina. Agora o menu aparece por completo dentro da janela e acompanha a posição ao rolar ou redimensionar a janela; o seletor de espaço e o menu da conta funcionam da mesma forma.

### Ferramentas

- **Chamadas de ferramentas mais precisas:**
  - A busca na web respeita a quantidade de resultados, a profundidade de busca e o tópico indicados pelo modelo, em vez de ignorá-los.
  - Parâmetros de lista e booleanos declaram o tipo, então provedores estritos não recebem mais parâmetros tratados como texto, e um parâmetro cuja descrição apenas menciona "optional" não é mais tomado como opcional.
  - A busca de texto ganha correspondência de palavra inteira, limite de resultados por arquivo e a possibilidade de buscar arquivos excluídos pelas regras de ignorados; a busca de arquivos permite indicar uma pasta; e a navegação de código aceita um número de linha para chegar ao ponto exato que o modelo quer.
- **O navegador em segundo plano deixa isso claro:** quando um modelo abre uma página no navegador headless (uma janela em segundo plano que você não vê), ele agora informa que a página foi carregada em segundo plano em vez de afirmar que a abriu para você, e explica como assistir: abra a aba "Navegador" e navegue de novo, ou desative "Navegador headless" em Configurações ▸ Recursos.

## 1.4.34 · Hot Update · 2026-10-17

- **O raciocínio não vaza mais para a resposta:** ao usar um serviço compatível com OpenAI (como o DeepSeek em um gateway próprio), se o nome do modelo não estivesse na lista integrada, o raciocínio estivesse desativado nas configurações do modelo ou a extração de raciocínio estivesse definida como `native`, o processo de pensamento aparecia no início da resposta junto com as tags `<think>`. Agora o pensamento é exibido sempre na área de raciocínio e a resposta traz apenas o resultado.
- **Interação humana ativa apenas no modo Entanglement:** após ativar o modo estrito e a interação humana, se a estratégia adaptativa classificasse a tarefa como nível estrito no modo Agent, antes também era exigido responder a perguntas de confirmação primeiro com as ferramentas bloqueadas. Agora essa confirmação só ocorre quando você seleciona manualmente o modo Entanglement.
- **Símbolo `@` mais nítido:** o botão `@` da caixa de entrada, o título do menu `@` e as dicas de atalho na página em branco agora usam a fonte da interface em negrito, deixando de parecer finos ou achatados.
- **Transição mais suave para a interface clássica:** ao voltar da interface moderna para a interface clássica, a caixa de entrada não faz mais fade-out a partir da cor de fundo da interface moderna.

## 1.4.33 · Hot Update · 2026-10-15

- **Anexos de vídeo:** um vídeo solto no chat agora é sempre enviado e não é mais bloqueado por o modelo não constar em uma lista de suporte (como o `kimi-k3`, por exemplo). A capacidade de compreender o vídeo fica a cargo do modelo e do seu provedor. Como os formatos Anthropic e OpenAI Responses não transportam vídeo, o modelo é informado de que o vídeo não foi anexado e a requisição segue normalmente.
- **Chamadas de ferramentas mais estáveis:** quando um modelo escreve chamadas de ferramentas como texto, um parâmetro do tipo string não converte mais `true`, `null` ou `123` em booleano ou número, e a substituição de código Python não reescreve mais `True` e `None` dentro de strings como `true` e `null`.
- **Parada e erros:** pressionar Parar ou encontrar um erro durante o raciocínio preserva o tempo de pensamento com uma casa decimal (em vez de exibir `0.1s` ou arredondar para segundos inteiros), e a resposta salva não mantém mais marcações internas.
- **Card de troca de modo:** após Pular, Cancelar ou o fim da contagem regressiva, o chat aguarda a execução anterior terminar antes de prosseguir, evitando sobreposições. Enviar uma mensagem da fila enquanto o card aguarda faz com que a nova mensagem assuma a execução.
- **Agent Teams:** cada colega de equipe inicia a partir da mesma primeira mensagem, que traz sua solicitação original (nunca um aviso do sistema no lugar), inclui o ID da tarefa e exige a mesma verificação esperada pela checagem de conclusão. Parar ou dissolver um colega de equipe limpa totalmente os recursos.
- **Lista de ferramentas:** a ferramenta descontinuada `create_team` não aparece mais nos modos Agent, Entanglement, Analyze ou Plan, evitando que os modelos chamem esse ponto de entrada inativo.
- **Verificação de arquivos:** assim que um arquivo verificado é reescrito por inteiro ou alterado por um script, a verificação anterior deixa de valer e o arquivo precisa ser verificado novamente.
- **Estratégia adaptativa:** uma requisição de triagem que atinge o tempo limite é sempre cancelada, em vez de manter o modelo ocupado em segundo plano.

## 1.4.32 · Hot Update · 2026-10-15

- **Teams:** o card de relatório de um colega de equipe não exibe mais linhas de "x" quando a resposta do líder foi descarregada da memória; a mesma correção cobre o relatório do Analyze, a geração de mensagens de commit e os resumos do modo competitivo.
- **Novo modelo:** Meta Muse Spark Open (pesos abertos, contexto de 1M, esforço de raciocínio `low`–`xhigh`) disponível no OpenRouter, Fireworks, Groq e em qualquer endpoint compatível com OpenAI.

## 1.4.31 · Hot Update · 2026-10-15

- O campo de intervalo de verificação na página de versão não exibe mais setas para cima/para baixo; digite diretamente o número de segundos.
- Edições de arquivos, verificações de lint e checkpoints mais rápidos, além de execuções de ferramentas mais estáveis: uma única chamada de ferramenta agora segue o mesmo fluxo que várias, uma falha ao atualizar o plano não interrompe mais o turno e ferramentas aguardando aprovação em paralelo agora exibem esse status.
- Respostas mais confiáveis via serviços de retransmissão (relay): quando um relay encerra uma resposta sem informar que terminou, o Breezell preserva a resposta completa, tenta novamente aquela que nem chegou a iniciar e exibe o que o relay enviou por último.
- Versões completas (Full Releases) agora podem substituir atualizações rápidas (hot updates) com número de versão superior ao próprio.

## 1.4.3 · 2026-10-15

### Novos recursos
- **Modelo Meta Muse Wonder:** suporta até 1 milhão de tokens de contexto, aceita entradas de vídeo e áudio e oferece intensidade de inferência ajustável em 6 níveis (do mais baixo ao mais alto).
- **Login com conta Muse Code:** autorize via conta Meta para acessar o Muse Wonder; o login funciona com proxies HTTP personalizados.
- **GPT-6.1 Sol adiciona contexto de 500K:** ao rotear pelo Codex e pelo Breezell, as opções agora incluem 272K, 500K ou 1M; o padrão permanece em 272K.
- **Atualização rápida (Hot Update):** pacotes futuros podem ser baixados diretamente dentro do editor sem precisar reinstalar o instalador completo. O progresso do download é exibido e aplicado após reiniciar. Janelas remotas WSL/SSH continuam utilizáveis durante as atualizações rápidas.
- **Menu de clique direito na caixa de entrada do chat:** inclui Desfazer, Refazer, Recortar, Copiar, Colar e Selecionar tudo.
- **Alerta de cota esgotada:** quando a cota da sua conta Breezell acaba, um aviso com o botão "Recarregar" aparece acima da caixa de entrada e desaparece automaticamente após a recarga, evitando mensagens de erro tardias após o envio de requisições.

### Melhorias
- **Gemini 4 Argon:** alinhado com a API oficial lançada; disponível no OpenRouter e no Vertex.
- **DeepSeek:** usa o formato Responses por padrão, exigindo apenas a chave de API nas configurações.
- **Gemini com Conta do Google:** requisições dentro da mesma conversa compartilham o estado da sessão, melhorando a taxa de acerto de cache e reduzindo custos.
- **Modelos de alias do Breezell:** a intensidade de inferência selecionada persiste corretamente (por exemplo, "minimal" não muda mais automaticamente para "medium") e é mapeada para o nível de modelo correspondente.
- **Modelos de inferência:** prompts grandes via WebSocket do Responses não expiram mais após 60 segundos e recorrem automaticamente a uma nova tentativa via HTTP quando a conexão não responde.
- **Code Review**
- **Modo Plan:**
  - **Permissões de ferramentas:** ferramentas de terminal e editor permanecem disponíveis para todas as ações, exceto perguntas simples, removendo o erro "This conversation has no permission to run commands".
  - **Confirmação humana:** se a confirmação do turno anterior estiver pendente, a próxima mensagem solicitará a confirmação primeiro, sem aplicar bloqueio permanente de somente leitura.
- **Chinês tradicional:** notificações de atualização, janela Sobre, avisos de caminho WSL, botões de diff, mensagens de erro do Image Studio, página de login do DeepSeek e nomes de países/idiomas na tradução de palavras agora são exibidos em chinês tradicional.

### Correções
- O diff de arquivos recém-criados não exibe mais uma linha em branco excluída extra indevida (anteriormente mostrava `+4 −1`).
- Arquivos de linha única agora exibem o diff correto `+1 / −1` (anteriormente `+2 / −2`).
- Após rolar conversas longas, os caminhos e números de linha dos arquivos editados são preservados, e as etapas do Code Review não voltam ao estado de carregamento.
- Itens de tarefas (to-do) fora da tela mantêm seu conteúdo, sem lacunas em branco na conversa nem saltos ao rolar para cima.
- A rolagem e os cliques no chat funcionam corretamente em telas sensíveis ao toque e ferramentas remotas de toque.
- Após atualizar a lista de modelos, IDs de modelos personalizados não são mais marcados como expirados e removidos.
- Falhas de login no Grok agora indicam qual rota de rede e host não puderam se conectar.
- Corrigidos o roteamento e a cobrança para os perfis de velocidade Fast e Ultrafast.
- A desinstalação de uma atualização rápida não exclui mais arquivos dentro do diretório de instalação (evitando falha de inicialização "Cannot find package").

## 1.4.2 · 2026-10-10

### Novos recursos
- **Controle de desktop:** visualize a tela, clique e digite no Windows; o macOS utiliza um assistente nativo em Swift para os mesmos recursos. Permite abrir aplicativos pelo nome, e os snapshots de janela agora capturam pop-ups e camadas modais. Totalmente compatível com o modo Entanglement. O Linux ainda não é compatível e está planejado para versões futuras.
- **Monitoramento de modelos no Box:** nova página dedicada que verifica os provedores configurados ou autenticados apenas ao ser aberta, exibindo o histórico por meio de uma barra colorida de 90 dias.
- **Seleção automática de modelos (experimental):** divide e valida tarefas com uma página de análise dedicada. As páginas de rede e conversa agora oferecem visibilidade camada por camada do roteamento do modelo ativo, além de verificações de rota para requisições travadas.
- **Login direto de contas:** adicionado login direto para DeepSeek, MiniMax e OpenRouter, além de login pelo cliente desktop para o Gemini.
- **Image Studio:** suporte à geração de imagens e vídeos via OpenRouter.
- **Novos modelos:** adicionados Claude Haiku 5.5 (com alternância de desativação do pensamento), Claude Opus 5.5, Mistral Large 4, Nano Banana 2.1, Fledge Alpha, Ling 3.1 Flash, Apodex 1.1 Mini, Aion 3.5 / Mini, Pareto 26.10 Preview e Glyph Cluster. Modo Ultrafast disponível para GPT-6.1 Sol e GPT-6 Astra, inclusive no Codex. Step 5 Preview agora suporta entrada de vídeo.
- **Aprimoramentos no modo Entanglement:** introdução de verificação estrita e perfis adaptativos. Agora é possível fazer perguntas durante tarefas ativas, com respostas preservadas na sessão. O motor causal passa a exigir a validação de "falhar primeiro e passar após a correção".
- **Conversas:** tradução com um clique para processos de raciocínio. Links da web agora exibem o favicon do site. Links de arquivos trazem dicas simplificadas de caminho com visualização de imagens. Imagens suportam zoom com a roda do mouse e movimento por arrasto. Agora é possível criar ramificações (branching) a partir de qualquer turno da conversa.
- **Agent:** visualize e encerre tarefas em segundo plano. Permite buscar conversas recentes pelo título. Reative Skills desativadas diretamente pelo menu de barra (`/`). Workspaces multirraiz agora carregam Skills e regras de todas as pastas.
- **Terminal:** a barra de status agora exibe a velocidade de upload e download de comandos em tempo real no Windows, proxy local e macOS.
- **Outras atualizações:** o Copilot exibe o ícone de marca para cada modelo. Tarefas de planos em execução agora podem ser renomeadas ou adicionadas. Habilidades do Superpowers atualizadas para a v6.4.2. A contagem de uso do Box agora registra requisições em segundo plano. A página de configuração de modelos foi remodelada com barra lateral e painéis ajustáveis de lista e detalhes.

### Correções
- Corrigido um problema em que a cópia de mensagens fazia com que respostas fora da tela se transformassem em uma longa sequência de "x".
- Resolvido um problema em que falhas de edições paralelas no mesmo arquivo exibiam repetidamente mensagens idênticas de "Edit attempted".
- Ao interromper a compactação de contexto em andamento, o processo é encerrado de forma limpa sem reter conteúdo incompleto.
- Chamadas de ferramentas travadas agora são tratadas como falhas e orientam a divisão em etapas menores em vez de repetir a mesma requisição.
- As edições não são mais marcadas indevidamente como expiradas quando o modelo já tiver lido o intervalo ou correspondido de forma aproximada ao texto atual.
- Corrigida a perda da parte final de respostas de contas do Google quando divididas em múltiplas leituras de rede.
- Pressionar Enter repetidamente enquanto uma mensagem está sendo enviada não enfileira mais envios duplicados.
- Corrigido um problema em que o arquivo completo de Skills ainda era injetado no prompt do sistema mesmo com todas as Skills desativadas.
- Corrigido o congelamento de toda a sessão de conversa quando uma ferramenta do navegador integrado entrava em espera indefinida.
- Corrigido o envio de portas redundantes `:443` no cabeçalho `Host` via proxy HTTP; endereços de loopback agora contornam o proxy corretamente.
- Resolvido um problema em que a rolagem para cima em conversas finalizadas fazia a tela saltar inesperadamente para o final.
- Corrigida a falta de espaçamento para os botões de controle de janela à esquerda na barra de título do Linux e no Image Studio.
- Corrigida a perda de edições pendentes de confirmação quando uma ferramenta realizava a sobrescrita completa de um arquivo.
- Corrigida a falha ao abrir conversas antigas no Windows e resolvidos dois erros de tipos desatualizados no pacote de configurações.

### Melhorias
- **Conversas longas:** redução de travamentos, picos de latência e oscilações de desempenho em sessões extensas.
- **Diagnóstico de desempenho:** ativar o monitoramento agora exibe os tempos de execução dos caminhos críticos, a contagem de corpos de mensagens na memória e se o armazenamento local foi acessado na inicialização.
- **Runtime:** atualização do Electron para a versão 43.7.9.
- **Preços e catálogo:** preços de modelos sincronizados com as taxas oficiais dos provedores. As opções hospedadas de Qwen e Grok mantêm apenas as camadas oficiais de contexto. A lista do Gemini (Google) passa a exibir apenas os modelos de conversa acessíveis de fato pela conta.
- **Terminal:** removido o eco redundante da linha de comando, reconhecendo prompts personalizados do shell e exibindo o código de saída (exit code) ao término. Os cards de comando permanecem compactos até que haja saída no terminal.
- **Interface:** estilo visual unificado entre o seletor de modelos e o modal de modelos nas configurações. A caixa de entrada de conversas e a bandeja inferior foram consolidadas em um único card.

## 1.4.1 · 2026-10-01

### Novos recursos
- **Pré-análise de memória no Box (experimental):** memórias relevantes são selecionadas antes de cada resposta. A página de análise de memória mostra o progresso do streaming. O slot do modelo chama-se **MemoryPreflight**.
- Agora é possível exportar pacotes de memória a partir do Box.
- O login no desktop agora é confirmado no navegador antes de retornar ao editor.
- **Alternância de monitoramento de desempenho no Box:** o monitoramento de desempenho agora pode ser ligado ou desligado. As métricas agrupam janelas por servidor remoto e limpam extension hosts órfãos.
- O buffer do terminal agora é limpo automaticamente.
- Agora é possível citar conversas anteriores na sessão atual; elas vêm marcadas com um robô dourado e são limpas junto com a bandeja de entrada.
- Operações do navegador por IA agora rodam por padrão em janelas ocultas; os snapshots de página passam a ler a árvore de acessibilidade, configurável nas opções de recursos do Box.
- Adicionado suporte ao provedor de modelos AMD, **GPT-6.1 Sol** e **Gemini 4 Argon**.

### Correções
- **Manter tudo / Rejeitar tudo** agora afeta apenas a conversa atual. Renomeações e arquivos novos confirmados são liquidados corretamente, permitindo limpar a barra de ações.
- Cada etapa das ferramentas permanece na linha de carregamento e só passa ao estado concluído quando o resultado chega.
- Os blocos de código em streaming agora fecham de acordo com o padrão CommonMark. O esforço de raciocínio enviado ao Gemini fica restrito aos níveis suportados de fato pelo Code Assist.
- A análise de memória não falha mais ao encontrar `{}` vazio. O planejamento de busca ficou mais preciso e consome menos tokens.
- Os cards de script agora exibem apenas a quantidade de arquivos modificados (por exemplo, "1 edited"), sem listar novamente todos os nomes de arquivo.
- O motivo detalhado é exibido quando a validação de assinatura falha. Subprocessos interrompidos precocemente encerram imediatamente sem deixar processos órfãos.
- Corrigidas as oscilações e trepidações de layout na página de conversa.
- Correção de vários pequenos bugs e melhorias de estabilidade.

### Melhorias
- Os diffs no Code Review agora são montados sob demanda, as medições de layout passam a ser feitas em lote e a busca no banco de memórias ficou mais rápida.

## 1.4.0 · 2026-09-26

### Novos recursos

#### Modelos e recursos
- **Modelos pré-configurados:** adicionados GLM-5.5 Flash, GLM-5.4, Kimi K4, DeepSeek V4.1 Pro e Muse Spark 1.4.
- **Image Studio:** suporte a Hy Image 3.5 e Qwen Image 2.1.

#### Interação e design
- As prévias de design agora usam o tema atual do editor e as próprias variáveis de design do projeto, em vez de aplicar uma paleta fixa. Variáveis CSS não declaradas agora retornam orientações em vez de falhar a solicitação. Se o workspace contiver `DESIGN.md`, suas regras são incluídas no prompt do fluxo de trabalho.
- Cards de propostas de design agora são exibidos por padrão em painel inteiro, um por vez. Alterne entre propostas com abas ou teclas direcionais; a comparação lado a lado continua disponível com um clique.
- Propostas confirmadas são salvas como arquivos HTML independentes em `.breezell/design/`. Os resultados das ferramentas apontam especificação, plano e implementação para o mesmo arquivo, evitando divergências em relação ao design selecionado.

#### Notificações
- O painel de notificações agora conta com uma lista à esquerda e detalhes à direita.
- Todas as notificações importantes permanecem fixadas no topo, em vez de mostrar apenas a primeira.
- Os painéis de lista e detalhes rolam de forma independente.

### Correções

#### Conversa e Agent
- Ao criar um ramo, o corpo da conversa de origem é copiado primeiro. Ramos antigos que já haviam perdido o corpo podem recuperá-lo por número de linha.
- Mensagens recarregadas liberam a altura do espaço reservado após o retorno do corpo. Blocos recolhidos de ferramentas e raciocínio não mantêm mais a altura que tinham quando expandidos. O botão de ramificação ignora cliques repetidos até que a operação termine.
- Conversas longas agora abrem como uma lista contínua única: corpos ainda não rolados mantêm placeholders e carregam sob demanda. O aviso de “mensagens arquivadas” e a antiga janela restrita ao final foram removidos. A altura da linha permanece válida após remontar, e o destaque de sintaxe em streaming agora atualiza incrementalmente, sem piscar o bloco de código inteiro.
- Reabrir a conversa selecionada no momento não repete a animação de transição, evitando que a conversa seja encurtada ou perca conteúdo fora do final. Se um snapshot Git local não cobrir os arquivos dessa conversa, a contagem de diffs pendentes no histórico é preservada.
- O corpo da conversa só é liberado pela visualização que o está exibindo no momento. Se uma conversa já estiver aberta em uma aba do editor, reabri-la retorna àquela aba em vez de puxar uma segunda cópia para a barra lateral, evitando que duas visualizações desmontem mutuamente o conteúdo visível.
- Enquanto uma janela estiver minimizada, o Breezell desativa a contenção em segundo plano e impede a suspensão do aplicativo durante execuções ativas. O comportamento normal é retomado após a execução terminar, a janela recarregar ou fechar.
- Se o modelo selecionado for excluído ou ocultado, o seletor muda automaticamente para outro modelo visível. Se todos os modelos estiverem desativados, o Breezell solicita ativar um primeiro.
- As permissões de leitura/escrita de arquivos externos ficaram temporariamente desativadas por padrão e esse valor `false` foi persistido, impedindo que mudanças futuras no padrão afetassem configurações já salvas. A atualização reativa ambas as permissões e grava um marcador de migração, preservando escolhas manuais posteriores do usuário.
- A caixa de diálogo de commit agora é montada na camada do workbench. Operações de ramo iniciadas em abas do editor não são mais cortadas pela barra lateral.

#### Armazenamento
- A exclusão de uma conversa compacta imediatamente o banco de dados, devolvendo ao disco o espaço que antes apenas ia para a freelist do SQLite. Bancos de dados antigos executam um `VACUUM` completo e os logs registram a quantidade real de armazenamento recuperada.
- Operações agendadas de `VACUUM` completo agora aguardam a fila de gravação do histórico e são executadas apenas quando nenhuma conversa está transmitindo streaming ou executando ferramentas.
- A exclusão de uma conversa também remove sua transcrição original de `breezellTranscripts`. A limpeza de múltiplos workspaces mantém o mesmo período de carência usado para arquivos em disco para conversas ainda ativas em outras janelas.

### Melhorias
- O conjunto de caminhos não commitados no histórico agora é calculado uma vez quando ocorrem alterações e armazenado em cache até que o estado do SCM, restauração de caminho ou intervalo de diff mudem. Com cerca de 1.000 arquivos modificados, a redução no redesenho é perceptível; com cerca de 10.000 arquivos, o custo anterior de redesenho é substancialmente reduzido.
- As funções de idioma nas configurações agora são armazenadas em cache por idioma em vez de serem recriadas a cada renderização, evitando a invalidação de cache de toda a página. A casca do Box renderiza novamente apenas quando o idioma muda. Pesquisa de navegação, recolher grupos ou recolher a barra lateral não redesenha mais a página de conteúdo. A sondagem OAuth reutiliza o resultado anterior quando o estado não mudou.

## 1.3.9 · 2026-09-22

### Novos recursos
- **Modelos pré-configurados:** Claude Opus 5.5, GPT 6 Sol, GPT 6 Terra, GPT 6 Luna, Gemini 4 Pro, Qwen4 Max, Qwen4 Plus, Qwen4 Flash e Qwen4 27B.
- **China Telecom Xingchen:** Xing4.0-29B.
- **Xiaomi:** MiMo-V2.6 Pro, Pro UltraSpeed e Flash. Também MiMo-V2.5 e V2.5 Pro.
- **Tongyi:** Qwen3.8-2.4T-A95B, Qwen-Doc-Turbo e Qwen-Long.
- Entre no Gemini com uma conta Google (Antigravity Code Assist).
- A geração de imagens agora inclui **Hy Image 3.5** e **Qwen Image 2.1**.
- Quando Super Memory acaba, um card de aviso aparece acima da caixa de entrada.
- Notificações do editor podem mostrar imagens e links; documentos abrem no clique.
- Exportar e importar conversas agora têm um painel de progresso e podem ser cancelados no meio.
- Grok mostra o nível atual da sua assinatura.
- No Box, serviços e modelos compatíveis quebrados ganham um selo e podem ser retestados um a um.

### Correções
- Cancelar a geração não apaga mais a resposta que já tinha saído no stream.
- A saída em streaming não treme mais a altura da linha; cards de ferramenta continuam clicáveis.
- Clique direito na barra de título não derruba mais a janela.
- Valores anormais ou dados em loop não deixam mais a barra lateral em branco.
- A barra lateral do chat não carregava por um erro de sintaxe em comentário CSS.
- Barras invertidas em caminhos Windows são preservadas; se a leitura do arquivo falhar, o Breezell tenta de novo com barras normais.
- Consultar um commit Git não percorre mais o histórico inteiro.

### Melhorias
- Conversas longas rolam com mais estabilidade.
- O desempenho do editor ficou mais rápido.

## 1.3.8 · 2026-09-19

Mais modelos em um único editor, trocas mais limpas no meio da conversa e um ciclo de Plan mais integrado — mesma thread, mesmo contexto.

### Novos recursos
- **Provedores e modelos:** StepFun e AiMass agora são provedores de primeira classe. O Qwen 3.8 chega com as variantes 27B e Omni-Flash. Zhipu GLM-5.3-FlashX foi adicionado à lista.
- **Doubao Seed 2.1:** Pro 0915 e Evolving já estão disponíveis.
- **Integração de protocolos oficiais:** OpenCode, Zhipu, Kimi e DeepSeek agora seguem os planos oficiais e formatos de protocolo de cada fornecedor (Chat / Responses / Anthropic).
- **OpenRouter:** novos identificadores aparecem na lista de modelos. Modelos gratuitos exibem uma fita FREE; modelos descontinuados recebem o selo Unavailable.
- **Seletor de modelos no chat:** alternar modelos abre um seletor no próprio painel com as guias Models e Compatible.
- **Página Models:** volte ao topo ou pule diretamente para as adições mais recentes.

### Correções
- **Colar imagem:** imagens são enviadas ao modelo como pixels. O Breezell não procura mais por image.png no repositório.
- **Composer:** quebras de linha são preservadas. O atalho Shift+Enter agora é indicado no campo de entrada.
- **Plan / Todo:** o status das tarefas em .plan.md permanece sincronizado conforme o trabalho avança. Retomar um plano antigo traz os todos de volta. O update_todo_list não remarca mais itens enquanto um plano está em execução.
- **Exploração da base de código:** grupos de recolhimento foram reconstruídos.
- **Cards de edição:** cards concluídos são recolhidos por padrão — controlado pela chave de recursos no Box.
- **Pílulas de citação:** estilo alinhado com o assistente de seleção do editor.
- **Pool de contas:** o rodízio passa a ser por solicitação, sem ficar preso a uma única conversa.
- **Navegador embutido:** as abas são isoladas por janela de workbench.
- **Explorer:** pastas de projeto chamadas dev ou run não ficam mais ocultas.
- **Pré-visualização de PDF:** rolagem, zoom e arrasto funcionam normalmente.
- **Pré-visualização de vídeo:** seletores duplicados foram removidos. Enviar para o chat está disponível.
- **Minimizar travamentos falsos:** o aviso de aplicativo sem resposta aguarda 15 segundos antes de aparecer, reduzindo alarmes falsos.
- **Janelas de contexto:** o Qwen 3.8-27B pode alternar entre 256K e 1M. Janelas de contexto curto e preços de tabela seguem as tabelas oficiais.
- **Intensidade de pensamento:** os nomes oficiais de níveis foram alinhados entre os provedores, incluindo o DeepSeek.
- **Slots compatíveis:** largura de coluna de configuração compartilhada. As tags de recursos ficam sob a linha de tokens.
- **Administração:** o cabeçalho da tabela de gerenciamento de modelos permanece fixo. A busca da lista de modelos foi corrigida. Os campos de preço de referência e cache longo agora estão alinhados.
- **Barra lateral:** o painel excedente da barra de atividades superior não é mais renderizado fora da barra lateral.

### Melhorias
- Removido do catálogo o modelo descontinuado GPT-5.3-Codex-Spark.
- A cor do corpo da conversa agora corresponde aos nomes de arquivo dos cards de ferramentas.
- Electron atualizado para a versão 43.7.3.

## 1.3.7 · 2026-09-17

### Melhorias
- Saiu o índice vetorial de repositório inteiro no dispositivo. A busca agora usa grep.
- Jobs em segundo plano e indexação não travam mais a conversa em que você está.
- Rankings de uso alinham com os cards e podem trocar por período. Uso de sub-Agents entra na conversa pai.
- Tags de conversa não se atropelam. Clonar um chat não estoura mais o layout. O modelo fica preso àquela conversa.

### Correções
- Histórico de chat apagado não é mais restaurado sozinho.
- Cards de terminal perto da entrada não puxam mais a página para baixo e devolvem.
- Cards Plan e o layout do chat não se empurram. Cards Todo renderizam certo.
- SSH embutido volta a funcionar. Não passa mais pelo Microsoft Remote-SSH.
- O assistente de busca da seleção não cobre mais o destaque. A contagem de chamadas de ferramenta seguidas continua visível.
- Abrir **More** numa página de conversa não crasha mais.
- Clicar num ramo não estoura mais a pilha.
- Na página da conversa, provedores OpenAI-compatíveis e API deixam o modelo atual óbvio ao escolher.
- Plan mode foi corrigido.

## 1.3.6 · 2026-09-15

### Novos recursos
- **Busca local Atlas:** busca semântica e cards de índice. Diretórios excluídos são lembrados. Perguntas sobre como o código se relaciona preferem Atlas.
- **Blueprints do Plan mode:** clique **Start** no card do blueprint para começar. A execução continua com todos.
- **Assistente de seleção:** pesquise o texto selecionado (navegador embutido / navegador externo / Bing). Mensagens na fila reordenam arrastando.
- **Cola ou solta enorme:** não estoura mais o compositor. Vira um chip de arquivo; o modelo lê como arquivo.
- **Anexos PDF:** Sakana, Mistral, Gateway, xAI, Kimi, Qwen-Doc e canais semelhantes podem anexar PDF.
- **Som ao concluir:** ao terminar um turno pode tocar ou falar. Fala de erro vem desligada por padrão. Escolha a voz no Box.
- **Open Browser** no editor. Some a barra de rolagem da faixa de abas; a roda do botão do meio desliza esquerda e direita.
- **Uso:** colunas separadas para cache e Token. Leituras e escritas de cache cobram as tarifas oficiais. Sub-Agents entram na sessão pai. O pool de contas compatíveis com OpenAI tem página própria.
- **Modelos e provedores:** Volcengine Ark puxa a lista de modelos com AK/SK, com presets Agent Plan (OpenAI / Anthropic). Incluídos AIHubMix e Sakana Fugu (Max / Ultra v2). Completados Azure Foundry e Vertex Gemini. DeepSeek V4.1 Flash e Kimi K2.8 Preview entram na lista.

### Correções
- **Code Review** refaz o diff contra o snapshot pré-edição de cada alteração. As sessões não se misturam mais.
- Arrastar abas de chat não derruba mais a janela. Cards de terminal não interferem uns nos outros.
- O assistente de seleção não cobre mais o destaque. Dá para ver a contagem de envios seguidos. **Quote** não parece mais uma página inteira. O raciocínio continua visível em respostas vazias.
- A aba de uso do Box não fica mais esmagada. O ranking preenche a largura. Cards de provedor podem trocar o intervalo.
- Listas oficiais de modelos e preços saem corretamente. Listas Plan comuns ainda aparecem como todos. Nós de blueprint ficam consistentes em arquivos, cards e bolhas **Start**.
- Agent em segundo plano e escritas de índice não travam mais a conversa que você está vendo.
- Corrigidos erros do Vue tool.

### Melhorias
- O jeito de trabalhar do Agent ficou mais apertado: retry em falha, arquivos de rascunho, e acompanhar quando o estado muda.
- Electron sobe para 43.7.0.
- Interruptores do Box são pesquisáveis. O dashboard continua pintando. A limpeza remove blueprints e logs de terminal sem uso.

## 1.3.5 · 2026-09-09

### Correções
- Abrir uma janela nova depois da 1.3.4 podia pintar um quadro preto e ficar em branco. A janela agora desenha na primeira exibição.

## 1.3.4 · 2026-09-09

### Novos recursos
- **Reescrita de prompt:** a varinha da bandeja de entrada tracejada reescreve o rascunho no compositor. Primeiro o preview, depois a troca. Nunca envia sozinha.
- **Contabilização de uso de recursos:** tokens de enviar mensagem, sugestões de acompanhamento e reescrita de prompt vão para Box → Feature usage, separados do uso da conversa.
- **Confirmação de rollback:** ao reverter a partir de uma bolha do usuário, a bandeja de entrada pede confirmação primeiro, para não derrubar um ramo por engano.
- **Copiar / ramificar na barra do turno:** Copiar é texto puro. Ramificar a partir de um turno abre um chat novo; a conversa do editor fica no editor.
- **Menu de ramos do editor:** **Open in Editor** da sidebar abre uma coluna de chat dedicada, sem lotar a faixa de abas de arquivo.
- **Image 2.5 Studio:** os fluxos de imagem foram atualizados; os ramos podem ser gerenciados no editor.
- **Aprovação automática de banco:** criar uma conexão de banco pode passar pelo Auto.
- **Ferramenta de escrita de memória:** `update_memory` é o único caminho que grava memória do usuário (workspace / global; add / replace / delete). Outras notas no disco não são mais mutadas ad hoc.
- **Tokenização nativa:** a contagem local de tokens segue o tokenizer de cada modelo.
- **Diffs de Review no estilo GitHub:** Code Review usa git-diff-view.
- **Backup de chat em zip:** exporta como arquivo zip. JSON legado ainda importa.
- **Salto da paleta de comandos:** ao abrir um arquivo, salta para o hunk mais recente desse arquivo.
- **Preço de API compatível:** linhas compatíveis com OpenAI podem definir uma tarifa $/1M personalizada.
- **Rota de rede do Box:** na página Models: Direct, System proxy, Global ou Custom.
- **Menu de modo abre para cima:** o seletor de modo acima do compositor prefere abrir para cima.

### Correções
- Trocar o modelo de um chat não muda mais o padrão global nem o de outras conversas.
- Uso do Codex no tema claro: removidas as cápsulas coloridas difíceis de ler (por exemplo `5d`). O uso passa a texto puro na bandeja.
- **Stop** encerra o turno na hora. Edições canceladas não voltam para o disco. Os cards não desaparecem mais.
- Tremulação do `edit_file`: arquivos limpos atualizam por etag. Reescritas de arquivo inteiro encolhem para o intervalo alterado. Um editor aberto não recarrega mais a página inteira.
- Servidores MCP empacotados falhavam ao iniciar (erro de construtor Ajv). PATH / cwd / env remotos e o relatório de erro também foram corrigidos.
- **WSL:** o lock de instalação é liberado depois que o serviço sobe, então janelas seguintes e **Open Folder** não dão mais timeout.
- **Chave de API do Grok:** todo o tráfego passa pela Responses API. O streaming não chega mais em blocos atrasados.
- Os cards de erro seguem o provedor que de fato falhou.
- URIs inválidos na página Review não derrubam mais a página inteira.
- Caminhos do diretório home (`~/`) nas respostas são clicáveis.
- Cards do Vault: removido o lift no hover que fazia os cards «flutuarem».
- Ícones **Quote** / **Copy** no tema claro usam a cor de primeiro plano do botão e não desbotam mais.
- Avatares do trilho recolhido permanecem quadrados.
- O dropdown de filtro de uso ancora à esquerda do botão e não cobre mais a sidebar do Box.
- Abas segmentadas quebram linha em painéis estreitos.
- Regex de reticências da barra de título: o ponto de largura total agora é um escape `\u`.

### Melhorias
- A barra de rolagem do compositor sobrepõe o conteúdo como a lista de chat. Sem calha extra à direita.
- Timeouts de busca / execução: processos `rg` travados agora têm timeout rígido para a janela não congelar.
- Estouro de contexto: orçamento, dicas uv e cards de landing vazios batem com o shell de chat atual.
- Saltos longos da barra de histórico teleportam um recorte em vez de expandir a cauda inteira.
- O painel de confirmação de rollback ficou mais largo; a ação de confirmar mostra ⏎.
- Diffs de Review tokenizam só as linhas visíveis. A paginação ficou mais rápida.
- Página Models do Box: o título gruda no topo. Cada linha de provedor mostra status e rota.
- A bolha do anel de contexto usa o mesmo fundo da bandeja de entrada.
- O texto de Skills e Memory está localizado. Controles de exclusão usam uma cor neutra.

## 1.3.3 · 2026-09-07

### Novos recursos

#### Box workbench
- A barra de título agora alterna entre **Box** e **Agent** em um clique. Box é uma tela de gestão independente que reúne modelos e provedores, conta e uso, Super Memory, Code Review, o marketplace MCP, o navegador de banco de dados, a limpeza de dados e as Settings.
- **Modelos:** a configuração do provedor fica ao lado da lista de modelos. Adicione ou remova endpoints compatíveis com OpenAI. Escolha um caminho de rede por provedor — inclusive modelos oficiais da Breezell — Direct, System proxy, Global proxy ou um proxy personalizado. Teste a conectividade em um clique.
- **Vault:** criptografa endpoints de relay e credenciais e preenche onde for preciso. Sem ficar copiando chaves.
- **Completar código (FIM):** o completar pode usar conexão própria e o protocolo FIM nativo de cada vendor. Os principais vêm como presets.
- **Limpeza de dados:** veja estatísticas locais, compacte o banco e rode checagens de integridade. Cada manutenção fica registrada.
- **Navegador de banco:** refeito, com várias conexões e navegação agrupada mais clara.
- **Marketplace MCP:** organizado por categoria, com a página redesenhada.
- As notas de privacidade passam a cards e cobrem mais detalhes.

#### Breezell Mind
- A conversa mantém um caderno de trabalho. Quando um fio longo bate no orçamento, o histórico antigo é dobrado para as notas e o essencial.
- **Citar esta conversa** ficou mais leve: só leva o último turno e a lista de arquivos envolvidos. O histórico completo é lido sob demanda.
- A compactação de contexto prepara e atualiza em segundo plano um documento de handoff. O registro original fica no disco. Há aviso se a compactação rodou vezes demais.

#### Conversa
- Depois de um turno, aparecem sugestões de “o que fazer agora” — clique para seguir.
- Uma conversa pode abrir como aba do editor, ao lado do código.
- Menções `@` de arquivos e símbolos estão tão rápidas quanto o Quick Open. `/` abre o menu de Skills.
- Menu de modelos: interruptor **Breezell Max Plus**.
- Prompt de sistema do Agent reescrito: deixa mais claro o que cada turno deve fazer. Depois de trabalho real, há um fechamento curto. O idioma dos comentários segue o seu.
- Caminhos de arquivo nas mensagens viram chips clicáveis e permanecem consistentes.

#### Modelos
- Adicionados **GPT-6 Astra**, **Claude Fable 5.1**, **Gemini 3.8 Flash**, **Muse Spark 1.3** e **OpenCode Go Omen Alpha**.
- Modelos sem busca na web própria agora caem para a busca nativa do provedor.
- Preços do Claude Sonnet 5 atualizados para as tarifas oficiais.

#### Editor
- Edite Markdown no lugar e alterne o preview sem sair do arquivo.
- A visualização de Diff ganha o submenu **Diff View** para modos de comparação. Editores personalizados podem mostrar diffs.
- Ao abrir um arquivo, você escolhe o tipo de editor.
- As opções de recursos em Settings foram redesenhadas. A geração de mensagem de commit do Git tem o próprio card de modelo.
- O painel da conta vira um cartão de assinatura: selo do plano, saldo, validade e cota de Super Memory de relance. O botão da conta mostra o avatar.

### Correções
- Um `<` sem fechar no stream não trava mais o restante do texto. Código no painel de raciocínio renderiza como texto puro; fences sem linguagem ainda recebem highlight.
- Respostas vazias do modelo disparam um retry automático em vez de encerrar o turno em silêncio. Streams que o upstream marca depois como vazios são preservados.
- A contagem de tokens depois da compactação de contexto bate com o que de fato é enviado.
- Trocar o modelo da conversa não sobrescreve mais os modelos escolhidos para Apply e mensagens de commit do Git.
- O auto-scroll do raciocínio não se solta sozinho; blocos de código em streaming não piscam em branco.
- Subagentes de Analyze não pedem mais, por engano, para mudar para o modo Agent.
- O navegador embutido não digita mais no campo da IA quando o modo anônimo está desligado.
- Pedidos do Poolside Laguna com screenshot não falham mais inteiros; passam pelo proxy de visão.
- A estimativa de tokens de anexos antes do envio está correta. A compactação de emergência consegue dobrar o turno atual.
- Os cards de erro nomeiam o provedor que de fato falhou.
- Comandos de extensão no terminal não esperam mais o timeout inteiro da integração do shell para rodar.
- Bolhas de execução de plano mantêm o raio das quinas. A sombra da mensagem do usuário não cobre mais o texto abaixo.
- As configurações flutuantes do modelo alinham com a linha correspondente.
- A página de Code Index em Settings não varre mais o workspace inteiro a cada abertura. Artefatos de build ficam de fora do índice.
- **Linux:** restaurado o pool de buffer de 8 KiB do Node para evitar regressões em alguns cenários.

### Melhorias
- `repo_map` não trava mais a UI por dezenas de segundos. Diffs por linha das edições em streaming e a persistência da conversa saem da thread da UI.
- Ferramentas de exploração têm timeout — rede morta não segura o Agent por cinco minutos. Explorações que falham viram uma linha cinza quieta de “tentou”.
- A sidebar ficou mais leve: marketplace MCP e Super Memory moram no Box. O histórico é paginado e agrupado. Ajuste na posição do selo da conta.
- Runtime atualizado para **Electron 43.6** (Chromium 150 / Node 24).
- Os instaladores levam só os binários da plataforma atual, então o pacote fica menor.

## 1.3.2 · 2026-09-01

### Correções

- Corrigido um problema que podia fazer todo o histórico de conversas desaparecer após trocar de espaço de trabalho, alterar caminhos WSL / remotos ou perder o estado local.
- Corrigidos congelamentos e janelas sem resposta em conversas longas, além de travamentos da interface durante alterações de arquivos em grande escala ou `git checkout`.
- Corrigidos links de arquivos locais no chat que apareciam bloqueados e não podiam ser abertos.
- Corrigido o zoom do navegador integrado que voltava para 100% após atualizar a página, além de menus de modelos e popovers de modo encobertos pelo conteúdo da web.
- Corrigida a indisponibilidade de ações da fila, como Editar, Enviar agora e Excluir, em dispositivos de toque.
- Corrigidos deadlocks no navegador compartilhado e novos rascunhos do Agent misturados entre conversas.
- Corrigida a alteração inesperada da identidade do espaço de trabalho da conversa, que podia causar vazamento de memória entre projetos.
- Corrigido o estado recolhido ou expandido dos grupos de modelos que não persistia após reiniciar.
- Corrigidas conversas longas que exibiam incorretamente “Network Error” após cerca de 50 segundos quando o problema real era a janela de contexto cheia.
- Corrigida a troca do modelo do chat que substituía os modelos configurados separadamente para Apply e mensagens de commit do Git.
- Corrigidos o travamento da saída de raciocínio durante a rolagem e flashes brancos em blocos de código durante o streaming.
- Corrigido o Code Index que analisava artefatos de compilação, deixando a indexação mais lenta e usando espaço em disco desnecessário. Abrir Settings não aciona mais “Scanning workspace” repetidamente.
- Corrigido o Agent que insistia incorretamente que comentários de código deveriam estar em inglês e recusava pedidos explícitos para usar chinês.
- Corrigida a ferramenta de exploração da web que permanecia inativa por cerca de cinco minutos sem avançar.
- Corrigidos cantos cortados nos cartões de execução de planos e sombras de popovers fixados sobrepondo a primeira linha das respostas.
- Corrigidas incompatibilidades de versão do servidor remoto ao conectar a ambientes de desenvolvimento remoto a partir de compilações do código-fonte.

### Melhorias

- O processamento de conversas longas não bloqueia mais a interface, permitindo que as respostas apareçam progressivamente enquanto são geradas.
- Quando a janela de contexto está quase cheia, o Breezell explica a situação com antecedência. Resultados antigos são movidos para o armazenamento local e recarregados somente quando necessários.
- Melhorada a resposta de blocos de código e Diffs em respostas longas. O realce de sintaxe de arquivos grandes não trava mais a janela.
- O histórico de conversas agora é agrupado em Hoje, Ontem e Anteriores, com conversas do Agent e Teams separadas.
- Os cabeçalhos de provedores na lista de modelos permanecem fixos durante a rolagem. A conversa em foco não treme mais junto com a área de entrada.
- O Code Index agora respeita o `.gitignore` e prioriza arquivos-fonte em vez de artefatos de compilação.
- A inspeção da estrutura do repositório não causa mais pausas superiores a dez segundos.
- O envio de mensagens em conversas extremamente longas está mais responsivo.
- O popover de configurações do modelo agora se alinha à linha selecionada.
- A geração de mensagens de commit do Git agora pode usar um modelo selecionado separadamente.
- Os níveis de raciocínio do GPT-5.6, incluindo Pro, agora estão visíveis e podem ser selecionados.
- Adicionados Hunyuan HY4, Kimi K3 / Video, Qwen3.8 Flash, GLM-5.3 Flash e vários novos modelos de vídeo.
- O Image Studio agora oferece suporte ao Grok Imagine para geração de imagens 2.0 e geração de vídeos 1.5.
- Após a compactação de conversas longas, o Breezell mantém um resumo de transição para que a conversa continue sem interrupções, enquanto o histórico local completo permanece pesquisável por palavra-chave.

## 1.3.1 · 2026-08-26

### Correções

- Corrigido um problema em que o **histórico de chat podia desaparecer após a alteração da identidade do espaço de trabalho**.
- Corrigido um problema em **Breezell Settings** no qual componentes de menu suspenso montados incorretamente podiam causar comportamentos inesperados.
- Corrigido o **comportamento incorreto de zoom no navegador integrado**.
- Corrigido o dimensionamento do layout do chat para que a **área de conversa não seja mais comprimida pela altura da página**.
- Corrigido um problema em que a **renderização da ferramenta de edição podia causar uma falha**.
- Corrigido o problema em que as **notificações do sistema eram estendidas incorretamente por toda a largura** ao usar a nova interface do Breezell.
- Corrigido o **alinhamento da área de entrada inferior** para que os espaçamentos esquerdo e direito correspondam ao painel de chat.

### Melhorias

- Melhorados o **desempenho geral e a capacidade de resposta**.
- Aprimoradas as **capacidades e a confiabilidade do mecanismo de modelos**.

## 1.3.0 · 2026-08-25

### Novos recursos

- Adicionado um **layout de interface totalmente novo**, disponível em **Breezell Settings > Appearance**.
- Adicionados **SiliconFlow**, **OpenCode Go** e **Meta** como provedores de modelos, além da seleção do formato de API por modelo para **Chat Completions**, **Responses** e **Anthropic Messages**.
- O **OpenRouter** agora permite selecionar o formato de API. **Claude** e **OpenAI** usam suas APIs nativas por padrão.
- Adicionado suporte ao **Gemini 3.7 Flash** e ao **Dots Studio dots3-note Preview**.
- O chat agora oferece suporte a **anexos de vídeo**, com pré-visualização diretamente no espaço de trabalho.
- Adicionado o **isolamento de worktrees do Teams**: os colegas podem editar código em worktrees Git independentes, e colegas inativos podem ser iniciados novamente automaticamente quando necessário.
- Os **servidores MCP** agora são executados dentro do host de extensões do espaço de trabalho. Fechar a janela do projeto também encerra seus processos filhos.
- Os **ajustes avançados do modelo** foram reformulados, incluindo configurações de raciocínio padrão e suporte ao encaminhamento de **reasoning effort**.
- Adicionada uma nova **bandeja de entrada**, que reúne comandos rápidos e popovers de ferramentas em um fluxo de interação mais limpo.
- **Rascunhos não enviados** agora são preservados no histórico de chat, e agora é possível atribuir rótulos aos colegas.
- Adicionados dois novos temas: **Breezell Warm** e **Breezell Paper**. As paletas de temas também foram ampliadas, e a tela de inicialização agora segue o esquema de cores ativo do editor.
- Adicionado um **seletor de pastas** à lista **All** como alternativa quando não for possível arrastar pastas do Explorer.
- Adicionada uma janela **About** que mostra a versão instalada do Breezell.
- A conclusão de código agora leva em conta as **edições recentes** e os **comentários específicos da linguagem** para oferecer sugestões mais relevantes.

### Correções

- Ao usar **ds4** ou outros modelos somente de texto por meio de um provedor **OpenAI-Compatible**, agora é possível enviar imagens diretamente se o suporte a visão estiver configurado no provedor. Não é mais necessário configurar um proxy de visão separado no IDE.
- Modelos oficiais somente de texto, como **DeepSeek**, continuam bloqueando anexos de imagem quando não há um modelo de visão configurado, evitando solicitações inválidas.
- A troca de modo enquanto uma resposta ainda está em streaming não exibe mais imediatamente uma notificação de **"Alternado para ..."**. A notificação aparece somente após o término da resposta atual.
- Os **cartões de edição** agora saltam para o local correto no primeiro clique.
- O **uso de contexto** agora reflete o contexto realmente usado pela solicitação, corrigindo leituras de uso infladas ou inconsistentes.
- A lista de servidores MCP agora é atualizada após a reinicialização do host de extensões, e os nomes dos servidores agora são destacados na bandeja de entrada.
- Corrigidos problemas de sincronização entre **Git, Paleta de Comandos, Histórico e Explorer**, incluindo casos em que diffs pendentes desapareciam após um commit.
- Corrigido o problema de notificações de chat não aparecerem enquanto a janela do Breezell está minimizada.
- Corrigidos o tratamento de **WSL / URI remotas** e a validação de cache do **REH**.
- Corrigidos flashes brancos ao recriar o webview do navegador e casos em que o webview nativo interceptava o arrasto do divisor.
- **GLM [1m]** não é mais encaminhado incorretamente por **Chat Completions**.
- Melhorado o comportamento do tema padrão após a instalação e corrigido o **contraste vermelho/verde dos diffs**.

### Melhorias

- Refinados a **interface de chat**, a **renderização Mermaid**, os **controles de tema**, as **linhas de Settings** e os textos de aprovação do terminal.
- Melhoradas as interações na **bandeja de entrada** e nos popovers de ferramentas.
- Melhorado o **comportamento de troca do modo Plan**: o Breezell continuará fazendo perguntas quando for necessário esclarecer algo, e os cartões relevantes não serão mais ocultados.
- Adicionado tamanho de fonte ajustável para as opções de **Ask Question**.
- Melhorada a **confiabilidade da recuperação de memória**, com mensagens mais claras enquanto a recuperação está em andamento.
- As sugestões de conclusão de código agora correspondem melhor ao **idioma do arquivo atual**.

## 1.2.9 · 2026-08-24

### Correções

- Corrigidos casos em que algumas conversas não eram carregadas corretamente.
- Corrigida a formatação incorreta da saída no modo Entanglement.
- Melhorada a estabilidade e corrigidos casos em que janelas do Breezell podiam falhar ou encerrar inesperadamente.
- Corrigidas páginas em branco ao abrir sites no navegador integrado.
- Corrigida a exibição de tags residuais no final das respostas do modo Analyze.
- Corrigidas as configurações de janela de contexto personalizada dos modelos Codex que não eram aplicadas ou exibidas corretamente.
- Corrigida a exibição incorreta da cota ao usar o login direto do Grok.
- Corrigido o problema em que a compactação automática não era acionada após trocar a janela de contexto.

## 1.2.8 · 2026-08-16

### Novos recursos

- Os modos Agent, Entanglement e Teams foram reformulados para fluxos de trabalho mais confiáveis.
- Foram adicionadas integrações com OpenCode Go e Meta, além da seleção de protocolo de API por modelo.
- O Image Studio agora oferece suporte ao Seedance 2.5. Os modelos DeepSeek agora podem encaminhar imagens para reconhecimento visual.
- Foram adicionados GLM-5.3 e Grok 4.6, com melhor compatibilidade para formatos de modelo específicos do DeepSeek.
- A configuração inicial agora permite escolher o idioma da interface durante a primeira instalação.
- A página de conversa vazia foi redesenhada com cartões de recursos e navegação para a esquerda e direita.

### Melhorias

- O modo Teams agora fornece relatórios de progresso de tarefas mais detalhados.
- Conversas longas agora removem automaticamente o contexto obsoleto ou inválido para reduzir o acúmulo de contexto e a sobrecarga desnecessária.
- A precisão da recuperação de memória foi aprimorada, e os prompts do estado de espera agora são atualizados dinamicamente conforme as tarefas avançam.
- As sessões de terminal agora são agrupadas por finalidade. Comandos silenciosos permanecem ativos até que seu orçamento de execução se esgote, em vez de serem encerrados prematuramente.
- A atualização e a sincronização do status do Git foram aprimoradas após ações de revisão, reversão e envio.
- Os separadores de troca de modo agora permanecem visíveis, facilitando revisar onde a mudança de modo ocorreu em uma conversa.

### Correções

- Foram corrigidas conversas do Teams que congelavam ou ficavam presas em estado ocioso, bem como diffs que permaneciam visíveis após o envio.
- Foi corrigido o problema de notificações de chat não serem entregues quando a janela do Breezell estava minimizada.
- Foram corrigidas conversas normais interrompidas após a conclusão de uma transferência de reconhecimento de imagem e visualizações de emulação do navegador que ocasionalmente ficavam travadas.
- Foram corrigidas saídas imprecisas do terminal, problemas com comandos PowerShell encadeados e comandos em segundo plano que entravam repetidamente em loop.
- Foi corrigido o campo de entrada de commit do Source Control que desaparecia ou ficava inválido após a atualização.
- Foram corrigidas mensagens na fila que não eram enviadas ao pressionar Enter, além de tarefas de Analyze que paravam inesperadamente ou reiniciavam repetidamente.
- Foram corrigidos problemas com conversas baseadas em assinatura do Grok, raciocínio oculto travado e caminhos inválidos que causavam exceções.
- Foram corrigidas operações de reversão que afetavam involuntariamente alterações não relacionadas, ferramentas MCP que resolviam o caminho errado e problemas de empacotamento no Linux.
- Foram corrigidos outros bugs e problemas de estabilidade.

## 1.2.7 · 2026-07-29

### Novos recursos

- Melhoramos a compreensão e a eficiência de navegação em bases de código grandes.
- Adicionamos insights opcionais de qualidade da resposta, apresentando a avaliação da qualidade desta resposta, da compreensão dos requisitos e da confiança na verificação.
- Os detalhes das estatísticas de cache agora oferecem paginação, filtros vinculados e vários idiomas.

### Correções

#### Controle de código-fonte e runtime do Agent

- Corrigimos o campo de mensagem de commit que ficava vazio ou inválido após atualizar um repositório de controle de código-fonte, trocar de exibição ou reconstruir componentes.
- Corrigimos travamentos do raciocínio do Agent, detecção incorreta do estado do terminal, perda dos códigos de saída de comandos em segundo plano e encerramento prematuro de tarefas.
- Corrigimos problemas na edição de mensagens da fila, no feedback de chamadas de ferramentas, na restauração da lista de tarefas e no estado de turnos contínuos.

#### Chat e ambientes remotos

- Corrigimos o truncamento prematuro das conversas originais ao editar e reenviar mensagens. Agora as mensagens são substituídas atomicamente após a conclusão da validação.
- Corrigimos problemas de caminhos remotos no WSL e no Remote SSH e melhoramos a inicialização do host, as tentativas de senha e o cache do servidor.

#### Renderização, modelos e estado

- Corrigimos a análise de fórmulas em bloco do KaTeX, os temas de blocos de código, a renderização de fontes chinesas e o alinhamento de ícones de arquivos.
- Corrigimos casos em que alguns modelos exibiam respostas vazias, expunham pilhas de erros ou enviavam solicitações de rede anormais ao provedor.
- Corrigimos o reaparecimento de conteúdo excluído no Super Memory e a reversão inesperada do estado do painel do navegador.

### Melhorias

#### Busca e execução do Agent

- Otimizamos a busca, as chamadas de ferramentas, a execução de tarefas e a lógica de encerramento do Agent para reduzir conclusões repetidas, esperas desnecessárias e interrupções anormais.
- Otimizamos os limites de resultados, os tempos limite de execução e o estado de streaming das buscas de código em grande escala, reduzindo o consumo de recursos de conjuntos de resultados excessivos.

#### Experiência de chat

- Melhoramos o estado de conclusão do chat, a barra de ferramentas inferior, o posicionamento da rolagem e o carregamento de conversas longas.

#### Configurações e uso

- Redesenhamos os cartões de conta de modelo e login OAuth, unificando a hierarquia visual e os padrões de interação na página de Configurações.
- Melhoramos o uso do Codex, os metadados de modelos e os indicadores de status relacionados.

## 1.2.6 · 2026-07-27

### Adicionado

#### Git do chat em nível de sessão

- Agora é possível enviar juntos os changes de código gerados por IA na mesma sessão.
- Adicionamos detecção e processamento simultâneos para vários repositórios Git.
- O status das tarefas de chat e da revisão de código agora é sincronizado automaticamente após o envio.

#### Provedores, modelos e capacidades

- Adicionamos o provedor **Poolside Platform**, com acesso ao **Poolside Laguna** por meio de uma configuração compatível com OpenAI.
- Adicionamos configurações para os modelos **Qwen3.8**, **Opus 5** e **Pangu**.
- Aprimoramos o **LongCat** com reprodução de inferência, preservando o contexto de raciocínio após chamadas de ferramentas.

#### Segurança do workspace remoto

- Adicionamos um aviso de segurança ao acessar o diretório raiz do Linux `/` em um ambiente remoto.
- Caminhos de sistemas de arquivos virtuais do Linux, como `/proc`, `/sys` e `/dev`, agora são excluídos automaticamente.

### Melhorias

#### Revisão de código

- Redesenhamos a barra de ações **Aceitar/Rejeitar** para blocos de código individuais.
- Atualizamos **Manter tudo** para seguir a cor de destaque do tema atual.
- Reduzimos a altura das barras de ações em linha para deixar a área de código mais compacta.
- As barras de ações de revisão agora são recolhidas e redefinidas automaticamente após um commit Git bem-sucedido.

#### Seletor de modelos

- Depois que uma chave é inserida pela primeira vez, apenas cinco modelos recomendados são habilitados por padrão para reduzir a redundância da lista.
- As capacidades dos provedores compatíveis com OpenAI agora se adaptam ao formato de API selecionado.

#### Envio de código e atualização do SCM

- O status do Git na barra de atividades agora é atualizado automaticamente após o salvamento de arquivos.
- Os envios do Chat Git agora são tratados uniformemente como **Manter todas as alterações**, concluindo automaticamente as etapas correspondentes de revisão de código.

#### Interface

- Removemos o indicador de não lidas dos títulos de notificações.
- Melhoramos a troca dos menus ao passar o mouse sobre grupos de modelos compatíveis com OpenAI.
- Corrigimos o alinhamento vertical do texto de contagem de ferramentas.
- Habilitamos o estilo de ícone Kimi Mono no tema claro.

### Correções

#### WSL e Git remoto

- Corrigimos uma falha na inicialização do host de extensões do WSL.
- Corrigimos a configuração inconsistente do proxy do servidor WSL.
- As verificações de status do Git e as mensagens de commit geradas por IA em ambientes WSL e SSH agora são executadas por um canal com suporte a ambientes remotos.
- Impedimos que comandos Git de workspaces remotos sejam executados em caminhos locais.
- Corrigimos um problema que fazia o Agent fechar repositórios Git automaticamente após modificar arquivos.
- Corrigimos a exibição incorreta de caminhos relativos em URIs remotas.

#### Remote SSH

- Corrigimos o tratamento de expiração de senha no Remote SSH. Senhas salvas agora são apagadas quando rejeitadas pelo servidor, e o usuário é solicitado a inseri-las novamente durante a mesma tentativa de conexão.
- Impedimos que o Remote SSH baixe pacotes de servidor REH com hashes de commit incompatíveis, evitando erros de versão e falhas na inicialização do host remoto.

#### Renderização do chat

- Adicionamos suporte a Trusted Types para gráficos Mermaid.
- Melhoramos a sanitização de tags Mermaid para impedir que tags inseguras ou malformadas causem falhas de renderização.

#### Regras e memória

- Corrigimos o salvamento de conteúdo vazio depois que o editor perdia o foco.
- Corrigimos a atualização atrasada do gerenciador de recursos após alterações na configuração `.breezell`.

#### Exibição de árvore remota

- Erros sem significado não são mais emitidos repetidamente na exibição de árvore quando a configuração de SSH Hosts está ausente.

## 1.2.5 · 2026-07-22

### Adicionado

- Adicionamos integrações de provedores e modelos para **Tencent Hunyuan HY3** e **TokenHub**.
- Adicionamos **Gemini 3.6 Flash** e **Gemini 3.5 Flash-Lite**, ambos oficialmente disponíveis para uso geral.
- Adicionamos badges de projeto aos históricos de chat em workspaces com várias raízes.
- Ampliamos o suporte a capacidades de canais de provedores compatíveis.
- Adicionamos traduções da interface para japonês, espanhol, português e outros idiomas.
- Atualizamos o guia do protocolo OpenAI com duas recomendações mais claras:
  - Endpoints compatíveis com OpenAI usam o protocolo OpenAI por padrão.
  - A Responses API é recomendada para modelos GPT.

### Correções

- Corrigimos um problema em que novos itens de tarefas permaneciam presos em **Aguardando confirmação**.
- Corrigimos planos de várias etapas que exigiam clicar manualmente em **Continuar** após cada lote.
- Corrigimos barras de duração, Revisão, Git e ações de ferramentas que continuavam destacadas e clicáveis depois da reversão para um checkpoint.
- Corrigimos a sincronização incorreta das restrições de acesso no painel de desenho e melhoramos mensagens de restrição pouco claras.
- Corrigimos telas em branco que não recebiam um nó padrão ao serem abertas pela primeira vez.
- Corrigimos sessões do modo Chat que vazavam ou se misturavam entre várias janelas.
- Corrigimos a seleção que voltava para um modelo indisponível depois que o modelo selecionado era excluído.
- Corrigimos o funcionamento incorreto do staging de um único arquivo no Chat Git.
- Corrigimos problemas de commit e atualização em workspaces com vários repositórios.
- Corrigimos a perda de históricos de chat após adicionar uma pasta ao workspace.
- Corrigimos ícones ausentes na barra de atividades em ambientes WSL e SSH.
- Corrigimos a oscilação da lista de projetos no Explorer.
- Corrigimos verificações simultâneas de status do Git na exibição do repositório que sobrecarregavam o host de extensões.
- Corrigimos a saída malformada `****` que interrompia streams de raciocínio da OpenAI.
- Corrigimos o estilo do botão de fechar nas bolhas de edição.

### Melhorias

- Simplificamos os cartões de inicialização da página de boas-vindas com blocos tracejados e unificamos os ícones de revisão de código.
- Atualizamos o texto secundário do Super Memory para usar itálico.
- Consolidamos os cartões de provedores na página de Configurações.
- Melhoramos o layout do título dos diálogos de configuração de rede.
- Melhoramos a localização do seletor de modelos vazio e permitimos abrir as Configurações diretamente a partir do seletor.
- Garantimos que a capacidade `supportsFast` do diretório em segundo plano seja transmitida corretamente pelo pipeline de solicitações.
- Corrigimos as informações de preço do **Qwen 3.7**.

## 1.2.4 · 2026-07-20

### Novos recursos

#### Modelos e provedores

- Integramos o **Grok 4.5**, com intensidade de inferência ajustável e um canal Fast; o **Claude Sonnet 5** está disponível com contextos de **200K** e **1M**.
- Adicionamos o **Kimi K3** pelos canais Moonshot API e Kimi Code, com contextos de **256K** e **1M**, além de suporte completo ao **Kimi K2.7 Code**.
- Adicionamos o provedor **StreamLake**, com toda a família de modelos KAT-Coder da Kuaishou, predefinições integradas de Coding Plan e predefinições de endpoints pré-pagos.
- Adicionamos login OAuth para contas Grok.
- Redesenhamos os canais Fast, que deixaram de ser uma alternância global e passaram a ser uma configuração independente de **provedor + modelo**, para que Copilot, Codex, Claude e outros provedores usem a semântica de seus canais oficiais.
- Configurações compatíveis com OpenAI agora podem ser fixadas para manter canais usados com frequência no topo.
- Adicionamos suporte a testes e descontos de modelos por tempo limitado, com badges promocionais no seletor de modelos.
- Atualizamos o diretório de modelos com modelos principais atuais, incluindo Claude Fable 5, Claude Sonnet 5, Nemotron 3 Ultra, DeepSeek V4, GLM-5.2 e MiniMax M3, removendo entradas obsoletas.

#### Uso, aparência e interface

- Atualizamos o Centro de uso com exibição multilíngue de uso e horário de redefinição para Codex, Kimi e Copilot em chinês simplificado, chinês tradicional, coreano e russo. Os dados de Configurações e da barra lateral do chat agora são sincronizados em tempo real, e o uso do Copilot mostra Chat, Completions e Premium Requests separadamente.
- Os títulos da página de boas-vindas agora podem ser personalizados globalmente ou por modo, incluindo tamanho e peso da fonte. Adicionamos o estilo **Elegant** para atalhos de acesso rápido.
- Adicionamos japonês, espanhol e português brasileiro como idiomas de interface.
- Redesenhamos o centro de notificações para seguir o idioma do produto, atualizamos o layout do cartão Super Memory e suavizamos o visual do campo de entrada e das bolhas de mensagem.

#### Navegador, chat e workspace

- O navegador integrado agora permite silenciar todas as abas ou abas individuais, com sincronização em tempo real entre a lista de abas do painel e o navegador.
- As mensagens de chat agora podem incluir até **10 imagens**; elas são redimensionadas automaticamente e incluídas no cálculo de contexto. Adicionamos exibição da duração do turno, reversão com um clique dentro das mensagens e opções para abrir links no navegador externo ou integrado.
- O diálogo de commit do chat agora aceita workspaces com vários repositórios: gera informações de commit por repositório, permite envios independentes, inicializa repositórios diretamente pelo diálogo e preserva o progresso de commit/push após reinicializações.
- Adicionamos agrupamento de projetos no gerenciador de recursos e atualizações mais rápidas do status de colaboração entre várias janelas.
- Adicionamos memória persistente, que destila automaticamente o histórico de conversas em experiências reutilizáveis com deduplicação multilíngue.

#### Diagnóstico e produtividade

- Adicionamos visualização de cache com notificações por turno e relatórios diários do workspace comparando hoje e ontem, incluindo filtros de sessão/workspace, economia estimada e análise de cache miss.
- Adicionamos cartões de design interativos que podem gerar rascunhos de design HTML diretamente no chat e aplicá-los após a confirmação.
- As configurações de rede do provedor agora aceitam testes de velocidade paralelos com um clique entre conexão direta, proxy do sistema, proxy global e rotas personalizadas. Rotas recomendadas são identificadas automaticamente e badges de roteamento são atualizados em tempo real na página de Configurações.
- Atualizamos o núcleo do visualizador de PDF com uma nova barra de ferramentas. Anexos são contabilizados por página, ocultados automaticamente quando o contexto é limitado e restringidos pelos limites de volume e páginas de cada modelo.

### Melhorias

- Redesenhamos a experiência de comandos em segundo plano: itens da barra de status permanecem visíveis até os comandos realmente terminarem, enquanto comandos simultâneos são recolhidos em um resumo expansível.
- Ampliamos a autorização de recursos avançados e a compatibilidade com extensões populares, como Python e Pylance, além de melhorar a compatibilidade com desenvolvimento remoto.
- Melhoramos a confiabilidade de instalação e atualização em redes domésticas.
- Tornamos a compressão automática de contexto mais inteligente, acionando-a dinamicamente de acordo com o contexto disponível e reduzindo compressões desnecessárias.
- Skills integradas agora são habilitadas sob demanda e usam o modo leve por padrão.
- Agents agora concluem planos de várias etapas sem pausar no meio para pedir confirmação, com respostas mais contidas e focadas nos resultados.
- Otimizamos profundamente o pipeline de solicitações para reduzir o custo de conversas longas.
- Redesenhamos os avisos de erro com banners mais discretos, gavetas de detalhes e uma renderização mista de chinês e inglês mais clara.
- Restauramos a alternância de layout da barra de título, reorganizamos os acessos rápidos em páginas de chat vazias e impedimos que ícones de provedores acionem alertas do sistema.

### Correções

- Resolvemos lentidão e uso anormal de memória em conversas longas, acelerando significativamente a abertura de sessões antigas e melhorando a fluidez de respostas extensas.
- Servidores MCP desabilitados ou offline não expõem mais ferramentas aos modelos, evitando chamadas acidentais; conexões MCP também permanecem estáveis após alternâncias, e erros de leitura de configuração não limpam mais as configurações salvas.
- Corrigimos ícones de navegação das Configurações exibidos incorretamente em negrito, falhas em determinados ambientes Linux e vários outros problemas de interface.
- Corrigimos problemas no carregamento de sessões anteriores que podiam causar falhas na interface ou crescimento ilimitado do armazenamento.
- Corrigimos estados falsos de “contexto comprimido”: a compressão real agora é mostrada explicitamente, e foram resolvidos desvios de compreensão em conversas longas e interferências de memória entre sessões.
- Excluir um modelo ou configuração de canal ativo agora seleciona automaticamente uma opção disponível em vez de deixar caixas de seleção vazias.
- Alternar entre as abas Plan e Analysis agora preserva o estado sem recarregar o conteúdo.
- Corrigimos telas brancas ocasionais no painel de desenho, entradas obsoletas após o término de comandos em segundo plano, problemas na barra de rolagem das Configurações e outros detalhes menores.
- Melhoramos a compatibilidade de parâmetros entre modelos, incluindo edição de instruções, detecção de interrupção de streaming, limites de orçamento de raciocínio e alinhamento de documentos.

## 1.2.1 · 2026-07-08

Temos o prazer de anunciar o lançamento do Breezell v1.2.1. Esta atualização traz melhorias abrangentes para controle de código-fonte, comandos em segundo plano, fluxos de trabalho do terminal, Skills, suporte a modelos, processamento de tarefas de imagem, acabamento da interface e interações de IA de longa duração. Ela também inclui muitas correções de estabilidade para saída em streaming, sincronização do estado do editor, persistência de sessões, comportamento em várias janelas e autenticação.

### Novos recursos

- A exibição de Controle de código-fonte agora aceita detalhes de commits expansíveis e navegação por arquivos relacionados, tornando o acompanhamento de alterações mais claro e intuitivo.
- Melhoramos a colaboração entre comandos em segundo plano e o terminal, com exibição do status de várias tarefas e feedback mais claro quando os usuários interrompem uma tarefa manualmente.
- O painel Skills agora funciona junto com o interruptor mestre Superpowers, criando um caminho de configuração mais unificado.
- A página inicial da conversa agora inclui atalhos para recursos usados com frequência, reduzindo o tempo necessário para acessá-los.
- Atualizamos os elementos visuais da marca e os identificadores da interface nas telas de inicialização e no Team Mode.
- Ampliamos o suporte e a adaptação de parâmetros para a última geração de modelos de IA populares.
- Atualizamos as configurações de imagem, incluindo acompanhamento de status para tarefas assíncronas no estilo vídeo.
- Adicionamos a primeira fase da execução de scripts em lote, projetada para cenários de automação em várias etapas.

### Correções

- Corrigimos problemas em que o streaming da conversa de IA podia travar, produzir formatação anormal ou não se recuperar corretamente após a interrupção de tarefas longas.
- Corrigimos a aplicação repetida de ferramentas de edição de código, comportamentos anormais de navegação e dessincronização do estado do editor após rejeitar alterações.
- Corrigimos atrasos na atualização das estatísticas de uso de contexto, anéis de progresso e mensagens de dica.
- Corrigimos notificações de atualização de versão travadas e várias strings sem tradução.
- Corrigimos problemas de usabilidade e exibição no Super Memory, na revisão de código e em fluxos relacionados de ferramentas.
- Corrigimos problemas de persistência de sessões e reduzimos a lentidão da lista de histórico ao lidar com threads grandes ou grande quantidade de conteúdo colado.
- Corrigimos painéis sobrepostos, como MCP e Skills, que ficavam bloqueados durante as conversas.
- Corrigimos interrupções ocasionais de streaming durante saídas longas no estilo pesquisa.
- Corrigimos lembretes de conclusão de tarefas que não eram acionados quando a janela estava sem foco.
- Corrigimos configurações sobrescritas entre várias janelas e barras de operações em lote que desapareciam inesperadamente.
- Corrigimos sessões de autenticação que exigiam novo login ou exibiam estados inconsistentes em determinados cenários.

### Melhorias

- Atualizamos o runtime principal e as dependências de IA para melhorar a estabilidade e a compatibilidade gerais.
- Otimizamos estratégias de cache de prompts e chamadas de ferramentas para reduzir custos repetidos e melhorar a consistência das respostas.
- Melhoramos a renderização de streaming e a lógica de atualização da interface, deixando conversas longas e saídas de alta carga mais fluidas.
- Otimizamos o mecanismo de tempo limite de solicitações LLM para reduzir a probabilidade de tarefas longas de geração serem interrompidas incorretamente enquanto ainda há progresso.

## 1.2.0 · 2026-07-06

O Breezell v1.2.0 apresenta novas ferramentas de IA, fluxos de trabalho de Agent mais inteligentes, atualizações da interface, correções de estabilidade e melhorias de desempenho em conversas longas, execução de ferramentas, saída do terminal, isolamento de memória e desenvolvimento remoto.

### Ferramentas de IA e capacidades inteligentes

- Adicionamos a nova ferramenta **Agent Research**, com acompanhamento de progresso e exibição de resultados em tempo real.
- Adicionamos execução de scripts em lote no Code Mode como primeira fase do suporte à automação em várias etapas.
- Adicionamos um ponto de entrada unificado para ferramentas do navegador, consolidando ações antes separadas em um fluxo mais simples.

### Conversa e interface

- Adicionamos uma **barra de mensagens** à área de chat, facilitando a navegação e o salto entre mensagens.
- Adicionamos cartões de acesso rápido para **Super Memory** e **Revisão de código** na página inicial do chat.
- Adicionamos um painel de alternância rápida para **servidores MCP** na área de entrada, permitindo habilitar ou desabilitar o MCP sem abrir as Configurações.
- Introduzimos uma nova identidade de marca, com atualizações visuais unificadas na página de lançamento, na página de boas-vindas e no Teams Mode.
- Redesenhamos a interface de gerenciamento de provedores nas Configurações, que agora oferece navegação em lista e visualizações detalhadas.
- Adicionamos cores de destaque personalizadas para o tema, disponíveis nos modos claro e escuro.
- Atualizamos as configurações de imagem para a v2, com suporte a polling e acompanhamento de tarefas assíncronas de vídeo.
- Adicionamos relatórios de verificação de integridade para provedores compatíveis com OpenAI, facilitando o diagnóstico de problemas de conexão e configuração.

### Estabilidade

- Corrigimos a lentidão ao carregar históricos longos de conversas e respostas demoradas ao colar grandes blocos de conteúdo.
- Corrigimos congelamentos ocasionais da interface durante a saída de streaming de IA, especialmente quando o terminal produzia grandes volumes de saída.
- Corrigimos casos em que a barra de ações **Manter tudo / Desfazer tudo** desaparecia inesperadamente.
- Corrigimos configurações sobrescritas quando várias janelas estavam abertas ao mesmo tempo.
- Corrigimos problemas que impediam o uso correto do **Super Memory** em determinados modos.
- Corrigimos interrupções incorretas por tempo limite durante a geração de IA, para que gerações lentas, mas saudáveis, não sejam interrompidas cedo demais.
- Corrigimos falhas de refresh token que podiam fazer os usuários entrarem novamente várias vezes.
- Corrigimos resultados de execução de ferramentas que perdiam o pareamento correto quando o usuário interrompia com uma nova mensagem.
- Corrigimos a compressão silenciosa de resultados de ferramentas que fazia a IA executar a mesma tarefa repetidamente.
- Corrigimos a exibição imprecisa do código de saída do terminal e casos em que a saída do terminal não podia ser totalmente restaurada.
- Corrigimos conexões Remote SSH que perdiam a capitalização do nome do host e as informações de porta.

### Melhorias de desempenho e experiência

- Melhoramos a velocidade geral de resposta simplificando a superfície de ferramentas de IA e reduzindo a sobrecarga do sistema em cada turno.
- Otimizamos as estratégias de busca e leitura com uma abordagem de “localizar primeiro e ler em janelas depois”, reduzindo leituras completas desnecessárias.
- Adicionamos isolamento de memória no nível do workspace, impedindo que memórias de projetos diferentes interfiram umas nas outras.

## 1.1.9 · 2026-06-26

### Novos modelos

- Adicionamos suporte a vários novos modelos de linguagem, além de modelos de geração de imagens e vídeos, oferecendo mais opções.

### Novos recursos

- Agents agora oferecem Deep Research, facilitando a exploração mais profunda de perguntas complexas.
- A barra lateral do chat agora permite ir com um clique à mensagem mais recente e copiar mensagens com um clique.
- O gerenciamento de provedores de serviço agora oferece layout em lista, e a interface do MCP Market foi atualizada.

### Melhorias de experiência

- Refinamos os temas claro/escuro, a interface do terminal e vários detalhes da interface para uma experiência visual mais limpa.

### Desempenho e estabilidade

- Atualizamos o mecanismo de runtime subjacente para um início e uma operação mais suaves.
- Agents agora são mais inteligentes e estáveis, reduzindo ações repetitivas e ineficazes.
- Corrigimos problemas relacionados a login, terminal, conexões remotas e várias áreas da interface.

## 1.1.8 · Correção de bugs · 2026-06-09

- Adicionamos uma nova validação para ajuste de intensidade.
- Otimizamos diálogos repetidos e o contexto inteligente automático.
- Corrigimos problemas de rolagem na página de conversa.
- Corrigimos a compressão instável.

## 1.1.7 · 2026-06-07

- Corrigimos o modelo de otimização que era excessivamente prolixo.
- Corrigimos um problema anormal com a marcação de arquivos na revisão de otimização.
- Corrigimos vários bugs.

## 1.1.6 · 2026-06-06

### Adicionado

- **Painel de revisão de código**: exibição de revisão independente, diff com números de linha, diff Myers para arquivos grandes, rollback/reversão, seleção de referência/cópia e envio para o chat.
- **Configurações de aparência**: largura/localização da barra de atividades, posição da barra lateral e estilo das abas do editor.
- **Navegador Breezell**: interface do painel redesenhada, barra de endereço/pesquisa, modo anônimo e fechamento automático quando a última aba é fechada.
- **Painel de banco de dados**: descoberta de SQLite no workspace, CRUD completo para MongoDB/Oracle e renomeação de conexões.
- **Melhorias no chat**: referência às 3 rodadas recentes do histórico, anexos de chat, citação/cópia em rich text, compressão manual de contexto e progresso de condensação.
- **Novos provedores**: GitHub Copilot, Kimi Code (OAuth de dispositivo); otimização de uso/ícone do Codex.
- **Super Memory**: interface com percepção de tempo (FreshBadge e cartões de recuperação).
- **Modelos/Provedores**: MiniMax M3, Opus 4.8, glm-5.1; redesign da página de configuração compatível com OpenAI.
- **Central de notificações**: abas na barra lateral esquerda e layout dividido maior.
- **Exibição de erros**: cartões de erro estruturados, detalhes brutos expansíveis e erros permanentes sem novas tentativas.
- **Outros**: tradução para russo e anel/bandeja de uso de contexto.

### Correções

- **Agent/Ferramentas**: leitura sempre atualizada de arquivos e sincronização das ferramentas de arquivo com o disco.
- **Revisão/Renderização**: tabelas GFM, espaçamento do Explore e OOM de Markdown/Mermaid em streaming em sessões longas.
- **Remoto/Terminal**: cadeia completa de ferramentas SSH, reflow do terminal do Windows, confusão de ID do terminal e deadlock ao fechar abas.
- **Ajustes de interface**: o ajuste da largura da barra de atividades reduz a oscilação do painel; também corrigimos a altura do painel de notificações, o texto dos dias de retenção do Super Memory e outros detalhes.

### Otimizações

- **Desempenho**: melhoria significativa da taxa de acerto do cache, do LCP da inicialização/tela de abertura e do gerenciamento de memória de conversas longas.
- **Dependências/Base**: Electron 39.8 → 42.3.3.

## 1.1.5 · 2026-05-24

### Novos recursos

- **Citação e cópia no chat**: depois de selecionar texto em um chat, converta-o rapidamente em uma citação Markdown ou copie-o diretamente, preservando listas, blocos de código e tags de nome de arquivo.
- **Notificação automática para comandos em segundo plano**: notificações são enviadas automaticamente quando tarefas de terminal de longa duração terminam, eliminando a necessidade de verificar o progresso repetidamente.
- **Renderização de fórmulas matemáticas**: o chat agora oferece suporte correto à renderização matemática em LaTeX, incluindo $x^2$ e $...$.
- **Redesign da exibição de erros**: mensagens de erro aparecem em cartões expansíveis, com cópia do conteúdo completo em um clique.
- **Suporte completo a desenvolvimento remoto por SSH**: todas as chamadas de ferramentas em hosts SSH remotos agora são totalmente compatíveis.
- **Diagnóstico de travamentos do streaming**: quando uma resposta em streaming trava, diagnósticos detalhados indicam se a causa é latência upstream, buffer de rede etc.
- **Barra de uso do contexto do modelo**: o seletor de modelos mostra claramente, por categoria, o uso de tokens da sessão atual.
- **Rótulo “Modelo padrão”**: o seletor de modelos identifica claramente o modelo padrão.
- **Atualização do painel de memória de longo prazo**: novas tags de tempo como “Agora”, “Hoje” e “Esta semana”, estilo de vidro fosco e cartões de recuperação de memória.
- **Exibição do título do plano durante o streaming**: quando o modelo gera um plano, o título aparece durante a saída em streaming.
- **Erros permanentes ignoram tentativas automaticamente**: erros permanentes, como falhas de autenticação, não geram mais tentativas automáticas sem sentido.
- **Suporte a novos modelos**: adicionamos suporte a modelos como Gemini 3.5 e Qwen 3.7.
- **Suporte à interface em russo**.
- **Cartões de ferramentas do chat expansíveis**: saídas como resultados de busca e leituras de arquivos podem ser recolhidas/expandidas.

### Correções

- Aumentamos o tempo limite de respostas em streaming de 120 s para 180 s, com uma mensagem intermediária na interface para modelos de inferência mais lenta.
- Corrigimos o problema de camadas dos menus suspensos na página de Configurações; menus de provedores de terceiros não ficam mais ocultos.
- Corrigimos a exibição de erros `[object Object]`.
- Corrigimos o botão de cópia da gaveta de erros que não funcionava.
- Corrigimos o congelamento da caixa de prompt de caminho de arquivo, que não permanece mais após rolar para longe.
- Otimizamos o esquema de cores da seleção de texto no chat, corrigindo variáveis de estilo quebradas.
- Corrigimos o scroll-through do seletor de modelos; rolar o menu de modelos não rola mais a área de chat abaixo.
- Corrigimos a compatibilidade de schema do modo de raciocínio, melhorando a compatibilidade de parâmetros de inferência sob o protocolo Claude.
- Otimizamos a visualização em streaming de vários arquivos; os indicadores em tempo real de “N alterações” não atrasam mais.
- Corrigimos vários detalhes da interface, incluindo rolagem, espaçamento, alinhamento, animações e tooltips.

### Otimizações

- **Atualização da stack tecnológica**: Electron atualizado para 42.2.0, incluindo Chromium 148, Node.js 24 e V8 14.8.
- **Otimização do gerenciamento de memória**: grandes históricos de chat são gravados automaticamente no disco e os registros de inferência são organizados conforme necessário, mantendo conversas longas leves.
- **Renderização aprimorada de gráficos Mermaid**: melhoramos o gerenciamento de cache com limpeza proativa de SVG ao descarregar, evitando acúmulo de memória durante chats longos.

## 1.1.4 · 2026-04-26

### Novos recursos

- **Modelos da série DeepSeek V4**: adicionamos itens DeepSeek V4 à lista/configuração de modelos para seleção direta.
- **Interface de cartão “Slot” compatível com OpenAI**: redesenhamos a interface em cartões das áreas de configuração compatíveis com OpenAI.

### Correções

- Barras laterais e configurações não “travavam” mais: após trocar de modelo e operar regras/memória, elas são atualizadas rapidamente sem reinicialização.
- Corrigimos links de arquivos no chat que não podiam ser abertos ou eram analisados incorretamente.
- Tornamos as ferramentas de terminal mais confiáveis: comandos agora passam pelo serviço de terminal do sistema.
- Corrigimos saltos e alturas irregulares na área de chat quando cartões de “Pensamento/Conteúdo em streaming/Ferramentas de terminal” apareciam ou trocavam de estado, além de corrigir uma falha causada por referência a variável.
- Atualizamos a visualização de PDF e os comportamentos de uso/exibição das ferramentas relacionadas.
- Corrigimos a persistência e o tratamento de grandes volumes de resultados de ferramentas para reduzir anomalias ou perda de estado.
- Atualizamos os relatórios de erro do LLM e os recursos de interface da área de chat.

### Otimizações

- Seleção de painéis de modelos na caixa de entrada.
- Maior estabilidade das ferramentas de terminal.

## 1.1.3-v2 · 2026-04-23

### Novos recursos

- Suporte ao modelo GPT-5.5, adicionado a todas as listas de provedores.
- Adicionamos o modelo Kimi K2.6, disponível nos principais provedores (OpenRouter, Together AI, Fireworks, DeepInfra etc.).
- Fórmulas matemáticas agora podem ser exibidas no chat (renderização KaTeX).
- Fluxogramas agora podem ser exibidos no chat (renderização de gráficos).
- Adicionamos uma ferramenta de busca na web com controle sobre profundidade e parâmetros de tópico.
- A ferramenta de terminal foi atualizada para o modo PTY, oferecendo uma experiência mais realista.
- Adicionamos um índice de símbolos de código com suporte a ir para a definição.
- Adicionamos uma ferramenta de análise de dependências (detecção de ciclos, rastreamento de dependências: quais arquivos são afetados por uma alteração, a cadeia de dependências entre os arquivos A e B e se existem dependências circulares).
- Skills agora permitem arrastar e compactar arquivos/pastas.
- Adicionamos um indicador de status de atualização do IDE à barra de título.
- Reformulamos o painel multi-Slot: busca, ordenação, verificações de integridade e limpeza em lote de APIs inválidas.

### Correções

- Chats longos não congelam mais: corrigimos o congelamento da interface com mensagens em excesso.
- A rolagem não volta mais ao final ao visualizar o histórico do chat.
- Corrigimos vazamento de subprocessos do terminal, eliminando picos de memória ou falhas causados por processos residuais.
- Corrigimos a exibição de caminhos de arquivos; links não são mais corrompidos em caminhos falsos por reticências.
- Corrigimos o Super Memory vazio; tags de raciocínio da IA não vazam mais e não deixam a memória vazia.
- Corrigimos o recolhimento de comandos do terminal; comandos com falha não são mais engolidos por comandos bem-sucedidos posteriores.
- Corrigimos o estilo do lembrete flutuante de tarefas do plano, incluindo o problema de fundo em duas camadas.
- Corrigimos saltos do chat ao expandir a lista de arquivos.
- A IA não pergunta mais repetidamente “continuar?” e passa a executar de forma autônoma (é necessário fazer autotestes).
- Alinhamos a barra de rolagem na caixa de conteúdo do Skills.
- Corrigimos casos em que a execução reconhecia o código de saída 0, mas o build real falhava.

### Otimização de desempenho

- Otimizamos significativamente a renderização do chat.
- Adicionamos memo à renderização Markdown para evitar reanalisar o mesmo conteúdo.
- Otimização de memória: reduzimos o limite de persistência dos resultados de ferramentas para evitar picos em conversas longas.
- Atualizamos o contador de tokens.
- Adicionamos um limite superior LRU ao cache de mensagens.
- Novo design da tela de abertura e do fluxo de integração.

## 1.1.1 · 2026-04-11

### Novos recursos

- O painel de histórico do chat agora possui um botão “Nova conversa” para facilitar a operação.
- A funcionalidade de banco de dados foi muito ampliada: suporte a Redis e MariaDB, nova confirmação de edição de células, badges de contagem de tabelas e possibilidade de abrir o painel de banco de dados diretamente pelo chat.
- A conversa de IA permite alternar entre os modos Plan/Agent para um fluxo mais suave.

### Correções e otimizações

- Corrigimos a conclusão de código repetida (conclusão com Tab).
- Corrigimos o salto de página ao focar a janela do navegador de arquivos.
- Corrigimos falsos relatos de desconexão ao minimizar a janela.
- Corrigimos vários bugs, como indexação de imagens, vazamento de memória IPC e tempos limite de LLM no chat.
- Corrigimos a tela branca causada pelo empacotamento do React e otimizamos o tamanho do pacote.
- Corrigimos vários problemas, como painéis vazios e desfazer no verificador CSS.
- Atualizamos para TypeScript 6.0 e Electron 41.2.0 para maior estabilidade geral.
- Fizemos uma revisão abrangente da interface: unificamos fundos e bordas dos cartões de ferramentas, alinhamos ícones das abas do editor e corrigimos a rolagem de blocos de código de diff, entre outros.

## 1.1.0 · 2026-04-09

### Novos recursos

- **Conclusão de código gratuita**: todos os usuários agora podem usar a conclusão de código por IA gratuitamente, sem configuração adicional.
- **Navegador integrado muito aprimorado**: oferece simulação de dispositivos (visualização em celular/tablet), títulos e ícones dinâmicos de abas, controle de zoom, inspetor CSS otimizado e gravação em tempo real de eventos de animação/transição.
- **Memória de conversa mais inteligente**: novo mecanismo automático de deduplicação e mesclagem para que a IA recupere conteúdo anterior com mais precisão e evite armazenamento duplicado.
- **Botão de alternância da barra lateral**: adicionamos um botão rápido de alternância na barra de título.
- **Otimização da lista de tarefas**: oferece mesclagem de tarefas, ordenação por prioridade e novas animações de transição.
- **Painel de equipe redesenhado**: novo design de tema escuro e carregamento de página mais rápido.
- **Carregamento sob demanda de mensagens de conversa**: históricos longos não são mais carregados de uma vez, acelerando a abertura.
- **Mecanismo de cache de API**: adicionamos cache da Responses API para reduzir solicitações duplicadas e economizar tokens.

### Melhorias

- Atualização do backend do editor: Electron atualizado para 41.2.0 e TypeScript para 6.0, proporcionando operação mais estável e fluida.
- Redesenhamos a interface de chamadas de ferramentas de IA, unificando estilos de cartões para operações de arquivo, ferramentas MCP etc.
- Otimizamos o diff de código: corrigimos rolagem no estado recolhido, barras horizontais e exibição da cor de fundo.
- Otimizamos notificações do sistema: evitamos envios duplicados e não reportamos desconexões ao minimizar.
- Otimizamos a detecção de comandos do terminal para identificar com mais precisão se os comandos foram executados.
- Melhoramos o desempenho de inicialização otimizando o fluxo de início e a renderização da lista de conversas.
- Evitamos estouro de memória em segundo plano limpando automaticamente a memória acumulada durante operações prolongadas.

### Correções

- Corrigimos mensagens enfileiradas que podiam ser enviadas para a thread errada ao alternar entre threads de conversa.
- Corrigimos a exclusão de um anexo de imagem que podia excluir outros anexos de arquivo.
- Corrigimos processos em segundo plano que continuavam executando após um tempo limite de resposta da IA.
- Corrigimos o problema de compatibilidade do TrustedHTML que causava páginas em branco.
- Corrigimos cliques em links do navegador integrado que não abriam novas páginas corretamente.
- Corrigimos botões de opção que ocasionalmente não apareciam ao fazer perguntas à IA.
- Corrigimos ícones desalinhados das abas do editor.

## 1.0.9 · 2026-04-03

### Novos recursos

- **Automação do navegador integrado**: integramos ferramentas de navegador CDP (captura de tela, clique, entrada, navegação, snapshot do DOM e registro do console); o Agent de IA pode operar páginas do navegador diretamente.
- **Simulação de viewport do dispositivo**: o navegador integrado pode simular diferentes resoluções (celular/tablet/desktop) e oferece uma lista de dispositivos rolável.
- **Gerenciamento de abas do navegador**: título/ícone dinâmicos, controle de zoom, troca entre várias abas e abertura rápida do painel do navegador pela caixa de entrada.
- **Chamadas paralelas de várias ferramentas**: permite que a IA retorne várias chamadas de ferramentas para execução paralela.
- **Botão de alternância da barra lateral na barra de título**.
- **Troca de painel Entanglement**: permite alternar painéis de forma independente e alinhar automaticamente ao ajustar a barra lateral.

### Correções

- Detecção de conclusão de comandos do terminal: habilitamos o protocolo OSC 633;D, corrigimos a limpeza ANSI e aceleramos o julgamento heurístico.
- Supressão de notificações do sistema de colegas: subthreads não enviam mais notificações irrelevantes ao sistema operacional.
- Substituição do modo Entanglement: o modo selecionado pelo usuário não é mais substituído silenciosamente pelo modo de agendamento.
- Vazamento de intenção: rótulos de intenção no modo causal do Entanglement não vazam mais para o texto exibido.

### Otimizações

- Desempenho de inicialização: otimização O(n) do chat e persistência de estatísticas de diff.
- Interface da ferramenta de terminal: otimizamos margens internas da barra de título/barra inferior e corrigimos o raio dos cantos do botão “Abrir no navegador”.
- Posicionamento do painel do navegador: usamos floating-ui para eliminar oscilação/deslocamento ao abrir.
