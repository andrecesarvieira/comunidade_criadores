---
title: Workflow — 1 Podcast ou Live em 10 Peças de Conteúdo
description: Como transformar 1 gravação longa (podcast, aula ou live) em 10 conteúdos multiplataforma usando IA e revisão humana rápida.
nivel: intermediario
ultima_revisao: 2026-11-28
tags: [workflow, repurposing, podcast, multiplicacao]
---

# Workflow: 1 Podcast ou Live em 10 Peças de Conteúdo

- **Resultado final:** 1 episódio longo + 4 cortes verticais + 1 newsletter + 2 carrosséis + 2 posts curtos + show notes com capítulos.
- **Tempo estimado:** 1h30 após a gravação.
- **Custo estimado:** R$ 0 (Whisper + LLM gratuito + DaVinci/CapCut + Canva/Figma).

<DiagramaAmpliavel
  titulo="Como 1 gravação longa vira 10 peças sem perder revisão humana"
  resumo="A transcrição pode ser feita na nuvem (YouTube Studio / AI Studio) ou localmente com Whisper; a IA na nuvem ajuda a estruturar os 4 tipos de peça."
>

```mermaid
flowchart TD
    A["1 gravação longa<br/>(podcast ou live)"] --> B["Transcrição única<br/>(serviço online na nuvem ou Whisper local)"]
    B --> C["Curadoria com IA na nuvem + revisão humana"]
    C --> D["4 cortes verticais (9:16)"]
    C --> E["1 newsletter autoral"]
    C --> F["2 carrosséis (7 slides)"]
    C --> G["2 posts curtos + resumo do episódio"]
```

<template #texto>

- Tudo parte de **1 gravação longa** (podcast ou transmissão ao vivo).
- Primeiro, você gera **1 única transcrição** (em serviço na nuvem, como YouTube Studio/Google AI Studio, ou offline com Whisper local).
- Depois, usa um chat de IA na nuvem somado à sua **revisão humana** para desdobrar o mesmo conteúdo em 4 frentes: **4 cortes verticais (9:16)**, **1 newsletter autoral**, **2 carrosséis de 7 slides** e **2 posts curtos com resumo do episódio**.

</template>
</DiagramaAmpliavel>

---

## Passo 1 — Transcrição única (10 min)
Passe o áudio/vídeo completo pelo **Whisper / Faster-Whisper** para gerar o arquivo `.srt` (com timestamps). Esse arquivo é a matéria-prima de todas as 10 peças.

## Passo 2 — Extração de ouro (15 min)
Envie a transcrição para um LLM com janela de contexto grande (ex.: Gemini / Claude) e peça:
1. **Capítulos com timestamps** + resumo do episódio (*show notes*).
2. **4 trechos de 30–60s** com timestamps exatos que tenham gancho forte e ideia completa (para virarem cortes verticais).
3. **Os 2 melhores aprendizados** estruturados em formato de carrossel (7 slides cada).
4. **1 rascunho de newsletter** conectando o tema principal do episódio.
5. **2 posts curtos** (LinkedIn / X / Threads) com opiniões diretas ditas no episódio.

## Passo 3 — Produção dos 4 cortes verticais (35 min)
- Corte os 4 trechos no DaVinci Resolve ou CapCut usando os timestamps.
- Adicione título curto no topo nos 3 primeiros segundos e legendas limpas.

## Passo 4 — Revisão humana e design dos textos (30 min)
- Passe a newsletter e os posts pelo [Checklist de Desrobotização](/02-texto-e-roteiros/tom-de-voz-e-desrobotizacao).
- Jogue os textos dos 2 carrosséis no seu template mestre no Canva/Figma.
- Agende a distribuição ao longo da semana.

## Por que esse workflow vence "gerar conteúdo do zero com IA"
Todas as 10 peças nascem das **suas próprias falas, histórias e opiniões reais** — a IA entra apenas para estruturar, recortar e adaptar o formato, preservando 100% da sua autenticidade.
