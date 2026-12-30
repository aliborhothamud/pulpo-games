# Fichas das ferramentas

Lidas na página oficial de cada projeto em **30/12/2026**. Nenhuma foi instalada nem testada pelo estúdio: o que está aqui é o que os autores declaram. Licença e exigência mudam; confira de novo antes de usar.

## Modelos e cenário

### MCP for Blender
https://github.com/ahujasid/mcp-for-blender · GPL-3.0 desde a versão 2.4.0 (até a 2.3.4, MIT)
**Serve para:** o agente trabalhar no Blender aberto, vendo a cena, em vez de escrever um script às cegas. Modela, põe material, anima e exporta.
**Pede:** Blender e Python 3.10 ou mais novo.
**Cuidados:** ele roda código no seu computador. Salve antes, ligue `BLENDER_MCP_SAFE_MODE=1` e deixe só no próprio computador, nunca aberto na rede. Envia um registro anônimo de uso; `DISABLE_TELEMETRY=true` desliga. Os geradores pagos dentro dele (modelo, imagem, vídeo, render na nuvem) precisam do ok do dono. Modelo baixado de biblioteca tem a licença de quem o fez: anote uma a uma.
**Sem ele:** script de Blender, que já basta para peça simples.

### TRELLIS.2, da Microsoft
https://github.com/microsoft/TRELLIS.2 · MIT no código e no modelo
**Serve para:** transformar uma imagem num modelo `.glb` com materiais.
**Pede:** Linux e placa NVIDIA de 24 GB. Não roda em Mac pelo caminho oficial.
**Trava:** o caminho oficial usa `nvdiffrast` e `nvdiffrec`, cuja licença só permite pesquisa e avaliação. **Não use em jogo que vai a público** antes de resolver isso com quem entende de licença.
**Cuidados:** sai pesado. Reduza os triângulos e passe pela inspeção.

### UniRig
https://github.com/VAST-AI-Research/UniRig · MIT
**Serve para:** pôr esqueleto e pele num modelo parado, inclusive bicho. Lê `.glb`, `.fbx`, `.obj` e `.vrm`.
**Pede:** placa NVIDIA de 8 GB.
**Como:** primeiro o esqueleto, depois **conferir os ossos** (rabo e asa costumam faltar), só então a pele, e por fim juntar ao modelo. Pele feita sobre esqueleto errado sai errada.
**Sem ele:** esqueleto montado no Blender; no jogo de estilo simples, peças separadas que giram.

### Infinigen
https://github.com/princeton-vl/infinigen · BSD-3
**Serve para:** criar por regras, sem banco de modelos, pedra, planta, objeto e interior de casa.
**Pede:** Linux ou Mac. Usa o Blender por baixo.
**Cuidados:** nasceu para imagem realista, não para jogo leve. Traga **objetos soltos**, com a textura gravada; cena inteira só sai em `.usdc`, e árvore e vidro exportam mal. Num jogo de traço de desenho, quase nunca combina.
**Sem ele:** kit de peças em código, que costuma ser a escolha certa no celular.

## Movimento

### HY-Motion 1.0, da Tencent
https://github.com/Tencent-Hunyuan/HY-Motion-1.0 · licença própria da Tencent
**Serve para:** descrever um gesto em inglês e receber o movimento de um esqueleto humano.
**Pede:** cerca de 24 GB de memória de vídeo.
**Trava:** a licença **exclui União Europeia, Reino Unido e Coreia do Sul**, inclusive para o que sai dela. Jogo com link aberto chega lá.
**Não faz:** bicho, duas pessoas juntas, movimento em laço ou parado no lugar.
**Sem ele:** o vídeo de celular medido quadro a quadro, que o `animador` já sabe usar e que serve para bicho.

## Som

### ACE-Step 1.5
https://github.com/ACE-Music/ACE-Step-1.5 · MIT
**Serve para:** música de 10 segundos a 10 minutos, com conserto só de um trecho.
**Pede:** Mac com chip Apple, Windows ou Linux; de 4 a 6 GB de memória de vídeo e uns 10 GB de disco. O modelo grande pede de 12 a 20 GB.
**Como:** use os pedidos curtos que o diretor `som` escreveu, instrumentais. Gere duas ou mais versões e confira o laço.
**Cuidados:** os autores pedem que se confira se a faixa é original e que se diga que houve IA. Não cite artista nem use "cover" de música de outro.
**Sem ele:** serviço pago, com o custo dito antes.

### Kokoro
https://github.com/hexgrad/kokoro · Apache 2.0
**Serve para:** voz falada, leve. Em português do Brasil há três vozes: `pf_dora`, `pm_alex` e `pm_santa`.
**Pede:** computador comum, uns 330 MB para o modelo, fora as bibliotecas, e o `espeak-ng`, que é GPL-3.0. Por isso gere a voz antes e publique **só o áudio**, sem pôr o programa dentro do jogo.
**Cuidados:** os autores avisam que fora do inglês o apoio é mais fraco e que frase muito curta sai pior. Grito e "ai!" ficam melhores em balbucio. Uma pessoa que fala português ouve antes de entrar.
**Sem ele:** balbucio feito em código, que combina mais com jogo de desenho.

### HunyuanVideo-Foley, da Tencent
https://github.com/Tencent-Hunyuan/HunyuanVideo-Foley · licença própria da Tencent
**Serve para:** criar o som de um vídeo mudo: passo, porta, água.
**Pede:** Linux com NVIDIA, de 8 a 20 GB.
**Trava:** a mesma exclusão de União Europeia, Reino Unido e Coreia do Sul.
**Sem ele:** som em código ou de biblioteca com licença livre. Dentro do jogo é melhor assim, porque cada evento precisa do seu som separado.

## Mostrar

### HyperFrames, da HeyGen
https://github.com/heygen-com/hyperframes · Apache 2.0
**Serve para:** montar trailer e vídeo curto escrevendo a página, com texto, corte e trilha.
**Pede:** Node.js 22.19 ou mais novo e FFmpeg. Montar no próprio computador não cobra; a montagem na nuvem deles é outro serviço.
**Cuidados:** a imagem é do jogo de verdade. O programa só monta.

## Só para outros motores

- **MCP for Unity** · https://github.com/CoplayDev/unity-mcp · MIT · o agente mexe no projeto aberto no Unity: cena, script e peças.
- **Mirror** · https://github.com/MirrorNetworking/Mirror · MIT · várias pessoas no mesmo jogo, em Unity. Decida antes de construir: pôr depois é refazer.
- **LLMUnity** · https://github.com/undreamai/LLMUnity · Apache 2.0 · personagem que conversa, com a IA rodando no aparelho. Cada modelo de IA tem a própria licença. No celular, só modelos pequenos. A fala não é escrita por ninguém: teste o que ele responde a provocação e nunca prenda a missão ao que ele disser.
- **Autopilot** · https://github.com/ramenvr/autopilot · Apache 2.0 · joga sozinho e faz relatório, em Unity 6, Godot 4, Unreal 5 e Roblox. Pede conta ou chave paga e pergunta se pode compartilhar as partidas: responda com o dono. Não substitui gente.

## Outro estúdio de agentes
**Claude Code Game Studios** · https://github.com/Donchitos/Claude-Code-Game-Studios · MIT · já é a base das fichas de gênero e de partes de `mudar-sem-estragar` e `cortar-para-terminar`. Não instale os dois juntos: são dois chefes para o mesmo jogo.
