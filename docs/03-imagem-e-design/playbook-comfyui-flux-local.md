---
title: Playbook — ComfyUI + Flux Local com Blueprint Importável
description: Guia técnico exato para instalar o ComfyUI, organizar os arquivos de modelo nas pastas corretas, importar nosso workflow JSON de Flux FP8 e resolver erros de VRAM.
nivel: intermediario
ultima_revisao: 2026-11-29
tags: [playbook, comfyui, flux, imagem, local, json, blueprint]
---

# Playbook: ComfyUI + Flux Local (com Blueprint `.json`)

- **O que você vai construir:** geração local de imagens fotorrealistas/editoriais em `1280×720` (formato YouTube) usando **Flux FP8** no **ComfyUI**, sem mensalidade e sem censura arbitrária.
- **Requisitos:** placa de vídeo NVIDIA com **12 GB+ VRAM** (roda em **8 GB VRAM** usando versão GGUF `Q4_K_S` + `--lowvram`).
- **Custo:** R$ 0.

---

## Artefato pronto para arrastar no ComfyUI

- 📥 <a href="/comunidade_criadores/blueprints/comfyui/flux-txt2img-basico.json" download><strong>Baixar Blueprint <code>flux-txt2img-basico.json</code></strong></a> — basta arrastar e soltar o arquivo na janela do ComfyUI!

---

## 1. Instalação limpa e onde colocar cada arquivo

Baixe o **ComfyUI Desktop** (Windows/Mac) ou clone o repositório oficial em [comfy.org](https://www.comfy.org/). Em seguida, baixe os 3 arquivos no **Hugging Face** e coloque **exatamente** nestas pastas:

| Arquivo | Pasta exata dentro de `ComfyUI/models/` | Função |
| :--- | :--- | :--- |
| `flux1-dev-fp8.safetensors` *(ou `flux1-schnell-fp8`)* | `models/diffusion_models/` *(ou `models/unet/`)* | Modelo principal de imagem |
| `t5xxl_fp8_e4m3fn.safetensors` + `clip_l.safetensors` | `models/text_encoders/` *(ou `models/clip/`)* | Interpretação do texto do prompt |
| `ae.safetensors` | `models/vae/` | Decodificador final de pixels |

---

## 2. Parâmetros exatos que funcionam no Flux

Diferente do Stable Diffusion clássico, o **Flux** quebra se você usar `CFG 7.5`. Use sempre estes valores no `KSampler` e `FluxGuidance`:

| Parâmetro | Flux Dev (maior qualidade) | Flux Schnell (4x mais rápido) |
| :--- | :--- | :--- |
| **Steps** | `20` a `25` | `4` |
| **CFG (no KSampler)** | **`1.0`** *(obrigatório!)* | **`1.0`** |
| **FluxGuidance** | `3.5` | `1.0` (ou sem nó) |
| **Sampler / Scheduler** | `euler` / `simple` | `euler` / `simple` |
| **Resolução (16:9 YouTube)** | `1280 × 720` ou `1344 × 768` | `1280 × 720` |

---

## Troubleshooting (Erros Reais e Soluções)

| Erro | Causa | Como resolver |
| :--- | :--- | :--- |
| **`CUDA Out of Memory` (OOM)** | Modelo + T5 excederam a VRAM | Inicie o ComfyUI com a flag `--lowvram`, use `weight_dtype: fp8_e4m3fn` no `UNETLoader` e feche abas do navegador/jogos. |
| **Imagem saiu borrada ou "frita"** | `CFG` deixado em `7.0` ou `8.0` no KSampler | No Flux, o `CFG` do `KSampler` **precisa ficar em `1.0`**; o controle de fidelidade fica no nó `FluxGuidance` (`3.5`). |
| **Nó apareceu vermelho ao importar JSON** | Falta um *Custom Node* ou o nome do arquivo de modelo difere | Clique no dropdown do nó (`UNETLoader`, `DualCLIPLoader`, `VAELoader`) e selecione o nome exato do arquivo que você baixou. |

---

## Apoio visual (Curadoria de Vídeos)

- O tutorial de ComfyUI listado anteriormente foi **reprovado** na revisão individual de `2026-11-29` (por pitch de curso pago com cupom de urgência na transcrição). Acompanhe referências abertas e o status de novas avaliações em [Curadoria de Vídeos do YouTube](/07-ferramentas/videos-auditados).
