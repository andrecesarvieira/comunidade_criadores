---
title: Playbook — Narração por IA (TTS) Gratuita e Local em Português
description: Como gerar narrações limpas em PT-BR sem pagar créditos mensais usando ferramentas abertas (Kokoro, F5-TTS, Piper e Edge-TTS), preparando o texto para entonação natural.
nivel: intermediario
ultima_revisao: 2026-11-29
tags: [playbook, tts, voz, audio, local, kokoro, gratuito]
---

# Playbook: Narração por IA (TTS) Gratuita em Português

> **Lembrete honesto:** se você puder gravar com a **sua própria voz** usando o [Playbook de Áudio de Estúdio R\$ 0](./playbook-audio-estudio-gratis), sua autenticidade e retenção quase sempre serão maiores. Use TTS quando realmente precisar (acessibilidade, testes rápidos, dublagem ou formato sem narração própria).

---

## 1. Comparativo real de opções gratuitas em PT-BR

| Opção | Precisa de GPU? | Qualidade em PT-BR | Melhor uso |
| :--- | :--- | :--- | :--- |
| **Kokoro TTS (Open-Source)** | Não (roda rápido até em CPU) | Boa, leve e limpa (`pf_dora` / `pm_alex`) | Narração 100% local e offline com custo zero |
| **Piper TTS (Open-Source)** | Não (ultra leve) | Média-Boa (ideal para rascunhos/acessibilidade) | Automação em massa em hardware muito fraco |
| **F5-TTS / XTTS-v2 (Open-Source)** | Recomendada (6GB+ VRAM) | Muito natural (suporta clonagem ética da **sua** voz) | Dublagem multilíngue ou correção de falas suas |
| **Edge-TTS (CLI gratuito)** | Não (nuvem Microsoft) | Muito natural (`pt-BR-AntonioNeural` / `pt-BR-FranciscaNeural`) | Testes rápidos — *verifique termos de uso antes de uso comercial pesado* |

---

## 2. Exemplo rápido copiável (gerar narração via CLI)

### Usando `edge-tts` (para testes e protótipos rápidos)
```bash
pip install edge-tts

# Listar vozes em Português do Brasil
edge-tts --list-voices | grep pt-BR

# Gerar áudio a partir de um roteiro em texto
edge-tts --voice pt-BR-AntonioNeural --rate="+5%" --file roteiro.txt --write-media narracao.mp3
```

### Pós-processamento obrigatório (deixa qualquer TTS mais natural)
Passe o arquivo gerado pelo filtro de loudness `-14 LUFS` e adicione uma trilha ambiente muito baixa (`-28 dB`) na edição:

```bash
ffmpeg -y -i narracao.mp3 -af "loudnorm=I=-14:TP=-1.5:LRA=11" narracao_final.wav
```

---

## 3. Como preparar o texto para a IA falar como humano

1. **Quebre frases com mais de 18 palavras:** modelos TTS perdem a curva de entonação em períodos longos.
2. **Escreva siglas e números por extenso** quando o modelo tropeçar (ex.: *"i-á"* ou *"Inteligência Artificial"* em vez de `IA`; *"cento e cinquenta reais"* em vez de `R$ 150`).
3. **Use vírgulas e reticências estrategicamente** para criar micro-pausas antes de uma virada no roteiro.
4. **Corte pausas longas no `auto-editor`:** dá o ritmo ágil típico de vídeos bem editados.
