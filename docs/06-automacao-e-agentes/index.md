---
title: 06. Automação e APIs
description: "Aprofundamento para automatizar tarefas repetitivas com n8n, Make e APIs na nuvem mantendo revisão humana antes de publicar."
nivel: avancado
ultima_revisao: 2026-11-29
tags: [automacao, agentes, n8n, api, fluxos]
---

# 06. Automação e APIs (Aprofundamento)

Esta seção é um **passo opcional** para quando o seu processo já funciona bem manualmente no navegador. Em vez de substituir sua criatividade, as automações ajudam a coletar pautas e transformar um vídeo longo em rascunhos para outros formatos — sempre com revisão humana antes de publicar.

::: info Fluxos mistos (n8n local + IA na nuvem)
Nos guias com **n8n**, o orquestrador roda gratuitamente no seu computador (ou servidor próprio), mas as respostas de IA são geradas **na nuvem via API** (como Gemini API ou OpenAI API). Se você quiser rodar tudo offline sem enviar texto para fora, troque o nó de IA pelo Ollama local seguindo a área [**IA local no computador**](/ia-local/).
:::

## Guias disponíveis

- [**n8n: Transformar 1 vídeo em 5 formatos (JSON pronto)**](./playbook-n8n-repurposing) — Fluxo misto (`n8n local + Gemini API`) que gera 5 rascunhos e para antes de publicar para sua revisão.
- [**n8n: Radar semanal de notícias e pautas RSS (JSON pronto)**](./playbook-n8n-radar-pautas) — Coleta semanal de feeds RSS no n8n + filtragem de 3 pautas via Gemini API.
- [**MCP (Model Context Protocol) para Criadores**](./playbook-mcp-para-criadores) — Como conectar um assistente de IA às suas pastas de roteiros, Notion e planilhas com permissão controlada.
- [**Multiplicar conteúdo e manter aprovação humana no n8n**](./repurposing-e-fluxos-n8n) — Arquitetura de desdobramento (1 peça longa em até 10 rascunhos) com revisão obrigatória.

## Tópicos desta seção

- **Repurposing (1 → 10):** transformar 1 vídeo longo em newsletter, carrossel, threads e clipes curtos.
- **Orquestração no-code / low-code:** fluxos práticos com n8n, Make e webhooks.
- **Agentes de pesquisa e curadoria:** monitoramento diário de notícias e tendências do seu nicho.
- **Assistentes personalizados:** criando bases de conhecimento com seus próprios conteúdos anteriores (RAG).
- **Human-in-the-loop:** onde colocar pontos de aprovação humana para nunca publicar conteúdo de baixa qualidade.
