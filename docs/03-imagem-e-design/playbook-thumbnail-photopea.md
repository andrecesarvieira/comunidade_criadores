---
title: Playbook — Thumbnail de Alto CTR no Photopea (100% Grátis no Navegador)
description: Passo a passo direto no Photopea (editor gratuito no navegador) para criar capas legíveis em 1 segundo, com recorte limpo, luz de recorte e teste em miniatura.
nivel: iniciante
ultima_revisao: 2026-11-29
tags: [playbook, thumbnail, photopea, design, ctr, youtube, gratuito]
---

# Playbook: Thumbnail de Alto CTR no Photopea (R$ 0)

- **O que você vai construir:** uma thumbnail profissional `1280×720` com leitura instantânea no celular, sem instalar nada e sem pagar Photoshop.
- **Ferramenta:** [photopea.com](https://www.photopea.com/) (funciona no navegador, compatível com arquivos `.psd`).
- **Tempo de execução:** 15 a 20 minutos.

---

## 1. Configuração exata do documento

1. Abra [photopea.com](https://www.photopea.com/) → **Novo Projeto**.
2. **Largura:** `1280 px` · **Altura:** `720 px` · **DPI:** `72` · **Fundo:** Transparente.
3. Ative a grade de terços (`Visualizar → Mostrar → Grade`) para alinhar o sujeito em um dos lados (regra dos terços) e deixar o outro lado livre para o texto.

---

## 2. Montagem em 5 camadas (a fórmula que nunca falha)

<FluxoEtapas
  titulo="As 5 camadas da capa no Photopea (da base ao topo)"
  :colunas="3"
  :etapas="[
    { numero: 'C1', titulo: 'Fundo escuro e desfocado', detalhe: 'Aplique Gaussian Blur entre 6 e 10 px para destacar o primeiro plano.' },
    { numero: 'C2', titulo: 'Brilho atrás do sujeito', detalhe: 'Pincel macio (0% dureza) para separar a silhueta do fundo.' },
    { numero: 'C3', titulo: 'Sujeito recortado', detalhe: 'Ajuste Camera Raw com Contraste +15 e Claridade +20.' },
    { numero: 'C4', titulo: 'Luz de recorte (Rim Light)', detalhe: 'Realce suave nas bordas do rosto e dos ombros.' },
    { numero: 'C5', titulo: 'Texto curto no topo', detalhe: '0 a 3 palavras em fonte grossa com sombra projetada para leitura rápida.' }
  ]"
/>

### Detalhes técnicos de cada camada
1. **Recorte rápido do sujeito:** selecione a camada da foto → menu **Selecionar → Remover BG** (recorte automático em 1 clique).
2. **Separação do fundo:** crie uma camada vazia **atrás** do sujeito, pegue o **Pincel (`B`)** com **Dureza `0%`** e tamanho grande (`400–600 px`), dê 1 clique com uma cor contrastante (ex.: ciano ou laranja suave) e ajuste a opacidade para `35%–50%`.
3. **Destaque facial:** na camada do sujeito, abra **Filtro → Filtro Camera Raw** → `Contraste +15`, `Claridade +20`, `Saturação +8` (deixa a imagem "saltar" no feed sem exagerar).
4. **Tipografia legível em miniatura:**
   - Use fontes sem serifa bem pesadas (*Montserrat ExtraBold*, *Anton*, *Bebas Neue*, *Impact*).
   - **Máximo 3 palavras** (que complementam o título, nunca o repetem).
   - Clique duas vezes na camada de texto → **Sombra Projetada (*Drop Shadow*)**: Opacidade `85%`, Distância `6 px`, Tamanho `18 px`.

---

## 3. O Teste Obrigatório dos 15% (antes de exportar!)

1. Dê zoom out até a thumbnail ficar em **`15%`** na sua tela (tamanho real no feed de celular).
2. Olhe por **1 segundo** e desvie o olhar:
   - Deu para ler o texto sem esforço?
   - O rosto/objeto principal se destaca imediatamente do fundo?
   - O canto inferior direito está livre? *(O YouTube coloca o selo de duração do vídeo exatamente ali!)*
3. Exporte em **Arquivo → Exportar como → JPG** (qualidade `85%–90%`, sempre abaixo de `2 MB`).

---

## Apoio visual e referência oficial (Status da Curadoria)

- **Ferramenta oficial gratuita:** [photopea.com](https://www.photopea.com) (funciona direto no navegador, sem instalação e sem conta obrigatória).
- *Recomendação em vídeo em aberto:* o vídeo recente `qlN4gE0I5M4` (`13/08/2026`, *Triagem automática concluída*) permanece **fora da trilha principal** por demonstrar o Adobe Photoshop pago e ainda não ter reprodução prática adaptada ao Photopea; o tutorial anterior (`nu2QkJhs-e8`) segue **reprovado** por contradição entre a promessa "grátis" e o uso irregular sugerido no comentário fixado. Veja o registro completo em [Curadoria de Vídeos do YouTube](/07-ferramentas/videos-auditados).
