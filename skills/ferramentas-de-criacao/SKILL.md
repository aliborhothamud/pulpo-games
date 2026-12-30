---
name: ferramentas-de-criacao
description: Escolhe a ferramenta de fora certa para o que o código sozinho não resolve num jogo, como modelo 3D, esqueleto, animação, cenário, música, voz, efeito sonoro, teste automático e trailer, conferindo se roda no computador, se a licença deixa publicar e quanto custa. Use quando perguntarem "que ferramenta uso para isso", quando o modelo, a música ou a voz feitos em código não bastarem, ou antes de instalar qualquer gerador.
---

# Ferramentas de criação

Leia antes a skill `pulpo-games:regras-do-estudio`.
O plugin não traz nenhuma destas ferramentas. Ele diz qual serve, o que ela exige e quem do time cuida. As fichas estão em `fichas.md`, ao lado deste arquivo: abra **só** a da ferramenta que você vai propor.

## 1. Precisa mesmo?
Nesta ordem, e pare na primeira que resolver:
1. Feito em código, como forma simples, efeito, som curto e balbucio.
2. O que já existe no projeto ou já está instalado.
3. Uma ferramenta da tabela.

**Resolver** é chegar ao que o dono pediu, não a algo parecido: pediu música de verdade, um laço de bipes não resolve.
Na PoC (há `FICHA.md` e ainda não há `ESTUDIO.md`), fique no 1. Ferramenta nova só entra quando a ação já é gostosa. Sem ficha nenhuma, siga o pedido.

## 2. Qual
| Falta | Ferramenta | Dono | Roda em |
|---|---|---|---|
| Personagem, chefe ou marco que o código não alcança | MCP for Blender | `modelista` | Mac, Windows, Linux |
| Modelo 3D a partir de uma imagem | TRELLIS.2, **com trava de licença** | `modelista` | Linux com NVIDIA de 24 GB |
| Esqueleto num modelo parado, até de bicho | UniRig | `modelista` | placa NVIDIA de 8 GB |
| Movimento de bicho | nenhuma: código, com um vídeo de celular medido quadro a quadro | `animador` | qualquer um |
| Movimento de gente | HY-Motion, **com trava de licença** | `animador` | placa de 24 GB |
| Pedra, planta, objeto e casa realistas | Infinigen | `cenografo` | Mac, Linux |
| Música | ACE-Step 1.5 | `compositor` | Mac com chip Apple, Windows, Linux |
| Voz falada, inclusive em português | Kokoro | `sonoplasta` | Mac, Windows, Linux |
| Som que acompanha um vídeo | HunyuanVideo-Foley, **com trava de licença** | `sonoplasta` | Linux com NVIDIA |
| Trailer e vídeo curto | HyperFrames | `clipes` | Mac, Windows, Linux |

**Só se o jogo é em Unity:** MCP for Unity (`construtor`), Mirror para jogar em grupo (`tecnica`), LLMUnity para personagem que conversa (`dialogos`).
**Só em Unity, Godot, Unreal ou Roblox:** Autopilot, um jogador automático (`revisor`). Jogo de navegador usa os jogadores simulados da `pulpo-games:dificuldade`.

A máquina não aguenta? Diga, e ofereça o caminho 1 ou 2. Nunca prometa que "deve rodar".

## 3. As três perguntas antes de propor
1. **Roda aqui?** Olhe o sistema, o chip e a memória do computador, e compare com a ficha.
2. **Posso publicar o que sai dela?** Confira a licença **hoje**, na fonte, em três lugares: o programa, o modelo treinado e as peças de que ele depende. A do programa pode ser livre e a de uma peça não. Nas peças, vá até as que o guia de instalação cita pelo nome e diga que as outras não foram conferidas. Olhe também a lista de **países**: jogo com link aberto chega a todos. Dúvida que sobrar é do dono, e pode pedir advogado: diga isso, não decida.
3. **O que ela leva?** Dinheiro, espaço em disco, conta nova, e o que envia para fora.

## 4. Peça o ok uma vez
> "Para a música, sugiro o ACE-Step: roda no seu Mac, não cobra por faixa e ocupa uns 10 GB. A licença deixa usar no jogo. Instalo e faço duas versões para você escolher?"

Pediu várias coisas? **Uma mensagem só**, com uma linha por item e um ok para todas. O que se resolve em código não espera esse ok.

Sem o ok, não instale, não crie conta e não gere nada pago. Instale fora da pasta do jogo, pelo guia oficial.

## 5. Uma peça antes de dez
1. Gere **uma** e leve até o jogo rodando, na câmera de verdade.
2. Modelo passa pela inspeção da `pulpo-games:deixar-bonito`: escala, orientação, triângulos, materiais e estilo ao lado do personagem principal.
3. Compare com o que havia. Não ficou melhor? Tire.
4. Jogo no navegador: publique só o arquivo pronto, comprimido, e diga quantos MB a peça soma ao carregamento. No celular, som só começa depois do primeiro toque.
5. Anote em `docs/CREDITOS.md`: arquivo, ferramenta e versão, licença com link, data e o prompt usado. **Sem essa linha, a peça não vai a público.**

Nunca peça à ferramenta o estilo de um artista, uma marca ou a voz de uma pessoa real.
