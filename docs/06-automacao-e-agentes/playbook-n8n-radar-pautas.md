---
title: Playbook — Radar Automático de Notícias e Pautas no n8n (com JSON)
description: Automatize sua pesquisa semanal de conteúdo no n8n lendo feeds RSS confiáveis, filtrando apenas o que importa com IA e recebendo 3 pautas prontas toda segunda-feira.
nivel: intermediario
ultima_revisao: 2026-11-29
tags: [playbook, n8n, rss, radar, pautas, automacao, json]
---

# Playbook: Radar Automático de Pautas no n8n (R\$ 0)

- **O que você vai construir:** um radar que acorda toda segunda-feira às 08h, lê feeds RSS confiáveis do seu nicho, pede para a IA ignorar 90% do ruído e entregar **apenas 3 ideias prontas de vídeo/post** com ângulo e gancho de 3 segundos.
- **Custo:** R\$ 0 (n8n local + cota gratuita do Gemini API).

---

## Artefato pronto para importar no n8n

- 📥 <a href="/comunidade_criadores/blueprints/n8n/radar-rss-para-pautas.json" download><strong>Baixar Blueprint <code>radar-rss-para-pautas.json</code></strong></a>

---

## Fluxo visual

```mermaid
flowchart LR
    A["Agenda (Segunda 08h)"] --> B["Ler Feed RSS"]
    B --> C["Agrupar Top 10 Itens"]
    C --> D["Gemini API (Filtrar Top 3 Pautas)"]
    D --> E["Telegram / Notion / E-mail"]
```

---

## Passo a passo de configuração (4 minutos)

1. Suba o n8n (`npx n8n`) e importe **`radar-rss-para-pautas.json`** em **Menu `...` → Import from File**.
2. No nó **`Ler Feed RSS`**, troque a URL pelo feed que quiser acompanhar — você pode pegar qualquer feed validado do nosso catálogo em [`sources/fontes.json`](https://github.com/andrecesarvieira/comunidade_criadores/blob/main/sources/fontes.json) (ex.: OpenAI, DeepMind, Hugging Face, ComfyUI Releases, n8n Blog, Simon Willison).
3. No nó **`Agrupar Top 10 Itens`**, substitua `SUA_GEMINI_API_KEY_AQUI` pela sua chave do [Google AI Studio](https://aistudio.google.com/apikey) e ajuste o campo `nicho` para o seu público.
4. Substitua o último nó pelo **Telegram** (envia um resumo semanal no seu celular) ou **Notion** (cria 3 cards direto no seu calendário editorial).

::: tip Dica de escala
Quer monitorar 5 fontes ao mesmo tempo? Duplique o nó `Ler Feed RSS` (1 para cada feed) e conecte todos em um nó **Merge** antes de `Agrupar Top 10 Itens`.
:::
