---
title: Mapa Real de Modelos, Capacidades, Limites e Custos
description: O que a IA realmente consegue fazer hoje, o que ela NÃO faz bem, quais modelos escolher, onde acessar oficialmente e quanto custa na prática.
nivel: todos
ultima_revisao: 2026-11-28
tags: [modelos, custos, capacidades, limites, hardware, apis]
---

# Mapa Real de Modelos, Capacidades, Limites e Custos

Antes de assinar ferramentas ou acreditar em demonstrações editadas nas redes sociais, você precisa saber **o que a IA realmente faz bem**, **onde ela falha**, **onde encontrar cada modelo oficialmente** e **quanto tudo custa de verdade**.

::: tip Quer um comparativo aprofundado de cada provedor de LLM?
Veja a seção dedicada [**14. Provedores de IA e Modelos de Linguagem**](/14-provedores-e-modelos-de-ia/) com detalhes de **OpenAI (GPT-6), Anthropic (Claude 5), Google (Gemini 4), Qwen, DeepSeek, Llama, Gemma, Mistral, OpenRouter** e a matriz de qual modelo escolher para cada tarefa.
:::

---

## 1. O que a IA faz bem hoje e onde ela ainda falha

| Tarefa | O que a IA faz bem hoje | O que a IA não faz bem sozinha |
| :--- | :--- | :--- |
| **Texto e Roteiro** | Estruturar ideias, resumir fontes longas, adaptar um vídeo longo em outros formatos, revisar ritmo e propor aberturas. | Ter vivência real, originalidade editorial sem direção humana, ou garantir precisão factual sem verificação. |
| **Imagem e Design** | Conceitos visuais, cenários, variações de iluminação, remoção de fundo, ajustes pontuais (*inpainting*) e estilos consistentes com referência. | Controle preciso de tipografia complexa ou fidelidade absoluta de produtos reais sem edição manual posterior. |
| **Vídeo** | Clipes curtos (3–8s) de B-roll, animações estilizadas a partir de imagem (*image-to-video*), legendas e cortes de silêncio. | Cenas longas (30s+) com física complexa, continuidade perfeita de múltiplos personagens e direção de atuação sutil sem dezenas de tentativas pagas. |
| **Áudio e Voz** | Limpeza de ruído/eco, transcrição precisa (Whisper), narração natural em frases bem pontuadas e trilhas de fundo. | Emoção genuína em momentos dramáticos ou improviso natural de conversa humana. |
| **Automação** | Coletar fontes, transcrever, gerar rascunhos em lote e organizar pautas automaticamente. | Substituir o julgamento editorial: publicar sem revisão humana destrói alcance e reputação. |

---

## 2. Árvore de Decisão: Qual caminho escolher?

Escolha abaixo a situação mais parecida com o seu orçamento e equipamento hoje (você não precisa instalar nada local para começar):

