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

## Os comandos (`skills/`)
| Comando | Para |
|---|---|
| `/pulpo-games:poc` | da ideia solta a uma prova jogável, para saber se é gostoso |
| `/pulpo-games:novo-jogo` | da PoC aprovada à ficha do jogo e às primeiras missões |
| `/pulpo-games:nova-missao` | missão nova ou revamp, do briefing à prévia |
| `/pulpo-games:reuniao` | diretores acham conflitos, produtor decide |
| `/pulpo-games:dificuldade` | medir e ajustar o "está fácil" ou "difícil" |
| `/pulpo-games:tela-limpa` | tirar mensagem, seta e botão demais |
| `/pulpo-games:deixar-bonito` | arte final com imagem-alvo e comparação por foto |
| `/pulpo-games:doze-tecnicas` | as 12 técnicas visuais que entram em todo jogo, com pedido pronto, ficha e versão leve |
| `/pulpo-games:revisao` | conferir antes de mostrar ou publicar |
| `/pulpo-games:mecanicas-de-diversao` | "está sem graça": acha o que falta entre 20 mecânicas, como risco com prêmio, sequência e volta rápida |
| `/pulpo-games:generos` | 69 fichas do que cada gênero já resolveu, da corrida à fazenda |
| `/pulpo-games:mudar` | mudar sem estragar o que você gostou, com painel de ajuste e ponto de volta |
| `/pulpo-games:cortar` | o que cortar, o que polir e quando parar de pôr novidade |
| `/pulpo-games:madrugada` | trabalhar enquanto você dorme e deixar uma versão para testar |

`regras-do-estudio` guarda as 21 regras e os modelos de ficha, briefing e plano. Todos os agentes a carregam.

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

**De terceiros:** as fichas de `skills/generos/` e partes de `mudar` e `cortar` vêm do [Claude Code Game Studios](https://github.com/Donchitos/Claude-Code-Game-Studios), de Donchitos. Elas continuam só na licença MIT dele, em `licencas/claude-code-game-studios-MIT.txt`.

A lista de `skills/mecanicas-de-diversao/` parte das 20 mecânicas reunidas por [@gognaa](https://x.com/gognaa/status/2137959034422776174); o texto é nosso.

A licença não cobre a marca: o nome Pulpo, o polvo, a *Capivara do Djanho* e os seus personagens, imagens e vídeos continuam reservados.
