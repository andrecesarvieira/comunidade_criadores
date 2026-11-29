---
title: Playbook — DaVinci Resolve Gratuito para Criadores (Do Zero à Exportação)
description: Configuração de projeto, proxies para PC fraco, os 7 atalhos que triplicam sua velocidade de edição e presets exatos de exportação para YouTube e Reels.
nivel: iniciante
ultima_revisao: 2026-11-29
tags: [playbook, davinci-resolve, edicao, video, proxies, gratuito]
---

# Playbook: DaVinci Resolve Gratuito para Criadores

O **DaVinci Resolve** (versão gratuita oficial em [blackmagicdesign.com](https://www.blackmagicdesign.com/products/davinciresolve)) entrega edição, correção de cor, motion graphics (Fusion) e estúdio de áudio (Fairlight) sem marca d'água e sem assinatura mensal.

---

## 1. Configuração inicial que evita 90% das dores de cabeça

Antes de jogar qualquer clipe na timeline, clique na **engrenagem (⚙️)** no canto inferior direito:
- **Resolução da Timeline:** `1920 × 1080 HD` (ou `1080 × 1920` marcando *Use vertical resolution* para Reels/Shorts/TikTok).
- **Taxa de quadros (*Timeline frame rate*):** `30 fps` (ou exatamente o FPS em que você gravou).
- **PC fraco / timeline travando?** No menu superior: **Playback → Timeline Proxy Resolution → Half** (ou **Quarter**) e clique com o botão direito nos clipes pesados → **Generate Proxy Media** (edita liso e exporta em qualidade máxima!).

---

## 2. Os 7 atalhos que fazem você editar 3× mais rápido

Esqueça clicar na tesoura e arrastar cada corte com o mouse. Decore apenas estes 7 comandos na aba **Edit**:

| Atalho | O que faz |
| :--- | :--- |
| **`L` / `K` / `J`** | Reproduzir (`L` 2x acelera para 2× velocidade!), Pausar (`K`), Voltar (`J`) |
| **`Ctrl + B`** | Corta todos os clipes exatamente onde está a agulha |
| **`Ctrl + Shift + [`** | **Ripple Start to Playhead:** corta e já puxa tudo da esquerda fechando o buraco em 1 toque! |
| **`Ctrl + Shift + ]`** | **Ripple End to Playhead:** corta o resto do clipe à direita e já fecha o espaço! |
| **`Backspace` vs `Delete`** | `Backspace` apaga deixando espaço; `Delete` apaga e já junta o vídeo (*Ripple Delete*) |
| **`Alt + Scroll`** | Zoom rápido na timeline |
| **`M`** | Adiciona marcador (ótimo para marcar momentos de B-roll ou capítulos) |

---

## 3. Áudio limpo em 2 minutos na aba Fairlight

1. Vá na aba **Fairlight** (ícone de nota musical).
2. No canal da sua voz, clique em **`Dynamics`** → ative o **Compressor** (`Threshold -18 dB`, `Ratio 3:1`) e o **Limiter** (`-1.0 dB`).
3. Na entrega final (aba **Deliver**), abra **Audio → Normalize Audio** → selecione **`YouTube (-14 LUFS)`** — o próprio DaVinci ajusta o volume final no padrão exato da plataforma!

---

## 4. Preset exato de Exportação (aba Deliver)

- **Format:** `MP4` · **Codec:** `H.264` (ou `H.265` para arquivos menores)
- **Resolution:** `1920 × 1080` *(ou `3840 × 2160` 4K para forçar o YouTube a usar o codec VP9 de maior nitidez mesmo em vídeos gravados em 1080p!)*
- **Quality:** `Restrict to`: **`15000 Kb/s`** (para 1080p) ou **`35000 Kb/s`** (para 4K).
- **Audio:** `AAC`, `320 Kb/s`, `48000 Hz`, com **Normalize Audio → YouTube**.

---

## Apoio visual (Curadoria de Vídeos)

- Na revisão individual de `2026-11-29`, um dos vídeos listados anteriormente (`2dpRzhPp3V0`) foi **reprovado** (pitch de curso pago na fala e descrição) e o outro (`jPTwQAEYO9Y`) passou para **⚠️ Em revisão** (link comercial *"Vire aluno agora mesmo"* na linha 1 da descrição + pendente reprodução prática). Consulte o painel atualizado em [Curadoria de Vídeos do YouTube](/07-ferramentas/videos-auditados).