<ArvoreDecisao
  pergunta="Qual é a sua situação hoje de orçamento e equipamento?"
  subtitulo="Toque em uma das três situações abaixo para ver a recomendação e o próximo passo em tamanho normal de leitura."
  :opcoes="[
    {
      id: 'nuvem-gratis',
      badge: 'R$ 0 · Nuvem gratuita',
      badgeTipo: 'nuvem',
      titulo: '1. Começar gratuitamente na nuvem',
      resumoCurto: 'Sem gastar nada e sem precisar de placa de vídeo ou instalação de modelos.',
      recomendacao: 'Use contas gratuitas no navegador para texto e pesquisa, sua própria voz para gravar e editores comuns gratuitos no celular ou PC.',
      passos: [
        'Texto e pesquisa na nuvem: Google AI Studio / Gemini, Claude ou ChatGPT (contas gratuitas).',
        'Capa no navegador: Photopea (sem conta obrigatória) ou Canva Free.',
        'Edição e legendas: DaVinci Resolve ou Kdenlive no PC; VN Video Editor ou Edits no celular; legendas no YouTube Studio.',
        'Valide se as pessoas clicam e assistem antes de assinar qualquer ferramenta paga.'
      ],
      proximoPassoLabel: 'Escolher ferramentas grátis na nuvem',
      proximoPassoHref: '/07-ferramentas/catalogo-gratuito-e-freemium'
    },
    {
      id: 'servico-pago',
      badge: 'R$ 100 a R$ 150/mês · Nuvem paga',
      badgeTipo: 'pago',
      titulo: '2. Investir em um serviço pago na nuvem',
      resumoCurto: 'Para quem já publica toda semana e bate nos limites das cotas gratuitas.',
      recomendacao: 'Assine apenas 1 serviço principal de chat (~US$ 20/mês) e use API cobrada por uso para tarefas pontuais ou automações, em vez de pagar 4 ou 5 assinaturas ao mesmo tempo.',
      passos: [
        'Escolha 1 chat principal conforme sua tarefa (Claude para roteiro natural, Gemini para vídeos/PDFs longos ou ChatGPT para uso geral).',
        'Para automações no n8n ou uso sob demanda, carregue US$ 5–10 em créditos de API (OpenRouter, Gemini API ou OpenAI).',
        'Compare antes o valor mensal estimado em reais no simulador.'
      ],
      proximoPassoLabel: 'Abrir simulador de custos de API',
      proximoPassoHref: '/14-provedores-e-modelos-de-ia/agregadores-apis-e-chat-vs-api#simulador-de-custo'
    },
    {
      id: 'ia-local-pc',
      badge: 'IA local · Exige PC compatível',
      badgeTipo: 'local',
      titulo: '3. Usar um computador compatível para IA local',
      resumoCurto: 'Opcional: para quem busca privacidade offline ou já tem PC com boa RAM/GPU (placa de vídeo).',
      recomendacao: 'Instale apenas o programa da tarefa que quer rodar offline no seu computador — sem precisar pagar por token nem enviar arquivos para servidores externos.',
      passos: [
        'Texto offline: Ollama + Open WebUI (8 GB VRAM ou 16 GB RAM).',
        'Transcrição e legendas offline: Faster-Whisper + FFmpeg (roda até só na CPU).',
        'Imagens locais com controle fino: ComfyUI + Flux/SDXL (exige GPU NVIDIA com 8–12 GB+ de VRAM).',
        'Confira antes o que roda no seu computador no simulador de equipamento.'
      ],
      proximoPassoLabel: 'Abrir área IA local no computador',
      proximoPassoHref: '/ia-local/'
    }
  ]"
>

<DiagramaAmpliavel
  titulo="Desenho completo: orçamento e equipamento (visão complementar)"
  resumo="Visão gráfica dos três caminhos acima. Você pode ampliar ou ler a versão em texto abaixo."
>

```mermaid
flowchart TD
    A["Qual é o seu cenário hoje?"] --> B["R$ 0 — Começando na nuvem"]
    A --> C["R$ 100 a R$ 150/mês — Nuvem regular"]
    A --> D["Tenho PC com GPU (12 GB+ VRAM) — IA local"]

    B --> B1["Nuvem: cotas grátis (Gemini AI Studio / ChatGPT / Claude)"]
    B --> B2["Editores comuns: sua voz + YouTube Studio + DaVinci / VN + Photopea"]
    B --> B3["Valide retenção e cliques antes de assinar ferramentas"]

    C --> C1["Nuvem: escolha 1 assinatura principal (Claude, ChatGPT ou Gemini)"]
    C --> C2["Nuvem (API): pague por uso em vez de manter 5 assinaturas"]

    D --> D1["Local: texto no Ollama (Qwen / Llama / Gemma)"]
    D --> D2["Local: imagem e vídeo no ComfyUI (Flux / LTX / Wan)"]
    D --> D3["Local: áudio offline com Faster-Whisper + Kokoro / F5-TTS"]
```

<template #texto>

