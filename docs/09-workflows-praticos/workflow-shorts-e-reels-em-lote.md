---
title: Workflow — Produzir 7 Vídeos Curtos Autorais em 1 Tarde (R$ 0)
description: Sistema de produção em lote para gravar, editar, legendar e agendar uma semana inteira de Reels, TikTok ou Shorts em cerca de 3 horas sem perder autenticidade.
nivel: iniciante
ultima_revisao: 2026-11-29
tags: [workflow, shorts, reels, tiktok, producao-em-lote, gratuito]
---

# Workflow: 7 Vídeos Curtos Autorais em 1 Tarde (R$ 0)

Gravar 1 vídeo curto por dia consome energia demais (montar luz, câmera, microfone e editor 7 vezes na semana). A produção em **lote (*batching*)** resolve isso em **~3 horas** por semana.

- **Resultado final:** 7 vídeos verticais (`9:16`, 35–55s) prontos com áudio `-14 LUFS`, cortes rápidos e legendas limpas.
- **Custo:** R$ 0.

---

## Cronograma visual da tarde (3h)

<FluxoEtapas
  titulo="As 6 etapas para gravar e editar 7 vídeos curtos em uma tarde (~3 horas)"
  :colunas="3"
  :etapas="[
    { numero: '1', titulo: 'Pautas e 7 aberturas', tempo: '35 min', detalhe: 'Escrever 7 ideias diretas e os ganchos de 3 segundos no navegador.', ambiente: 'nuvem' },
    { numero: '2', titulo: 'Gravação contínua', tempo: '35 min', detalhe: 'Gravar os 7 roteiros em sequência aproveitando a mesma luz.', ambiente: 'aparelho' },
    { numero: '3', titulo: 'Cortes de silêncio e áudio', tempo: '20 min', detalhe: 'Limpar pausas no editor (ou auto-editor no PC) e nivelar a voz.', ambiente: 'aparelho' },
    { numero: '4', titulo: 'Legendas sincronizadas', tempo: '15 min', detalhe: 'Gerar legendas no app/nuvem ou localmente via Whisper.', ambiente: 'misto', ambienteLabel: 'Nuvem ou Local' },
    { numero: '5', titulo: 'Edição em lote', tempo: '60 min', detalhe: 'Aplicar zoom leve, cortes secos e área segura de texto.', ambiente: 'aparelho' },
    { numero: '6', titulo: 'Agendamento', tempo: '15 min', detalhe: 'Revisar cada vídeo e programar a publicação da semana.', ambiente: 'nuvem' }
  ]"
/>

---

## Passo a passo

### Bloco 1 — 7 ideias e 7 ganchos (35 min)
1. Escolha 7 dúvidas reais da sua audiência (1 por vídeo — nunca tente explicar 5 assuntos em 45 segundos).
2. Use o prompt **Roteiro de Vídeo Curto (45s)** da [Biblioteca de Prompts](/08-prompts-e-templates/biblioteca-de-prompts) para estruturar cada um em no máximo **100–115 palavras**.
3. Leia os 7 ganchos em voz alta e corte toda frase de introdução morna.

### Bloco 2 — Gravação contínua única (35 min)
- Monte a câmera/celular e o microfone **uma única vez**.
- Grave os 7 vídeos em sequência (se quiser variar o visual no feed, basta trocar de camiseta entre o vídeo 4 e o 5).
- Quando errar uma frase, **não pare a gravação**: respire 1 segundo e repita a frase do começo.

### Bloco 3 — Corte automático de silêncios e áudio (20 min)
Passe os arquivos pelo [Playbook de Whisper e Auto-Editor](/04-video-e-animacao/playbook-whisper-legendas-e-cortes):
- `auto-editor` elimina todas as pausas e respirações longas;
- `ffmpeg` normaliza a voz em `-14 LUFS`.

### Bloco 4 — Legendas `.srt` em lote (15 min)
Rode o Whisper na pasta dos vídeos e faça uma revisão rápida de 1 minuto por arquivo corrigindo nomes próprios e termos técnicos.

### Bloco 5 — Finalização com template fixo (60 min)
No **DaVinci Resolve** (ou CapCut Desktop):
- Use **1 único preset salvo** de legenda, fonte e margem segura (evitando a zona dos botões laterais e legenda inferior do Reels/TikTok).
- Adicione 1 título fixo nos 3 primeiros segundos e 2–3 inserções visuais (prints, B-roll ou zoom suave `100% → 108%` nos cortes) para manter retenção.

### Bloco 6 — Agendamento semanal (15 min)
Agende 1 vídeo por dia (YouTube Studio / Meta Business Suite) e reserve 10 minutos por dia apenas para **responder os comentários reais** — que serão as pautas da próxima semana!
