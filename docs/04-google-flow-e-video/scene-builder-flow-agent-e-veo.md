---
title: "Google Flow Agent (Vídeos Longos até 60s), Scene Builder, Omni Extend e Créditos"
description: "Guia completo baseado na documentação oficial do Google para usar o novo Flow Agent (Standard e Deep Thinking) em vídeos multi-cenas de até 60 segundos, edição cirúrgica, motion graphics, Omni Extend, Scene Builder e economia de créditos."
ultima_revisao: 2026-12-16
tags: [google-flow, flow-agent, deep-thinking, videos-longos, scene-builder, omni-extend, veo, lyria, creditos]
---

# Google Flow Agent (Vídeos Longos até 60s), Scene Builder e Omni Extend

O **Google Flow** (`flow.google` / `labs.google/flow`) deixou de ser apenas um gerador de clipes curtos de 4s a 8s. Com o **Flow Agent redesenhado**, o **Omni Extend** e o **Scene Builder**, você consegue planejar, gerar, narrar, sonorizar e editar **vídeos multi-cenas completos de até 60 segundos** — sem precisar recomeçar do zero quando um detalhe precisa de ajuste.

<div class="guia-abertura">
  <div class="guia-abertura-grid">
    <div class="guia-abertura-item">
      <strong>O que você vai dominar</strong>
      <span>Como usar o Flow Agent (modos Standard e Deep Thinking) para produzir vídeos de até 60s em 1 conversa, editar cenas cirurgicamente e estender clipes com Omni Extend + Scene Builder.</span>
    </div>
    <div class="guia-abertura-item">
      <strong>Do que precisa</strong>
      <span>Computador (navegador desktop em labs.google/flow ou flow.google). O Flow Agent para vídeos de 60s começou em acesso antecipado no Google AI Ultra (com expansão gradual); Scene Builder + Omni Extend funcionam no Plus, Pro e Ultra.</span>
    </div>
    <div class="guia-abertura-item">
      <strong>Regra de ouro dos créditos</strong>
      <span>Conversar com o Flow Agent para planejar roteiros, listas de planos e organizar coleções NÃO gasta créditos do Flow — apenas a geração de mídia consome créditos.</span>
    </div>
  </div>
  <div class="guia-abertura-acao">
    <span><strong>Primeira ação agora:</strong> abra seu projeto no Google Flow no computador, ative <strong>Agent</strong> na caixa de prompt e peça o plano de cenas antes de gerar qualquer vídeo.</span>
    <a href="#flow-agent-60s" class="guia-abertura-btn">Começar pelo Flow Agent ↓</a>
  </div>
</div>

<FluxoEtapas
  titulo="Passo a passo para criar vídeos longos no Google Flow (clique na etapa)"
  :etapas="[
    { numero: '1', titulo: 'Planejar no Flow Agent (0 créditos)', tempo: '5 min', detalhe: 'Standard vs. Deep Thinking', href: '#flow-agent-60s' },
    { numero: '2', titulo: 'Gerar 60s: vídeo, voz, logo e música', tempo: '10 min', detalhe: 'Veo + Motion Graphics + Lyria', href: '#recursos-ponta-a-ponta' },
    { numero: '3', titulo: 'Edição cirúrgica e versões', tempo: '5 min', detalhe: 'Corrigir só 1 plano ou texto', href: '#edicao-cirurgica' },
    { numero: '4', titulo: 'Omni Extend e Scene Builder', tempo: '8 min', detalhe: 'Vídeos longos em Plus/Pro/Ultra', href: '#scene-builder-extend' },
    { numero: '5', titulo: 'Créditos, pico e câmera', tempo: '4 min', detalhe: 'Como não desperdiçar cota', href: '#creditos-e-limites' },
    { numero: '6', titulo: 'Copiar prompt pronto (60s)', tempo: '2 min', detalhe: 'Template para Deep Thinking', href: '#prompt-flow-agent' }
  ]"
/>

## 1. Como funciona o novo Google Flow Agent para vídeos longos (até 60s) {#flow-agent-60s}

