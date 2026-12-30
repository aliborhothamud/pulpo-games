---
name: mudar-sem-estragar
description: Muda um jogo que já agrada sem estragar o que o dono gostou, com lista do que não se mexe, painel de ajuste, ponto de volta e conferência curta. Use quando pedirem uma mudança depois de jogar ("deixa mais rápido", "põe mais inimigo", "tira isso"), quando quiserem ajustar números na mão ou quando disserem "volta como estava".
---

# Mudar sem estragar

Leia antes a skill `pulpo-games:regras-do-estudio` e a ficha do jogo (`ESTUDIO.md`, ou `FICHA.md` na PoC).
Missão nova ou refeita não é aqui: é `pulpo-games:nova-missao`.

## 1. As três listas
Na ficha do jogo, com as palavras do dono e a data:
- **Manter:** o que ele disse que gosta. Se um número segura aquilo, ele vai junto:
  `- "o mergulho tá gostoso" (25/12) · números: gravidade 14, puxada 0,35`
- **Evitar:** o que ele recusou. "Sem tremer a tela."
- **Fora:** o que ficou de fora de propósito.

Só entra o que ele **disse**. Silêncio não é aprovação.

## 2. Confira o pedido antes de tocar em qualquer coisa
Compare com Manter, depois Evitar, depois Fora. Bateu em alguma? **Pare e pergunte uma vez**, oferecendo um caminho que não mexe no que ele gosta:
> "Mais rápido muda o mergulho que você disse que tá gostoso. Mexo mesmo assim, ou deixo o voo rápido e o mergulho igual?"

**Pedido misto:** faça já a parte que não bate em nada e pergunte só sobre o resto.
Se ele avisou que não vai responder (madrugada, por exemplo), faça pelo caminho que respeita a lista e diga o que ficou para ele decidir. Nunca apague uma linha de Manter por conta própria.
Não bateu em nada? Faça direto, sem perguntar.

## 3. Ponto de volta
- Olhe `git status` e `git diff` antes. Mudança que não foi você quem fez é **do dono**: fica, e você avisa que viu. Se ela está num arquivo que você vai mexer, guarde antes o que havia: `git diff > .volta.patch`, fora do commit.
- Tudo o que ele pediu numa mensagem é **uma** mudança. Só divida em rodadas se ele pedir.
- Aceitou? Um commit só com o que você mudou, arquivo por arquivo: `mudança 7: voo mais rápido`. Se o dono mexeu no mesmo arquivo, diga que a dele vai junto ou deixe-a fora. Sem git, copie antes os arquivos que vai mexer para `.volta/`, dentro da pasta do jogo.
- "Volta como estava na 5": se houver algo não gravado, avise antes de perder. Volte só os arquivos do jogo e grave como mudança nova.

## 4. Faça
- Ajuste de sensação mexe nos **números com nome**, nunca em número solto no meio do código.
- **"Está fácil" ou "tudo igual"** não se resolve só com número: acrescente uma regra que aperta ou dá escolha, e depois ajuste. Vale a `pulpo-games:dificuldade`; para escolher a regra, a `pulpo-games:mecanicas-de-diversao`.
- Mude o que ele pediu. Ideia maior sua vira uma linha no fim, não uma surpresa no jogo.

### Painel de ajuste, quando ele quiser mexer com a própria mão
Copie `modelos/painel.js`, ao lado deste arquivo, e ligue como o começo dele explica. Abre com `?ajuste` no endereço, funciona com dedo e mostra um controle para cada número que tenha valor, mínimo, máximo e passo; o resto ele ignora. Precisa do jogo servido por um endereço, mesmo o do próprio computador: aberto com dois cliques, o navegador não carrega o painel.
Ele mexe, toca em **Copiar** e cola a lista na conversa. Passe cada valor para o arquivo de números, conferindo três coisas: o nome existe, o valor cabe no limite, e o número antigo da lista ainda é o do arquivo. Se não for, pergunte qual vale. Número preso em Manter que ele mexeu na mão: atualize a linha e diga.
O painel nunca vai para a versão pública: ao empacotar, tire o `painel.js` e a linha que o chama, e abra o pacote com `?ajuste` para ver que nada aparece.

## 5. Confira em poucos minutos
1. Os números presos em Manter continuam iguais.
2. Jogue uma vez pelo pedaço que mudou, sem erro no console.
3. Foto do que mudou, em pé e deitado, **aberta e olhada**. Movimento não cabe em foto: tire oito quadros seguidos, antes e depois. Texto novo: também em tela pequena.
4. Mexeu em dificuldade? Os mesmos jogadores simulados de antes, com os dois números.

O que não deu para conferir é dito como **não conferido**.

## 6. Mostre e deixe ele decidir
```
Mudou: <o quê, de quanto para quanto>
Ficou igual: <as linhas de Manter conferidas>
Não conferi: <o quê e por quê>
```
Com uma a três fotos e uma pergunta só: **fica assim ou volto?** Voltou, desfaça só o que é seu.
Grave o que ele falou nas listas, com as palavras dele e a data. Pedido que ainda espera resposta não entra nelas: vai no relatório, como pergunta aberta.

*O método das listas com números presos e do ponto de volta vem do [Claude Code Game Studios](https://github.com/Donchitos/Claude-Code-Game-Studios) (MIT), adaptado.*
