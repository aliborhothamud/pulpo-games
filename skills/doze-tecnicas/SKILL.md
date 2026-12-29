---
name: doze-tecnicas
description: As 12 técnicas visuais obrigatórias da PULPO GAMES, do ruído procedural à correção de cor, com pedido pronto, prova e versão leve para celular. Use em toda arte final, em toda missão nova e quando pedirem para melhorar o gráfico, a luz, o chão, a água, a velocidade ou o acabamento de um jogo 3D.
---

# As 12 técnicas

**Dono:** `efeitos-visuais` aplica e mantém a ficha. `arte` aprova. `desempenho` mede. `revisor` barra a entrega sem ficha.

**Regra:** as 12 entram por padrão em todo jogo 3D do estúdio, na versão cheia ou na leve. Quem precisa de motivo é a que fica de fora.
Entrar não é exagerar: num jogo de traço de desenho, quase todas entram discretas.

## A ficha: `docs/TECNICAS.md`
Uma por jogo, criada na primeira arte final pelo modelo `modelos/TECNICAS.md`, ao lado deste arquivo. Cada técnica tem um estado:
- **cheia** ou **leve**, com a foto de antes e depois e o tempo por quadro;
- **fora**, com o motivo em uma linha. Só três motivos valem: a cena não tem onde usar (não há água, não há lâmpada), brigou com o traço em teste com foto, ou derrubou a fluidez até na versão leve;
- **falta**, ainda não feita. Com alguma em **falta**, a arte final não está pronta.

Missão nova relê a ficha: o que estava fora por falta de cena pode ter entrado.

## A ordem
Uma por vez, na mesma cena e na mesma câmera. Cada uma ganha uma chave de 0 a 1 no código, para comparar e para desligar em aparelho fraco.
Chão, luz, água, ar, movimento e, por último, cor. Mudar a cor antes obriga a refazer o resto.

| # | Técnica | Defeito que resolve | Pedido | Versão leve |
|---|---|---|---|---|
| 1 | **Ruído procedural** (*procedural noise*) | chão ou parede de uma cor só | "Troque o chão liso por <material> com ruído em várias escalas: manchas grandes, médias e grão" | variação de cor por vértice |
| 2 | **Mapa de normais** (*normal map*) | superfície sem relevo de perto | "Calcule o relevo fino pelo mesmo ruído; roda e pé deixam marca que pega luz de um lado e sombra do outro" | marca pintada na textura |
| 3 | **Mapa de rugosidade** (*roughness map*) | tudo com brilho de plástico | "Dê a cada superfície a sua rugosidade: <molhado> quase liso, <pano> fosco, <borracha> sem brilho" | um valor por material |
| 4 | **Oclusão de ambiente** (*ambient occlusion*) | peças soltas, cantos claros | "Escureça onde a luz do céu não chega: embaixo da heroína, das caixas e das árvores" | pré-pintada no vértice |
| 5 | **Céu HDRI** (*HDRI sky*) | luz branca, sem hora do dia | "A cor da luz da cena inteira sai do céu: sol, horizonte e alto, cada um com a sua cor" | três cores tiradas do céu: sol, céu e chão |
| 6 | **Sombras suaves** (*soft shadows*) | objeto flutuando | "Sombra do sol com borda que amolece longe do objeto; todas seguem o mesmo sol" | mancha macia, só no elenco |
| 7 | **Reflexo planar** (*planar reflection*) | água ou piso molhado que parece tinta | "Desenhe a cena espelhada no plano da água, mais forte em ângulo raso" | céu refletido e cópia só do marco |
| 8 | **Dispersão de luz** (*subsurface scattering*) | folha, orelha, onda ou pano mortos contra o sol | "Clareie o lado de sombra do que é fino, com tom quente, quando a câmera olha para o sol" | cor mais quente quando a luz vem de trás |
| 9 | **Partículas** (*particles*) | movimento sem consequência | "Roda, pé e golpe levantam <poeira, água, folha>; a posição sai do tempo, sem simular" | menos grãos, mesmo desenho |
| 10 | **Luz volumétrica** (*volumetric light*) | ar vazio, longe e perto colados | "Mostre o facho de <sol, farol, lâmpada> cortando a névoa, sumindo com a distância" | névoa por distância e facho em plano |
| 11 | **Desfoque de movimento** (*motion blur*) | velocidade que não se sente | "Borre o que passa pela câmera conforme a velocidade; a heroína fica nítida" | riscos nas bordas da tela, só em corrida |
| 12 | **Correção de cor** (*color grading*) | imagem lavada ou estourada | "Sombras frias, luzes quentes, brilho no que emite luz, canto escurecido; comprima o claro sem mudar a cor" | tabela de cor única, no fim |

Limite, peso e três técnicas de apoio (luz de borda, cáusticas e brilho): `referencias/vocabulario-visual.md`, na skill `pulpo-games:deixar-bonito`.

## Num jogo que já existe
Aprendido ao pôr as 12 num jogo de desenho em three.js já pronto, em 29/12/2026:
- **Uma camada só, atrás de uma chave.** Desligada, a imagem sai idêntica à de antes: compare as duas, não confie.
- **Entre pela fábrica de materiais,** não peça por peça. Assim chão, mata e elenco ganham luz e névoa juntos.
- **Em luz de degraus, o relevo entra como diferença suave somada por cima.** Se ele mexer no degrau, vira mancha.
- **Heroína e perigo ficam fora do desfoque.** Aviso no chão, como faixa e seta, perde o reflexo, mas não a cor.
- **Olhe uma por vez antes de ligar todas.** Juntas, névoa, brilho e céu lavam os pretos: baixe a névoa antes de subir o contraste.
- **Cor estranha que brilha** costuma ser conta inválida num ponto só, espalhada pelo brilho. Trate a origem.

## O que nenhuma pode fazer
- Esconder aviso de golpe, prêmio, buraco ou caminho. A leitura do jogo ganha de qualquer efeito.
- Mudar o significado de uma cor da paleta.
- Mudar a simulação: o resultado dos jogadores simulados continua o mesmo.
- Borrar ou tremer para quem ligou "reduzir movimento".
- Passar do tempo por quadro do aparelho mais fraco que o jogo atende. Aí entra a versão leve.

Técnica melhora material e luz. Modelo fraco com 12 efeitos continua fraco: silhueta e proporção vêm antes.

## Pronto quando
- [ ] `docs/TECNICAS.md` existe e nenhuma técnica está em **falta**
- [ ] Toda **fora** tem um dos três motivos
- [ ] Foto de antes e depois de cada uma, na mesma câmera, aberta e olhada
- [ ] Tempo por quadro com todas ligadas, dito o aparelho; celular não testado aparece como **não testado**
- [ ] Avisos e perigos legíveis em pé e deitado, com todas ligadas
