---
title: Chat Mensal vs. API Sob Demanda vs. Agregadores (OpenRouter, AI Studio e Groq)
description: "Compare planos mensais de chat, APIs oficiais e agregadores (OpenRouter, AI Studio, fal.ai) com simulador transparente de entrada, gravação/leitura de cache e saída."
nivel: iniciante
ultima_revisao: 2026-11-29
tags: [api, openrouter, groq, ai-studio, custos, prompt-caching, privacidade]
---

# Chat Mensal vs. API Sob Demanda vs. Agregadores

Um erro frequente de criadores é pagar **2 ou 3 assinaturas de US$ 20/mês** (~R$ 230 a R$ 350/mês) para usos pontuais, ou assinar um plano de Chat achando que ele libera automações no n8n. Entender a diferença entre **Chat**, **API** e **Agregadores** evita gastos duplicados.

---

## 1. Comparativo direto dos 3 jeitos de usar LLMs

| Forma de acesso | Como você paga | Vantagem principal | Quando vale a pena |
| :--- | :--- | :--- | :--- |
| **Chat por Assinatura** *(ChatGPT Plus, Claude Pro, Gemini Advanced)* | Fixo (~US$ 20/mês por provedor) | Interface pronta com busca web, upload fácil, memória e app mobile | Uso **interativo frequente** no navegador/celular. **Atenção:** não inclui créditos nem chave de API para automações externas. |
| **API Oficial** *(OpenAI, Anthropic, Google AI Studio Paid Tier, DeepSeek)* | **Só pelo que usar** (tokens de entrada, cache e saída) | Obrigatória para **n8n**, scripts e automações; termos comerciais da API paga em geral **não treinam** com seus dados | Automações, volume controlado ou uso pontual em que o custo por token fica abaixo da assinatura fixa. |
| **Agregadores** *(OpenRouter, fal.ai, Replicate, Groq)* | **Carteira pré-paga** (ex.: US$ 5 ou US$ 10) | Acessa múltiplos provedores com **1 única chave de API** e saldo pré-pago | Testar e combinar modelos de vários laboratórios sem manter várias assinaturas mensais. |

---

## 2. Simulador Interativo: API Sob Demanda vs. Referência de US$ 20/mês

Ajuste o número de chamadas, tamanho da entrada/saída e a hipótese de reuso de cache para conferir a conta detalhada por modelo (com fontes oficiais consultadas em `2026-11-29`):

<SimuladorCustoLLM />

### Como conferir a conta manualmente (exemplo com `GPT-6.2 Sol`)
Com **40 chamadas/mês**, **4.000 tokens de entrada** (sendo **65% = 2.600 tokens fixos** e **1.400 variáveis**), **1.500 tokens de saída** e **4 chamadas por sessão de cache** (10 gravações + 30 leituras no mês):
- **Sem cache:** `160.000` tokens de entrada × US$ 2,00/1M = `US$ 0,320` + `60.000` tokens de saída × US$ 10,00/1M = `US$ 0,600` → **Total = US$ 0,920/mês**.
- **Com cache (TTL 30 min):**
  - Entrada variável: `40 × 1.400 = 56.000` tokens × US$ 2,00/1M = `US$ 0,112`
  - Gravação de cache (10 sessões): `10 × 2.600 = 26.000` tokens × US$ 2,50/1M = `US$ 0,065`
  - Leitura de cache (30 chamadas): `30 × 2.600 = 78.000` tokens × US$ 0,10/1M = `US$ 0,0078`
  - Saída: `60.000` tokens × US$ 10,00/1M = `US$ 0,600`
  - **Total = US$ 0,7848/mês** (~US$ 0,78/mês — economia de ~14,7% no total porque a maior fatia do custo está nos tokens de saída!).

---

## 3. Agregadores e provedores úteis para criadores

- **[OpenRouter](https://openrouter.ai):** agrega modelos de OpenAI, Anthropic, Google, DeepSeek, Qwen e Meta sob uma única chave de API pré-paga (compatível com n8n e Open WebUI).
- **[Google AI Studio](https://aistudio.google.com):** bom ponto de partida para prototipar prompts longos e vídeos no nível gratuito *(atenção: nunca envie contratos ou dados sob LGPD no tier gratuito, pois ele pode usar os envios para melhoria dos serviços)*.
- **[fal.ai](https://fal.ai) / [Replicate](https://replicate.com):** plataformas sob demanda para **imagem, vídeo e áudio** (FLUX, Wan, Kling, Veo, LivePortrait) pagando por execução.
- **[Groq](https://groq.com) / Cerebras:** inferência de baixíssima latência para modelos abertos e transcrição Whisper.

---

## 4. Quando o *Prompt Caching* realmente economiza (e quando NÃO funciona)

O *Prompt Caching* só gera desconto quando **três condições** acontecem juntas:
1. **Prefixo idêntico no início do prompt:** instruções fixas (ex.: seu Manual de Tom de Voz + exemplos) devem vir sempre no topo, byte a byte iguais; o tema variável vai sempre no final.
2. **Tamanho mínimo atingido:** a maioria dos provedores exige um mínimo de tokens no prefixo (ex.: **1.024 tokens** na OpenAI e na Anthropic; **4.096 tokens** no cache implícito do Gemini 4).
3. **Reuso dentro do tempo de vida (*TTL*):** se você faz apenas 1 chamada hoje e outra amanhã, o cache expira (5 minutos padrão na Anthropic; 30 minutos padrão na OpenAI) e **pagar taxa de gravação (1,25×) sem reuso sai mais caro** do que a entrada normal!

---

## 5. Controles de Gasto e Privacidade (Leia Antes de Conectar a API)

- **Não confunda alerta de orçamento com bloqueio instantâneo:** na OpenAI é preciso marcar *"Enforce a hard limit"*; no Google Cloud um orçamento comum apenas envia alerta; e mesmo com bloqueio ativo, atrasos assíncronos de contabilização podem permitir gastos extras em picos ou loops.
- Consulte a tabela completa por provedor (com links oficiais datados) em [**Privacidade, Treinamento com Seus Dados e Armadilhas de Preço**](./privacidade-termos-de-uso-e-custos-ocultos-ias).
