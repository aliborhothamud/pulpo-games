# PULPO GAMES

Um estúdio de jogos em forma de plugin para o Claude Code. Você é o dono; o estúdio cria, discute, constrói, mede e te entrega para jogar.
Nasceu da produção da *Capivara do Djanho*, jogo 3D de seis missões.

## O time (`agents/`)
| Agente | Faz |
|---|---|
| `maestro` | fala com você e conduz o resto |
| `aventura` `experiencia` `historia` `cena` `personagem` `arte` `cenario` `som` `tecnica` `marketing` | os dez diretores: criam em paralelo e criticam uns aos outros |
| `produtor` | resolve os conflitos e escreve o plano |
| `revisor` | não fez nada e não acredita em ninguém |

### Os times
| Diretor | Time |
|---|---|
| `aventura` | `fases`, `inimigos` |
| `experiencia` | `interface`, `novato` |
| `historia` | `dialogos` |
| `cena` | sem time próprio |
| `personagem` | `modelista`, `animador` |
| `cenario` | `cenografo` |
| `arte` | `efeitos-visuais` |
| `som` | `compositor`, `sonoplasta` |
| `tecnica` | `construtor`, `desempenho` |
| `marketing` | `clipes` |

O time faz, o diretor revisa, o conselho critica o conjunto, o produtor decide e o dono aprova.

## Os comandos, na ordem em que você usa

Não precisa decorar nenhum. Fale normalmente com o `maestro` e ele escolhe o comando. As frases abaixo são exemplos.

### 1. Tenho uma ideia

**`/pulpo-games:poc`: testar se a ideia é gostosa**\
Você diz: *"queria um jogo de um passarinho que mergulha entre montanhas"*.\
O estúdio propõe dois ou três jeitos de jogar, você escolhe um, e ele constrói só a ação principal num cenário simples. Você joga e decide: vira jogo, tenta mais uma vez ou vai para o lixo.

**`/pulpo-games:guia-de-generos`: lembrar o que não pode faltar**\
Você diz: *"o que não pode faltar num jogo de corrida?"*.\
São 69 fichas, da corrida à fazenda, com o que quem gosta daquele tipo de jogo já espera. Serve também para misturar dois tipos num jogo só.

**`/pulpo-games:novo-jogo`: transformar a ideia aprovada em jogo**\
Você diz: *"gostei, vamos fazer esse jogo"*.\
Nasce a ficha do jogo, com o que você aprovou, e uma proposta de três missões curtas para começar.

### 2. Estou construindo

**`/pulpo-games:nova-missao`: criar ou refazer uma fase**\
Você diz: *"quero uma fase no meio da enchente"*.\
Os diretores criam em paralelo, discutem, e você recebe um plano curto para aprovar. Só depois do seu ok alguém programa.

**`/pulpo-games:reuniao`: pôr os diretores para discutir**\
Você diz: *"o que vocês acham do jogo até aqui?"*.\
Cada diretor critica o trabalho dos outros, e o produtor decide os conflitos. O que muda o rumo do jogo volta para você.

**`/pulpo-games:madrugada`: trabalhar enquanto você dorme**\
Você diz: *"vou dormir, continua aí"*.\
O estúdio combina antes o que pode e o que não pode mudar, trabalha sem perguntar e deixa uma versão que abre, com um resumo do que mudou.

### 3. Joguei e quero mudar

**`/pulpo-games:mudar-sem-estragar`: ajustar sem perder o que já está bom**\
Você diz: *"deixa o voo mais rápido"*.\
O estúdio guarda uma lista do que você já elogiou. Se a mudança mexer em algo dela, ele pergunta antes. Você também pode ajustar os números com o dedo, num painel, ou pedir *"volta como estava"*.

**`/pulpo-games:mecanicas-de-diversao`: descobrir por que está sem graça**\
Você diz: *"está bonito, mas não dá vontade de jogar de novo"*.\
Ele acha o que falta entre 20 ideias conhecidas, como o caminho perigoso que paga mais ou a volta rápida depois de perder, e propõe uma, não todas. Só entra no jogo com o seu ok.

