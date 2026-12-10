---
title: Scene Builder, Flow Agent, Controles do Veo e Economia de Créditos
description: "Domine os controles avançados do Google Flow: Scene Builder, Flow Agent, movimentos de câmera, primeiro/último frame e táticas práticas para fazer seus créditos renderem."
ultima_revisao: 2026-12-10
tags: [scene-builder, flow-agent, veo, camera, creditos, google-flow]
---

# Scene Builder, Flow Agent e Economia de Créditos no Google Flow

Depois do primeiro clipe, a diferença entre vídeos aleatórios e uma sequência com cara de direção está em dominar três recursos internos do **Google Flow**.

## 1. Scene Builder — Montando sequências que conversam entre si

O **Scene Builder** organiza os clipes gerados em uma linha contínua no navegador:

- **Jump to / Extend (Estender cena):** parte do último frame do clipe anterior para continuar a ação no mesmo ambiente e luz.
- **Primeiro e último frame (*Frames to Video*):** você entrega a imagem de partida e a imagem de chegada (geradas no Whisk ou Nano Banana 3) e o Veo anima a transição exata entre elas.
- **Ingredients to Video:** combina até 3 referências (personagem + cenário + objeto) dentro da mesma cena para manter continuidade.

## 2. Flow Agent — Direção assistida pelo Gemini

O **Flow Agent** atua como assistente de produção dentro do estúdio:
- Quebra uma sinopse curta em lista de planos com sugestão de lente, enquadramento e som.
- Ajuda a reescrever prompts que geraram artefatos (ex.: mãos distorcidas ou movimento rápido demais) sugerindo descrições físicas mais claras.

## 3. Vocabulário simples de câmera que o Veo entende bem

Em vez de pedir *"câmera cinematográfica incrível"*, use **1 comando objetivo por clipe**:

| Efeito desejado | Como escrever no prompt |
| :--- | :--- |
| Aproximação suave para destacar emoção | `slow push-in toward subject` / `aproximação lenta em direção ao rosto` |
| Revelar o ambiente ao redor | `slow pull-back revealing the room` / `afastamento lento revelando o estúdio` |
| Acompanhar alguém andando | `steady tracking shot moving alongside` / `câmera acompanhando lateralmente em movimento suave` |
| Foco estático para texto ou produto | `locked-off tripod shot, shallow depth of field` / `câmera fixa em tripé, fundo suavemente desfocado` |

## 4. Como economizar créditos no Google Flow

1. **Rascunhe em modelos Lite/Flash e 720p:** valide movimento e composição gastando o mínimo.
2. **Trave a aparência na imagem antes do vídeo:** gerar uma imagem no Whisk/Nano Banana é barato; regenerar vídeo 5 vezes porque a roupa mudou queima sua franquia.
3. **Um movimento por clipe de 4s–6s:** prompts cheios de 4 ações simultâneas geram erros físicos e desperdiçam créditos.
4. **Deixe 1080p/4K apenas para os takes aprovados.**

## Vídeo de referência selecionado

<RecomendacaoVideo id="Qg0VG_qqxww" />
