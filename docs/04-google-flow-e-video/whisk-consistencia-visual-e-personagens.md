---
title: Whisk no Google Flow — Consistência Visual de Personagens e Estilos
description: "Como usar o Whisk (integrado ao Google Flow) para misturar Sujeito, Cena e Estilo com imagens de referência e manter identidade visual consistente em todos os planos."
ultima_revisao: 2026-12-10
tags: [whisk, consistencia, personagens, estilo, google-flow, storyboard]
---

# Whisk no Google Flow — Consistência Visual sem Treinar Modelos

Antigamente, manter o mesmo personagem ou a mesma estética em vários planos exigia treinar modelos pesados em placa de vídeo própria. No ecossistema Google, o **Whisk** (agora integrado ao fluxo do **Google Flow**) resolve isso visualmente no navegador.

## A lógica dos 3 ingredientes do Whisk

Em vez de escrever parágrafos gigantes tentando descrever o mesmo rosto ou a mesma paleta toda vez, você alimenta **3 blocos separados**:

1. **Sujeito (*Subject*):** a imagem de referência do personagem, apresentador estilizado ou produto.
2. **Cena (*Scene*):** o ambiente, fundo ou composição (ex.: escritório com janela, rua chuvosa à noite, mesa de estúdio).
3. **Estilo (*Style*):** a linguagem estética (ex.: fotografia documental 35mm, animação 3D fosca, ilustração editorial em tons quentes).

> Você pode enviar imagens geradas no **Nano Banana 3** ou fotos próprias autorizadas em cada slot e ajustar detalhes com uma linha curta de texto.

## Passo a passo para manter o mesmo personagem em 5 cenas

1. **Crie a imagem-base neutra do sujeito** no Nano Banana 3 ou no próprio Whisk (luz uniforme, rosto/roupa bem definidos, fundo simples).
2. **Fixe o Sujeito e o Estilo** no Whisk e troque apenas o bloco **Cena** (e a descrição curta da ação) para gerar os 4 ou 5 keyframes do seu storyboard.
3. **Leve cada keyframe aprovado para o Scene Builder** no [Google Flow](/04-google-flow-e-video/playbook-primeiro-video-google-flow) como frame inicial ou ingrediente do Veo.

## Dicas práticas que evitam "troca de rosto" ou de roupa

- **Mantenha vestimenta marcante e simples:** uma jaqueta de cor definida ou acessório constante ajuda o modelo a preservar identidade entre cenas.
- **Evite mudanças bruscas de iluminação** entre planos consecutivos da mesma sequência.
- **Guarde seu kit de referências em uma pasta no Google Drive** para reutilizar o mesmo elenco e estilo em vídeos futuros.

## Vídeo de referência selecionado

<RecomendacaoVideo id="oCcU1C8WilI" />
