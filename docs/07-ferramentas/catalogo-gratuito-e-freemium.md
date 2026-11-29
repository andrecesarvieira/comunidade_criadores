---
title: Escolher Ferramentas — Serviços na Nuvem e Alternativas Locais
description: "Comparativo organizado por tarefa para escolher serviços de IA no navegador ou celular, com transparência sobre conta, limites, custos e alternativas para rodar no computador."
nivel: todos
ultima_revisao: 2026-11-29
tags: [ferramentas, catalogo, nuvem, gratuito, open-source, comparativo, transcricao]
---

# Escolher Ferramentas por Tarefa

Este catálogo lista opções **sem links de afiliado**, começando pelos **serviços na nuvem** que você abre no navegador ou no celular sem instalar modelos. Quando existe uma alternativa para rodar no seu próprio computador, ela aparece separada logo abaixo na mesma tarefa.

- **Nuvem:** o modelo roda nos servidores do provedor. Basta criar conta (ou usar chave de API) pelo navegador ou aplicativo.
- **Local:** o modelo roda no seu computador, sem enviar seus arquivos para fora, mas exige instalação e equipamento compatível.
- **Usa os dois:** combina um programa no computador/celular com envio de dados para uma IA na nuvem.

::: tip Procurando especificamente programas para rodar offline no seu PC?
Acesse a área dedicada [**IA local no computador**](/ia-local/) para verificar requisitos de placa de vídeo (GPU), memória (VRAM) e guias de instalação.
:::

---

## 1. Escrever, pesquisar e planejar roteiros

Comece por um chat no navegador ou celular. Só faz sentido configurar **API** (chave de acesso para automações cobrada por uso) quando você quiser conectar fluxos automáticos no n8n ou scripts.

| Ferramenta | Onde roda | Conta e custo | Ponto forte | Limite ou cuidado real |
| :--- | :--- | :--- | :--- | :--- |
| **Google Gemini / AI Studio** | `Nuvem` | Conta Google gratuita com limite diário · Plano pago (~US$ 20/mês) ou API cobrada por uso | Lê textos longos, PDFs, áudios e vídeos inteiros | No plano gratuito do AI Studio, seus envios podem ser usados para melhorar o serviço — não envie dados sigilosos |
| **Claude (Anthropic)** | `Nuvem` | Conta gratuita com limite de mensagens · Plano pago (~US$ 20/mês) ou API por uso | Escrita natural em português e boa fidelidade ao seu estilo | A cota gratuita acaba rápido em conversas longas |
| **ChatGPT (OpenAI)** | `Nuvem` | Conta gratuita com limite nos modelos avançados · Plano pago (~US$ 20/mês) ou API por uso | Versátil: reúne escrita, busca na web, voz e geração de imagem | Exige revisar fatos e remover frases genéricas |
| **Perplexity** | `Nuvem` | Conta gratuita com buscas diárias · Plano Pro pago | Pesquisa rápida com links para as fontes usadas | Sempre abra a fonte original antes de citar números ou regras |
| **OpenRouter** *(aprofundamento via API)* | `Nuvem` | Conta + recarga de créditos pré-pagos (alguns modelos têm cota gratuita limitada) | Permite testar dezenas de modelos (inclusive modelos abertos hospedados na nuvem) com uma única chave de API | Exige entender cobrança por token e configurar limite de gasto |
| **Ollama + Open WebUI** | `Local` | Sem conta e sem mensalidade (programa aberto) | Roda modelos abertos no seu PC com privacidade total | Exige instalar o programa e ter RAM ou placa de vídeo compatível ([ver guia](/00-fundamentos/playbook-ollama-ia-local)) |

---

## 2. Gerar imagens, capas e thumbnails

Para começar rápido, crie a imagem em um serviço na nuvem e monte os textos finais em um editor no navegador (como Photopea ou Canva).