- **Se você quer gastar R$ 0 (começando na nuvem):** use as cotas gratuitas no navegador (Google AI Studio, ChatGPT ou Claude), grave com sua voz, use legendas online no YouTube Studio e edite em programas gratuitos comuns (DaVinci Resolve, VN ou Photopea). Valide primeiro se o público assiste e clica antes de pagar planos.
- **Se você pode investir R$ 100 a R$ 150/mês (nuvem regular):** assine apenas 1 serviço principal de chat e use APIs cobradas sob demanda quando precisar de volume pontual, evitando pagar 4 ou 5 assinaturas simultâneas.
- **Se você já tem PC com placa de vídeo (12 GB+ de VRAM) e quer IA local:** rode texto offline com Ollama, imagem e vídeo com ComfyUI e transcrição/voz com Faster-Whisper e Kokoro/F5-TTS (veja a área [IA local no computador](/ia-local/)).

</template>
</DiagramaAmpliavel>

</ArvoreDecisao>

---

## 3. Mapa de Modelos por Modalidade (Onde Encontrar e Quanto Custa)

> **Nota sobre valores:** preços de IA variam conforme dólar e mudanças de planos. Os valores abaixo representam **faixas realistas de mercado** para planejamento — sempre confira a página oficial antes de assinar.

### A. Modelos de Texto, Pesquisa e Raciocínio (LLMs)

