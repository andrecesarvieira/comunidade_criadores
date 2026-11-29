---
title: Playbook — Áudio de Estúdio R$ 0 (Audacity + FFmpeg em -14 LUFS)
description: Receita técnica exata com parâmetros prontos no Audacity e comando único de FFmpeg para transformar gravações caseiras em áudio limpo no padrão YouTube/Spotify.
nivel: iniciante
ultima_revisao: 2026-11-29
tags: [playbook, audio, audacity, ffmpeg, lufs, gratuito]
---

# Playbook: Áudio de Estúdio R$ 0 (Audacity + FFmpeg)

- **O que você vai construir:** uma voz gravada no celular ou microfone simples limpa, encorpada e nivelada exatamente em **`-14 LUFS`** (padrão oficial de volume do YouTube e Spotify).
- **Tempo de execução:** 5 a 10 minutos (ou 10 segundos via comando FFmpeg).
- **Custo:** R$ 0 (100% open-source, roda em qualquer PC sem placa de vídeo).

---

## Cadeia de processamento (a ordem importa!)

<FluxoEtapas
  titulo="Ordem exata dos 5 efeitos no Audacity (do início ao fim)"
  :colunas="3"
  :etapas="[
    { numero: '1', titulo: 'Filtro Passa-Alta (80 Hz)', detalhe: 'Remove graves de vento, batidas na mesa e vibração.' },
    { numero: '2', titulo: 'Redução de ruído suave', detalhe: 'Limpa o chiado de fundo sem deixar a voz metálica.' },
    { numero: '3', titulo: 'Compressor', detalhe: 'Equilibra falas mais altas e mais baixas.' },
    { numero: '4', titulo: 'Limiter (-1,0 dB)', detalhe: 'Impede que qualquer pico de voz distorça o áudio.' },
    { numero: '5', titulo: 'Loudness (-14 LUFS)', detalhe: 'Nivela o volume final no padrão do YouTube e Spotify.' }
  ]"
/>

---

## Caminho A — Passo a passo com parâmetros exatos no Audacity (Visual)

Baixe o [Audacity](https://www.audacityteam.org/) gratuitamente, abra seu arquivo de áudio e aplique exatamente nesta ordem:

### 1. Filtro Passa-Alta (*High-Pass Filter*) — remove graves inúteis e vibração da mesa
- Menu: **Efeito → EQ e Filtros → Filtro Passa-Alta**
- **Frequência:** `80 Hz`
- **Roll-off (dB por oitava):** `12 dB`

### 2. Redução de Ruído (*Noise Reduction*) — remove chiado de fundo sem deixar robótico
1. Selecione **2 a 3 segundos de silêncio** (onde só há ruído de fundo da sala).
2. Menu: **Efeito → Remoção e Reparo de Ruído → Redução de Ruído → Obter Perfil de Ruído**.
3. Selecione a faixa inteira (`Ctrl + A`) e abra **Redução de Ruído** novamente com:
   - **Redução de ruído (dB):** `12` *(nunca passe de 18 dB ou a voz ficará metálica)*
   - **Sensibilidade:** `6.00`
   - **Suavização de frequência (bandas):** `3`

### 3. Compressor — aproxima partes baixas das partes altas
- Menu: **Efeito → Volume e Compressão → Compressor**
- **Limiar (Threshold):** `-18 dB`
- **Piso de ruído (Noise Floor):** `-40 dB`
- **Taxa (Ratio):** `3:1`
- **Tempo de ataque (Attack):** `0.20 s`
- **Tempo de liberação (Release):** `1.0 s`

### 4. Limitador (*Limiter*) — evita distorção (*clipping*) nos picos
- Menu: **Efeito → Volume e Compressão → Limitador**
- **Tipo:** `Limite suave (Soft Limit)`
- **Limitar a (dB):** `-1.0 dB`

### 5. Normalização de Loudness — volume exato do YouTube/Spotify
- Menu: **Efeito → Volume e Compressão → Normalizar Intensidade (Loudness Normalization)**
- **Normalizar:** `Intensidade percebida (perceived loudness)` para **`-14 LUFS`**.

---

## Caminho B — 1 comando de FFmpeg (100% automático em segundos)

Se você quer processar em lote sem abrir interface gráfica, copie e rode este comando (substitua `entrada.wav` pelo seu arquivo):

```bash
ffmpeg -y -i entrada.wav \
  -af "highpass=f=80,afftdn=nf=-25,acompressor=threshold=-18dB:ratio=3:attack=20:release=250,loudnorm=I=-14:TP=-1.5:LRA=11" \
  -ar 48000 -ac 1 \
  saida_estudio.wav
```

---

## Troubleshooting (Erros Reais e Soluções)

| Sintoma | Causa provável | Como corrigir |
| :--- | :--- | :--- |
| **Voz soando metálica / "debaixo d'água"** | Redução de ruído agressiva demais | Abaixe `Redução de ruído` para `9 dB` e `Sensibilidade` para `4.5`. |
| **Estalos de "P" e "B" (*plosives*)** | Microfone direto na frente da boca | Posicione o microfone a 45° do canto da boca (a ~15 cm) ou use uma meia/espuma como *pop filter*. |
| **Eco forte de quarto vazio** | Reflexão sonora nas paredes lisas | Grave de frente para um guarda-roupa aberto com roupas (absorve eco de graça) antes de depender de plugin. |
| **Áudio ficou baixo demais no YouTube** | Normalizou por pico (`-1 dB`) em vez de `LUFS` | Use sempre **Loudness Normalization (`-14 LUFS`)** como último passo. |

---

## Apoio visual (Curadoria de Vídeos)

- Os dois vídeos listados anteriormente (`mtbq_35TOEE` e `26k9pQg2YNs`) foram **reprovados** na revisão individual de `2026-11-29` (por promoção de cursos/programas pagos na descrição; o segundo também tratava de loudness de TV/Cinema `-24/-27 LKFS` em vez de `-14 LUFS` web). Acompanhe o status de novas avaliações em [Curadoria de Vídeos do YouTube](/07-ferramentas/videos-auditados).
