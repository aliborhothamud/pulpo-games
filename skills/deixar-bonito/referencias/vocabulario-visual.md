# Vocabulário visual: do defeito ao pedido

"Deixa realista" e "deixa mais bonito" não dizem o que fazer. Este guia troca o elogio pelo nome da técnica.
Quem usa: `efeitos-visuais` é o dono; `arte` aprova, `cenografo` e `modelista` ajudam, `desempenho` mede.
**As 12 obrigatórias, com pedido pronto e ficha, estão na skill `pulpo-games:doze-tecnicas`.** Aqui ficam limites, pesos e três de apoio (●).

**Origem:** a primeira lista e a ideia de nomear as técnicas vêm de um vídeo de @nabushhh no X (24/12/2026), visto em 25/12/2026.
Em 29/12/2026 entraram céu HDRI, partículas e desfoque de movimento, e a lista de 12 passou a ser a do vídeo do rali.
Os limites, os pesos e as versões leves são nossos. **Peso é estimativa até alguém medir no jogo:** meça antes de decidir.

## Como pedir
1. **Nomeie o defeito antes da técnica.** "O carro parece flutuar", nunca "está feio". Sem defeito visível, não há pedido.
2. **Antes de aplicar, meça no jogo rodando se a técnica já existe e com que força.** O número escrito no código pode ser trocado por outra parte durante a partida. Se já existe forte, o defeito é outro, ou está em outro personagem.
3. **Pedido completo = técnica + objeto + efeito + limite.** "Sombra suave e direcional nos carros, para prendê-los no chão, sem escurecer a pista."
4. **Ordem fixa:** superfície, luz e sombra, água, ar, movimento, brilho e, por último, cor. Mudar a cor antes obriga a refazer o resto.
5. **Uma técnica por vez, na mesma cena e na mesma câmera,** com antes e depois lado a lado. Não melhorou a olho? Tire.
6. **Meça o tempo por quadro antes e depois,** no aparelho mais fraco que o jogo atende. Técnica que derruba a fluidez sai ou entra na versão leve.

## As técnicas

### Superfície
| Técnica | Defeito que resolve | Regra | Peso | Versão leve |
|---|---|---|---|---|
| **Ruído procedural** | chão ou parede lisa, de uma cor só | nenhuma área grande fica chapada por descuido; o ruído nunca esconde perigo, prêmio ou caminho | leve | variação de cor por vértice |
| **Relevo** (*normal mapping*) | pedra, tronco ou muro sem rachadura | só no que se vê de perto; não muda a silhueta, então não conserta forma ruim | médio | rachadura pintada na textura |
| **Rugosidade** (*roughness map*) | tudo com o mesmo brilho de plástico | cada material brilha do seu jeito; novo e gasto nunca iguais | médio | um valor por material, sem mapa |

### Luz e sombra
| Técnica | Defeito que resolve | Regra | Peso | Versão leve |
|---|---|---|---|---|
| **Oclusão ambiente** (*ambient occlusion*) | cantos e frestas claros, peças soltas | escurece encontro e fresta, nunca a superfície inteira | pesado em tempo real | pré-pintada no vértice ou na textura |
| **Céu HDRI** (*HDRI sky*) | luz branca, cena sem hora do dia | a luz da cena sai do céu desenhado; céu e luz nunca se contradizem | leve a médio | três cores tiradas do céu: sol, alto e chão |
| **Sombra suave e direcional** (*soft directional shadows*) | objeto flutuando | todas seguem o mesmo sol; a sombra da heroína mostra onde ela vai cair | médio a pesado | mancha escura no chão, só no elenco |
| **Luz atravessando** (*subsurface scattering*) | tecido, folha ou orelha mortos contra o sol | só no que é fino, e com a luz por trás | médio | cor mais quente e clara quando a luz vem de trás |
| **Luz de borda** ● (*fresnel rim light*) | personagem sumindo no fundo | primeiro na heroína e no inimigo; se o cenário todo tem, ninguém se destaca | leve | contorno claro no modelo; em personagem preto ou muito escuro, comece por ele, porque a luz de borda quase não aparece |

### Água
| Técnica | Defeito que resolve | Regra | Peso | Versão leve |
|---|---|---|---|---|
| **Reflexo plano** (*planar reflection*) | água ou piso molhado que parece tinta | só em superfície plana e calma que seja a estrela da cena; uma por vez | pesado: desenha a cena de novo | céu refletido, ou cópia invertida só do marco |
| **Cáusticas** ● (*water caustics*) | fundo raso parado | só em água rasa, com o fundo à vista; lento, para não parecer aviso | médio | textura animada no fundo |

### Ar, movimento, brilho e cor
| Técnica | Defeito que resolve | Regra | Peso | Versão leve |
|---|---|---|---|---|
| **Névoa e luz com volume** (*volumetric light*) | longe e perto parecem colados | separa as distâncias e nunca cobre aviso de golpe nem o caminho | pesado | névoa por distância e morros mais claros ao fundo |
| **Partículas** (*particles*) | roda, pé e golpe sem consequência | nascem de uma causa e somem rápido; nunca na frente de aviso | leve a médio | menos grãos, mesmo desenho |
| **Desfoque de movimento** (*motion blur*) | velocidade que não se sente | borra o cenário, nunca a heroína nem o perigo; respeita "reduzir movimento" | pesado em celular | riscos nas bordas da tela, só em corrida |
| **Brilho** ● (*emissive bloom*) | fogo e lâmpada parecem plástico | só no que emite luz; se tudo brilha, nada brilha | pesado em celular | halo pintado atrás da luz |
| **Correção de cor** (*color grading*, com *ACES filmic tone mapping*) | claros estourados, contraste duro | é o último passo; ele muda as cores, então confira a paleta de novo | leve | exposição e cores ajustadas à mão |

## Realista é uma escolha, não a meta
As 12 entram por padrão, mas a **força** muda com o estilo, e é o diretor `arte` quem aprova. Entrar forte em tudo não é nota maior.
- **Desenho animado:** comece por luz de borda, ruído discreto, sombra no elenco e névoa simples. Rugosidade e relevo costumam brigar com o traço: entram bem fracos, e só saem depois de testados com foto.
- **Realista:** superfície e sombra primeiro. Sem elas, brilho e tons só enfeitam o defeito.
- **Celular:** antes de um efeito pesado, prove a versão leve. Muitas vezes ninguém nota a diferença.

A técnica melhora material e luz. Ela não cria silhueta, proporção nem composição: modelo fraco com 12 efeitos continua fraco.

## Modelo de pedido
```
Cena e câmera: <a mesma da foto de antes>
Defeito: <o que se vê, em uma frase>
Já existe hoje: <valor medido no jogo rodando, ou "não">
Técnica: <uma das 12, ou de apoio>, em <objeto>, para <efeito esperado>
Não pode: <esconder aviso, mudar a paleta, passar de X ms por quadro>
Versão leve: <o que aparece em aparelho fraco>
Prova: foto antes e depois, e tempo por quadro nos dois
```
