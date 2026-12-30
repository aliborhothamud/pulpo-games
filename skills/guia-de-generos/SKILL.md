---
name: guia-de-generos
description: Traz o básico que cada gênero de jogo já resolveu, em 69 fichas curtas (corrida, plataforma, quebra-cabeça, cartas, fazenda, terror e outros), para o estúdio não reinventar nem esquecer o essencial. Use ao começar uma PoC ou um jogo novo, ao misturar dois gêneros, ou quando perguntarem "o que não pode faltar num jogo de X".
---

# Fichas de gênero

Leia antes a skill `pulpo-games:regras-do-estudio`.
Cada ficha diz o que quem gosta daquele gênero já espera, como a coisa deve se sentir na mão e as escolhas que mudam o jogo. É **ponto de partida, não receita**: a palavra do dono ganha sempre.

## Como usar
1. Ache o gênero pelo sentido, não pela palavra: "correr e pular buraco sem parar" é `endless-runner`. Abra **só** a ficha dele em `fichas/<nome>.md`.
2. Duas ideias juntas ("plataforma com ritmo")? Abra as duas e o arquivo `misturas.md`. Escreva qual gênero manda em cada parte: controle e câmera, morte e volta, progresso, regras. O **ponto de encontro**, onde a ação de um muda a regra do outro, é o que se constrói primeiro.
3. Nenhuma serve? Não force a mais parecida. Diga isso em uma linha e siga pela ideia do dono.
4. Traga só o que muda a construção, em português, num bloco **Gênero** de até seis linhas no total. Ele vai no fim da `FICHA.md` da PoC, depois das seis linhas dela, ou no `ESTUDIO.md`:
   - **Quem manda e onde se encontram:** só quando são dois gêneros.
   - **Não pode faltar:** duas ou três coisas de *Card defaults* e *Feel*.
   - **Quebramos de propósito:** o que este jogo faz diferente, e por quê. Na ficha do gênero, *Break it when* sugere quando isso funciona; o dono pode quebrar em outros casos.
   - **Fica para depois:** o que veio de *Later*.
5. As duas fichas se contradizem? Vale a do gênero que manda naquela parte.
6. Uma dúvida de verdade em *Choices that shape the pitch*? Pergunte **uma**, em palavras simples, com a sua sugestão; na PoC, ela conta como a pergunta da conversa inicial. O resto você escolhe e diz.

## O que ler com desconfiança
- As fichas são **hipóteses** de quem as escreveu, tiradas de entrevistas e manuais (`fontes.md`). As marcadas com *Research: needs primary research* têm pouca base: use com mais cuidado.
- Citam jogos famosos como exemplo. Vale a regra 19: inspirado, nunca copiado.
- Foram pensadas para teclado no computador. Dedo, celular em pé e deitado são por nossa conta.
- Usam palavras do projeto de origem: *chipset* é a ficha, *one-shot* é a primeira versão, *grow it* é fazer crescer, *brief* é o nosso briefing. Ignore ordens sobre arquivos ou linhas que aqui não existem (*Leads line*, *Skeleton line*).

## As fichas
- **Ação e corrida:** platformer · endless-runner · parkour · racing · skate-and-surf · flight · sailing · arcade-classic · arcade-sports · twin-stick-shooter · shoot-em-up · survivors-like · beat-em-up · character-action · fighting · first-person-shooter · battle-royale
- **Aventura e exploração:** action-adventure · metroidvania · soulslike · stealth · survival-crafting · survival-horror · extraction · dungeon-crawler · mining · sandbox · walking-sim
- **Papéis e partidas únicas:** action-rpg · turn-based-jrpg · tactical-rpg · creature-collector · action-roguelite · traditional-roguelike · mmo
- **Quebra-cabeça e palavra:** puzzle-platformer · grid-puzzle · logic-puzzle · physics-puzzle · falling-block-puzzle · hidden-object · word-game · trivia-quiz
- **Estratégia, cartas e tabuleiro:** turn-based-strategy · real-time-strategy · tower-defense · moba · auto-battler · card-battler · roguelike-deckbuilder · board-and-abstract
- **Calmo e gestão:** farming-life-sim · fishing · pet-raising · cozy-cleanup · city-builder · colony-sim · factory-automation · management-tycoon · idle-incremental
- **História:** visual-novel · point-and-click · detective
- **Ritmo, festa e gente junta:** rhythm · party-game · co-op · competitive-multiplayer · async-multiplayer · level-maker

As fichas, `misturas.md` e `fontes.md` são do [Claude Code Game Studios](https://github.com/Donchitos/Claude-Code-Game-Studios), de Donchitos, licença MIT, sem mudança no texto (`licencas/claude-code-game-studios-MIT.txt`).
