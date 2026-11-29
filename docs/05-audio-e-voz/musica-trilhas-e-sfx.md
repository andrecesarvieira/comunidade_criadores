---
title: Música, Trilhas Sonoras e Efeitos Sonoros (SFX) com IA
description: Comparativo de licenças comerciais (Suno, Udio, YouTube Audio Library, Freesound), prompts prontos por clima emocional e mixagem exata com auto-ducking.
nivel: iniciante
ultima_revisao: 2026-11-29
tags: [musica, trilha-sonora, sfx, copyright, audio, mixagem]
---

# Música, Trilhas Sonoras e Efeitos Sonoros (SFX) com IA

A trilha sonora conduz a emoção do vídeo — mas usar música com direitos autorais gera reivindicação de **Content ID** e transfere 100% da receita do vídeo para terceiros.

---

## 1. Licenças comerciais na prática (o que pode monetizar sem risco)

| Fonte | Custo | Pode monetizar no YouTube? | Cuidado principal |
| :--- | :--- | :--- | :--- |
| **YouTube Audio Library** | **R$ 0** | **Sim (mais seguro)** | Confira se a faixa exige crédito na descrição (*CC-BY*) |
| **Freesound.org** | **R$ 0** | **Sim** (em faixas `CC0` e `CC-BY`) | Filtre pela licença `Creative Commons 0` para não precisar atribuir |
| **Pixabay Music / SFX** | **R$ 0** | Sim (com ressalva) | Algumas faixas registradas depois geram falso Content ID — guarde o PDF de licença do download |
| **Suno / Udio (IA Musical)** | Freemium | **Apenas no plano pago!** | **Atenção:** músicas geradas no plano gratuito geralmente **NÃO** possuem licença comercial |
| **Modelos locais (MusicGen / Stable Audio Open)** | **R$ 0** | Sim (conforme licença do modelo) | Qualidade menor que Suno/Udio, bom para fundos ambientes simples |

---

## 2. Prompts prontos para trilhas instrumentais (sem brigar com a voz)

O erro clássico é gerar música com vocais ou instrumentos estridentes. Peça sempre **`instrumental, no vocals, clean mix`**:

| Clima do Vídeo | Prompt pronto em inglês (melhor aderência nos modelos) |
| :--- | :--- |
| **Tutorial / Explicativo** | `minimal lo-fi background beat, soft Rhodes piano, subtle muted bass, 85 BPM, calm focused mood, instrumental, no vocals, clean mix` |
| **Documentário / História** | `cinematic subtle ambient documentary underscore, warm low cello pads, gentle minimalist piano pulse, 72 BPM, atmospheric, instrumental, no vocals` |
| **Mistério / Tensão Narrativa** | `dark minimalist investigative underscore, deep subtle synth bass pulse, light ticking percussion, suspenseful mood, 90 BPM, instrumental, no vocals` |
| **Tech / Ritmo Rápido (Shorts)** | `modern upbeat electronic tech background groove, crisp soft percussion, light plucky synth, 112 BPM, clean commercial mix, instrumental, no vocals` |

---

## 3. Mixagem exata: Voz vs. Trilha vs. SFX

- **Voz principal:** picos entre `-6 dB` e `-12 dB`, loudness final em **`-14 LUFS`**.
- **Trilha sonora de fundo:** **`-24 dB` a `-30 dB`** (se você percebe a música conscientemente enquanto alguém fala, ela está alta demais!).
- **Efeitos sonoros (SFX):** *whoosh* suave, clique limpo ou transição de capítulo entre **`-16 dB` e `-20 dB`**.
- **Dica de *Auto-Ducking* no DaVinci Resolve (Fairlight):** use o Compressor da faixa de música com *Sidechain (Send/Listen)* apontando para a faixa da voz — a música abaixa automaticamente `-4 dB` sempre que você fala e sobe suavemente nas pausas!
