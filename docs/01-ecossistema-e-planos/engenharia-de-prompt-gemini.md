---
title: Engenharia de Prompt Prática para Gemini
description: "Como estruturar pedidos no Gemini, Gems e Google AI Studio aproveitando janela de contexto longa, multimodalidade e exemplos reais."
ultima_revisao: 2026-12-10
tags: [prompt, gemini, system-instructions, multimodal, contexto-longo, roteiro]
---

# Engenharia de Prompt Prática para Gemini

Escrever bons prompts no **Gemini** não exige fórmulas mágicas nem jargões em inglês. O segredo é combinar **instruções claras**, **exemplos concretos do seu jeito de falar** e a **força multimodal nativa** dos modelos do Google.

## Os 4 blocos de um pedido que funciona de primeira

1. **Papel e objetivo concreto:** diga o que quer produzir e para quem (*"Escreva um roteiro falado de 90 segundos explicando como usar o NotebookLM para professores do ensino médio"*).
2. **Contexto real (use a janela longa do Gemini):** anexe o PDF, cole a transcrição de um vídeo, envie um print da tela ou um áudio — o Gemini lê texto, imagem, áudio e vídeo juntos.
3. **Restrições e formato de saída:** defina tamanho, estrutura (ex.: tabela de 2 colunas `Fala | O que aparece na tela`) e o que **evitar** (*"sem introduções genéricas como 'no mundo atual'"*).
4. **1 ou 2 exemplos do seu estilo:** mostrar um parágrafo real seu vale mais do que dez adjetivos como *"seja criativo e envolvente"*.

## Diferenças importantes no ecossistema Google

- **Use `System Instructions` (no AI Studio) ou um `Gem` (no app Gemini):** tudo que se repete todo dia (seu público, tom de voz, formato de saída) sai do prompt diário e fica salvo de forma fixa.
- **Trabalhe em etapas no Canvas:** em vez de pedir um vídeo inteiro em 1 clique, peça primeiro **3 ângulos de abertura**, escolha o melhor e depois desenvolva o corpo direto no **Canvas**.
- **Para fatos e números, troque o prompt livre por fonte fechada:** carregue os documentos no [NotebookLM](/03-notebooklm/playbook-pesquisa-com-fontes) ou acione o **Deep Research** no Gemini.
- **Para vídeo (Google Flow / Veo) e imagem (Nano Banana 3):** descreva **sujeito, ação, cenário, iluminação, lente/câmera e som ambiente** — evite palavras abstratas como *"épico"* ou *"incrível"*.

## Exemplo pronto para testar no Gemini agora

```text
Atue como editor de roteiros para vídeos curtos educativos em português do Brasil.

Objetivo: transformar as anotações abaixo em 1 roteiro falado de ~110 palavras (45 a 50 segundos).
Público: iniciantes que nunca usaram o Google Flow.

Regras:
- Comece com uma pergunta concreta ou demonstração visual nos primeiros 3 segundos.
- Use frases curtas, fáceis de ler em voz alta.
- Não use clichês ("no mundo de hoje", "descubra o segredo", "revolucionário").
- Entregue em tabela com 2 colunas: FALA | CENA / TELA.

Anotações:
[COLE SUAS ANOTAÇÕES OU ANEXE UM ARQUIVO AQUI]
```

## Próximo passo

- Transforme esse padrão em um assistente permanente no guia [Playbook: Gems e tom de voz](/02-gemini-e-workspace/playbook-gems-e-tom-de-voz) ou copie modelos prontos em [Prompts e Gems prontos](/09-biblioteca/prompts-e-gems-prontos).

## Vídeos de referência selecionados

<RecomendacaoVideo id="LPZh9BOjkQs" />
<RecomendacaoVideo id="9IBNaIUJzdQ" />
