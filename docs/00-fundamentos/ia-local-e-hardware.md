---
title: IA Local e Hardware — O que Roda no Seu PC (e Alternativas na Nuvem)
description: Guia honesto de requisitos de GPU (VRAM), comparativo de placas comuns no Brasil (RTX 3060, 4060 Ti, 3090, Mac M-series) e quando vale alugar GPU por hora.
nivel: intermediario
ultima_revisao: 2026-11-29
tags: [hardware, gpu, vram, local, ollama, comfyui, open-source]
---

# IA Local e Hardware: O que Realmente Roda no Seu PC

Rodar IA localmente elimina mensalidades e garante privacidade total — mas **não compre placa de vídeo sem entender primeiro o papel da VRAM** (memória dedicada da placa de vídeo). Veja também o guia central [**IA local no computador**](/ia-local/) com todos os tutoriais organizados por tarefa.

<SimuladorHardware />

---

## 1. O fator nº 1: VRAM (Memória da Placa de Vídeo)

Para IA local, a **VRAM dedicada NVIDIA (CUDA)** ou a **Memória Unificada (Apple Silicon M1/M2/M3/M4)** importa muito mais do que o processador (CPU). Para caber em menos memória, a maioria dos modelos locais usa **quantização** (compressão do arquivo do modelo, como `Q4_K_M`, que reduz o consumo de VRAM com perda pequena de qualidade):

| Seu Hardware | Texto (Ollama) | Imagem (ComfyUI) | Vídeo Local | Áudio / Whisper |
| :--- | :--- | :--- | :--- | :--- |
| **Só CPU + 16 GB RAM** | Modelos 3B–8B (mais lento) | Inviável para rotina diária | Inviável | **Faster-Whisper + limpeza de áudio** rodam bem! |
| **GPU 8 GB VRAM** *(ex.: RTX 3060 Ti / 4060)* | Modelos 7B–9B rápidos | SDXL / Flux GGUF (`Q4_K_S` + `--lowvram`) | Muito limitado | Whisper + Kokoro TTS com folga |
| **GPU 12 GB VRAM** *(ex.: **RTX 3060 12GB** — melhor entrada BR)* | Modelos 8B–14B rápidos | **Flux FP8 + ControlNet + IP-Adapter** muito bem | Modelos leves (ex.: LTX) em clipes curtos | Tudo com folga |
| **GPU 16 GB VRAM** *(ex.: **RTX 4060 Ti 16GB / 4080**)* | Modelos 14B–22B excelentes | Flux rápido + treino de LoRA confortável | Wan / LTX quantizados viáveis | Tudo com folga |
| **GPU 24 GB+ VRAM** *(ex.: **RTX 3090 usada / 4090 / 5090**)* | Modelos 27B–32B excelentes | Velocidade máxima + treino de LoRA rápido | **Wan / LTX / Hunyuan** confortáveis | Tudo com folga |
| **Mac Apple Silicon (16–32 GB RAM Unificada)** | Excelente no Ollama (memória compartilhada!) | Roda Flux (mais lento que NVIDIA CUDA) | Lento | Excelente |

---

## 2. Não tem GPU? Use serviços na nuvem (ou GPU alugada como opção avançada)

Você **não** precisa investir R$ 3.000–R$ 10.000 em hardware para criar conteúdo nem para testar modelos abertos:

1. **Serviços prontos na nuvem (mais simples):** use chats e geradores online sem configurar servidores ([ver catálogo de ferramentas](/07-ferramentas/catalogo-gratuito-e-freemium)).
2. **Google Colab / Kaggle (Gratuito com conta):** máquinas temporárias no navegador para rodar scripts Python, **Whisper** e testes leves.
3. **GPU alugada por hora — opção avançada em nuvem (RunPod, Vast.ai, Modal):** funciona como **infraestrutura em nuvem com configuração própria** (não roda no seu computador). Você aluga uma **RTX 4090 (24 GB VRAM)** por cerca de **US$ 0,35 a US$ 0,60/hora**, roda seu ComfyUI ou treina um LoRA em ~45 minutos e **desliga a máquina ao terminar** para interromper a cobrança.

---

## 3. Regra prática de decisão antes de gastar

- **Começando agora:** não compre hardware. Valide seu canal/conteúdo com ferramentas gratuitas + GPU por hora se precisar.
- **Produzindo toda semana:** uma **RTX 3060 12GB** ou **RTX 4060 Ti 16GB** costuma ser o ponto de equilíbrio real no Brasil entre preço, consumo de energia e capacidade de rodar Ollama + ComfyUI + Whisper localmente sem mensalidade.

## Apoio visual e fontes oficiais (Status da Curadoria)

- **Referências oficiais:** [Instalador oficial do Ollama](https://ollama.com/download) e guia de modelos em [IA local no computador](/ia-local/).
- *Recomendação em vídeo em aberto:* o vídeo `fHIrFDwDKhE` (*Entenda IA Local de Uma Vez*, publicado em `18/08/2026`) passou pela triagem em C1–C4 sem funil comercial, mas permanece **fora da trilha principal** até ter reprodução prática registrada dos comandos e do cálculo em GPU. Acompanhe o status em [Curadoria de Vídeos do YouTube](/07-ferramentas/videos-auditados).