| Ferramenta | Onde roda | Conta e custo | Ponto forte | Limite ou cuidado real |
| :--- | :--- | :--- | :--- | :--- |
| **Photopea** | `Nuvem` (navegador) | Sem conta obrigatória · Gratuito com anúncios (plano pago remove anúncios) | Editor completo estilo Photoshop direto no navegador para montar thumbnails | Não é gerador de IA principal; serve para finalizar capas com nitidez ([ver guia](/03-imagem-e-design/playbook-thumbnail-photopea)) |
| **Canva** | `Nuvem` (navegador/app) | Conta gratuita · Recursos avançados de IA e redimensionamento ficam no plano Pro | Rápido para carrosséis, capas e modelos prontos no celular ou PC | Confira se o elemento usado tem selo Pro antes de fechar o design |
| **Ideogram** | `Nuvem` | Conta gratuita com créditos semanais limitados · Planos pagos (~US$ 8–20/mês) | Gera texto legível dentro de imagens e pôsteres melhor que a maioria | Imagens no plano gratuito costumam ficar públicas na galeria do serviço |
| **ChatGPT / Gemini (geração de imagem)** | `Nuvem` | Conta gratuita com limite diário · Mais gerações em planos pagos | Prático para criar ilustrações e cenários dentro da mesma conversa do roteiro | Menos controle fino de composição e consistência de rosto entre várias cenas |
| **Figma** | `Nuvem` (navegador/app) | Conta gratuita (plano Starter com limite de arquivos em equipe) | Excelente controle de tipografia e reaproveitamento de layouts em série | Leva cerca de 30 minutos para aprender os atalhos básicos |
| **ComfyUI + Flux / SDXL** | `Local` | Sem mensalidade (programa aberto) | Controle fino de consistência, estilos e ampliação sem pagar créditos por imagem | Curva técnica maior e exige placa de vídeo NVIDIA 8–12 GB+ VRAM ([ver guia](/03-imagem-e-design/playbook-comfyui-flux-local)) |

---

## 3. Transcrever áudio e gerar legendas

Nesta tarefa, a principal diferença entre nuvem e local é **para onde o seu áudio vai**: serviços online enviam o arquivo para servidores externos, enquanto a ferramenta local processa tudo dentro do seu computador.

| Ferramenta | Onde roda | Conta e custo | O que acontece com o arquivo | Limite ou cuidado real |
| :--- | :--- | :--- | :--- | :--- |
| **YouTube Studio (Legendas automáticas)** | `Nuvem` | Gratuito com conta do YouTube | O vídeo fica nos servidores do YouTube e gera legendas automáticas editáveis | Sempre revise pontuação e nomes próprios antes de publicar |
| **Google AI Studio (Gemini)** | `Nuvem` | Conta Google gratuita (cota diária) ou API paga | Você envia o áudio/vídeo ao servidor do Google para transcrever com horários | Não envie entrevistas confidenciais no plano gratuito; use a API paga ou opção local |
| **Edits (Meta) / CapCut Free** | `Nuvem` *(app no celular/PC)* | Conta gratuita no app · CapCut moveu parte das legendas e exportações para o plano Pro | O áudio é enviado aos servidores do aplicativo para gerar legendas sincronizadas | Confira se há recursos marcados como Pro antes de editar um vídeo longo no CapCut |
| **TurboScribe / Riverside (web)** | `Nuvem` | Plano gratuito com limite diário/mensal de arquivos · Planos pagos para maior volume | Arquivo enviado pelo navegador para transcrição em servidor externo | Verifique o limite de duração e a política de retenção de arquivos do plano gratuito |
| **Whisper / Faster-Whisper** | `Local` | Sem conta e sem mensalidade (programa aberto) | **O áudio não sai do seu computador** — processamento 100% offline | Exige instalação inicial via terminal; roda até sem placa de vídeo, mas mais devagar ([ver guia](/04-video-e-animacao/playbook-whisper-legendas-e-cortes)) |

---

## 4. Editar vídeo e limpar áudio

Usar um editor instalado no computador ou no celular **não significa usar IA local**: são editores comuns que funcionam com qualquer vídeo, mesmo que acelerem a exportação usando a placa de vídeo do aparelho.

