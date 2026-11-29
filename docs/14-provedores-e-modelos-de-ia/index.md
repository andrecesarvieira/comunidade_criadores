---
title: 14. Provedores de IA e Modelos de Linguagem (LLMs)
description: Guia completo dos principais provedores de IA (OpenAI, Anthropic, Google, Qwen, DeepSeek, Meta, Mistral, Kimi), suas famílias de modelos, o que é possível fazer com cada um e como gastar menos.
nivel: iniciante
ultima_revisao: 2026-11-29
tags: [provedores-ia, llms, openai, anthropic, google, open-source, comparativo]
---

# 14. Provedores de IA e Modelos de Linguagem (LLMs)

Um erro comum de criadores é achar que "IA é tudo igual" — ou, no extremo oposto, pagar 3 ou 4 assinaturas mensais sem saber o que cada provedor realmente faz melhor.

Esta seção mapeia os principais provedores (proprietários e abertos), **o que é tecnicamente possível fazer com cada família de modelos** e **como escolher o modelo certo para cada etapa da sua produção**.

---

## Árvore rápida: qual provedor escolher?

```mermaid
flowchart TD
    A["O que você precisa fazer agora?"] --> B["Analisar vídeo longo, áudio ou PDF gigante"]
    A --> C["Escrever roteiro/newsletter com tom humano e natural"]
    A --> D["Pesquisa web + tarefas gerais + imagem + voz no mesmo lugar"]
    A --> E["Automação barata (n8n) ou privacidade 100% offline"]

    B --> B1["Google Gemini (multimodal nativo + 1M tokens)"]
    C --> C1["Anthropic Claude (melhor aderência a Tom de Voz)"]
    D --> D1["OpenAI GPT-6 / ChatGPT (ecossistema completo)"]
    E --> E1["Open-Weight: Qwen / DeepSeek / Gemma / Llama (Ollama ou OpenRouter)"]
```

---

## Guias desta seção

- [**Provedores Proprietários: OpenAI (GPT-6), Anthropic (Claude 5) e Google (Gemini 4)**](./modelos-proprietarios-openai-anthropic-google) — Famílias atuais, janelas de contexto, preços de API, pontos fortes reais e armadilhas de cobrança (*thinking tokens* e sobrecarga de prompt longo).
- [**Modelos Abertos (Open-Weight): Qwen, DeepSeek, Llama, Gemma, Mistral, Kimi e GLM**](./modelos-abertos-qwen-deepseek-llama-gemma-mistral) — O que cada família entrega, licenças comerciais reais e quais funcionam melhor em português.
- [**Chat Mensal vs. API Sob Demanda vs. Agregadores (OpenRouter, AI Studio, Groq)**](./agregadores-apis-e-chat-vs-api) — Como acessar vários modelos pagando centavos por uso, *Prompt Caching* e regras de privacidade.
- [**Matriz Prática: Qual Modelo Usar em Cada Tarefa de Criação**](./matriz-qual-modelo-usar-por-tarefa) — 15 tarefas reais do criador com recomendação de **Melhor Pago**, **Melhor Custo-Benefício** e **Melhor Local R$ 0**.
