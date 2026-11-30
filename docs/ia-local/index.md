---
title: IA local no computador
description: "Ponto de partida dedicado para instalar, baixar e rodar modelos de IA no seu próprio computador: requisitos de placa de vídeo (GPU), memória de vídeo (VRAM), armazenamento, simulador e guias práticos."
nivel: intermediario
ultima_revisao: 2026-11-29
tags: [ia-local, ollama, comfyui, whisper, gpu, vram, hardware, privacidade]
---

# IA local no computador

Esta área reúne os guias para quem quer **baixar e executar modelos de IA diretamente no próprio computador**, sem enviar arquivos para servidores externos e sem pagar cobrança por uso de API.

<div class="guia-abertura">
  <div class="guia-abertura-grid">
    <div class="guia-abertura-item">
      <strong>Quando é opcional</strong>
      <span>Escrever roteiros, pesquisar, fazer capas, legendar e limpar áudio funcionam perfeitamente na nuvem ou em editores comuns, sem placa de vídeo.</span>
    </div>
    <div class="guia-abertura-item">
      <strong>Quando exige seu próprio PC</strong>
      <span>Privacidade 100% offline, rodar modelos abertos sem pagar por token/crédito ou gerar imagens avançadas no ComfyUI (GPU NVIDIA / Mac Apple Silicon).</span>
    </div>
    <div class="guia-abertura-item">
      <strong>Não confunda com editores</strong>
      <span>DaVinci Resolve, Audacity, OBS e VN Video Editor são <strong>editores comuns no aparelho</strong> — não são modelos de IA local.</span>
    </div>
  </div>
  <div class="guia-abertura-acao">
    <span><strong>Primeira ação agora:</strong> teste abaixo o que roda no seu computador antes de baixar arquivos grandes.</span>
    <a href="#_2-verifique-o-que-roda-no-seu-equipamento" class="guia-abertura-btn">Verificar meu equipamento ↓</a>
  </div>
</div>

::: tip Quer começar hoje sem instalar modelos?
Se preferir criar direto pelo navegador ou celular usando serviços online, comece por [Escolher ferramentas na nuvem](/07-ferramentas/catalogo-gratuito-e-freemium) ou siga [Produzir um vídeo longo para o YouTube](/09-workflows-praticos/do-tema-ao-video-youtube).
:::

---

## 1. Quando vale a pena rodar IA no seu computador?

Rodar modelos no computador faz sentido quando você:

- **Quer privacidade total dos arquivos:** o áudio, o roteiro ou as fotos não saem da sua máquina (útil para entrevistas sigilosas, clientes ou documentos internos).
- **Já tem um computador com boa placa de vídeo ou Mac recente** e produz toda semana, reduzindo assinaturas mensais.
- **Quer controle técnico avançado** sobre estilos visuais, modelos abertos específicos e automações sem depender de limites diários de um serviço online.

Por outro lado, rodar modelos localmente exige **espaço em disco** (modelos costumam ocupar de 4 GB a 25 GB cada), **tempo de instalação** e **equipamento compatível** — além do custo de energia elétrica e do próprio computador.

### Quatro termos rápidos antes de começar

- **GPU (placa de vídeo):** componente que acelera o processamento dos modelos de IA. Para IA local, placas **NVIDIA** ou computadores **Mac com chip Apple Silicon (M1 a M4)** oferecem melhor compatibilidade.
- **VRAM (memória de vídeo):** memória dedicada da placa de vídeo onde o modelo precisa caber para responder em boa velocidade. Se o modelo não cabe na VRAM, ele transborda para o processador (CPU) e fica muito lento.
- **Quantização:** técnica de compressão que reduz o tamanho do modelo (por exemplo, `Q4_K_M`) para que ele caiba em menos VRAM, trocando um pouco de precisão por velocidade e menor consumo de memória.
- **GPU alugada (opção avançada em nuvem):** serviços como **RunPod** e **Vast.ai** alugam placas potentes por hora. Embora usem os mesmos programas abertos (como ComfyUI), o processamento acontece em **infraestrutura em nuvem com configuração própria**, e não no seu computador.

---

## 2. Verifique o que roda no seu equipamento

