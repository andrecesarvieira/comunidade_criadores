---
title: Mapa Real de Modelos, Capacidades, Limites e Custos
description: O que a IA realmente consegue fazer hoje, o que ela NÃO faz bem, quais modelos escolher, onde acessar oficialmente e quanto custa na prática.
nivel: todos
ultima_revisao: 2026-11-28
tags: [modelos, custos, capacidades, limites, hardware, apis]
---

# Mapa Real de Modelos, Capacidades, Limites e Custos

Antes de assinar ferramentas ou acreditar em demonstrações editadas nas redes sociais, você precisa saber **o que a IA realmente faz bem**, **onde ela falha**, **onde encontrar cada modelo oficialmente** e **quanto tudo custa de verdade**.

::: tip Quer um comparativo aprofundado de cada provedor de LLM?
Veja a seção dedicada [**14. Provedores de IA e Modelos de Linguagem**](/14-provedores-e-modelos-de-ia/) com detalhes de **OpenAI (GPT-6), Anthropic (Claude 5), Google (Gemini 4), Qwen, DeepSeek, Llama, Gemma, Mistral, OpenRouter** e a matriz de qual modelo escolher para cada tarefa.
:::

---

## 1. Realidade nua e crua: o que é possível vs. o que NÃO é

| Tarefa | O que a IA FAZ bem hoje | O que a IA NÃO faz bem (ainda) |
| :--- | :--- | :--- |
| **Texto e Roteiro** | Estruturar ideias, resumir fontes longas, adaptar formatos (repurposing), revisar ritmo e propor ganchos. | Ter vivência real, originalidade editorial sem direção humana, ou garantir 100% de precisão factual sem verificação. |
| **Imagem e Design** | Conceitos visuais, cenários, variações de iluminação, remoção de fundo, *inpainting* e estilos consistentes com referência. | Controle cirúrgico de layout tipográfico complexo ou fidelidade absoluta de produtos reais sem edição manual posterior. |
| **Vídeo** | Clipes curtos (3–8s) de B-roll, animações estilizadas a partir de imagem (*image-to-video*), legendas e cortes de silêncio. | Cenas longas (30s+) com física complexa, continuidade perfeita de múltiplos personagens e direção de atuação sutil sem dezenas de tentativas pagas. |
| **Áudio e Voz** | Limpeza de ruído/eco, transcrição precisa (Whisper), narração natural em frases bem pontuadas e trilhas de fundo. | Emoção genuína em momentos dramáticos ou improviso natural de conversa humana. |
| **Automação** | Coletar fontes, transcrever, gerar rascunhos em lote e organizar pautas automaticamente. | Substituir o julgamento editorial: publicar sem revisão humana destrói alcance e reputação. |

---

## 2. Árvore de Decisão: Qual caminho escolher?

```mermaid
flowchart TD
    A["Qual é o seu orçamento mensal?"] --> B["R$ 0 (Começando / Validando)"]
    A --> C["R$ 100 a R$ 150/mês (1 assinatura principal)"]
    A --> D["Tenho PC com GPU (12GB+ VRAM)"]

    B --> B1["Texto: Cotas grátis (Gemini AI Studio / ChatGPT / Claude)"]
    B --> B2["Áudio/Vídeo: Sua voz + Whisper + DaVinci Resolve + Photopea"]
    B --> B3["Valide retenção e CTR antes de pagar qualquer ferramenta"]

    C --> C1["Escolha 1 LLM principal (Claude, ChatGPT ou Gemini)"]
    C --> C2["Use APIs sob demanda (paga só o que usar) em vez de 5 assinaturas"]

    D --> D1["Texto local: Ollama (Qwen / Llama / Gemma)"]
    D --> D2["Imagem/Vídeo local: ComfyUI (Flux / LTX / Wan)"]
    D --> D3["Áudio local: Faster-Whisper + Kokoro / F5-TTS"]
```

---

## 3. Mapa de Modelos por Modalidade (Onde Encontrar e Quanto Custa)

> **Nota sobre valores:** preços de IA variam conforme dólar e mudanças de planos. Os valores abaixo representam **faixas realistas de mercado** para planejamento — sempre confira a página oficial antes de assinar.

### A. Modelos de Texto, Pesquisa e Raciocínio (LLMs)

