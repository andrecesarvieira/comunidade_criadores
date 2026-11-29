---
title: Limpeza de Áudio, Narração (TTS) e Podcasts com IA
description: Como transformar gravações caseiras em áudio de estúdio, usar narração por IA sem soar robótico e acelerar a produção de podcasts.
nivel: iniciante
ultima_revisao: 2026-11-28
tags: [audio, voz, tts, podcast, limpeza-de-audio]
---

# Limpeza de Áudio, Narração (TTS) e Podcasts com IA

A audiência perdoa uma câmera simples, mas **fecha o vídeo imediatamente se o áudio estiver com ruído, eco ou volume inconsistente**.

---

## 1. Tratamento de voz gravada em casa

Antes de pensar em clonar voz ou pagar por microfone caro:

1. **Grave perto do microfone** (15–20 cm) em um cômodo com cortinas, tapete ou guarda-roupa aberto (reduz eco naturalmente).
2. **Limpeza de ruído e eco — escolha onde prefere fazer:**
   - **Na nuvem (sem instalar plugins):** use o **Adobe Podcast Enhance** no navegador (conta gratuita com limite diário de minutos; lembre-se de que o arquivo de áudio é enviado ao servidor da Adobe).
   - **No editor comum (no seu computador):** use os filtros nativos do **Audacity** ou do **DaVinci Resolve** ([passo a passo completo no Audacity](./playbook-audio-estudio-gratis)). Se quiser filtros extras de IA rodando offline, o plugin **OpenVINO** para Audacity é uma opção local.
   - *Cuidado:* não coloque a redução de ruído em 100%, pois deixa a voz "metálica". Entre **50% e 75%** costuma soar muito mais natural.
3. **Nivelamento (*Loudness*):** normalize o áudio final para cerca de `-14 LUFS` (padrão YouTube/Spotify) para que seu vídeo não fique baixo demais comparado a outros canais.

---

## 2. Narração com voz sintética (TTS) sem soar robótico

Se você precisa narrar com voz sintética (*Text-to-Speech* — conversão de texto em áudio):
- **Pontuação controla a respiração:** use vírgulas, pontos finais e quebras de linha para criar ritmo humano. Frases longas demais perdem entonação natural.
- **Escreva como se fala:** adapte siglas e números (ex.: escreva *"dois mil e vinte e seis"* ou *"i-á"* se o modelo pronunciar estranho).
- **Opções na nuvem (navegador):** serviços como **ElevenLabs** (planos pagos para uso comercial — o plano gratuito não libera monetização) e recursos de voz do **Google AI Studio** funcionam sem instalação.
- **Atalho para rodar no computador (sem mensalidade):** se preferir gerar narração offline sem pagar por minuto, use modelos abertos como **Kokoro** ou **F5-TTS** seguindo o guia [Narração Local Gratuita (TTS)](./playbook-tts-local-gratis) ou veja todos os requisitos em [IA local no computador](/ia-local/).

---

## 3. Pipeline de Podcast com IA

Com 1 gravação bruta de podcast, você automatiza em minutos:
1. Limpeza e nivelamento de faixas.
2. Transcrição completa com identificação de falantes (*diarization*).
3. Geração automática de **capítulos com timestamps**, **resumo do episódio (*show notes*)**, **títulos** e **seleção de cortes verticais**.