Em vez de gerar clipe por clipe manualmente e depois tentar juntar tudo, o **Flow Agent** atua como um diretor de produção completo dentro de um único fio de conversa no navegador desktop:

1. Abra seu projeto em `labs.google/flow` (ou `flow.google`).
2. Na caixa de prompt, **ative o botão Agent** (e clique em **Expand** se quiser trabalhar com o painel completo).
3. Escolha o modo adequado ao tamanho do trabalho:

| Modo do Flow Agent | Quando usar na prática |
| :--- | :--- |
| **`Standard` (Padrão)** | Brainstorming rápido, geração em lote de variações, renomear/organizar arquivos em Coleções e ajustes diretos em um único ativo. |
| **`Deep Thinking` (Pensamento Profundo)** | **Vídeos longos multi-cenas (até 60 segundos)**, planejamento de roteiro com continuidade narrativa, sincronização de voz/música com cortes e explicadores com gráficos/marca. |

> **Disponibilidade oficial:** o acesso antecipado do Flow Agent redesenhado para vídeos completos de até 60 segundos foi lançado primeiro para assinantes elegíveis do **Google AI Ultra** no desktop, com liberação gradual planejada para outros planos. Se sua conta ainda estiver no Gratuito, Plus ou Pro, combine o Agent disponível com **Scene Builder + Omni Extend** (Seção 4) para construir sequências longas.

## 2. Tudo o que o Flow Agent faz em um único chat {#recursos-ponta-a-ponta}

Na documentação oficial do Google Labs, o Flow Agent coordena múltiplos modelos do Google automaticamente nos bastidores:

- **Planejamento e Storyboard (*Shot List* + *Mood Board*):** você descreve o objetivo em português simples e o Agent estrutura a lista de planos, enquadramentos, transições e referências visuais antes de renderizar.
- **Visuais cinematográficos + Consistência (*Ingredients*):** orquestra gerações no **Veo / Gemini Omni** e imagens de referência preservando personagens, objetos e estilo entre planos.
- **Motion Graphics e Identidade de Marca:** recurso muito forte para criadores e empresas — o Agent consegue **animar logotipos enviados sem deformar**, criar **cartelas com texto cinético**, **gráficos**, **diagramas** e **mockups de produto** para vídeos explicativos.
- **Narração e Trilha Sincronizadas (*Voiceover* + Lyria):** escreve e gera a **locução multi-cenas**, alinha os cortes do vídeo ao ritmo da fala e cria uma **trilha sonora de fundo com o Lyria** sincronizada às viradas de cena.
- **Exportação multi-formato:** exporta o vídeo pronto em **16:9** (YouTube horizontal), **9:16** (Shorts/Reels) ou **1:1** (feeds quadrados).

## 3. Edição cirúrgica (*Targeted Editing*), versões e Coleções {#edicao-cirurgica}

O maior desperdício de tempo (e créditos) em IA de vídeo é regerar um filme inteiro só porque uma legenda, um plano ou o ritmo da voz ficou estranho. O Flow Agent resolve isso em três recursos oficiais:

1. **Edição localizada (*Targeted Editing*):** com o **Agent ativado**, **arraste o vídeo ou ativo** para dentro da caixa de prompt e escreva exatamente o que mudar — por exemplo:
   - *"Troque apenas o texto da cartela inicial para '3 Passos Práticos' mantendo a mesma animação."*
   - *"Substitua somente o plano 3 por um plano detalhe das mãos no teclado, mantendo a iluminação quente."*
   - *"Ajuste o tempo da narração no final para dar 1 segundo de respiro antes do logotipo."*
2. **Histórico de versões automático (*Version History*):** cada alteração feita pelo Agent fica salva no histórico do próprio ativo, permitindo comparar versões e voltar atrás sem perder o trabalho anterior.
3. **Organização por comando de texto (*Collections*):** tudo o que o Agent cria é salvo automaticamente no projeto aberto. Peça no próprio chat para **renomear clipes em lote**, **excluir testes descartados** ou **agrupar as cenas aprovadas em uma nova Coleção (*Collection*)**.

