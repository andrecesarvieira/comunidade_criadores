---
title: Playbook — Radar Automático de Notícias e Pautas no n8n (com JSON)
description: Automatize sua pesquisa semanal de conteúdo no n8n lendo feeds RSS confiáveis, filtrando apenas o que importa com IA e recebendo 3 pautas prontas toda segunda-feira.
nivel: intermediario
ultima_revisao: 2026-11-29
tags: [playbook, n8n, rss, radar, pautas, automacao, json]
---

# Playbook: Radar Automático de Pautas no n8n (R$ 0)

- **Onde cada etapa roda (`Usa os dois` — fluxo misto):** o **n8n** roda no seu computador (ou servidor) para agendar e ler o feed RSS, enquanto a filtragem das 3 pautas acontece **na nuvem** pela **Gemini API** (exige chave de API do Google AI Studio e conexão à internet).
- **O que este blueprint realmente executa após a configuração:** dispara semanalmente (segunda às 08h), lê um feed RSS, agrupa os 10 primeiros itens, envia para a Gemini API filtrar 3 pautas em JSON e **termina em um nó marcador (`noOp`)** — você precisa substituir esse último nó pelo destino real (Telegram, Notion ou E-mail).
- **Status de verificação:** conferido por inspeção estática do JSON (não executado ponta a ponta numa instância ativa do n8n).
- **Custo:** R$ 0 (n8n local + cota gratuita do Gemini API).

---

## Artefato pronto para importar no n8n

- 📥 <a href="/comunidade_criadores/blueprints/n8n/radar-rss-para-pautas.json" download><strong>Baixar Blueprint <code>radar-rss-para-pautas.json</code></strong></a>

---

## Etapas do fluxo

<FluxoEtapas
  titulo="Fluxo misto: coleta agendada no n8n local e filtragem na nuvem (Gemini API)"
  :colunas="3"
  :etapas="[
    { numero: '1', titulo: 'Agenda semanal', detalhe: 'Dispara automaticamente toda segunda-feira às 08h.', ambiente: 'local', ambienteLabel: 'n8n local' },
    { numero: '2', titulo: 'Ler feed RSS', detalhe: 'Busca os artigos mais recentes da fonte escolhida.', ambiente: 'local', ambienteLabel: 'n8n local' },
    { numero: '3', titulo: 'Agrupar 10 itens', detalhe: 'Prepara a lista com título e resumo das novidades.', ambiente: 'local', ambienteLabel: 'n8n local' },
    { numero: '4', titulo: 'Filtrar 3 pautas com IA', detalhe: 'Envia a lista pela internet para a Gemini API escolher o que interessa ao seu nicho.', ambiente: 'nuvem', ambienteLabel: 'Nuvem (API)' },
    { numero: '5', titulo: 'Enviar para revisão', detalhe: 'Você conecta Telegram, Notion ou e-mail no lugar do nó marcador.', ambiente: 'misto', ambienteLabel: 'Você conecta' }
  ]"
/>

---

## Passo a passo de configuração (4 minutos)

1. Suba o n8n (`npx n8n`) e importe **`radar-rss-para-pautas.json`** em **Menu `...` → Import from File**.
2. No nó **`Ler Feed RSS`**, troque a URL pelo feed que quiser acompanhar — você pode pegar qualquer feed validado do nosso catálogo em [`sources/fontes.json`](https://github.com/andrecesarvieira/comunidade_criadores/blob/main/sources/fontes.json) (ex.: OpenAI, DeepMind, Hugging Face, ComfyUI Releases, n8n Blog, Simon Willison).
3. No nó **`Agrupar Top 10 Itens`**, substitua `SUA_GEMINI_API_KEY_AQUI` pela sua chave do [Google AI Studio](https://aistudio.google.com/apikey) e ajuste o campo `nicho` para o seu público.
4. Substitua o último nó pelo **Telegram** (envia um resumo semanal no seu celular) ou **Notion** (cria 3 cards direto no seu calendário editorial).

::: tip Dica de escala
Quer monitorar 5 fontes ao mesmo tempo? Duplique o nó `Ler Feed RSS` (1 para cada feed) e conecte todos em um nó **Merge** antes de `Agrupar Top 10 Itens`.
:::
