---
title: IA Local e Hardware — O que Roda no Seu PC (e Alternativas na Nuvem)
description: Guia honesto de requisitos de placa de vídeo (VRAM), o que dá para rodar em cada faixa de hardware e como usar GPUs gratuitas ou baratas na nuvem.
nivel: intermediario
ultima_revisao: 2026-11-28
tags: [hardware, gpu, vram, local, ollama, comfyui, open-source]
---

# IA Local e Hardware: O que Realmente Roda no Seu PC

Rodar IA localmente elimina mensalidades, dá privacidade total e libera controle avançado (como LoRAs no ComfyUI). Mas antes de comprar uma placa de vídeo cara, entenda **o que realmente roda em cada nível de hardware**.

---

## 1. O fator mais importante: VRAM (Memória da Placa de Vídeo)

Para IA local, a **VRAM da GPU** (especialmente NVIDIA com CUDA, ou memória unificada em Macs Apple Silicon) importa muito mais do que o processador (CPU):

| Seu Hardware | Texto (Ollama) | Imagem (ComfyUI) | Vídeo Local | Áudio / Transcrição |
| :--- | :--- | :--- | :--- | :--- |
| **Sem GPU dedicada (só CPU + 16GB RAM)** | Modelos pequenos (3B–8B, mais lento) | Muito lento (não recomendado) | Inviável | **Whisper / Faster-Whisper** e limpeza de áudio rodam bem! |
| **GPU 8 GB VRAM** | Modelos 7B–8B rápidos | SDXL / Flux quantizado (FP8/GGUF) com paciência | Muito limitado | Whisper + TTS local (Kokoro) com folga |
| **GPU 12 GB VRAM** *(melhor custo-benefício)* | Modelos 8B–14B muito rápidos | **Flux / SDXL + ControlNet + IP-Adapter** confortavelmente | Modelos leves (ex.: LTX) em resoluções curtas | Tudo com folga |
| **GPU 16 GB – 24 GB VRAM** | Modelos 14B–32B excelentes | Tudo em alta velocidade + treino de LoRA local | **Wan / LTX / Hunyuan** viáveis localmente | Tudo com folga |

---

## 2. Não tem GPU forte? Use GPUs na nuvem sem gastar fortuna

Você **não** precisa gastar R\$ 5.000 num PC novo para testar ferramentas open-source:

1. **Google Colab / Kaggle (Gratuito):** oferecem horas semanais de GPU gratuita direto no navegador — ótimos para rodar **Whisper**, testar scripts Python ou experimentar modelos leves.
2. **Aluguel de GPU por hora (RunPod, Vast.ai, Modal):** em vez de pagar R\$ 250/mês em assinaturas fechadas, você pode alugar uma GPU de 24 GB VRAM por cerca de **US\$ 0,30 a US\$ 0,60 por hora**, rodar um lote de imagens/treinar um LoRA em 2 horas e desligar a máquina.

---

## 3. Regra prática de decisão

- **Começando agora:** não compre hardware. Use ferramentas gratuitas na nuvem e valide seu conteúdo primeiro.
- **Produzindo toda semana com imagem/áudio local:** uma GPU NVIDIA de **12 GB ou 16 GB VRAM** costuma se pagar em poucos meses comparado a manter 3 ou 4 assinaturas pagas.