Selecione abaixo a configuração mais próxima do seu computador antes de baixar arquivos grandes:

<SimuladorHardware />

Para ver a tabela detalhada por placa de vídeo, espaço em disco e custo-benefício no Brasil, leia o guia completo [IA Local e Hardware: O que Roda no Seu PC](/00-fundamentos/ia-local-e-hardware).

---

## 3. O que você precisa instalar (por tarefa)

Você não precisa instalar tudo de uma vez. Escolha apenas a ferramenta da tarefa que deseja fazer localmente:

| O que você quer fazer no PC | Programa principal | Requisito prático mínimo | Guia passo a passo |
| :--- | :--- | :--- | :--- |
| **Escrever, resumir e conversar com IA offline** | **Ollama** + **Open WebUI** | 8 GB de VRAM ou 16 GB de RAM + ~6 GB livres em disco | [Instalar Ollama + Open WebUI](/00-fundamentos/playbook-ollama-ia-local) |
| **Transcrever áudio e gerar legendas `.srt` offline** | **Faster-Whisper** + **FFmpeg** | Roda até só na CPU (com GPU fica bem mais rápido) + ~3 GB livres | [Whisper, legendas e cortes locais](/04-video-e-animacao/playbook-whisper-legendas-e-cortes) |
| **Gerar imagens com controle visual e LoRAs** | **ComfyUI** + **Flux / SDXL** | GPU NVIDIA com 8 GB (quantizado) ou 12 GB+ de VRAM + ~25 GB livres | [ComfyUI + Flux no computador](/03-imagem-e-design/playbook-comfyui-flux-local) |
| **Criar narração sintética sem mensalidade** | **Kokoro** ou **F5-TTS** | CPU moderna ou GPU 8 GB+ + ~4 GB livres | [Narração local gratuita (TTS)](/05-audio-e-voz/playbook-tts-local-gratis) |
| **Treinar personagem e animar rosto (avançado)** | **ai-toolkit** + **LivePortrait / EchoMimic** | GPU 16–24 GB VRAM (ou GPU alugada na nuvem como opção avançada) | [Treinar LoRA](/12-avatares-digitais/playbook-treinamento-lora-personagem) · [Lip-Sync facial](/12-avatares-digitais/playbook-lipsync-e-animacao-facial) |

::: info Editores comuns não são IA local
Programas como **DaVinci Resolve**, **Audacity**, **OBS Studio** e **Kdenlive** rodam instalados no seu computador para editar vídeo e áudio, mesmo quando usam a placa de vídeo para exportar mais rápido. Eles fazem parte dos **guias gerais** e não exigem instalação de modelos de IA.
:::

---

## 4. Ordem sugerida para começar sem travar

1. **Confira seu equipamento:** leia [IA Local e Hardware (VRAM)](/00-fundamentos/ia-local-e-hardware) e valide quanto de memória de vídeo ou RAM unificada você tem.
2. **Comece pelo mais simples (texto ou transcrição):** siga [Ollama + Open WebUI](/00-fundamentos/playbook-ollama-ia-local) para texto local ou [Whisper e legendas](/04-video-e-animacao/playbook-whisper-legendas-e-cortes) para transcrição offline.
3. **Escolha modelos abertos adequados ao português:** consulte [Modelos Abertos (Qwen, DeepSeek, Llama, Gemma, Mistral)](/14-provedores-e-modelos-de-ia/modelos-abertos-qwen-deepseek-llama-gemma-mistral) — lembrando que esses mesmos modelos também podem ser testados na nuvem via serviços hospedados como OpenRouter, sem baixar nada.
4. **Avance para imagem ou voz se fizer sentido:** siga [ComfyUI + Flux](/03-imagem-e-design/playbook-comfyui-flux-local) ou [TTS Local](/05-audio-e-voz/playbook-tts-local-gratis), baixando os grafos e scripts prontos na [Central de Blueprints](/07-ferramentas/central-de-blueprints).
5. **Resolva erros comuns:** cada playbook acima inclui uma tabela de diagnóstico (*troubleshooting*) para problemas de memória cheia, lentidão na CPU ou respostas fora do português.
