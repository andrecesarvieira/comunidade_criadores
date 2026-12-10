---
title: "Playbook: Criar Seu Primeiro Vídeo no Google Flow (6 Etapas)"
description: "Passo a passo completo para planejar, travar o visual no Whisk, gerar cenas com áudio nativo no Veo e montar seu primeiro mini-vídeo no Google Flow usando créditos gratuitos ou planos Google AI."
ultima_revisao: 2026-12-10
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
  rotulo-ver-etapas="Ver as seis etapas"
  :etapas="[
    { numero: 1, titulo: 'Quebrar a ideia em 4 cenas', detalhe: '5 min · Gemini', link: '#etapa-1' },
    { numero: 2, titulo: 'Travar visual e personagem', detalhe: '8 min · Whisk / Nano Banana', link: '#etapa-2' },
    { numero: 3, titulo: 'Testar 1ª cena no modo leve', detalhe: '8 min · Veo Lite / Flash', link: '#etapa-3' },
    { numero: 4, titulo: 'Expandir no Scene Builder', detalhe: '10 min · Sequência contínua', link: '#etapa-4' },
    { numero: 5, titulo: 'Revisar áudio e ritmo', detalhe: '5 min · Som nativo ou Lyria', link: '#etapa-5' },
    { numero: 6, titulo: 'Exportar e revisar selo IA', detalhe: '5 min · YouTube / SynthID', link: '#etapa-6' }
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

## Etapa 4 — Conectar as cenas no Scene Builder (10 min) {#etapa-4}

Com a primeira cena aprovada, abra o **Scene Builder** no Google Flow:

- Use **Extensão de cena** para continuar o movimento a partir do último frame sem cortes bruscos.
- Ou use **Primeiro e último frame** (*Frames to Video*) quando você quiser garantir exatamente onde o movimento começa e onde termina.
- Peça ajuda ao **Flow Agent** (powered by Gemini) para sugerir transições coerentes entre um plano e o seguinte.

## Etapa 5 — Conferir áudio nativo, narração e trilha (5 min) {#etapa-5}

Os modelos recentes do Veo/Omni geram **áudio sincronizado nativamente** (ambiente, efeitos e falas curtas). Revise com fone de ouvido:

- Se precisar de uma **narração limpa em português** por cima das cenas, gere a voz no [Google AI Studio TTS](/05-imagem-voz-e-musica/playbook-narracao-google-ai-studio-tts).
- Se quiser uma **trilha sob medida**, gere no [Lyria 3 Pro / Flow Music](/05-imagem-voz-e-musica/musica-e-trilhas-lyria-flow-music) e finalize a junção no [YouTube Create](/06-vids-e-youtube/playbook-youtube-create-celular) ou no [Google Vids](/06-vids-e-youtube/playbook-google-vids-com-veo).

## Etapa 6 — Exportar e publicar com transparência (5 min) {#etapa-6}

- Só faça upscale para **1080p ou 4K** nas cenas que realmente entraram na montagem final (economiza créditos).
- Todo vídeo exportado pelo Google Flow carrega **SynthID** embutido. Ao publicar no YouTube cenas realistas criadas com IA, marque corretamente a opção de conteúdo alterado/sintético seguindo [Políticas YPP e selo de IA](/06-vids-e-youtube/politicas-youtube-ia-e-monetizacao).
