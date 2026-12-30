---
name: dificuldade
description: Mede e ajusta a dificuldade de um jogo com jogadores simulados e com a opinião de quem jogou. Use quando disserem que está fácil, difícil, chato, injusto ou frenético, ou ao fechar uma missão.
---

# Dificuldade

## 1. Ouça certo
"Fácil" costuma ser falta de ameaça ativa. "Difícil" pode ser golpe sem aviso, ritmo sem respiro ou objetivo confuso. Ache no código **por que**, antes de mexer em número.

## 2. Meça
Use os jogadores simulados do jogo; se não existem, crie sobre a simulação sem tela. No mínimo 40 partidas por perfil:

| Perfil | Como joga | Esperado |
|---|---|---|
| bom | reage em cerca de 0,25 s, lê os avisos | morre 1 a 2 vezes |
| iniciante | demora, erra, esquece botão | morre 4 a 6 e quase sempre termina |
| só anda, só desvia, aperta tudo, parado | uma ação só | **não termina**, ou chega ao fim sem vencer |

Anote mortes, tempo, onde morre e quanto do aviso apareceu na tela. Um ponto que concentra as mortes é pico ou injustiça.

## 3. Ajuste nesta ordem
- **Mais difícil:** inimigo que age, combinação nova, risco com prêmio, pressão que cresce. Mais quantidade por último. Para escolher a regra nova: `pulpo-games:mecanicas-de-diversao`.
- **Mais fácil:** mais aviso, mais respiro entre golpes, checkpoint perto, menos acertos no chefe. Mantenha a velocidade e a emoção.

Mexa em poucos números de cada vez e meça de novo com os mesmos jogadores.

## 4. Confie em gente
Simulado e gente discordam sempre. Uma fase medida em 1 morte já foi sentida como "muito difícil e frenética". Vale quem jogou: recalibre os perfis por ele. Se ele disser "deixa assim", registre no `ESTUDIO.md` e não mexa mais.
