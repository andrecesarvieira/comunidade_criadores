---
title: Modelos do Google (Gemini 4, Flash, Omni, Nano Banana, Veo, Lyria, Genie 4 e Gemma)
description: "Entenda para que serve cada família de modelos de IA do Google e qual escolher para texto, raciocínio, imagem, vídeo, voz, música ou execução aberta."
ultima_revisao: 2026-12-10
tags: [modelos, gemini-4, flash, omni, veo, nano-banana, lyria, genie-4, gemma]
---

# Mapa de Modelos de IA do Google

Em vez de decorar siglas, escolha o modelo pelo **tipo de entrega** que você precisa. Todos abaixo fazem parte do ecossistema oficial do Google.

## 1. Texto, raciocínio e multimodalidade (Família Gemini)

| Modelo | Perfil principal | Free Tier (AI Studio) | Tarifas API ref. (por 1M tokens) | Quando usar |
| :--- | :--- | :---: | :--- | :--- |
| **Gemini 3.6 Flash-Lite** | Ultraleve e rápido | Sim | ~US$ 0,30 entrada · US$ 2,50 saída | Classificação em lote, tags, rascunhos simples e tarefas de altíssimo volume |
| **Gemini 3.8 Flash** | Custo-benefício diário | Sim | US$ 0,75 / US$ 3,75 *(promo até 31/12/2026; padrão US$ 1,50 / US$ 7,50 em 2027)* | Roteiros, resumos de vídeo/áudio, revisão rápida e automações diárias |
| **Gemini 4 Hydrogen** | Equilíbrio da geração Gemini 4 | Sim | US$ 1,50 entrada · US$ 7,50 saída · Cache US$ 0,075 | Melhor ponto de partida na geração 4 para escrita natural, análise de documentos longos e agentes |
| **Gemini 4 Neon** | Raciocínio profundo | Não (Paid Tier) | US$ 3,00 entrada · US$ 15,00 saída | Pesquisa complexa, planejamento estratégico, código difícil e problemas multi-etapas |
| **Gemini 4 Carbon / Argon** | Flagship multimodal | Não (Paid Tier) | US$ 4,00 entrada · US$ 20,00 saída *(desde 01/12/2026)* | Máxima qualidade multimodal e tarefas críticas onde erro custa caro |

## 2. Vídeo, áudio nativo e mundos interativos

- **Veo (3.1 / 3.1 Lite no Google Flow e Google Vids):** gera clipes cinematográficos de 4s a 8s com controle de câmera, primeiro/último frame, extensão de cena e áudio nativo.
- **Gemini Omni Flash (API e produtos criativos):** modelo multimodal unificado que aceita texto, imagem, áudio e vídeo e gera saída de vídeo com áudio sincronizado (~US$ 17,50/1M tokens de vídeo ≈ US$ 0,07–0,10/segundo em 720p).
- **Genie 4 (Interactions API):** geração em tempo real de mundos interativos (streaming a 24 fps com áudio estéreo, ~US$ 0,10/segundo).

## 3. Imagem, voz e música

- **Nano Banana 3 (Gemini Image):** modelo de geração e edição de imagens integrado ao app Gemini e à API (~US$ 0,034 a US$ 0,15/imagem conforme resolução 0,5K–4K). Forte em texto embutido, edição seletiva (*Select, Erase, Restyle, Resize*) e estilos salvos.
- **Gemini Flash TTS / Pro TTS:** síntese de voz natural guiada por prompt de estilo (tom, ritmo, pausa, 1 ou 2 locutores). Grátis para testar no Google AI Studio; via API custa cerca de US$ 0,01 a US$ 0,027 por minuto de áudio.
- **Lyria 3 Pro (Gemini, Flow Music e MusicFX):** geração de músicas completas, instrumentais, vocais e separação de faixas (*stems*).

## 4. Modelos abertos do Google (Gemma)

- **Gemma:** família de pesos abertos criada a partir da mesma pesquisa do Gemini, pensada para quem precisa rodar IA offline em computador/servidor próprio ou personalizar pesos. Veja quando vale a pena em [Gemma: modelos abertos do Google](/07-ai-studio-api-e-gemma/gemma-modelos-abertos-google).

## Próximo passo

- Quer saber quanto esses modelos custam na prática no seu ritmo mensal? Abra o [Simulador de Custos Google IA](/07-ai-studio-api-e-gemma/simulador-custos-google-planos-vs-api#simulador-de-custo).
