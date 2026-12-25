---
name: nova-missao
description: Cria ou refaz uma missão, fase ou nível com o estúdio completo, em briefing, diretores, reunião, plano, aprovação, construção e revisão. Use quando pedirem missão nova, fase nova, episódio ou revamp de uma fase.
---

# Nova missão

Leia antes a skill `pulpo-games:regras-do-estudio` e o `ESTUDIO.md` do jogo. Sem ficha? Crie uma a partir do que o repo já mostra.

## Tamanho do time
- **Missão nova:** os oito diretores.
- **Revamp:** `aventura` e `tecnica`, mais quem o problema pedir. Descubra antes, no código e nos números, por que a fase falha.
- **Só visual:** `arte`, `cenario` e `personagem`. **Só um ajuste:** faça sem diretores.

## Passos
1. **Briefing** em `docs/<missao>/briefing.md`, pelo modelo, com o pedido fiel do dono e uma proposta para os diretores melhorarem.
2. **Diretores em paralelo,** pela ferramenta Agent, numa mensagem só. Cada um recebe o caminho do briefing e do próprio arquivo, nunca o rascunho dos outros.
3. **Reunião:** siga `pulpo-games:reuniao`.
4. **Plano:** o agente `produtor` escreve `docs/<missao>/PLANO.md`.
5. **PARE e mostre ao dono:** história, o que o jogador faz, clímax e o que muda, em até 15 linhas. Só continue com o ok dele.
6. **Construção:** um `construtor` para a base jogável. Mais de um só com arquivos separados no plano, cada um em sua cópia de trabalho.
7. **Conferência sua:** rode as provas de novo e olhe as fotos. Relato de agente não basta.
8. **Revisão:** siga `pulpo-games:revisao` e conserte o que trava.
9. **Prévia** para o dono jogar, com uma pergunta só. Registre as palavras dele no `ESTUDIO.md`.
10. **Imagens-alvo, com o jogo já divertido:** `cenario` faz as dos lugares e `personagem` as do elenco, em paralelo; `arte` confere se combinam; o dono aprova.
11. **Arte e som finais** a partir das imagens aprovadas, por `pulpo-games:deixar-bonito`. O link oficial só muda com o ok dele.
