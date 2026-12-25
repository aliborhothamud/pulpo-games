# Anatomia de um estúdio de agentes

Modelo tirado da PULPO GAMES para montar outros estúdios: vídeo, edição, carrossel. O que é provado e o que é opinião está marcado.

## 1. As peças
| Peça | O que guarda | Pergunta que responde |
|---|---|---|
| **Agente** (system prompt) | papel, dono de quê, como entrega | Quem faz? |
| **Skill** | passo a passo de um processo | Como se faz? |
| **Regras do estúdio** | o que vale para todos | O que nunca pode? |
| **Ficha do projeto** | decisões e gostos do dono | O que vale aqui? |
| **Pedido** | a tarefa do dia | O que é agora? |

Regra repetida em dois lugares um dia diverge. Escreva cada coisa em um só.

## 2. O system prompt de um agente, em oito partes
1. **Quem é**, em uma frase. Sem currículo inventado: "20 anos de experiência" não ensina nada.
2. **O que decide.**
3. **O que não é seu**, e para onde manda o problema.
4. **O que entrega**, com formato, arquivo e tamanho.
5. **Erros já cometidos**, concretos. É a parte que mais vale e a que ninguém copia de você.
6. **Pronto quando:** de 4 a 6 itens, cada um com prova.
7. **Regra de excelência:** a reação que ele quer causar em quem usa.
8. **O que devolve**, incluindo o ponto mais fraco e o que não testou.

Quase sempre cabe em uma página. Se cresceu, parte dele é skill ou regra do estúdio.

## 3. Três forças de guarda-corpo
| Força | Exemplo | Quando usar |
|---|---|---|
| **Texto** | "não edite código" | gosto, estilo, jeito de trabalhar |
| **Prova automática** | validador recusa golpe sem aviso | tudo o que dá para medir |
| **Trava** | agente sem a ferramenta de editar; hook que bloqueia; ok do dono | publicar, gastar, apagar, credencial |

Texto é pedido, e um agente pode falhar em cumprir. O que não pode falhar nunca sobe de força.
Tirar as ferramentas de edição não fecha tudo: quem tem terminal ainda consegue escrever por ele.

## 4. Checklist que funciona
- De 4 a 6 itens. Com vinte, todo mundo marca tudo.
- Verificável: "aviso de 0,8 s ou mais", nunca "ficou bom".
- Pede prova ao lado. Sem ela, o item fica "não provado".
- Quem confere não é quem fez.
- Item novo entra quando um erro acontece. Item que nunca pegou nada sai.

### Pronto e ótimo são coisas diferentes
- **Pronto** é o checklist: um agente confere, com prova.
- **Ótimo** é a regra de excelência: uma frase por área, sobre a reação de uma pessoa. Só gente confirma.
- Exemplo de som. Pronto: laço sem estalo. Ótimo: a pessoa sai assobiando.

## 5. As portas
Time faz → diretor revisa (até 2 devoluções) → conselho critica o conjunto → produtor decide → dono aprova.
Três momentos são sempre do dono: **a ideia, o visual e se ficou bom de verdade.**

## 6. Traduzindo para outro estúdio
| Na PULPO GAMES | Vídeo sem rosto | Edição | Carrossel |
|---|---|---|---|
| Aventura | roteiro e retenção | corte e ritmo | gancho e sequência |
| Experiência | entende sem som, prende até o fim | clareza e ritmo de leitura | lê no celular e quer passar o slide |
| História | texto da narração | o que a pessoa quis dizer | texto dos slides |
| Cena | plano a plano | corte e enquadramento | ordem dos slides |
| Personagem | boneco e apresentador | a pessoa gravada | rosto ou mascote |
| Arte | estilo e tipografia | legenda e grafismo | identidade e layout |
| Cenário | cenas e fundos | imagens de apoio | fundos e imagens |
| Som | voz, trilha e efeitos | limpeza, trilha e efeitos | não precisa |
| Técnica | render e formatos | exportação e qualidade | exportação e tamanhos |
| Marketing | título, capa e legenda | título, capa e legenda | legenda e chamada |
| Jogador simulado | medidor de ritmo e volume | conferência da transcrição | medidor de leitura no celular |

Não copie as dez áreas. Comece com quatro (conteúdo, visual, técnica e revisor) e crie outra só quando um erro se repetir por falta de dono.

## 7. O que sabemos e o que não sabemos
- **Visto na Capivara:** separar quem faz de quem revisa achou defeitos que o autor não relatou; simulado e gente discordam da dificuldade.
- **Medido por outros:** no Claude Code Game Studios, a versão com 30 documentos antes do código ficou em último lugar.
- **Opinião nossa, sem medição:** o número de itens do checklist, o limite de duas devoluções e o tamanho dos times.
