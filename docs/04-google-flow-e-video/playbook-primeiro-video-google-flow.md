---
title: "Playbook: Criar Seu Primeiro Vídeo no Google Flow (6 Etapas)"
description: "Passo a passo completo para planejar, travar o visual no Whisk, gerar cenas com áudio nativo no Veo e montar seu primeiro mini-vídeo no Google Flow usando créditos gratuitos ou planos Google AI."
ultima_revisao: 2026-12-16
pageClass: guia-com-etapas
tags: [google-flow, veo, whisk, playbook, scene-builder, video-ia, passo-a-passo]
---

# Playbook: Criar Seu Primeiro Vídeo no Google Flow

<div class="guia-abertura">
  <div class="guia-abertura-grid">
    <div class="guia-abertura-item">
      <strong>O que você vai produzir</strong>
      <span>1 sequência curta pronta (20 a 40 segundos, 3 a 5 cenas) com estilo consistente, movimento de câmera controlado e áudio nativo.</span>
    </div>
    <div class="guia-abertura-item">
      <strong>Do que precisa</strong>
      <span>Conta Google em labs.google/flow (50 créditos/dia grátis para começar) + Gemini para estruturar o roteiro visual.</span>
    </div>
    <div class="guia-abertura-item">
      <strong>Tempo de trabalho</strong>
      <span>30 a 45 minutos do roteiro de cenas ao vídeo exportado.</span>
    </div>
  </div>
  <div class="guia-abertura-acao">
    <span><strong>Primeira ação agora:</strong> escreva em 3 linhas quem aparece, onde a cena acontece e o que muda entre o início e o fim do vídeo.</span>
    <a href="#etapa-1" class="guia-abertura-btn">Começar pela etapa 1 ↓</a>
  </div>
</div>

<FluxoEtapas
  titulo="As 6 etapas no Google Flow (clique em qualquer etapa)"
  :colapsavel-no-celular="true"
  rotulo-celular="Ver as seis etapas"
  :etapas="[
    { numero: '1', titulo: 'Quebrar a ideia em 4 cenas', tempo: '5 min', detalhe: 'Gemini', href: '#etapa-1' },
    { numero: '2', titulo: 'Travar visual e personagem', tempo: '8 min', detalhe: 'Whisk / Nano Banana', href: '#etapa-2' },
    { numero: '3', titulo: 'Testar 1ª cena no modo leve', tempo: '8 min', detalhe: 'Veo Lite / Flash', href: '#etapa-3' },
    { numero: '4', titulo: 'Expandir no Scene Builder', tempo: '10 min', detalhe: 'Sequência contínua', href: '#etapa-4' },
    { numero: '5', titulo: 'Revisar áudio e ritmo', tempo: '5 min', detalhe: 'Som nativo ou Lyria', href: '#etapa-5' },
    { numero: '6', titulo: 'Exportar e revisar selo IA', tempo: '5 min', detalhe: 'YouTube / SynthID', href: '#etapa-6' }
  ]"
/>

## Etapa 1 — Quebrar a ideia em 4 cenas curtas (5 min) {#etapa-1}

O maior erro no Google Flow é tentar descrever um filme inteiro em um único prompt. Como cada geração do Veo entrega clipes de **4s, 6s ou 8s**, divida sua história em **4 planos claros** no Gemini:

- **Cena 1 (abertura):** plano aberto situando local, iluminação e clima.
- **Cena 2 (ação principal):** plano médio mostrando o sujeito em movimento.
- **Cena 3 (detalhe):** plano fechado no gesto, objeto ou expressão.
- **Cena 4 (fechamento):** movimento suave de saída ou revelação final.

## Etapa 2 — Travar personagem e estilo antes de gastar créditos de vídeo (8 min) {#etapa-2}

Gerar imagens custa muito menos tempo e créditos do que refazer vídeos. Antes de acionar o Veo:

1. Use o **Whisk** dentro do Flow (ou [Nano Banana 3](/05-imagem-voz-e-musica/playbook-capas-e-imagens-nano-banana)) para definir **Sujeito + Cenário + Estilo visual**.
2. Salve essas imagens como **ingredientes/referências** do projeto no Flow.
3. Veja técnicas avançadas de consistência em [Whisk e consistência visual](/04-google-flow-e-video/whisk-consistencia-visual-e-personagens).

## Etapa 3 — Gerar a 1ª cena no modo leve para validar movimento (8 min) {#etapa-3}

Abra `labs.google/flow`, crie um novo projeto e monte o primeiro clipe usando **Image-to-Video** (ou *Ingredients to Video*) com a imagem aprovada na Etapa 2:

- Comece em **720p** com o modelo mais econômico (*Veo 3.1 Lite / Omni Flash*) para testar enquadramento e movimento sem queimar seus créditos diários.
- Descreva **1 movimento de câmera por clipe** (ex.: *"travelling lento para a direita, iluminação natural de fim de tarde, som ambiente suave de chuva na janela"*).
- Confira o orçamento de créditos exibido na tela antes de clicar em gerar.

## Etapa 4 — Conectar e estender cenas (Scene Builder, Omni Extend e Flow Agent) (10 min) {#etapa-4}

