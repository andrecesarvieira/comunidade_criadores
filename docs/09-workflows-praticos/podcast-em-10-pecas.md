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

<FluxoEtapas
  titulo="Como 1 gravação longa vira 10 peças sem perder revisão humana"
  :colunas="3"
  :etapas="[
    { numero: '1', titulo: '1 gravação longa', tempo: 'Base', detalhe: 'Podcast, aula ou transmissão ao vivo já gravada.', ambiente: 'aparelho' },
    { numero: '2', titulo: 'Transcrição única', tempo: '10 min', detalhe: 'Gerar texto com horários na nuvem (YouTube Studio / AI Studio) ou offline com Whisper.', ambiente: 'misto', ambienteLabel: 'Nuvem ou Local' },
    { numero: '3', titulo: 'Curadoria + revisão humana', tempo: '15 min', detalhe: 'Selecionar os melhores trechos com ajuda de chat na nuvem.', ambiente: 'nuvem' },
    { numero: '4', titulo: '4 cortes verticais (9:16)', tempo: '35 min', detalhe: 'Editar trechos curtos no DaVinci, Kdenlive ou VN.', ambiente: 'aparelho' },
    { numero: '5', titulo: '1 newsletter + 2 carrosséis', tempo: '20 min', detalhe: 'Adaptar os argumentos centrais em texto e slides no Canva/Figma.', ambiente: 'nuvem' },
    { numero: '6', titulo: '2 posts curtos + resumo', tempo: '10 min', detalhe: 'Fechar capítulos com horários e chamadas para o episódio.', ambiente: 'nuvem' }
  ]"
/>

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
