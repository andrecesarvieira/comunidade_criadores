---
title: 14. Provedores e Modelos de IA
description: Guia completo dos principais provedores de IA (OpenAI, Anthropic, Google, Qwen, DeepSeek, Meta, Mistral, Kimi), suas famílias de modelos, o que é possível fazer com cada um e como gastar menos.
nivel: iniciante
ultima_revisao: 2026-11-30
tags: [provedores-ia, llms, openai, anthropic, google, open-source, comparativo]
---

# 14. Provedores e Modelos de IA

Um erro comum de criadores é achar que "IA é tudo igual" — ou, no extremo oposto, pagar 3 ou 4 assinaturas mensais sem saber o que cada provedor realmente faz melhor.

Esta seção mapeia os principais provedores (proprietários e abertos), **o que é tecnicamente possível fazer com cada família de modelos** e **como escolher o modelo certo para cada etapa da sua produção**.

::: info Modelos abertos também rodam na nuvem
Usar um modelo de pesos abertos (como **Qwen**, **DeepSeek**, **Llama** ou **Gemma**) por meio de um serviço hospedado como **OpenRouter**, **DeepSeek API** ou **Groq** continua sendo **IA na nuvem** — sem precisar baixar nada no computador. Se você quiser instalar e rodar esses modelos offline na sua própria máquina, acesse a área [**IA local no computador**](/ia-local/).
:::

---

## Árvore rápida: qual provedor escolher?

<ArvoreDecisao
  pergunta="O que você precisa fazer agora?"
  subtitulo="Todos os caminhos abaixo funcionam direto na nuvem; no último ramo você também pode escolher rodar modelos abertos localmente."
  :opcoes="[
    {
      id: 'prov-video-pdf',
      badge: 'Nuvem · Contexto longo',
      badgeTipo: 'nuvem',
      titulo: 'Analisar vídeo longo, áudio ou PDF grande',
      recomendacao: 'Use o Google Gemini (no gemini.google.com ou no Google AI Studio). Ele aceita arquivos grandes de áudio, vídeo e PDF nativamente.',
      proximoPassoLabel: 'Comparar modelos proprietários',
      proximoPassoHref: '/14-provedores-e-modelos-de-ia/modelos-proprietarios-openai-anthropic-google'
    },
    {
      id: 'prov-roteiro',
      badge: 'Nuvem · Escrita natural',
      badgeTipo: 'nuvem',
      titulo: 'Escrever roteiro ou newsletter mantendo seu tom de voz',
      recomendacao: 'Comece pelo Anthropic Claude. Ele tende a soar menos robótico em português e segue bem exemplos do seu estilo.',
      proximoPassoLabel: 'Abrir guia de roteiros práticos',
      proximoPassoHref: '/02-texto-e-roteiros/roteiros-youtube-e-videos-curtos'
    },
    {
      id: 'prov-geral',
      badge: 'Nuvem · Tudo em um',
      badgeTipo: 'nuvem',
      titulo: 'Pesquisa web, escrita, imagem e voz no mesmo lugar',
      recomendacao: 'Use o ChatGPT (OpenAI) no navegador ou app mobile para centralizar rascunhos, busca e geração de imagens simples.',
      proximoPassoLabel: 'Ver matriz qual modelo usar por tarefa',
      proximoPassoHref: '/14-provedores-e-modelos-de-ia/matriz-qual-modelo-usar-por-tarefa'
    },
    {
      id: 'prov-api-local',
      badge: 'API barata ou IA local',
      badgeTipo: 'local',
      titulo: 'Automação barata por API ou privacidade offline',
      recomendacao: 'Use modelos abertos (DeepSeek, Qwen, Gemma, Llama) pela nuvem via OpenRouter/API cobrada por uso — ou rode offline no PC via Ollama.',
      proximoPassoLabel: 'Abrir simulador de custos de API',
      proximoPassoHref: '/14-provedores-e-modelos-de-ia/agregadores-apis-e-chat-vs-api#simulador-de-custo'
    }
  ]"
>

