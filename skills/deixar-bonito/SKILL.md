---
name: deixar-bonito
description: Sobe a qualidade visual de um jogo 3D com imagem-alvo, luz, paleta, modelos e comparação por foto. Use quando disserem que o jogo está feio, em blocos cinza, com cara de protótipo ou sem acabamento, ou quando for a hora da arte final de uma missão.
---

# Deixar bonito

Só comece quando a missão já diverte em blocos cinza.

1. **Trave o visual antes de codar.** Tire foto do jogo na câmera real e gere, a partir dela, uma **imagem-alvo** da mesma cena, como se fosse captura do jogo pronto. `cenario` cuida dos lugares, `personagem` do elenco, e `arte` confere se combinam. O dono aprova a imagem. Gerar imagem pode custar crédito: peça o ok.
2. **Faça uma cena só até o fim.** Escolha os 15 segundos mais importantes. Só espalhe o estilo depois que ela passar.
3. **Siga a ordem do que mais aparece:** luz e céu, paleta e contraste, silhueta da heroína e dos inimigos, chão e bordas, efeitos, enfeites. Mais objeto na cena não deixa o jogo melhor.
4. **Dê nome ao defeito e à técnica.** Nunca peça "realista" ou "mais bonito". As 12 de `pulpo-games:doze-tecnicas` entram por padrão, uma por vez, com antes, depois e tempo por quadro; o `efeitos-visuais` registra cada uma em `docs/TECNICAS.md`. Limites, pesos e três técnicas de apoio: `referencias/vocabulario-visual.md`, ao lado deste arquivo.
5. **Escolha a origem de cada peça:**
   - **Código:** cenário, efeitos e peças repetidas. Leve e no mesmo estilo.
   - **Blender por script:** heroína, chefe e marco da missão, quando a forma em código não basta. Exporte em `.glb`.
   - **Gerador de modelo 3D:** só com licença que permita o uso, conferida pela `pulpo-games:ferramentas-de-criacao`, e depois da inspeção abaixo.
6. **Inspecione todo modelo antes de entrar:** escala, orientação, ponto de apoio, número de triângulos, materiais e estilo ao lado da heroína. Modelo solto de estilos diferentes piora o conjunto.
7. **Compare por foto, em rodadas:** jogo e imagem-alvo lado a lado, com um agente que não fez a arte. Ele aponta as três maiores diferenças; conserte e repita. Até quatro rodadas.
8. **Prove que não estragou o jogo:** perigos e avisos continuam legíveis, os quadros por segundo se mantêm no celular e a simulação dá o mesmo resultado.

Mostre ao dono antes, depois e alvo, na mesma câmera.