| Família de Modelos | Onde encontrar (oficial) | Ponto forte para criadores | Custo realista |
| :--- | :--- | :--- | :--- |
| **Google Gemini** | [aistudio.google.com](https://aistudio.google.com) / [gemini.google.com](https://gemini.google.com) | Janela de contexto gigante (analisa vídeos longos, áudios e PDFs inteiros) e camada gratuita generosa no AI Studio. | Grátis (cota diária) · Assinatura ~US$ 20/mês · API por token |
| **Claude (Anthropic)** | [claude.ai](https://claude.ai) / [console.anthropic.com](https://console.anthropic.com) | Escrita mais natural, ótima aderência ao seu Manual de Tom de Voz e síntese editorial. | Grátis (limitado) · Assinatura ~US$ 20/mês · API por token |
| **ChatGPT / GPT (OpenAI)** | [chatgpt.com](https://chatgpt.com) / [platform.openai.com](https://platform.openai.com) | Versátil, busca web integrada, geração de imagem nativa e edição interativa. | Grátis (limitado) · Assinatura ~US$ 20/mês · API por token |
| **Modelos Abertos (Qwen, Llama, Gemma, DeepSeek)** | [ollama.com](https://ollama.com) / [huggingface.co](https://huggingface.co) / [openrouter.ai](https://openrouter.ai) | Custo zero rodando localmente (ou centavos via API em agregadores como OpenRouter). | R$ 0 local (exige RAM/GPU) · API muito barata |

### B. Modelos de Imagem

| Família / Ferramenta | Onde encontrar (oficial) | Ponto forte | Custo realista |
| :--- | :--- | :--- | :--- |
| **Flux (Black Forest Labs)** | [bfl.ai](https://bfl.ai) ou local via [ComfyUI](https://www.comfy.org) | Alta fidelidade, excelente em fotografia editorial e versões abertas para rodar localmente com LoRAs. | R$ 0 local (GPU 12GB+ VRAM) · API ~US$ 0,02–0,06/imagem |
| **Ideogram** | [ideogram.ai](https://ideogram.ai) | Melhor controle para gerar texto legível dentro de capas e pôsteres. | Freemium · Planos a partir de ~US$ 8–20/mês |
| **Midjourney** | [midjourney.com](https://www.midjourney.com) | Direção de arte muito consistente e estética refinada out-of-the-box. | Apenas pago (~US$ 10–30/mês) |

### C. Modelos de Vídeo

| Família / Ferramenta | Onde encontrar (oficial) | Ponto forte | Custo realista |
| :--- | :--- | :--- | :--- |
| **Modelos Abertos (LTX, Wan, Hunyuan)** | [huggingface.co](https://huggingface.co) + [ComfyUI](https://www.comfy.org) | Sem mensalidade, controle total via nós, ideal para experimentar sem queimar créditos. | R$ 0 local (GPU 12–24GB VRAM) ou GPU em nuvem (~US$ 0,40–1,00/hora) |
| **Veo (Google) / Runway / Kling / Luma** | Sites oficiais de cada lab | Alta qualidade cinematográfica para B-roll curto (*image-to-video*). | **Atenção:** créditos acabam rápido (~US$ 15–95/mês). Cada clipe aproveitável costuma exigir 2–4 tentativas. |

### D. Áudio, Voz e Transcrição

| Família / Ferramenta | Onde encontrar (oficial) | Ponto forte | Custo realista |
| :--- | :--- | :--- | :--- |
| **Whisper / Faster-Whisper** | [github.com/SYSTRAN/faster-whisper](https://github.com/SYSTRAN/faster-whisper) | Transcrição e legendas `.srt` quase perfeitas em PT-BR. | **R$ 0** (roda até em CPU comum ou Google Colab grátis) |
| **Kokoro / F5-TTS** | [huggingface.co](https://huggingface.co) | Narração sintética aberta com boa naturalidade. | **R$ 0** (local) |
| **ElevenLabs** | [elevenlabs.io](https://elevenlabs.io) | Referência em naturalidade de voz e dublagem. | Freemium (~US$ 5–22+/mês conforme minutos) |

---

## 4. Quanto custa manter uma operação real de criação?

A armadilha mais comum de iniciantes é assinar 4 ou 5 ferramentas ao mesmo tempo e gastar **R$ 500+/mês** sem ainda ter audiência nem receita.

| Perfil | Estratégia recomendada | Custo mensal realista |
| :--- | :--- | :--- |
| **Iniciante (Validação)** | Cotas gratuitas (Gemini AI Studio / ChatGPT Free) + sua voz + Whisper + DaVinci Resolve + Photopea/Canva Free | **R$ 0** |
| **Criador Regular** | 1 única assinatura de LLM (~US$ 20) + ferramentas gratuitas de edição/áudio + créditos pontuais de API só quando precisar | **~R$ 110 a R$ 150/mês** |
| **Criador Técnico (Open-Source)** | PC com GPU dedicada (NVIDIA 12GB–24GB VRAM) rodando Ollama + ComfyUI + Whisper + n8n | **R$ 0 de assinatura** (custo único de hardware + energia) |

::: tip Regra prática de API vs. Assinatura
Se você usa uma ferramenta só 3 vezes por mês (por exemplo, gerar 20 imagens ou 10 minutos de áudio), **não assine um plano mensal caro**. Use APIs ou agregadores sob demanda (como OpenRouter, fal.ai ou Replicate), onde você deposita US$ 5 e usa por meses pagando centavos por execução.
:::