<DiagramaAmpliavel
  titulo="Árvore rápida: qual provedor de IA escolher para sua tarefa"
  resumo="Todos os ramos funcionam na nuvem; no último ramo, você também pode optar por rodar modelos abertos localmente via Ollama."
>

```mermaid
flowchart TD
    A["O que você precisa fazer agora?"] --> B["Analisar vídeo longo, áudio ou PDF grande"]
    A --> C["Escrever roteiro ou newsletter com tom natural"]
    A --> D["Pesquisa web + escrita + imagem + voz no mesmo lugar"]
    A --> E["Automação barata por API ou privacidade offline"]

    B --> B1["Nuvem: Google Gemini<br/>(lê vídeo, áudio e PDFs longos)"]
    C --> C1["Nuvem: Anthropic Claude<br/>(boa aderência ao seu tom de voz)"]
    D --> D1["Nuvem: OpenAI ChatGPT / GPT-6<br/>(ecossistema amplo no navegador e app)"]
    E --> E1["Nuvem (OpenRouter / API) ou Local (Ollama):<br/>modelos abertos Qwen, DeepSeek, Gemma e Llama"]
```

<template #texto>

- **Analisar vídeo longo, áudio ou PDF grande:** use **Google Gemini** (`Nuvem`, janela de contexto longa e suporte a vídeo/áudio nativo).
- **Escrever roteiro ou newsletter com tom natural:** use **Anthropic Claude** (`Nuvem`, forte aderência a regras de estilo).
- **Pesquisa web, escrita, imagem e voz no mesmo lugar:** use **OpenAI ChatGPT / GPT-6** (`Nuvem`).
- **Automação barata por API ou privacidade offline:** escolha **modelos abertos** (**Qwen**, **DeepSeek**, **Gemma**, **Llama**) — na **nuvem** via OpenRouter/API cobrada por uso, ou **localmente no computador** via [Ollama](/ia-local/).

</template>
</DiagramaAmpliavel>

</ArvoreDecisao>

---

## Guias desta seção

- [**Provedores Proprietários: OpenAI (GPT-6), Anthropic (Claude 5), Google (Gemini 4), xAI e Perplexity**](./modelos-proprietarios-openai-anthropic-google) — Famílias atuais, janelas de contexto, preços de API, pontos fortes reais e armadilhas de cobrança.
- [**Modelos Abertos (Open-Weight): Qwen, DeepSeek, Llama, Gemma, Mistral, Kimi e GLM**](./modelos-abertos-qwen-deepseek-llama-gemma-mistral) — O que cada família entrega, licenças comerciais reais, comandos Ollama por VRAM e desempenho em português.
- [**Provedores Especializados: Imagem, Vídeo, Voz e Música (FLUX, Veo, Kling, Wan, ElevenLabs, Suno)**](./provedores-multimodais-imagem-video-audio) — Mapa completo além dos LLMs de texto, limites reais, alternativas *open-weight* e cuidados de licença comercial.
- [**Chat Mensal vs. API Sob Demanda vs. Agregadores + Simulador Interativo**](./agregadores-apis-e-chat-vs-api) — Compare em tempo real quanto você economiza saindo de múltiplas assinaturas fixas usando OpenRouter, fal.ai e *Prompt Caching*.
- [**Raciocínio (*Reasoning*), Contexto Longo (*Context Rot*), Agentes e Limites Reais**](./raciocinio-agentes-ferramentas-e-limites-dos-llms) — Quando o modo "pensar" ajuda vs. desperdiça dinheiro, Tool Calling/MCP e o que nenhum LLM faz bem sozinho.
- [**Privacidade, Treinamento com Seus Dados e As 5 Armadilhas de Preço**](./privacidade-termos-de-uso-e-custos-ocultos-ias) — O que acontece com seus arquivos no Chat, AI Studio Free, API paga e Ollama local + como evitar faturas inesperadas.
- [**Matriz Prática: Qual Modelo Usar em Cada Tarefa de Criação**](./matriz-qual-modelo-usar-por-tarefa) — 15 tarefas reais do criador com recomendação de **Melhor Pago**, **Melhor Custo-Benefício** e **Melhor Local R$ 0**.
