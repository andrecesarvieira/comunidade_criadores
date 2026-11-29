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
- **Custo estimado:** R\$ 0 (Whisper + LLM gratuito + DaVinci/CapCut + Canva/Figma).

```mermaid
flowchart TD
    A["1 Gravação Longa (Podcast / Live)"] --> B["Transcrição Única (.srt via Whisper)"]
    B --> C["Curadoria IA + Revisão Humana"]
    C --> D["4 Cortes Verticais (9:16)"]
    C --> E["1 Newsletter Autoral"]
    C --> F["2 Carrosséis (7 slides)"]
    C --> G["2 Posts Curtos + Show Notes"]
```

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