## 4. Vídeos longos no Plus, Pro e Ultra: Omni Extend + Scene Builder {#scene-builder-extend}

Mesmo fora do acesso antecipado de 60s do Ultra, você produz sequências longas e contínuas combinando duas ferramentas oficiais do Flow Web:

### Omni Extend (continuar a ação sem corte seco)
Disponível para assinantes **Google AI Plus, Pro e Ultra** no Flow Web (com **Omni Flash 1.2**):
1. Selecione o clipe que terminou cedo demais no seu projeto.
2. Clique em **Extend** na parte inferior do player.
3. Escolha a duração adicional e descreva como a ação continua.
4. **Dica oficial de continuidade:** anexe **até 3 imagens de referência (*Ingredients*)** na extensão para travar rosto, roupa e cenário.
5. Clique em **Generate**.

### Scene Builder (linha do tempo e montagem no navegador desktop)
O **Scene Builder** (*Scenebuilder*) funciona como o storyboard e editor de linha do tempo integrado do Google Flow:
- **Sequenciar e aparar (*Trim*):** organize a ordem dos clipes, apare sobras arrastando as alças, pré-visualize a sequência contínua e baixe o vídeo consolidado.
- ***Jump To*:** transporte o mesmo personagem ou produto para um novo cenário mantendo aparência e estilo coerentes.
- **Primeiro e último frame (*Frames to Video*):** informe a imagem de início e a imagem de chegada (criadas no [Whisk](/04-google-flow-e-video/whisk-consistencia-visual-e-personagens) ou [Nano Banana 3](/05-imagem-voz-e-musica/playbook-capas-e-imagens-nano-banana)) para controlar exatamente o trajeto da câmera.
- ***Ingredients to Video*:** combine referências fixas (sujeito + objeto + ambiente) antes de animar cada plano.

## Mapa visual: fluxo oficial de 60 segundos sem queimar créditos {#fluxo-visual}

<DiagramaAmpliavel
  titulo="Fluxo oficial no Google Flow Agent para vídeos longos (até 60s)"
  resumo="Use o chat do Agent (0 créditos) para aprovar o plano inteiro antes de renderizar mídia e corrija apenas cenas pontuais."
>

```mermaid
flowchart TD
  A["1. Planejar no Flow Agent — Deep Thinking (0 créditos)<br/>Shot list, roteiro narrado, mood board e referências"] --> B["2. Travar Ingredients & Marca<br/>Personagem (Whisk/Nano Banana), cenário e logotipo"]
  B --> C["3. Gerar sequência multi-cenas (até 60s)<br/>Veo / Omni + Motion Graphics + Narração + Trilha Lyria"]
  C --> D["4. Edição Cirúrgica + Histórico de Versões<br/>Arraste o ativo ao Agent e corrija só 1 plano, texto ou tempo"]
  D --> E["5. Ajustes finos no Scene Builder / Omni Extend<br/>Trim, Jump To e organização em Collections"]
  E --> F["6. Exportar (16:9, 9:16 ou 1:1) + revisar Selo IA / SynthID"]
```

<template #texto>
<ul>
  <li><strong>Etapa 1 (Planejamento — 0 créditos):</strong> ative o Flow Agent em modo Deep Thinking para aprovar lista de planos, narração e estilo antes de gerar mídia.</li>
  <li><strong>Etapa 2 (Ingredients e Marca):</strong> anexe imagens consistentes de sujeito, ambiente e logotipo para evitar mudanças visuais.</li>
  <li><strong>Etapa 3 (Geração multi-cenas):</strong> gere cenas (Veo/Omni), motion graphics, narração e trilha sonora no Lyria sincronizada aos cortes.</li>
  <li><strong>Etapa 4 (Edição Cirúrgica):</strong> arraste o clipe ao Agent para ajustar apenas o trecho necessário, preservando o histórico de versões.</li>
  <li><strong>Etapa 5 (Scene Builder / Omni Extend):</strong> apare clipes, estenda ações (com até 3 referências) e agrupe takes aprovados em Collections.</li>
  <li><strong>Etapa 6 (Exportação):</strong> exporte em 16:9, 9:16 ou 1:1 e confira as políticas de transparência (SynthID e selo sintético no YouTube).</li>
