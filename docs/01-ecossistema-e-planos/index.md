---
title: 01. Ecossistema e Planos Google IA
description: "Visão geral do universo IA do Google: planos no Brasil, família de modelos (Gemini, Veo, Nano Banana, Lyria, Gemma), engenharia de prompt, privacidade e SynthID."
ultima_revisao: 2026-12-10
tags: [ecossistema, planos, google-ai, gemini, veo, lyria, synthid]
---

# 01. Ecossistema e Planos Google IA

O ecossistema de Inteligência Artificial do Google cobre todas as etapas da criação e da construção digital com uma única conta Google — sem precisar assinar cinco serviços separados.

## Como o ecossistema se organiza

- **Uso diário (texto, pesquisa e voz):** [Gemini App](/02-gemini-e-workspace/) (*Gems*, *Canvas*, *Deep Research*, *Gemini Live*) e [NotebookLM](/03-notebooklm/).
- **Estúdio criativo (vídeo, imagem e música):** [Google Flow](/04-google-flow-e-video/) (*Veo*, *Whisk*, *Scene Builder*), [Nano Banana 3](/05-imagem-voz-e-musica/playbook-capas-e-imagens-nano-banana), [Google AI Studio TTS](/05-imagem-voz-e-musica/playbook-narracao-google-ai-studio-tts) e [Lyria / Flow Music](/05-imagem-voz-e-musica/musica-e-trilhas-lyria-flow-music).
- **Edição e publicação:** [Google Vids](/06-vids-e-youtube/playbook-google-vids-com-veo), [YouTube Create](/06-vids-e-youtube/playbook-youtube-create-celular) e [YouTube Studio IA](/06-vids-e-youtube/ask-studio-teste-ab-e-retencao).
- **Laboratório técnico, API e agentes:** [Google AI Studio](/07-ai-studio-api-e-gemma/playbook-google-ai-studio), **Gemini API**, **Gemma** e [Google Labs / Construtores](/08-labs-e-agentes/).

<DiagramaAmpliavel
  titulo="Mapa visual do ecossistema IA Google"
  resumo="Como uma única conta Google conecta pesquisa, criação audiovisual, edição no YouTube e ferramentas de construção."
>

```mermaid
flowchart LR
  Conta["Conta Google (R$ 0)"] --> Pesquisa["Pesquisa e Escrita"]
  Conta --> Estudio["Estúdio Audiovisual"]
  Conta --> Edicao["Edição e Publicação"]
  Conta --> Dev["Laboratório, API e Agentes"]

  Pesquisa --> P1["Gemini App (Gems, Canvas, Live)"]
  Pesquisa --> P2["NotebookLM (Fontes e Overviews)"]
  Estudio --> E1["Google Flow (Veo e Whisk)"]
  Estudio --> E2["Nano Banana 3, AI Studio TTS e Lyria"]
  Edicao --> Y1["Google Vids e YouTube Create"]
  Edicao --> Y2["YouTube Studio (Ask Studio e YPP)"]
  Dev --> D1["AI Studio, Gemini API e Gemma"]
  Dev --> D2["Opal, Stitch, Firebase, Jules e Antigravity"]
```

<template #texto>
<ul>
  <li><strong>Pesquisa e Escrita:</strong> Gemini App (Gems, Canvas, Deep Research, Live) e NotebookLM (fontes fechadas, Audio e Video Overviews).</li>
  <li><strong>Estúdio Audiovisual:</strong> Google Flow (Veo e Whisk), Nano Banana 3 (capas e edição), Google AI Studio TTS (narração) e Lyria / Flow Music (trilhas).</li>
  <li><strong>Edição e Publicação:</strong> Google Vids, YouTube Create (celular grátis) e YouTube Studio (Ask Studio, Teste A/B e políticas YPP).</li>
  <li><strong>Laboratório, API e Agentes:</strong> Google AI Studio, Gemini API, Gemma aberto, Google Labs (Opal, Pomelli, Mixboard, Stitch), Firebase Studio, Gemini CLI, Jules e Antigravity.</li>
</ul>
</template>
</DiagramaAmpliavel>

## Guias deste módulo

- [Planos no Brasil e limites (Gratuito, Plus, Pro, Ultra e API)](/01-ecossistema-e-planos/planos-e-limites-brasil)
- [Mapa de modelos Google (Gemini 4, Flash, Omni, Nano Banana, Veo, Lyria, Genie 4 e Gemma)](/01-ecossistema-e-planos/modelos-google-gemini-veo-imagen-lyria)
- [Engenharia de prompt prática para Gemini](/01-ecossistema-e-planos/engenharia-de-prompt-gemini)
- [Privacidade, Free Tier vs Paid Tier, SynthID e ética](/01-ecossistema-e-planos/privacidade-synthid-e-etica)
