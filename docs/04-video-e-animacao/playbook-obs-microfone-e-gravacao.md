---
title: Playbook — OBS Studio Profissional R$ 0 (Gravação + Filtros Exatos de Microfone)
description: Configurações exatas de gravação (MKV, CQP, faixas separadas) e a cadeia completa de filtros gratuitos de microfone no OBS Studio.
nivel: iniciante
ultima_revisao: 2026-11-29
tags: [playbook, obs, gravacao, microfone, lives, audio, gratuito]
---

# Playbook: OBS Studio Profissional R\$ 0

- **O que você vai construir:** gravações de tela/câmera nítidas (que nunca corrompem se faltar luz) e áudio de microfone limpo **em tempo real** sem instalar plugins pagos.
- **Ferramenta:** [obsproject.com](https://obsproject.com/) (100% open-source e gratuito).

---

## 1. Configuração exata de Gravação (sem perder arquivo nunca)

Vá em **Configurações → Saída → Modo de Saída: Avançado → aba Gravação**:

- **Formato de Gravação:** **`Matroska Video (.mkv)`** *(nunca grave direto em `.mp4`: se o PC travar ou acabar a luz, `.mp4` corrompe inteiro; `.mkv` preserva tudo até o último segundo!)*
- **Remux automático para MP4:** em **Configurações → Avançado → Gravação**, marque **Converter automaticamente para mp4** (assim que você clica em Parar, o OBS gera o `.mp4` em 2 segundos).
- **Codificador de Vídeo:** `NVIDIA NVENC H.264` (ou `AMD HW` / `x264` se sem GPU).
- **Controle de Taxa de Bits:** **`CQP`** (em GPU) ou **`CRF`** (em CPU) com valor **`18` a `20`** (qualidade visual praticamente idêntica ao original sem gerar arquivos gigantes).
- **Faixas de Áudio:** marque Faixas `1` (seu microfone) e `2` (áudio do PC/música) separadamente — assim, na edição, você ajusta o volume do PC sem estragar sua voz!

---

## 2. Cadeia exata de Filtros de Microfone no OBS (na ordem certa)

No Mixer de Áudio, clique na engrenagem do seu microfone → **Filtros** → adicione exatamente nesta ordem:

| Ordem | Filtro nativo do OBS | Parâmetros exatos recomendados | Para que serve |
| :--- | :--- | :--- | :--- |
| **1** | **Redução de Ruído** | Método: **`RNNoise (qualidade boa, mais uso de CPU)`** | Elimina ventilador, ar-condicionado e chiado de fundo via IA em tempo real |
| **2** | **Filtro de Ruído (*Noise Gate*)** | Limiar de Fechamento: **`-32 dB`** · Abertura: **`-26 dB`** · Ataque: `25 ms` · Espera: `200 ms` · Liberação: `150 ms` | Muta o microfone automaticamente quando você não está falando (corta som de teclado) |
| **3** | **Compressor** | Razão: **`3:1`** · Limiar: **`-18 dB`** · Ataque: `6 ms` · Liberação: `60 ms` · Ganho de saída: `+3 a +6 dB` | Evita que gritos estourem e deixa sua voz firme e presente |
| **4** | **Limitador (*Limiter*)** | Limiar: **`-1.5 dB`** · Liberação: `60 ms` | Teto de segurança absoluto contra distorção |

---

## Troubleshooting (Erros Reais e Soluções)

| Problema | Causa | Como resolver |
| :--- | :--- | :--- |
| **O Noise Gate corta o começo das minhas frases** | Limiar de abertura muito alto | Abaixe o Limiar de Abertura para `-32 dB` e Fechamento para `-38 dB` (ou teste falando baixo). |
| **Vídeo gravado ficou travando (*dropped frames*)** | Taxa de bits/resolução acima do que a GPU aguenta | Mude o Preset do NVENC para `P4 (Médio)` e confirme que está gravando em `1920×1080` a `30 fps` (não precisa `60 fps` para tutoriais falados). |

---

## Apoio visual (Vídeos Auditados pela Transcrição Integral)

- [6 Filtros para Melhorar o Som do Microfone no OBS Studio — Guia do Streamer](https://www.youtube.com/watch?v=gqC3TwLA-Ng) *(✅ 1.317 palavras auditadas)*
- [Como Fazer Qualquer Microfone Parecer Profissional no OBS Studio — Abrigo76](https://www.youtube.com/watch?v=tiZA2yYgPwo) *(✅ 2.744 palavras auditadas)*