</ul>
</template>
</DiagramaAmpliavel>

## 5. Créditos, limite diário do Agent, horário de pico e câmera {#creditos-e-limites}

Conhecer a regra oficial de cobrança do Google Flow evita surpresas:

- **Interações no chat do Flow Agent = 0 créditos:** conversar, planejar *shot lists*, revisar roteiros e organizar Coleções não desconta créditos do Flow. Em vez disso, cada plano Google AI possui um **limite diário de interações com o Agent** (com cotas maiores no Ultra).
- **Geração de mídia = consome créditos do Flow:** sempre que o Agent gera imagens, clipes ou renderiza cenas, o custo em créditos do projeto é descontado normalmente.
- **Atenção ao horário de pico no plano Gratuito (R$ 0):** contas gratuitas recebem **50 créditos por dia**, mas em horários de pico global (**~14h às 17h UTC, cerca de 11h às 14h no horário de Brasília**) a geração de vídeo pode ser restringida para não-assinantes — enquanto a geração de imagens e o planejamento no Flow Agent costumam continuar liberados.
- **Valide antes de escalar:** aprove o *shot list* e os *Ingredients* primeiro, use `Standard` para testes pontuais e deixe **1080p/4K** apenas para o corte aprovado.

### Vocabulário de câmera que o Veo executa com precisão

Use **1 movimento objetivo por plano** em vez de adjetivos genéricos:

| Efeito desejado | Como pedir no prompt (ou ao Flow Agent) |
| :--- | :--- |
| Aproximação suave para destaque emocional | `slow push-in toward subject` / `aproximação lenta em direção ao rosto` |
| Revelar o ambiente ao redor | `slow pull-back revealing the room` / `afastamento lento revelando o ambiente` |
| Acompanhar deslocamento contínuo | `steady tracking shot moving alongside` / `câmera acompanhando lateralmente em movimento suave` |
| Estabilidade para texto, gráfico ou produto | `locked-off tripod shot, shallow depth of field` / `câmera fixa em tripé, fundo suavemente desfocado` |

## 6. Prompt pronto para copiar no Flow Agent (`Deep Thinking` — até 60s) {#prompt-flow-agent}

Cole este comando no **Flow Agent** (modo **Deep Thinking**) para planejar antes de gastar créditos:

```text
Atue como diretor de vídeo no Google Flow para um vídeo multi-cenas de [DURAÇÃO: 30 A 60 SEGUNDOS] no formato [16:9 / 9:16 / 1:1].

Objetivo do vídeo: [DESCREVA O TEMA E A MENSAGEM CENTRAL EM 2 FRASES].
Público e tom: [EX.: INICIANTES NO BRASIL, TOM CLARO, DIRETO E ACOLHEDOR].
Ativos anexados (Ingredients): [DESCREVA PERSONAGEM, PRODUTO OU LOGOTIPO ANEXADO].

IMPORTANTE — Fase 1 (NÃO gere vídeo ainda):
1. Monte o plano de cenas (shot list) dividido em blocos de 4s a 8s, indicando enquadramento, 1 movimento de câmera simples por plano e onde entrarão cartelas de texto ou motion graphics.
2. Escreva a narração em português do Brasil sincronizada ao tempo de cada corte.
3. Sugira o estilo da trilha instrumental (Lyria) para acompanhar o ritmo sem competir com a voz.

Aguarde minha aprovação do roteiro e da lista de planos antes de gerar a mídia.
```

> **Dica de ouro:** pedir *"Fase 1: NÃO gere vídeo ainda"* usa apenas o chat do Flow Agent (**0 créditos**) até você aprovar o roteiro e os planos! Depois de aprovado, basta responder: *"Aprovado. Gere agora a sequência mantendo consistência nos Ingredients e agrupe os clipes finais na coleção 'Corte Final'."*

## Vídeo de referência selecionado

<RecomendacaoVideo id="Qg0VG_qqxww" />
