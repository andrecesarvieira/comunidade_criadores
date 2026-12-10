---
title: Gemma — Modelos de Pesos Abertos do Google
description: "Entenda o que é a família Gemma (modelos abertos oficiais do Google), quando faz sentido rodar offline ou em nuvem própria e como ela se compara ao Gemini."
ultima_revisao: 2026-12-10
tags: [gemma, open-weights, modelos-abertos, offline, google-ai, privacidade]
---

# Gemma — Modelos de Pesos Abertos do Google

Nem todo projeto pode enviar dados para uma API na nuvem. Para esses casos — sem sair do ecossistema de pesquisa do Google — existe a família **Gemma**: modelos leves de **pesos abertos** (*open weights*) construídos a partir da mesma tecnologia base do Gemini.

## Quando escolher Gemma em vez de Gemini na nuvem?

| Critério | Gemini (App / AI Studio / API) | Gemma (Pesos abertos Google) |
| :--- | :--- | :--- |
| **Precisa de placa de vídeo / PC forte?** | **Não** — roda na nuvem do Google pelo navegador ou celular | **Sim** (ou servidor no Google Cloud / Vertex AI / Colab) |
| **Privacidade 100% offline** | Depende de conexão (Paid Tier tem privacidade comercial) | **Total** — roda localmente sem internet após o download |
| **Capacidade máxima e multimodalidade** | Máxima (Gemini 4, Veo, Nano Banana, Lyria, contexto gigante) | Excelente para o tamanho, ideal para tarefas focadas e texto/visão leve |
| **Personalização (*fine-tuning*)** | Via *System Instructions*, Gems e tuning gerenciado | Controle total dos pesos para pesquisa e produtos dedicados |

## Onde testar e executar Gemma no próprio ecossistema Google

1. **Google AI Studio:** permite experimentar variantes do Gemma diretamente no navegador antes de baixar qualquer arquivo.
2. **Google Colab / Kaggle:** notebooks gratuitos ou com GPU na nuvem do Google para testar *prompts* e *fine-tuning* do Gemma sem comprar placa de vídeo.
3. **Vertex AI / Cloud Run (Google Cloud):** implantação escalável e privada em produção dentro da infraestrutura Google.
4. **Execução local no dispositivo:** variantes compactas (2B a 9B quantizadas) rodam em notebooks modernos com 8–16 GB de RAM; variantes maiores (12B a 27B+) pedem GPUs com 12–24 GB+ de VRAM.

## Resumo honesto para iniciantes

Se você está criando conteúdo, estudando ou montando protótipos, **não precisa instalar Gemma localmente**: comece pelo **Gemini**, **NotebookLM**, **Google Flow** e **Google AI Studio** na nuvem. Deixe o Gemma para projetos que realmente exigem operação offline, controle total de pesos ou pesquisa de *fine-tuning*.

## Vídeo de referência selecionado

<RecomendacaoVideo id="rBy0i0cbbew" />
