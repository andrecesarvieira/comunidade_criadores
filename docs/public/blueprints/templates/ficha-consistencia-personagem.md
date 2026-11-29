# Ficha Mestre de Consistência de Personagem / Avatar Digital

Preencha esta ficha uma única vez. Ela serve tanto para manter consistência via **prompt fixo** quanto para gerar o **dataset de 15–25 imagens** para treinar um LoRA ou alimentar IP-Adapter/PuLID no ComfyUI.

---

## 1. Identidade Fixa (Nunca mude entre cenas)
- **Nome / Código do Personagem:** `[ex.: personagem_lucas_v1]`
- **Tipo:** `[ ] Clone Digital Real  [ ] Mascote Estilizado/3D  [ ] Personagem Fictício Declarado`
- **Faixa etária e traços faciais fixos:** `[ex.: 32 anos, cabelo castanho curto levemente ondulado, barba curta aparada, óculos redondos finos pretos]`
- **Roupa padrão (âncora visual):** `[ex.: camiseta preta fosca sem estampa ou moletom cinza grafite]`

## 2. Direção de Arte Fixa (Style Anchor — cole no final de todo prompt)
```text
editorial portrait photography, 50mm lens, f/2.8, soft key light from the left, subtle warm rim light, clean dark studio background, realistic skin texture, natural expression, consistent color grading
```

## 3. Parâmetros Fixos de Geração
- **Modelo Base:** `flux1-dev-fp8.safetensors`
- **Seed de Referência (imagem mestre):** `[anote a seed que gerou o rosto aprovado]`
- **Resolução padrão:** `1280x720` (YouTube) ou `1024x1024` (Dataset LoRA)

## 4. Checklist de Dataset (15 a 20 imagens para treinar LoRA)
Gere/fotografe o mesmo personagem variando **apenas ângulo, fundo e expressão** (nunca mude os traços faciais):
- [ ] 5 fotos de rosto frontal (*close-up*) com expressões diferentes (neutro, sorrindo leve, curioso, sério, falando)
- [ ] 4 fotos em ângulo 3/4 esquerdo e direito
- [ ] 3 fotos de perfil suave
- [ ] 4 fotos de plano médio (cintura para cima) em cenários diferentes (escritório, café, estúdio escuro, luz natural de janela)
- [ ] 2 fotos com roupas alternativas mantendo exatamente o mesmo rosto e cabelo

## 5. Aviso Obrigatório de Transparência e Direitos
- [ ] Confirmo que este rosto **NÃO** replica pessoa real sem autorização expressa por escrito.
- [ ] Em vídeos fotorrealistas, marcarei a opção de **Conteúdo Alterado ou Sintético** na plataforma (YouTube / TikTok / Meta).
