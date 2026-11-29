---
title: Central de Blueprints, Scripts e Templates Gratuitos
description: "Todos os 16 arquivos gratuitos prontos para baixar (templates editoriais, planilhas, fluxos n8n, grafos ComfyUI e scripts), classificados por onde rodam e status de verificação."
nivel: todos
ultima_revisao: 2026-11-29
tags: [blueprints, downloads, json, n8n, comfyui, templates, gratuito]
---

# Central de Blueprints e Downloads Gratuitos

Todos os **16 arquivos** abaixo são gratuitos, abertos e livres de cadastro ou paywall. Eles estão organizados pela complexidade de uso: primeiro os **templates e planilhas que funcionam em qualquer computador ou celular**, depois os **fluxos mistos de automação** e, por fim, os **arquivos para IA local no computador ou GPU alugada**.

A coluna **Verificação** separa com transparência o que foi **executado em teste local** do que foi **conferido apenas por inspeção estática** (sem ambiente externo como n8n ativo, ComfyUI com GPU ou Windows PowerShell).

---

## 1. Templates, checklists e planilhas (uso geral — sem instalação de IA)

Funcionam com qualquer ferramenta online ou local, no navegador, Obsidian, Notion ou planilha.

| Artefato | Onde roda | O que o arquivo realmente entrega | Verificação | Guia de uso | Download |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`manual-tom-de-voz.md`** | Geral (qualquer IA) | Documento editável para anexar em prompts e reduzir texto genérico de IA | Inspeção estática | [Newsletter e LinkedIn](/02-texto-e-roteiros/playbook-newsletter-e-linkedin) | <a href="/comunidade_criadores/blueprints/templates/manual-tom-de-voz.md" download>📥 Baixar Template</a> |
| **`sistema-editorial-criador.md`** | Geral (Obsidian/Notion) | Banco de pautas, ficha de vídeo e retrospectiva mensal de métricas | Inspeção estática | [Sistema Editorial](/01-estrategia-pesquisa/sistema-editorial-segundo-cerebro) | <a href="/comunidade_criadores/blueprints/templates/sistema-editorial-criador.md" download>📥 Baixar Template</a> |
| **`plano-90-dias-canal-dark.md`** | Geral (checklist) | Plano em 3 ciclos de 10 vídeos (30 vídeos em 90 dias) para validar um Canal Dark gastando R$ 0 | Inspeção estática | [Plano de 90 Dias](/11-canais-dark/plano-90-dias-30-videos-canal-dark) | <a href="/comunidade_criadores/blueprints/templates/plano-90-dias-canal-dark.md" download>📥 Baixar Checklist</a> |
| **`roteiro-storyboard-canal-dark.md`** | Geral (roteiro) | Roteiro em 2 colunas (Narração + Cena/B-Roll/SFX + Fonte/Licença) + revisão de título e direitos | Inspeção estática | [B-Roll e Direitos Autorais](/11-canais-dark/b-roll-acervo-visual-e-direitos-autorais-dark) | <a href="/comunidade_criadores/blueprints/templates/roteiro-storyboard-canal-dark.md" download>📥 Baixar Template</a> |
| **`ficha-consistencia-personagem.md`** | Geral (nuvem ou local) | Ficha mestre de traços fixos, referência visual e checklist de 15–20 fotos para avatar | Inspeção estática | [Avatar Digital na Prática](/12-avatares-digitais/playbook-avatar-digital-na-pratica) | <a href="/comunidade_criadores/blueprints/templates/ficha-consistencia-personagem.md" download>📥 Baixar Ficha</a> |
| **`checklist-contrato-licenca-avatar.md`** | Geral (educativo) | Pontos essenciais para levar ao advogado ao licenciar imagem e voz para IA (prazo, usos proibidos, exclusão) | Inspeção estática | [Segurança e Deepfakes](/12-avatares-digitais/seguranca-identidade-e-protecao-contra-deepfake) | <a href="/comunidade_criadores/blueprints/templates/checklist-contrato-licenca-avatar.md" download>📥 Baixar Checklist</a> |
| **`calculadora-viabilidade-canal.csv`** | Geral (planilha) | **Tabela de 6 cenários ilustrativos com valores fixos** (YouTube Longo, Shorts e B2B) mostrando receita estimada, saldo após pagar as ferramentas e saldo por hora. Para recalcular no navegador, use a [Calculadora Interativa](/11-canais-dark/custos-reais-canal-dark-e-avatar). | **Cálculos conferidos** linha a linha por script + inspeção | [Pesquisa e Viabilidade](/01-estrategia-pesquisa/playbook-pesquisa-e-verificacao) | <a href="/comunidade_criadores/blueprints/templates/calculadora-viabilidade-canal.csv" download>📥 Baixar CSV</a> |
| **`planilha-custos-canal-dark-e-avatar.csv`** | Geral (planilha) | **Tabela de 6 cenários ilustrativos com valores fixos** (R$ 0 a R$ 1.105/mês) com visualizações para cobrir só as ferramentas sob premissas de RPM BR (R$ 10) e EUA (R$ 35). Para simular, use a [Calculadora Interativa](/11-canais-dark/custos-reais-canal-dark-e-avatar). | **Cálculos conferidos** linha a linha por script + inspeção | [Custos Reais e Break-Even](/11-canais-dark/custos-reais-canal-dark-e-avatar) | <a href="/comunidade_criadores/blueprints/templates/planilha-custos-canal-dark-e-avatar.csv" download>📥 Baixar CSV</a> |

---

## 2. Fluxos mistos de automação (n8n local + IA na nuvem via API)

