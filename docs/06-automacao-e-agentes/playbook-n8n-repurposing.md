---
title: Playbook — Automação n8n de Repurposing (1 → 5) com Blueprint Importável
description: Como subir o n8n localmente de graça em 2 minutos, importar nosso workflow JSON pronto e gerar 5 formatos de conteúdo com revisão humana obrigatória.
nivel: intermediario
ultima_revisao: 2026-11-29
tags: [playbook, n8n, json, blueprint, automacao, repurposing]
---

# Playbook: Automação n8n de Repurposing (`1 → 5`) com Blueprint Pronto

- **O que você vai construir:** um fluxo real no **n8n** que recebe a transcrição do seu vídeo/artigo + seu **Tom de Voz**, gera automaticamente um JSON estruturado com **5 formatos** (LinkedIn, Thread, Carrossel de 7 slides, 2 roteiros de Shorts e Newsletter) e para numa **Porta de Aprovação Humana**.
- **Tempo de montagem:** 5 minutos.
- **Custo:** R\$ 0 rodando o n8n localmente + camada gratuita da API do Google AI Studio (ou centavos sob demanda).

---

## Artefato pronto para importar no n8n

- 📥 <a href="/comunidade_criadores/blueprints/n8n/repurposing-1-para-5.json" download><strong>Baixar Blueprint <code>repurposing-1-para-5.json</code></strong></a>

---

## Arquitetura do fluxo

```mermaid
flowchart LR
    A["1. Gatilho Manual"] --> B["2. Entrada + Tom de Voz"]
    B --> C["3. Gemini API (JSON Estruturado)"]
    C --> D["4. Parse dos 5 Formatos"]
    D --> E["5. Porta de Aprovação Humana (Notion / Telegram / Sheets)"]
```

---

## Passo a passo exato (do zero à primeira execução)

### 1. Suba o n8n gratuitamente no seu computador (2 minutos)
Se você tem Node.js instalado, rode no terminal:

```bash
npx n8n
```

*(Ou via Docker: `docker run -it --rm --name n8n -p 5678:5678 -v n8n_data:/home/node/.n8n docker.n8n.io/n8nio/n8n`)*

Acesse **`http://localhost:5678`** no navegador.

### 2. Importe o Blueprint
1. Crie um novo workflow no n8n.
2. Clique no menu **`...`** (canto superior direito) → **Import from File**.
3. Selecione o arquivo **`repurposing-1-para-5.json`** que você baixou acima.

### 3. Configure sua chave de API e seu texto
1. Gere uma chave gratuita em [aistudio.google.com/apikey](https://aistudio.google.com/apikey).
2. Abra o nó **`Entrada e Tom de Voz`** e preencha:
   - `titulo_original`: título do seu vídeo ou artigo.
   - `tom_de_voz`: suas regras de escrita (ex.: *"direto, prático, sem clichês de IA"*).
   - `transcricao`: cole a transcrição `.srt` ou texto base.
   - `gemini_api_key`: cole sua chave da API.

### 4. Execute e conecte sua porta de aprovação
1. Clique em **Test workflow**.
2. Em poucos segundos, o nó **`Estruturar Saída JSON`** entrega os 5 formatos separados e prontos (`linkedin`, `thread`, `carrossel`, `shorts`, `newsletter`).
3. Substitua o último nó (`Porta de Aprovação Humana`) pelo destino que você usa no dia a dia:
   - **Notion** (cria uma página em rascunho para você revisar),
   - **Google Sheets** (uma linha por semana), ou
   - **Telegram** (envia os rascunhos direto para você aprovar no celular).

---

## Troubleshooting (Erros Reais e Soluções)

| Erro no n8n | Causa | Como resolver |
| :--- | :--- | :--- |
| **`HTTP 400` no nó Gemini API** | Aspas ou quebras de linha não escapadas na transcrição | Use `JSON.stringify($json.transcricao)` no corpo ou remova aspas duplas cruas do texto de teste. |
| **`HTTP 429 Too Many Requests`** | Limite de requisições por minuto da cota gratuita | Aguarde 60 segundos ou adicione um nó **Wait (15s)** se estiver rodando em lote. |
| **`SyntaxError: Unexpected token` no nó Code** | O modelo devolveu texto fora do JSON | Confirme que `"responseMimeType": "application/json"` está ativo em `generationConfig`. |
| **Textos gerados ainda parecem genéricos** | `tom_de_voz` curto demais | Inclua 1 parágrafo real escrito por você dentro do campo `tom_de_voz` como exemplo (*few-shot*). |

---

## Apoio visual (Vídeos Auditados pela Transcrição Integral)

- [Como Criar Seu Primeiro Agente de IA no N8N: Tutorial Completo para Iniciantes — Luciana Papini](https://www.youtube.com/watch?v=iFDukMTw4Go) *(✅ 3.974 palavras auditadas)*
- [n8n AI Agent Tutorial for Beginners 2026 - Step by Step — Metics Media](https://www.youtube.com/watch?v=PfdnYe2690E) *(✅ 4.452 palavras auditadas)*
