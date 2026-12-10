---
title: Planos Google IA no Brasil e Limites Reais
description: "Compare Gratuito (R$ 0), Google AI Plus (R$ 24,99), Google AI Pro (R$ 96,99), Google AI Ultra (R$ 779,90) e Gemini API sob demanda para escolher sem gastar à toa."
ultima_revisao: 2026-12-10
tags: [planos, precos, brasil, google-ai-pro, google-ai-ultra, google-ai-plus, flow, notebooklm]
---

# Planos Google IA no Brasil e Limites Reais

Antes de assinar qualquer plano, entenda exatamente o que uma **conta Google gratuita (R$ 0)** já libera e quando compensa subir para **Plus**, **Pro**, **Ultra** ou pagar sob demanda na **Gemini API**.

<ArvoreDecisao
  pergunta="Qual plano Google IA faz sentido para você hoje?"
  subtitulo="Escolha a sua situação abaixo para ver a recomendação e o próximo passo em tamanho normal de leitura."
  :opcoes="[
    {
      id: 'gratuito',
      badge: 'R$ 0/mês · Comece aqui',
      badgeTipo: 'nuvem',
      titulo: '1. Começar gratuitamente no ecossistema Google',
      resumoCurto: 'Para aprender, validar formatos e produzir seus primeiros textos, imagens, narrações e testes de vídeo sem pagar mensalidade.',
      recomendacao: 'Use a conta Google pessoal gratuita com Gemini App, NotebookLM (até 50 fontes/notebook), Google Flow (50 créditos diários grátis), Google AI Studio (Free Tier) e YouTube Create.',
      passos: [
        'Gemini App: escrita, Canvas, Gems básicos, Nano Banana 3 e Gemini Live.',
        'NotebookLM: até 50 fontes por notebook + Audio e Video Overviews.',
        'Google Flow: 50 créditos diários para testar Veo Lite / Flash e Whisk.',
        'Google AI Studio: testes de Gemini 4 Hydrogen, Flash e narração TTS (lembre da regra de privacidade do Free Tier).'
      ],
      proximoPassoLabel: 'Ver catálogo de ferramentas grátis Google',
      proximoPassoHref: '/09-biblioteca/catalogo-ferramentas-google'
    },
    {
      id: 'plus-pro',
      badge: 'R$ 24,99 a R$ 96,99/mês · Produção semanal',
      badgeTipo: 'pago',
      titulo: '2. Investir em Google AI Plus ou Google AI Pro',
      resumoCurto: 'Para quem produz toda semana e esbarra nas cotas diárias do Gemini, NotebookLM ou nos créditos do Google Flow.',
      recomendacao: 'Escolha Google AI Plus (R$ 24,99/mês) para ampliar cotas e receber ~200 créditos/mês no Flow, ou Google AI Pro (R$ 96,99/mês) para modelos avançados, ~1.000 créditos/mês no Flow, 300 fontes no NotebookLM e Gemini no Docs/Gmail.',
      passos: [
        'Plus (R$ 24,99): 100 fontes no NotebookLM, ~200 créditos mensais no Flow e mais armazenamento.',
        'Pro (R$ 96,99): modelos Gemini avançados (Pro/Neon), 300 fontes no NotebookLM, ~1.000 créditos/mês no Flow e Gemini no Gmail/Docs.',
        'Se você usa pouco chat mas precisa automatizar código/rotinas, simule a Gemini API antes de assinar.'
      ],
      proximoPassoLabel: 'Comparar com a Gemini API no Simulador',
      proximoPassoHref: '/07-ai-studio-api-e-gemma/simulador-custos-google-planos-vs-api#simulador-de-custo'
    },
    {
      id: 'ultra-ou-api',
      badge: 'Uso intensivo / Estúdio / Apps',
      badgeTipo: 'misto',
      titulo: '3. Produção pesada (Google AI Ultra) ou automação (Gemini API)',
      resumoCurto: 'Para quem gera alto volume de vídeo 4K no Flow, pesquisa centenas de documentos ou constrói apps e agentes.',
      recomendacao: 'Use Google AI Ultra (R$ 779,90/mês) se o seu gargalo for volume máximo de créditos no Flow (10.000+ créditos, 4K) e 500–600 fontes no NotebookLM; use Gemini API (Paid Tier) para apps, automações, Batch API (-50%) e privacidade comercial garantida.',
      passos: [
        'Ultra: maiores limites do ecossistema (5x a 20x o Pro), prioridade no Flow/4K e 20 TB+ de nuvem.',
        'Gemini API Paid Tier: sem mensalidade fixa, paga apenas por token/segundo e seus dados não treinam modelos.',
        'Gemma (pesos abertos): opção sem custo de API para quem precisa rodar offline em servidor/PC próprio.'
      ],
      proximoPassoLabel: 'Abrir guia do AI Studio e API',
      proximoPassoHref: '/07-ai-studio-api-e-gemma/playbook-google-ai-studio'
    }
  ]"