Com a primeira cena aprovada, transforme clipes soltos em um vídeo contínuo usando o trio oficial do Google Flow (no navegador desktop):

- **Omni Extend (*Extend*, Plus/Pro/Ultra com Omni Flash 1.2):** clique em **Extend** no clipe, escolha a duração extra, descreva a continuação e anexe **até 3 imagens de referência (*Ingredients*)** para continuar a ação sem mudar rosto ou cenário.
- **Scene Builder:** organize a sequência na linha do tempo, apare sobras pelas alças (*trim*), use **Jump To** para levar o personagem a outro ambiente ou **Primeiro e último frame** (*Frames to Video*) para transições exatas.
- **Flow Agent (modos *Standard* e *Deep Thinking*):** ative **Agent** na caixa de prompt para planejar *shot lists* sem gastar créditos (0 créditos no chat!), organizar takes aprovados em **Coleções** ou fazer **edição cirúrgica** (arrastando 1 clipe específico para corrigir sem regerar tudo). No acesso antecipado do **Google AI Ultra**, o Flow Agent já coordena **vídeos multi-cenas completos de até 60 segundos** com motion graphics, logotipo animado, narração e trilha sincronizada no Lyria — veja o guia completo em [Flow Agent para Vídeos Longos, Scene Builder e Omni Extend](/04-google-flow-e-video/scene-builder-flow-agent-e-veo).

## Etapa 5 — Conferir áudio nativo, narração e trilha (5 min) {#etapa-5}

Os modelos recentes do Veo/Omni geram **áudio sincronizado nativamente** (ambiente, efeitos e falas curtas). Revise com fone de ouvido:

- Se precisar de uma **narração limpa em português** por cima das cenas, gere a voz no [Google AI Studio TTS](/05-imagem-voz-e-musica/playbook-narracao-google-ai-studio-tts).
- Se quiser uma **trilha sob medida**, gere no [Lyria 3 Pro / Flow Music](/05-imagem-voz-e-musica/musica-e-trilhas-lyria-flow-music) e finalize a junção no [YouTube Create](/06-vids-e-youtube/playbook-youtube-create-celular) ou no [Google Vids](/06-vids-e-youtube/playbook-google-vids-com-veo).

## Etapa 6 — Exportar e publicar com transparência (5 min) {#etapa-6}

- Só faça upscale para **1080p ou 4K** nas cenas aprovadas na montagem final (economiza créditos) e exporte no formato certo (**16:9** YouTube horizontal, **9:16** Shorts/Reels ou **1:1** quadrado).
- Lembre do horário de pico no plano gratuito (50 créditos/dia): entre ~11h e 14h de Brasília (14h–17h UTC), a geração de vídeo pode ser limitada para contas gratuitas, enquanto imagens e planejamento no Flow Agent continuam disponíveis.
- Todo vídeo exportado pelo Google Flow carrega **SynthID** embutido. Ao publicar no YouTube cenas realistas criadas com IA, marque corretamente a opção de conteúdo alterado/sintético seguindo [Políticas YPP e selo de IA](/06-vids-e-youtube/politicas-youtube-ia-e-monetizacao).

## Mapa visual do fluxo completo

<DiagramaAmpliavel
  titulo="Fluxo ponta a ponta no Google Flow (do roteiro à publicação)"
  resumo="Ordem recomendada para economizar créditos: valide em texto e imagem antes de gerar clipes em alta resolução."
>

```mermaid
flowchart TD
  S1["1. Gemini: roteiro em 4 cenas (4s–8s)"] --> S2["2. Whisk / Nano Banana 3: travar visual"]
  S2 --> S3["3. Veo Lite/Flash (720p): validar movimento"]
  S3 --> S4["4. Scene Builder + Flow Agent: conectar cenas"]
  S4 --> S5["5. Áudio nativo, AI Studio TTS ou Lyria"]
  S5 --> S6["6. Upscale 1080p/4K + YouTube Create + selo IA"]
```

<template #texto>
<ul>
  <li><strong>Etapa 1 (Gemini):</strong> dividir a ideia em 4 cenas curtas de 4s a 8s.</li>
  <li><strong>Etapa 2 (Whisk / Nano Banana 3):</strong> travar personagem, cenário e estilo em imagem antes de gastar créditos de vídeo.</li>
  <li><strong>Etapa 3 (Veo Lite / Flash em 720p):</strong> validar enquadramento e movimento no modo mais econômico.</li>
  <li><strong>Etapa 4 (Scene Builder + Flow Agent):</strong> estender cenas e conectar primeiro/último frame com continuidade.</li>
  <li><strong>Etapa 5 (Áudio):</strong> revisar som nativo ou complementar com narração do Google AI Studio TTS e trilha no Lyria/Flow Music.</li>
  <li><strong>Etapa 6 (Exportação):</strong> fazer upscale para 1080p/4K só nos takes finais, finalizar no YouTube Create/Vids e declarar conteúdo sintético quando aplicável.</li>
</ul>
</template>
</DiagramaAmpliavel>

## Vídeos de referência selecionados

<RecomendacaoVideo id="M91IJYd3fAA" />
<RecomendacaoVideo id="0vQ7UEe7rLg" />
