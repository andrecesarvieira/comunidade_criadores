---
title: Prompts Visuais, Consistência e Vocabulário de Direção de Arte
description: Anatomia de prompt visual, dicionário prático de lentes, enquadramento e iluminação (EN/PT), consistência de série e método dos 3 elementos para thumbnails.
nivel: iniciante
ultima_revisao: 2026-11-29
tags: [imagem, thumbnails, direcao-de-arte, prompts-visuais, fotografia]
---

# Prompts Visuais, Consistência e Vocabulário de Direção de Arte

Gerar imagens previsíveis (e não aleatórias) depende de **dirigir a cena como um fotógrafo ou diretor de arte** — usando termos concretos de câmera, luz e composição em vez de palavras vazias como *"8k masterpiece"*.

---

## 1. Fórmula de 6 blocos para qualquer gerador de imagem

```text
[SUJEITO + AÇÃO] + [CENÁRIO] + [ENQUADRAMENTO + LENTE] + [ILUMINAÇÃO + CORES] + [ESTILO/MÍDIA] + [ESPAÇO NEGATIVO / PROPORÇÃO]
```

### Exemplo prático pronto (16:9 para fundo de thumbnail)
> `Editorial portrait of a focused video editor at a minimalist desk, dark moody studio background with clean negative space on the left side for text, medium close-up, 85mm lens, shallow depth of field, soft key light from the right and subtle cyan rim light, natural skin texture, realistic photography`

---

## 2. Vocabulário visual que realmente muda a imagem (EN → Efeito)

| Categoria | Termo no Prompt (EN) | O que entrega na imagem |
| :--- | :--- | :--- |
| **Enquadramento** | `extreme close-up` / `medium shot` / `wide establishing shot` | Rosto bem próximo / cintura para cima / cena ampla mostrando o ambiente |
| **Lente** | `35mm lens` / `85mm lens, f/1.8` / `macro lens` | Visão natural editorial / retrato com fundo bem desfocado / detalhe extremo |
| **Iluminação** | `soft window light` / `dramatic rim light` / `golden hour` / `studio softbox` | Luz suave natural / contorno brilhante separando sujeito do fundo / pôr do sol / luz limpa comercial |
| **Composição** | `rule of thirds`, `negative space on the left`, `centered symmetrical` | Reserva área limpa para texto da thumbnail ou carrossel |
| **Estética** | `documentary photography`, `matte 3D clay render`, `flat editorial illustration` | Evita o visual "plástico brilhante padrão de IA" |

---

## 3. Como manter consistência visual em uma série inteira

1. **Style Anchor fixo:** salve as últimas 2 linhas do seu prompt (lente + iluminação + paleta + estilo) e cole em **100% das imagens do canal**.
2. **Referência de estilo / personagem:** no ComfyUI local, use **LoRA** ou **IP-Adapter / PuLID** ([Playbook ComfyUI + Flux](./playbook-comfyui-flux-local)).
3. **Finalização humana no editor:** gere o visual base na IA, mas **nunca** dependa da IA para o texto final da thumbnail — finalize no Photopea seguindo o [Playbook Thumbnail R$ 0](./playbook-thumbnail-photopea).
