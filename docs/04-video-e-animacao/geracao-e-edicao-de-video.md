---
title: Geração e Edição de Vídeo Assistida por IA
description: Comparativo honesto de modelos de geração de vídeo (nuvem vs. local), anatomia de prompt de movimento de câmera, edição por texto e como evitar artefatos visuais.
nivel: intermediario
ultima_revisao: 2026-11-29
tags: [video, animacao, edicao, b-roll, image-to-video, legendas]
---

# Geração e Edição de Vídeo Assistida por IA

Em produção de vídeo, o erro mais caro é tentar gerar um vídeo inteiro por texto. O fluxo profissional usa IA onde ela realmente entrega ROI: **cortes de silêncio, legendas `.srt`, B-roll pontual via *image-to-video* e edição por transcrição**.

---

## 1. Regra de ouro: *Image-to-Video* > *Text-to-Video*

Gerar vídeo direto de texto (*Text-to-Video*) produz resultados imprevisíveis e queima créditos. O fluxo controlado é:

<FluxoEtapas
  titulo="4 etapas para usar clipes de IA sem aspecto artificial"
  :colunas="2"
  :etapas="[
    { numero: '1', titulo: 'Gerar o quadro inicial', detalhe: 'Crie primeiro uma imagem limpa e coerente com a cena.', ambiente: 'nuvem' },
    { numero: '2', titulo: 'Animar 3 a 5 segundos', detalhe: 'Use Image-to-Video a partir do quadro aprovado.', ambiente: 'misto', ambienteLabel: 'Nuvem ou Local' },
    { numero: '3', titulo: 'Aproveitar os 2 a 4s melhores', detalhe: 'Corte antes que a movimentação comece a deformar.', ambiente: 'aparelho' },
    { numero: '4', titulo: 'Unificar cor e granulação', detalhe: 'Aplique correção de cor e film grain leve no DaVinci Resolve.', ambiente: 'aparelho' }
  ]"
/>

---

## 2. Anatomia de um prompt de vídeo (movimento e câmera)

Como a imagem inicial já define o visual, **o prompt de vídeo deve descrever quase só movimento e câmera**:

1. **Movimento de câmera:** *slow push-in*, *subtle handheld movement*, *static locked camera*, *gentle pan left*.
2. **Ação física simples (1 ação por clipe):** *steam rising gently from coffee cup*, *person looking up slowly and blinking naturally*, *leaves swaying softly in the breeze*.
3. **Estabilidade:** evite pedir cortes de cena, giros de 360° ou várias pessoas interagindo no mesmo plano de 5 segundos.

---

## 3. Panorama realista: Nuvem vs. Open-Source Local

| Abordagem | Exemplos | Pontos fortes | Limitações e custos reais |
| :--- | :--- | :--- | :--- |
| **Modelos de Nuvem (Fechados)** | Veo (Google), Kling, Runway, Luma | Alta qualidade cinematográfica e física melhor em cenas curtas | Créditos acabam rápido (~US$ 15–95/mês) considerando **2 a 4 tentativas por cena aprovada** |
| **Modelos Open-Source (ComfyUI)** | Wan, LTX-Video, HunyuanVideo | Custo zero de assinatura, controle de nós e privacidade | Exigem **12–24 GB VRAM** (ou GPU alugada no RunPod/Vast.ai por centavos/hora) |
| **Bancos Gratuitos + Movimento 2.5D** | Pexels / Pixabay + zoom/pan no DaVinci Resolve | **Custo R$ 0**, zero artefatos, física 100% real | Menos flexível para cenas fictícias ou históricas |

---

## 4. Troubleshooting de artefatos em vídeo IA

| Artefato comum | Causa | Como evitar / disfarçar |
| :--- | :--- | :--- |
| **Objeto ou rosto "derrete" após 3 segundos** | Perda de coerência temporal no final do clipe | Corte o clipe no segundo `2.5`–`3.5` (onde está impecável) e mude o plano. |
| **Mãos ou textos deformados** | Modelos de vídeo ainda falham em dedos e letras pequenas | Enquadre do peito para cima, evite texto na imagem gerada e insira gráficos/textos no **DaVinci Resolve**. |
| **Clipe de IA "destoa" das cenas filmadas reais** | Nitidez excessiva e cor diferente | Aplique o mesmo **LUT / balanço de cor** e um toque sutil de **Film Grain** em toda a timeline. |

Para comandos práticos de edição automática, veja o [Playbook de Whisper, Legendas e Cortes](./playbook-whisper-legendas-e-cortes) e o [Playbook de DaVinci Resolve](./playbook-davinci-resolve-criadores).
