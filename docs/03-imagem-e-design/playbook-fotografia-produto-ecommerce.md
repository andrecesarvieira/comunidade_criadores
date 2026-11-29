---
title: Playbook — Fotografia de Produto e Estúdio Virtual com IA (R$ 0)
description: Como transformar fotos reais de celular em imagens profissionais de catálogo e anúncios preservando 100% o produto original — além de upscaling 4x gratuito no ComfyUI.
nivel: intermediario
ultima_revisao: 2026-11-29
tags: [playbook, fotografia-produto, ecommerce, comfyui, upscale, photopea]
---

# Playbook: Fotografia de Produto e Estúdio Virtual com IA (R$ 0)

Um dos serviços B2B mais fáceis de vender para pequenos lojistas (e uma economia enorme para quem tem e-commerce) é transformar fotos simples de celular em **fotos limpas de estúdio** — mantendo **100% intacto o produto real** (rótulo, formato, cor e proporção).

---

## Artefato pronto para baixar

- 📥 <a href="/comunidade_criadores/blueprints/comfyui/upscale-4x-limpo.json" download><strong>Baixar Blueprint ComfyUI <code>upscale-4x-limpo.json</code></strong></a> — aumenta a resolução de imagens e fotos de produto em **4×** (`4x-UltraSharp.pth`) sem inventar detalhes falsos.

---

## Pipeline ético e fiel ao produto real

<FluxoEtapas
  titulo="5 etapas para fotografar produto sem distorcer rótulo nem forma"
  :colunas="3"
  :etapas="[
    { numero: '1', titulo: 'Foto real no celular', detalhe: 'Fotografe o produto perto de uma janela com luz suave.', ambiente: 'aparelho' },
    { numero: '2', titulo: 'Recorte limpo', detalhe: 'Remova o fundo no Photopea (navegador) ou rembg.', ambiente: 'nuvem' },
    { numero: '3', titulo: 'Gerar só o cenário', detalhe: 'Crie o fundo com IA sem alterar a foto real do produto.', ambiente: 'nuvem' },
    { numero: '4', titulo: 'Sombra real e cor', detalhe: 'Combine produto, sombra de contato e iluminação no Photopea.', ambiente: 'nuvem' },
    { numero: '5', titulo: 'Ampliação 4× (opcional)', detalhe: 'Aumente a resolução só se precisar de arquivo maior.', ambiente: 'misto', ambienteLabel: 'Nuvem ou Local' }
  ]"
/>

### Passo 1 — Fotografe o produto real do jeito certo
- Coloque o produto sobre uma mesa perto de uma janela (luz lateral suave) e fotografe na altura do próprio produto (não de cima para baixo, salvo se for *flat lay*).
- **Trave foco e exposição (AE/AF)** no celular para manter o rótulo 100% legível.

### Passo 2 — Recorte perfeito (R$ 0)
- **No navegador:** abra [photopea.com](https://www.photopea.com/) → **Selecionar → Remover BG** e refine as bordas com máscara de camada.
- **Em lote no PC (open-source):** instale `rembg` (`pip install rembg[cli]`) e remova o fundo de uma pasta inteira em 1 comando:
  ```bash
  rembg p pasta_fotos_originais/ pasta_recortadas/
  ```

### Passo 3 — Gere APENAS o cenário de estúdio (nunca regenere o rótulo!)
O erro que faz a IA deformar letras e embalagens é mandar a IA redesenhar o produto inteiro. O jeito certo:
1. Gere apenas o **cenário vazio** (pedestal de madeira, mármore claro, fundo de estúdio com luz lateral vindo do **mesmo lado** da sua foto real!).
   - Exemplo de prompt de cenário: `Minimalist clean product photography stage, light beige travertine stone pedestal, soft natural daylight from the left, subtle shadows, empty space in the center, 85mm lens, shallow depth of field, no objects on pedestal`
2. Cole o **produto real recortado** por cima no Photopea.

### Passo 4 — Integração realista (sombra de contato = segredo)
O que entrega que uma montagem é amadora é o produto "flutuando" sem sombra:
1. Crie uma camada **abaixo do produto**.
2. Com um pincel macio preto (`0%` dureza), pinte uma elipse bem achatada exatamente onde o produto toca a superfície (`Opacidade 50%–65%`, modo de mesclagem **Multiplicação**).
3. Duplique essa camada, aumente o desfoque (*Gaussian Blur* `25–40 px`) e abaixe a opacidade para `20%` (sombra ambiente difusa).
4. Ajuste **Matiz/Saturação** e **Temperatura de Cor** do produto em poucos pontos para combinar com a luz do cenário.

> **Regra legal (CDC):** nunca altere a aparência, tamanho ou resultado real do produto. O cenário pode ser virtual, mas o item vendido precisa ser exatamente o que o cliente vai receber em casa.
