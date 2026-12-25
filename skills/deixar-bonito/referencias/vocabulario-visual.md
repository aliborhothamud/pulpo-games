# Vocabulário visual: do defeito ao pedido

"Deixa realista" e "deixa mais bonito" não dizem o que fazer. Este guia troca o elogio pelo nome da técnica.
Quem usa: `arte` escolhe, `efeitos-visuais`, `cenografo` e `modelista` aplicam, `desempenho` mede.

**Origem:** as 12 técnicas e a ideia de nomeá-las vêm de um vídeo de @nabushhh no X (24/12/2026), visto em 25/12/2026.
Os limites, os pesos e as versões leves são nossos. **Peso é estimativa até alguém medir no jogo:** meça antes de decidir.

## Como pedir
1. **Nomeie o defeito antes da técnica.** "O carro parece flutuar", nunca "está feio". Sem defeito visível, não há pedido.
2. **Antes de aplicar, meça no jogo rodando se a técnica já existe e com que força.** O número escrito no código pode ser trocado por outra parte durante a partida. Se já existe forte, o defeito é outro, ou está em outro personagem.
3. **Pedido completo = técnica + objeto + efeito + limite.** "Sombra suave e direcional nos carros, para prendê-los no chão, sem escurecer a pista."
4. **Ordem fixa:** superfície, luz e sombra, água, ar, brilho e, por último, tons. Mudar os tons antes obriga a refazer o resto.
5. **Uma técnica por vez, na mesma cena e na mesma câmera,** com antes e depois lado a lado. Não melhorou a olho? Tire.
6. **Meça o tempo por quadro antes e depois,** no aparelho mais fraco que o jogo atende. Técnica que derruba a fluidez sai ou entra na versão leve.

## As 12 técnicas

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
| **Sombra suave e direcional** (*soft directional shadows*) | objeto flutuando | todas seguem o mesmo sol; a sombra da heroína mostra onde ela vai cair | médio a pesado | mancha escura no chão, só no elenco |
| **Luz atravessando** (*subsurface scattering*) | tecido, folha ou orelha mortos contra o sol | só no que é fino, e com a luz por trás | médio | cor mais quente e clara quando a luz vem de trás |
| **Luz de borda** (*fresnel rim light*) | personagem sumindo no fundo | primeiro na heroína e no inimigo; se o cenário todo tem, ninguém se destaca | leve | contorno claro no modelo; em personagem preto ou muito escuro, comece por ele, porque a luz de borda quase não aparece |

### Água
| Técnica | Defeito que resolve | Regra | Peso | Versão leve |
|---|---|---|---|---|
| **Reflexo plano** (*planar reflection*) | água ou piso molhado que parece tinta | só em superfície plana e calma que seja a estrela da cena; uma por vez | pesado: desenha a cena de novo | céu refletido, ou cópia invertida só do marco |
| **Cáusticas** (*water caustics*) | fundo raso parado | só em água rasa, com o fundo à vista; lento, para não parecer aviso | médio | textura animada no fundo |

### Ar, brilho e tons
| Técnica | Defeito que resolve | Regra | Peso | Versão leve |
|---|---|---|---|---|
| **Névoa com volume** (*volumetric fog*) | longe e perto parecem colados | separa as distâncias e nunca cobre aviso de golpe nem o caminho | pesado | névoa por distância e morros mais claros ao fundo |
| **Brilho** (*emissive bloom*) | fogo e lâmpada parecem plástico | só no que emite luz; se tudo brilha, nada brilha | pesado em celular | halo pintado atrás da luz |
| **Tons de cinema** (*ACES filmic tone mapping*) | claros estourados, contraste duro | é o último passo; ele muda as cores, então confira a paleta de novo | leve | exposição e cores ajustadas à mão |

## Realista é uma escolha, não a meta
O diretor `arte` marca na ficha do jogo quais das 12 valem ali, e por quê. Usar todas não é nota maior.
- **Desenho animado:** comece por luz de borda, ruído discreto, sombra no elenco e névoa simples. Rugosidade e relevo costumam brigar com o traço.
- **Realista:** superfície e sombra primeiro. Sem elas, brilho e tons só enfeitam o defeito.
- **Celular:** antes de um efeito pesado, prove a versão leve. Muitas vezes ninguém nota a diferença.

A técnica melhora material e luz. Ela não cria silhueta, proporção nem composição: modelo fraco com 12 efeitos continua fraco.

## Modelo de pedido
```
Cena e câmera: <a mesma da foto de antes>
Defeito: <o que se vê, em uma frase>
Já existe hoje: <valor medido no jogo rodando, ou "não">
Técnica: <uma das 12>, em <objeto>, para <efeito esperado>
Não pode: <esconder aviso, mudar a paleta, passar de X ms por quadro>
Versão leve: <o que aparece em aparelho fraco>
Prova: foto antes e depois, e tempo por quadro nos dois
```
