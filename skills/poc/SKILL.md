---
name: poc
description: Transforma uma ideia solta de jogo numa prova de conceito jogável, com conversa curta, cenário simples, uma ação e teste, para descobrir se é gostoso antes de planejar o jogo. Use quando pedirem uma PoC, um protótipo, "testar uma ideia de jogo" ou "ver se fica divertido".
---

# PoC: da ideia a algo que se joga

Leia antes a skill `pulpo-games:regras-do-estudio`. Onde ela pede roteiro aprovado, aqui vale a ficha aprovada; onde pede blocos cinza, valem formas simples com cor e luz.
A PoC responde a **uma pergunta: a ação é gostosa?** Ela não é o começo do jogo pronto; pode ir para o lixo sem dó.

## 1. Conversa
Abra antes a ficha do gênero em `pulpo-games:guia-de-generos`: ela lembra o que quem gosta daquilo já espera.
Devolva a ideia em **dois ou três jeitos de jogar**, uma linha cada, diferentes na ação e não no enfeite. Diga qual prefere e por quê. O dono escolhe ou mistura.
Pergunte no máximo mais uma coisa, e só se a resposta mudar o que será construído. História, personagem e lista de missões ficam para depois.

## 2. Ficha
Escreva `FICHA.md` numa pasta nova, com seis linhas, e espere o ok do dono:
- **Ação:** o que a pessoa faz o tempo todo. Uma, no máximo duas.
- **O momento:** o segundo que ela mostraria a um amigo.
- **Peso:** como a coisa se move. "Demora a virar e afunda na freada", nunca "controle fluido".
- **Câmera:** distância, altura, o que ela faz na velocidade e no impacto, e o tamanho do herói na tela.
- **Cenário:** lugar, hora do dia, duas ou três cores e o que dá a escala.
- **Meta e recomeço:** como se ganha, o que encerra a partida em derrota (bater e voltar não é derrota) e a volta em cerca de 2 segundos, perto de onde caiu.

## 3. Cenário, antes da ação
O lugar decide se a ação tem graça: sem parede perto não há velocidade, sem algo de tamanho conhecido não há altura.
1. Lugar real? Confira em fonte como ele é e escreva na ficha **três coisas que fazem o lugar parecer ele mesmo**, com o link e se você abriu a página ou só leu o resumo da busca.
2. Monte em formas simples, na ordem: luz e céu, terreno, marco, objetos de escala, névoa para dar distância.
3. Ponha o herói parado, na câmera do jogo, e tire foto em pé e deitado. Dá para ver aonde ir? O herói se destaca do fundo? Se não, conserte antes de programar a ação.
4. Fotografe também no ponto e no ângulo do **momento**, e meça a distância do herói à parede ou ao chão mais próximo. Lugar bonito e largo demais não dá velocidade.

Formas simples **com cor e luz certas**, não tudo cinza. Desenho feito em código, como veios na pedra, pode entrar onde dá velocidade ou escala. Textura de imagem, modelo detalhado, personagem animado e imagem paga ficam de fora.

## 4. Ação
1. O movimento primeiro, sozinho no cenário. Só siga quando virar, acelerar e parar respondem como a linha **Peso**. Prove com três números tirados da ficha e uma tira de oito quadros seguidos do momento: ela mostra o que a foto solta esconde.
2. Depois a segunda ação, a meta, a derrota e o recomeço.
3. **Refaça as medidas do cenário depois do primeiro teste:** largura da passagem, distância entre marcos, altura da queda. Isso é esperado, não é retrabalho, e costuma ser o que mais melhora a PoC.
4. Som simples do movimento e do acerto, feito em código.

Funciona com dedo e com teclado, e mostra os controles por poucos segundos. Números do movimento num lugar só, com nome, mínimo e máximo: assim o dono pode mexer neles jogando, pelo painel da `pulpo-games:mudar-sem-estragar`. As contas do movimento ficam separadas do desenho, para um jogador simulado poder jogar.

## 5. Teste antes de mostrar
1. Jogadores simulados: um bom chega ao fim; quem fica parado e quem aperta tudo perdem.
2. Tire **doze fotos** jogando: início, momento, logo depois do momento, acerto, perigo e fim, cada uma em pé e deitado. Crie uma porta de teste que avance o jogo até cada instante. Abra todas.
3. Escreva as **três piores coisas**, conserte e fotografe de novo. Até três rodadas. No fim, alguém que não construiu olha as fotos e joga.
4. Meça quadros por segundo, diga em que aparelho e se bateu no teto da tela, com triângulos e chamadas de desenho. Celular que não foi testado aparece como **não testado**.

## 6. O dono joga e decide
Entregue: como abrir, o que fazer, o que ainda está fraco e o que não foi provado. Não diga que está divertido: isso só gente diz.
Pergunte **"dá vontade de jogar de novo?"** e grave a resposta com as palavras dele e a data. O que ele disse que gostou entra na lista **Manter** da ficha, com os números que seguram aquilo. Três saídas:
- **Vira jogo:** siga para `pulpo-games:novo-jogo`, com o movimento aprovado valendo como régua.
- **Mais uma tentativa:** mude uma coisa só, a que mais atrapalhou, pela `pulpo-games:mudar-sem-estragar`. Depois de duas tentativas, recomende outra ideia.
- **Lixo:** escreva em uma linha o que se aprendeu. Só apague a pasta se o dono pedir.

## Não entra na PoC
História, chefe, segunda fase, menu, placar guardado, música paga, voz e arte final. Deu vontade de pôr? Anote na ficha, em "se virar jogo".
Não publique e não gaste crédito sem o ok do dono.
