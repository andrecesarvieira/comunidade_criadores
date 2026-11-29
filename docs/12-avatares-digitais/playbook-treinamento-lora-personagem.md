---
title: Playbook — Treinar um LoRA de Personagem no Flux (Consistência Facial por ~R$ 3)
description: Passo a passo cirúrgico de dataset (15-20 fotos), legendagem com trigger word, configuração YAML pronta para ostris/ai-toolkit, treino em GPU alugada (~40 min) e troubleshooting de overfitting.
nivel: avancado
ultima_revisao: 2026-11-29
tags: [playbook, avatar-digital, lora, flux, comfyui, consistencia-facial, ai-toolkit]
---

# Playbook: Treinar um LoRA de Personagem no Flux (~R$ 3)

Se você precisa que o **mesmo rosto** apareça em dezenas de cenas, ângulos e roupas diferentes sem mudar de identidade, treinar um **LoRA de Flux** entrega consistência muito superior a qualquer prompt isolado — e custa cerca de **R$ 3 em GPU alugada** (sem assinatura mensal!).

---

## Artefatos prontos para baixar

- 📥 <a href="/comunidade_criadores/blueprints/comfyui/config-treino-lora-flux.yaml" download><strong>Baixar <code>config-treino-lora-flux.yaml</code></strong></a> — arquivo pronto para o `ostris/ai-toolkit`.
- 📥 <a href="/comunidade_criadores/blueprints/templates/ficha-consistencia-personagem.md" download><strong>Baixar <code>ficha-consistencia-personagem.md</code></strong></a> — checklist completo das 15–20 fotos do dataset.
- 📥 <a href="/comunidade_criadores/blueprints/comfyui/consistencia-personagem-referencia.json" download><strong>Baixar Blueprint ComfyUI <code>consistencia-personagem-referencia.json</code></strong></a> — para usar seu LoRA pronto imediatamente.

---

## 1. Preparação do Dataset (o que decide 90% da qualidade)

Qualidade vence quantidade: **15 a 20 fotos nítidas** batem 100 fotos borradas ou repetidas.

### Regras de ouro do dataset
1. **Resolução limpa:** recorte as imagens para `1024×1024` (ou proporções limpas acima de `768 px` no menor lado).
2. **Varie TUDO exceto o rosto:** se todas as 15 fotos tiverem a mesma camiseta azul e o mesmo fundo branco, o modelo vai "colar" a camiseta azul e o fundo branco para sempre no personagem!
   - Varie: luz natural vs. luz de estúdio, 5–6 fundos diferentes, 3–4 roupas diferentes, ângulos frontal / 3/4 / perfil leve e expressões variadas.
3. **Legendagem (*Captioning*) com *Trigger Word* única:**
   - Escolha uma palavra inventada que não existe no dicionário (ex.: `p3rs0n_lucas`).
   - Crie um arquivo `.txt` com o mesmo nome de cada foto (ex.: `foto01.png` → `foto01.txt`) descrevendo **o que deve poder mudar** (roupa, cenário, iluminação) e **NUNCA** descrevendo os traços fixos do rosto:
     > `p3rs0n_lucas wearing a gray hoodie in a bright coffee shop, medium shot, natural window light`
   - *Por quê?* Assim o modelo associa os traços do rosto exclusivamente à palavra `p3rs0n_lucas` e aprende que roupa/fundo são variáveis controláveis pelo prompt!

---

## 2. Parâmetros exatos que funcionam (já prontos no `.yaml`)

| Parâmetro | Valor recomendado | Por quê? |
| :--- | :--- | :--- |
| **`linear` / `linear_alpha` (Rank)** | `16` / `16` | Excelente fidelidade facial sem gerar arquivo gigante (~150 MB) |
| **`steps`** | `1000` a `1200` (salvando a cada `250`) | Permite testar o checkpoint do step `750`, `1000` e `1200` e escolher o mais natural |
| **`lr` (Learning Rate)** | `1e-4` (`0.0001`) | Estável no Flux com otimizador `adamw8bit` |
| **`batch_size`** | `1` | Cabe folgado em GPU de 24 GB VRAM (`bf16` + `quantize: true`) |
| **Tempo / Custo (RTX 4090 RunPod)** | **~35 a 45 minutos** | ~US$ 0,40/hora → **cerca de R$ 2,50 a R$ 3,50 total!** |

---

## 3. Como usar o LoRA pronto no ComfyUI

1. Baixe o arquivo final `.safetensors` (ex.: `meu_avatar_flux_lora_v1_000001000.safetensors`) e salve em `ComfyUI/models/loras/`.
2. Arraste nosso blueprint **`consistencia-personagem-referencia.json`** para o ComfyUI.
3. Selecione o seu LoRA no nó `LoraLoaderModelOnly` com força **`0.80` a `0.90`**, inclua sua `TRIGGER_WORD` no início do prompt e mantenha `CFG = 1.0` + `FluxGuidance = 3.5`.

---

## Troubleshooting (Erros Reais de Treino de LoRA)

| Sintoma nas imagens geradas | Causa | Como corrigir |
| :--- | :--- | :--- |
| **O personagem aparece sempre com a mesma roupa ou fundo** | Pouca variedade no dataset ou faltou descrever roupa/fundo nos `.txt` | Adicione a roupa e o fundo nos captions `.txt` e troque fotos repetidas. |
| **Pele "frita", super-contrastada ou rosto rígido** | *Overfitting* (steps demais) | Teste o checkpoint anterior (`step 750` em vez de `1200`) ou reduza a força do LoRA de `1.0` para `0.75`. |
| **Rosto não parece com a pessoa** | Dataset com fotos borradas/longe demais ou faltou a `TRIGGER_WORD` no prompt | Garanta pelo menos 8 *close-ups* bem nítidos no dataset e coloque a `TRIGGER_WORD` como primeira palavra do prompt. |
