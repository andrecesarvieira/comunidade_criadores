---
title: Workflow — Produzir 7 Vídeos Curtos Autorais em 1 Tarde (R$ 0)
description: Sistema de produção em lote para gravar, editar, legendar e agendar uma semana inteira de Reels, TikTok ou Shorts em cerca de 3 horas sem perder autenticidade.
nivel: iniciante
ultima_revisao: 2026-11-29
tags: [workflow, shorts, reels, tiktok, producao-em-lote, gratuito]
---

# Workflow: 7 Vídeos Curtos Autorais em 1 Tarde (R\$ 0)

Gravar 1 vídeo curto por dia consome energia demais (montar luz, câmera, microfone e editor 7 vezes na semana). A produção em **lote (*batching*)** resolve isso em **~3 horas** por semana.

- **Resultado final:** 7 vídeos verticais (`9:16`, 35–55s) prontos com áudio `-14 LUFS`, cortes rápidos e legendas limpas.
- **Custo:** R\$ 0.

---

## Cronograma visual da tarde (3h)

```mermaid
flowchart LR
    A["1. Pautas e 7 Ganchos (35m)"] --> B["2. Gravação Contínua (35m)"]
    B --> C["3. Auto-Editor + Áudio (20m)"]
    C --> D["4. Legendas Whisper (15m)"]
    D --> E["5. Edição em Lote (60m)"]
    E --> F["6. Agendamento (15m)"]
```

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
