---
title: Playbook — Legendas (.srt) e Corte Automático de Silêncios com Whisper e FFmpeg
description: Comandos copiáveis e script pronto para transcrever vídeos em PT-BR com precisão, remover pausas mortas automaticamente e adaptar vídeos 16:9 para 9:16 gastando R$ 0.
nivel: intermediario
ultima_revisao: 2026-11-29
tags: [playbook, whisper, ffmpeg, auto-editor, legendas, cortes, gratuito]
---

# Playbook: Legendas (`.srt`) e Cortes Automáticos R$ 0

- **O que você vai construir:** um fluxo local que pega um vídeo bruto, **trata o áudio**, **remove silêncios mortos** e gera **legendas `.srt` precisas em Português** sem pagar assinatura mensal.
- **Tempo de execução:** 3 a 5 minutos por vídeo (rodando em segundo plano).
- **Custo:** R$ 0 (100% open-source).

---

## Artefatos prontos para baixar

- 📥 **Linux / macOS:** <a href="/comunidade_criadores/blueprints/scripts/processar-video.sh" download><strong>Baixar <code>processar-video.sh</code></strong></a> (`chmod +x processar-video.sh && ./processar-video.sh meu-video.mp4`).
- 📥 **Windows (PowerShell):** <a href="/comunidade_criadores/blueprints/scripts/processar-video.ps1" download><strong>Baixar <code>processar-video.ps1</code></strong></a> (`.\processar-video.ps1 "meu-video.mp4"`).

---

## 1. Instalação rápida (uma única vez)

```bash
# 1. FFmpeg (Linux Fedora/Ubuntu ou Windows via winget)
# Ubuntu/Debian: sudo apt install ffmpeg
# Windows:       winget install Gyan.FFmpeg

# 2. Whisper (transcrição) + Auto-Editor (corte automático de silêncio)
pip install openai-whisper auto-editor
```

::: tip Sem GPU ou PC fraco?
Você pode rodar os mesmos comandos de `whisper` de graça no **Google Colab** ativando `Ambiente de execução → Alterar tipo de ambiente de execução → GPU T4` (gratuita).
:::

---

## 2. Receitas copiáveis do dia a dia

### A. Remover pausas e silêncios automaticamente (`auto-editor`)
Corta todos os trechos sem fala deixando uma margem natural de `0.15s` para não ficar robótico:

```bash
auto-editor video_bruto.mp4 --margin 0.15sec -o video_sem_silencio.mp4
```

*(Dica: adicione `--export resolve` para exportar uma timeline `.xml` editável direto para o **DaVinci Resolve** em vez de renderizar um MP4 fechado!)*

### B. Gerar legenda `.srt` precisa em Português (`whisper`)
```bash
whisper video_sem_silencio.mp4 \
  --language pt \
  --model medium \
  --output_format srt
```

- **Sem GPU (só CPU):** troque `--model medium` por `--model small` (muito mais rápido com ótima precisão em PT-BR).
- **Com GPU (8GB+ VRAM):** use `--model large-v3` para precisão máxima inclusive com termos técnicos.

### C. Cortar um trecho exato e converter `16:9` → `9:16` (Shorts/Reels/TikTok)
Extrai do minuto `02:15` por `45` segundos, centralizando o corte vertical em `1080x1920`:

```bash
ffmpeg -y -ss 00:02:15 -t 45 -i video_sem_silencio.mp4 \
  -vf "crop=ih*9/16:ih,scale=1080:1920" \
  -c:v libx264 -crf 18 -preset fast -c:a aac -b:a 192k \
  corte_vertical.mp4
```

### D. Queimar legendas `.srt` direto no vídeo (Hardsub limpo)
```bash
ffmpeg -y -i corte_vertical.mp4 \
  -vf "subtitles=video_sem_silencio.srt:force_style='FontName=Arial,FontSize=18,PrimaryColour=&H00FFFFFF,OutlineColour=&H00000000,Outline=2,Alignment=2,MarginV=45'" \
  -c:a copy \
  corte_legendado.mp4
```

---

## Troubleshooting (Erros Reais e Soluções)

| Problema | Causa | Solução |
| :--- | :--- | :--- |
| **Whisper repete a mesma frase em loop nos trechos de música/silêncio** | Alucinação de áudio sem fala | Use `faster-whisper` com `--vad_filter True` ou rode `auto-editor` antes de transcrever. |
| **Acentos quebrados nas legendas no Windows** | Codificação não-UTF8 | Salve o `.srt` em **UTF-8** e rode no PowerShell com `chcp 65001`. |
| **Cortes do `auto-editor` parecem apressados demais** | Margem curta demais | Aumente `--margin` de `0.15sec` para `0.25sec` ou `0.3sec`. |
| **Rosto ficou cortado no `crop` 9:16** | Enquadramento descentralizado | Para vídeos onde o apresentador não está no centro exato, exporte com `--export resolve` e use o *Smart Reframe* / posição X no DaVinci Resolve. |

---

## Apoio visual (Vídeos Auditados pela Transcrição Integral)

- [O Guia Definitivo para Iniciar na Edição — DaVinci Resolve FREE — Flávio Kotaka](https://www.youtube.com/watch?v=jPTwQAEYO9Y) *(✅ 5.616 palavras auditadas)*
- [DaVinci Resolve: Tutorial Completo do Zero no PC — Brainstorm Tutoriais](https://www.youtube.com/watch?v=2dpRzhPp3V0) *(✅ 3.307 palavras auditadas)*