| Família de Modelos | Onde encontrar (oficial) | Ponto forte para criadores | Custo realista |
| :--- | :--- | :--- | :--- |
| **Google Gemini** | [aistudio.google.com](https://aistudio.google.com) / [gemini.google.com](https://gemini.google.com) | Janela de contexto gigante (analisa vídeos longos, áudios e PDFs inteiros) e camada gratuita generosa no AI Studio. | Grátis (cota diária) · Assinatura ~US$ 20/mês · API por token |
| **Claude (Anthropic)** | [claude.ai](https://claude.ai) / [console.anthropic.com](https://console.anthropic.com) | Escrita mais natural, ótima aderência ao seu Manual de Tom de Voz e síntese editorial. | Grátis (limitado) · Assinatura ~US$ 20/mês · API por token |
| **ChatGPT / GPT (OpenAI)** | [chatgpt.com](https://chatgpt.com) / [platform.openai.com](https://platform.openai.com) | Versátil, busca web integrada, geração de imagem nativa e edição interativa. | Grátis (limitado) · Assinatura ~US$ 20/mês · API por token |
| **Modelos Abertos (Qwen, Llama, Gemma, DeepSeek)** | [ollama.com](https://ollama.com) / [huggingface.co](https://huggingface.co) / [openrouter.ai](https://openrouter.ai) | Custo zero rodando localmente (ou centavos via API em agregadores como OpenRouter). | R$ 0 local (exige RAM/GPU) · API muito barata |

### B. Modelos de Imagem

| Família / Ferramenta | Onde roda e onde encontrar | Ponto forte | Custo realista |
| :--- | :--- | :--- | :--- |
| **Ideogram** | `Nuvem` — [ideogram.ai](https://ideogram.ai) | Melhor controle para gerar texto legível dentro de capas e pôsteres no navegador. | Conta gratuita com créditos limitados · Planos pagos (~US$ 8–20/mês) |
| **ChatGPT / Gemini (imagem)** | `Nuvem` — [chatgpt.com](https://chatgpt.com) / [gemini.google.com](https://gemini.google.com) | Gera ilustrações e cenários direto na mesma conversa onde você faz o roteiro. | Conta gratuita limitada · Planos pagos (~US$ 20/mês) |
| **Midjourney** | `Nuvem` — [midjourney.com](https://www.midjourney.com) | Direção de arte muito consistente e estética refinada logo nas primeiras gerações. | Apenas pago (~US$ 10–30/mês) |
| **Flux (Black Forest Labs)** | `Nuvem` ([bfl.ai](https://bfl.ai) / fal.ai) ou `Local` ([ComfyUI](/03-imagem-e-design/playbook-comfyui-flux-local)) | Alta fidelidade fotográfica; versão aberta pode rodar no computador com LoRAs. | API na nuvem ~US$ 0,02–0,06/imagem · R$ 0 em mensalidade no PC (exige GPU 12 GB+ VRAM) |

### C. Modelos de Vídeo

| Família / Ferramenta | Onde roda e onde encontrar | Ponto forte | Custo realista |
| :--- | :--- | :--- | :--- |
| **Veo (Google) / Runway / Kling / Luma** | `Nuvem` — sites oficiais de cada serviço | Alta qualidade visual para clipes curtos de apoio (*image-to-video*) direto pelo navegador. | **Atenção:** créditos acabam rápido (~US$ 15–95/mês). Cada clipe aproveitável costuma exigir 2 a 4 tentativas. |
| **Modelos Abertos (LTX, Wan, Hunyuan)** | `Local` ([ComfyUI](/ia-local/)) ou **GPU alugada na nuvem** *(opção avançada)* | Sem mensalidade fixa; controle fino de parâmetros para testar em máquina própria ou alugada por hora. | Sem tarifa por clipe no PC (GPU 12–24 GB VRAM) · GPU alugada ~US$ 0,40–1,00/hora |

### D. Áudio, Voz e Transcrição

| Família / Ferramenta | Onde roda e onde encontrar | Ponto forte | Custo realista |
| :--- | :--- | :--- | :--- |
| **YouTube Studio / Google AI Studio / Edits** | `Nuvem` — navegador ou app no celular | Legendas e transcrições rápidas sem instalar nada (lembre-se: o áudio vai para o servidor do serviço). | Conta gratuita com limites · API paga para maior privacidade/volume |
| **ElevenLabs** | `Nuvem` — [elevenlabs.io](https://elevenlabs.io) | Referência em naturalidade de voz e dublagem em português. | Conta gratuita sem uso comercial · Planos pagos a partir de ~US$ 5–22+/mês |
| **Whisper / Faster-Whisper** | `Local` — [ver guia no computador](/04-video-e-animacao/playbook-whisper-legendas-e-cortes) | Transcrição e legendas `.srt` precisas em PT-BR sem enviar seu áudio para fora. | Sem assinatura (roda até em CPU comum; exige instalação) |
| **Kokoro / F5-TTS** | `Local` — [ver guia no computador](/05-audio-e-voz/playbook-tts-local-gratis) | Narração sintética aberta rodando na sua máquina. | Sem assinatura (exige configuração local) |

---

## 4. Quanto custa manter uma operação real de criação?

A armadilha mais comum de iniciantes é assinar 4 ou 5 serviços ao mesmo tempo e gastar **R$ 500+/mês** sem ainda ter audiência nem receita.

| Perfil | Estratégia recomendada | Custo mensal realista |
| :--- | :--- | :--- |
| **Iniciante na nuvem (Validação)** | Cotas gratuitas no navegador (Gemini AI Studio / ChatGPT Free) + sua voz + legendas do YouTube Studio + DaVinci Resolve ou VN + Photopea/Canva Free | **R$ 0** |
| **Criador Regular (Nuvem)** | 1 única assinatura de chat (~US$ 20) + editores gratuitos + créditos pontuais de API só quando precisar | **~R$ 110 a R$ 150/mês** |
| **Criador com IA Local** | Computador com placa de vídeo dedicada (NVIDIA 12–24 GB VRAM) rodando Ollama + ComfyUI + Whisper ([ver área IA local](/ia-local/)) | **R$ 0 em assinaturas** (exige hardware próprio + energia elétrica) |

::: tip Regra prática de API vs. Assinatura (e onde modelos abertos rodam)
Se você usa uma ferramenta só algumas vezes por mês, **não assine um plano mensal caro**. Use serviços sob demanda via **API** (interface de programação cobrada por uso) ou agregadores como **OpenRouter**, **fal.ai** ou **Replicate** — lembrando que, mesmo quando você escolhe um modelo aberto (como Qwen ou DeepSeek) dentro do OpenRouter, **o processamento continua acontecendo na nuvem**, e não no seu computador.
:::

---

## 5. Aulas de fundamentos recomendadas (Curadoria de Vídeos)

Estas aulas conceituais continuam elegíveis independentemente do ano de publicação, com revisão dos conceitos e contexto histórico registrados no catálogo:

<RecomendacaoVideo id="LPZh9BOjkQs" />

<RecomendacaoVideo id="wjZofJX0v4M" />