| Ferramenta | Onde roda | Conta e custo | Ponto forte | Limite ou cuidado real |
| :--- | :--- | :--- | :--- | :--- |
| **VN Video Editor** *(celular)* | No aparelho (editor comum) | Sem marca d'água no plano gratuito · Conta opcional | Leve, estável e ótimo para montar vídeos verticais e horizontais no smartphone | Lembre-se de apagar o trecho preto final adicionado automaticamente ao fim da linha do tempo |
| **Edits (Meta)** *(celular)* | `Usa os dois` (editor no celular + legendas na nuvem) | Gratuito com conta Instagram/Meta | Exportação limpa sem marca d'água e legendas rápidas em português | Focado em vídeos curtos verticais |
| **Adobe Podcast Enhance (web)** | `Nuvem` | Conta Adobe gratuita com limite diário de minutos · Plano pago libera controle de intensidade e lotes | Remove eco e ruído de voz gravada no quarto direto no navegador | O áudio é enviado ao servidor; se a gravação estiver muito ruim, pode soar artificial |
| **DaVinci Resolve** *(computador)* | No computador (editor comum) | Gratuito sem marca d'água (versão Studio é paga) | Editor profissional completo com ótima correção de cor e limpeza de áudio | Exige computador intermediário; em máquinas antigas, ative arquivos *Proxy* ([ver guia](/04-video-e-animacao/playbook-davinci-resolve-criadores)) |
| **Audacity** *(computador)* | No computador (opcionalmente `Local` com plugin OpenVINO) | Gratuito e aberto | Limpeza de ruído, equalização e nivelamento de volume para `-14 LUFS` ([ver guia](/05-audio-e-voz/playbook-audio-estudio-gratis)) | Visual mais técnico; o plugin OpenVINO é opcional se você quiser filtros de IA offline |
| **Kdenlive** *(computador)* | No computador (editor comum) | Gratuito e aberto | Leve, roda bem em Linux, Windows e Mac sem exigir máquina potente | Menos automações prontas de legenda e corte |

---

## 5. Criar narração com voz sintética

Se puder, comece gravando com a **sua própria voz** (custo R$ 0 e menor risco de parecer genérico). Quando precisar de voz sintética:

| Ferramenta | Onde roda | Conta e custo | Ponto forte | Limite ou cuidado real |
| :--- | :--- | :--- | :--- | :--- |
| **ElevenLabs** | `Nuvem` | Conta gratuita com cota limitada (sem uso comercial no plano gratuito) · Planos pagos a partir de ~US$ 5–22/mês | Alta naturalidade em português e dublagem expressiva | **Atenção comercial:** o plano gratuito não libera uso comercial — confira os termos antes de monetizar |
| **Google AI Studio / TTS na nuvem** | `Nuvem` | Conta Google · Cota gratuita para testes ou cobrança por uso na API | Prático para testar narrações rápidas sem instalar nada | Verifique os limites e a licença do plano escolhido antes de publicar em escala |
| **Kokoro / F5-TTS** | `Local` | Sem conta e sem mensalidade (modelos abertos) | Boa qualidade sem pagar por minuto de áudio gerado | Exige instalação local e pontuação bem escrita para manter ritmo natural ([ver guia](/05-audio-e-voz/playbook-tts-local-gratis)) |

---

## 6. Automatizar fluxos (aprofundamento)

Automação é um passo opcional para quando você já tem um processo funcionando manualmente.

| Ferramenta | Onde roda | Conta e custo | Como funciona na prática | Limite ou cuidado real |
| :--- | :--- | :--- | :--- | :--- |
| **Make** | `Nuvem` | Conta gratuita com limite mensal de operações · Planos pagos por volume | Interface visual amigável para conectar apps e chamar APIs de IA | As operações acabam rápido em fluxos com muitos passos; a chamada de IA exige chave de API própria |
| **n8n (instalado no PC ou servidor)** | `Usa os dois` *(ou `Local` com Ollama)* | Gratuito na versão auto-hospedada (fair-code) · n8n Cloud é pago | O orquestrador roda no seu PC, mas **quando chama a API do Gemini/OpenAI a IA roda na nuvem** | Se enviar textos para uma API externa, lembre-se das regras de privacidade e custos daquele provedor ([ver guia](/06-automacao-e-agentes/playbook-n8n-repurposing)) |
| **GitHub Actions** | `Nuvem` | Gratuito em repositórios públicos (cota mensal em privados) | Excelente para rotinas agendadas, leitura de feeds RSS e publicação estática | Exige configuração básica em arquivos YAML |

---

## Próximo passo prático

- **Quer comparar quanto gastaria usando API em vez de assinatura mensal?** Abra o [Simulador de Custo de API](/14-provedores-e-modelos-de-ia/agregadores-apis-e-chat-vs-api).
- **Quer aplicar essas ferramentas em um projeto real agora?** Siga [Do Tema ao Vídeo Publicado no YouTube](/09-workflows-praticos/do-tema-ao-video-youtube) ou [Piloto: Primeiro Vídeo de 45s pelo Celular](/13-criacao-pelo-celular/piloto-video-45s-celular).
- **Quer rodar modelos sem internet no seu computador?** Visite [IA local no computador](/ia-local/).