**`/pulpo-games:dificuldade`: acertar o fácil e o difícil**\
Você diz: *"está muito difícil"*.\
Jogadores simulados, do bom ao iniciante, jogam dezenas de partidas e mostram onde se morre. O ajuste é medido antes e depois, e a sua opinião vale mais que a deles.

**`/pulpo-games:tela-limpa`: tirar o que atrapalha a vista**\
Você diz: *"tem coisa demais na tela"*.\
Ele mede por quanto tempo aparecem textos, setas e avisos, e corta até sobrar uma mensagem por vez.

### 4. Quero acabar bem

**`/pulpo-games:deixar-bonito`: trocar o protótipo pela arte final**\
Você diz: *"ainda parece feito de blocos"*.\
Você aprova uma imagem de como deve ficar, e o jogo é comparado com ela, foto a foto, até chegar perto.

**`/pulpo-games:ferramentas-de-criacao`: achar a ferramenta para o que falta**\
Você diz: *"preciso de uma música, que programa eu uso?"*.\
Ele escolhe entre 14 projetos abertos de modelo 3D, animação, música, voz, teste e trailer. Confere se roda no seu computador e se a licença deixa publicar, e só instala com o seu ok. Nenhum deles vem no plugin.

**`/pulpo-games:doze-tecnicas`: não esquecer nada no visual**\
Você diz: *"melhora a luz e a água"*.\
São 12 técnicas que todo jogo 3D do estúdio recebe, cada uma com versão leve para celular fraco. A que fica de fora precisa de motivo.

**`/pulpo-games:revisao`: conferir antes de mostrar**\
Você diz: *"posso mandar para os amigos?"*.\
Alguém que não construiu nada joga, mede, tira fotos e diz o que ainda trava.

**`/pulpo-games:cortar-para-terminar`: decidir o que fica de fora**\
Você diz: *"o que falta para acabar?"*.\
Ele separa o que está pronto do que está pela metade, propõe o que cortar e o que só precisa de polimento. Quem corta é você.

`regras-do-estudio` não é um comando para chamar: são as 21 regras que todos os agentes seguem, com os modelos de ficha, briefing e plano.

Para montar outro tipo de estúdio com o mesmo modelo: `docs/ANATOMIA-DE-UM-ESTUDIO.md`.

## Usar
```
claude plugin marketplace add aliborhothamud/pulpo-games
claude plugin install pulpo-games@pulpo-games
claude --agent pulpo-games:maestro
```
Abra o último comando dentro da pasta do seu jogo, mesmo vazia, e diga o que quer criar. Para receber versão nova: `claude plugin marketplace update pulpo-games` e `claude plugin update pulpo-games@pulpo-games`.

## Opcional: ajuda para three.js
Se o seu jogo usa three.js, os especialistas aproveitam as [threejs-skills](https://github.com/CloudAI-X/threejs-skills), de CloudAI-X (MIT), quando você as tem instaladas. Elas não vêm no plugin, e tudo funciona sem elas.

## O que ainda não tem
O motor: base 3D, controles de toque, jogadores simulados e medidores continuam no repo da Capivara. Até saírem de lá, o plugin ensina a criar essas peças, mas não as entrega prontas.

## Licença
[MIT com Commons Clause](LICENSE): use, mude e distribua de graça, mantendo o aviso de direitos autorais. **Vender não pode:** nem o plugin, nem uma versão modificada, nem um produto ou serviço pago cujo valor venha principalmente dele. O texto que vale é o do arquivo `LICENSE`.

A licença trata do plugin, não dos jogos que você cria com ele.

**De terceiros:** as fichas de `skills/guia-de-generos/` e partes de `mudar-sem-estragar` e `cortar-para-terminar` vêm do [Claude Code Game Studios](https://github.com/Donchitos/Claude-Code-Game-Studios), de Donchitos. Elas continuam só na licença MIT dele, em `licencas/claude-code-game-studios-MIT.txt`.

A lista de `skills/mecanicas-de-diversao/` parte das 20 mecânicas reunidas por [@gognaa](https://x.com/gognaa/status/2137959034422776174); o texto é nosso.

A licença não cobre a marca: o nome Pulpo, o polvo, a *Capivara do Djanho* e os seus personagens, imagens e vídeos continuam reservados.