>

<DiagramaAmpliavel
  titulo="Fluxograma de escolha: Planos Google AI no Brasil vs. Gemini API"
  resumo="Use este mapa complementar para decidir quando ficar no Gratuito, subir para Plus/Pro/Ultra ou pagar por uso na API."
>

```mermaid
flowchart TD
  Inicio["Qual é o seu objetivo hoje?"] --> Teste{"Já validou no Gratuito (R$ 0)?"}
  Teste -- "Não" --> Gratis["Gratuito (R$ 0): Gemini, 50 fontes NotebookLM, 50 créditos/dia Flow"]
  Teste -- "Sim, bati no limite" --> Tipo{"Uso criativo no app ou automação/API?"}
  Tipo -- "Automação, apps ou privacidade API" --> API["Gemini API Paid Tier (por token, Batch -50%) ou Gemma aberto"]
  Tipo -- "Produção semanal no app e Flow" --> Vol{"Volume mensal de vídeo e pesquisa"}
  Vol -- "Moderado" --> Plus["Google AI Plus (R$ 24,99/mês)"]
  Vol -- "Semanal + Docs/Gmail" --> Pro["Google AI Pro (R$ 96,99/mês)"]
  Vol -- "Intensivo / 4K / 500+ fontes" --> Ultra["Google AI Ultra (R$ 779,90/mês)"]
```

<template #texto>
<ul>
  <li><strong>Ainda não validou no gratuito?</strong> Comece em R$ 0 com Gemini App, NotebookLM (até 50 fontes), Google Flow (50 créditos/dia) e AI Studio Free Tier.</li>
  <li><strong>Precisa automatizar via código, criar apps ou exigir privacidade comercial de API?</strong> Use Gemini API Paid Tier (pague por uso, com Batch API -50%) ou Gemma aberto.</li>
  <li><strong>Bateu no limite de uso criativo semanal?</strong> Escolha Google AI Plus (R$ 24,99/mês) para volume moderado, Google AI Pro (R$ 96,99/mês) para produção semanal com Docs/Gmail e ~1.000 créditos/mês no Flow, ou Google AI Ultra (R$ 779,90/mês) para 4K e volume máximo.</li>
</ul>
</template>
</DiagramaAmpliavel>

</ArvoreDecisao>

## Tabela comparativa dos planos pessoais no Brasil

Valores de referência para contas pessoais `@gmail.com` no Brasil (consultados em dezembro/2026 — confirme sempre na página oficial do Google One / Google AI antes de assinar):

| Plano pessoal | Preço ref. (BR) | Modelos Gemini | NotebookLM | Créditos Google Flow | Extras principais |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Gratuito** | **R$ 0/mês** | Padrão (com cota) | Até **50 fontes** / notebook | **50 créditos/dia** (modelos Lite/Flash) | 15 GB Google One, Gemini Live, YouTube Create, AI Studio Free Tier |
| **Google AI Plus** | **~R$ 24,99/mês** | Intermediários + cota ampliada | Até **100 fontes** · 2× Audio Overviews | **+~200 créditos/mês** | Armazenamento expandido e gerações mais longas no Flow |
| **Google AI Pro** | **~R$ 96,99/mês** | Avançados (Pro / Neon) · ~4× cota | Até **300 fontes** + prioridade | **~1.000 créditos/mês** | Gemini integrado ao Gmail e Docs + armazenamento robusto (até 5 TB conforme oferta) |
| **Google AI Ultra** | **~R$ 779,90/mês** | Fronteira com limites máximos (5–20× Pro) | Até **500–600 fontes** | **10.000 a 25.000+ créditos/mês** + 4K | Prioridade de fila, recursos de fronteira e 20 TB+ em nuvem |

## Contas pessoais vs. Google Workspace (empresas)

- Os planos **Plus, Pro e Ultra** acima são voltados a **contas pessoais (`@gmail.com`)**.
- Para domínios corporativos (`@suaempresa.com`), a IA do Google é contratada por licença nos planos do **Google Workspace** (*Business Starter, Standard, Plus* ou *Enterprise*), que incluem Gemini no Gmail, Docs, Planilhas, Apresentações, Meet e **Google Vids**.

## Regra de ouro para não desperdiçar dinheiro

1. **Valide no gratuito (R$ 0)** por 2 semanas usando os 50 créditos diários do Flow, 50 fontes do NotebookLM e o AI Studio.
2. **Só suba de plano quando bater no teto real** (créditos do Flow acabando toda semana ou necessidade de mais fontes no NotebookLM / Gemini no Docs).
3. **Se você precisa automatizar via código ou quer privacidade comercial sem mensalidade alta**, teste o [Simulador de Custos Google IA](/07-ai-studio-api-e-gemma/simulador-custos-google-planos-vs-api#simulador-de-custo).