Nestes arquivos, o **n8n** roda no seu computador (ou servidor próprio), mas o texto é enviado para a **Gemini API na nuvem** — por isso exigem uma chave de API do Google AI Studio.

| Artefato | Onde roda | O que o arquivo realmente entrega | Verificação | Guia de uso | Download |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`repurposing-1-para-5.json`** | `Usa os dois` (n8n local + Gemini API na nuvem) | Gera JSON com 5 formatos via Gemini API, marca `status_revisao: AGUARDANDO_APROVACAO_HUMANA` e termina em nó marcador (`noOp`) para você conectar Telegram/Notion/Sheets | Inspeção estática do JSON + teste unitário do parser JS em Node.js *(não executado em servidor n8n)* | [Automação n8n: 1 vídeo em 5 formatos](/06-automacao-e-agentes/playbook-n8n-repurposing) | <a href="/comunidade_criadores/blueprints/n8n/repurposing-1-para-5.json" download>📥 Baixar JSON</a> |
| **`radar-rss-para-pautas.json`** | `Usa os dois` (n8n local + Gemini API na nuvem) | Agenda semanal que lê 1 feed RSS, agrupa os 10 itens mais recentes, chama Gemini API para filtrar 3 pautas e termina em nó marcador (`noOp`) para conectar destino | Inspeção estática *(não executado em servidor n8n)* | [Radar RSS no n8n](/06-automacao-e-agentes/playbook-n8n-radar-pautas) | <a href="/comunidade_criadores/blueprints/n8n/radar-rss-para-pautas.json" download>📥 Baixar JSON</a> |

---

## 3. Arquivos para IA local no computador (ou GPU alugada na nuvem)

Estes arquivos exigem programas instalados localmente (ComfyUI, FFmpeg, Whisper) ou uma máquina com placa de vídeo alugada na nuvem (opção avançada). Antes de baixar, confira seus requisitos em [IA local no computador](/ia-local/).

| Artefato | Onde roda | O que o arquivo realmente entrega | Verificação | Guia de uso | Download |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`flux-txt2img-basico.json`** | `Local` (ComfyUI + GPU) | Grafo de nós para geração local `1280×720` com Flux FP8 (`CFG 1.0`, `FluxGuidance 3.5`); exige modelos baixados localmente | Inspeção estática de JSON/ligações *(não executado em ComfyUI/GPU)* | [ComfyUI + Flux](/03-imagem-e-design/playbook-comfyui-flux-local) | <a href="/comunidade_criadores/blueprints/comfyui/flux-txt2img-basico.json" download>📥 Baixar JSON</a> |
| **`consistencia-personagem-referencia.json`** | `Local` (ComfyUI + GPU) | Grafo Flux + `LoraLoaderModelOnly` com `seed` fixa para manter consistência de personagem em múltiplos cenários (exige arquivo LoRA próprio) | Inspeção estática de JSON/ligações *(não executado em ComfyUI/GPU)* | [Avatar Digital na Prática](/12-avatares-digitais/playbook-avatar-digital-na-pratica) | <a href="/comunidade_criadores/blueprints/comfyui/consistencia-personagem-referencia.json" download>📥 Baixar JSON</a> |
| **`upscale-4x-limpo.json`** | `Local` (ComfyUI + GPU) | Grafo de 4 nós (`LoadImage` → `4x-UltraSharp.pth` → `SaveImage`) para ampliação 4× local | Inspeção estática de JSON/ligações *(não executado em ComfyUI/GPU)* | [Fotografia de Produto](/03-imagem-e-design/playbook-fotografia-produto-ecommerce) | <a href="/comunidade_criadores/blueprints/comfyui/upscale-4x-limpo.json" download>📥 Baixar JSON</a> |
| **`config-treino-lora-flux.yaml`** | `Local` ou GPU alugada na nuvem *(avançado)* | Parâmetros base (`rank 16`, `1200 steps`, `lr 1e-4`, `bf16`, `FLUX.1-dev`) para ajustar `TRIGGER_WORD` e caminho do conjunto de fotos | Inspeção estática *(não executado em GPU/RunPod)* | [Treino de LoRA](/12-avatares-digitais/playbook-treinamento-lora-personagem) | <a href="/comunidade_criadores/blueprints/comfyui/config-treino-lora-flux.yaml" download>📥 Baixar YAML</a> |
| **`processar-video.sh`** | `Local` (Linux/Mac) | Normaliza áudio para `-14 LUFS` com `ffmpeg`, gera `_tratado.mp4` e chama `whisper --model medium` (se instalado no `PATH`) para gerar `.srt` em PT-BR | **Executado em teste local** (etapas `ffmpeg` validadas em vídeo de teste; `whisper` conferido por inspeção/fallback) | [Whisper e Legendas](/04-video-e-animacao/playbook-whisper-legendas-e-cortes) | <a href="/comunidade_criadores/blueprints/scripts/processar-video.sh" download>📥 Baixar .sh</a> |
| **`processar-video.ps1`** | `Local` (Windows) | Mesma cadeia `ffmpeg` (`-14 LUFS` + `_tratado.mp4`) e chamada `whisper --model small` (mais leve para Windows) quando instalado no `PATH` | Inspeção estática *(não executado em Windows PowerShell)* | [Whisper e Legendas](/04-video-e-animacao/playbook-whisper-legendas-e-cortes) | <a href="/comunidade_criadores/blueprints/scripts/processar-video.ps1" download>📥 Baixar .ps1</a> |

::: tip Quer contribuir com um blueprint ou relatar execução real?
Envie seu workflow `.json`, script ou relato de teste prático via Pull Request em `docs/public/blueprints/` ou abra uma Issue com o formulário de teste comunitário — sem chaves de API nem links de afiliado.
:::
