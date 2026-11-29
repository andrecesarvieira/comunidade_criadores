---
title: Modelos Abertos (Open-Weight) — Qwen, DeepSeek, Llama, Gemma, Mistral, Kimi e GLM
description: Mapa atualizado dos melhores modelos abertos de linguagem, licenças comerciais reais, desempenho em português e o que dá para fazer rodando localmente ou via API barata.
nivel: intermediario
ultima_revisao: 2026-11-29
tags: [open-source, open-weight, qwen, deepseek, llama, gemma, mistral, kimi, ollama]
---

# Modelos Abertos (*Open-Weight*): Guia Completo para Criadores

Modelos *open-weight* (modelos com pesos abertos para download) diminuíram bastante a distância para os modelos fechados. Eles podem ser usados de **duas formas bem diferentes**:

- **Na nuvem (sem instalar nada):** acessando por um serviço hospedado ou API (como **OpenRouter**, **DeepSeek API** ou **Groq**). Mesmo sendo um modelo aberto, o processamento acontece nos servidores do provedor e custa centavos sob demanda.
- **No seu computador (`Local`):** baixando e rodando offline via [Ollama](/00-fundamentos/playbook-ollama-ia-local), sem tarifa por uso e sem enviar arquivos para fora — desde que seu PC tenha memória compatível ([ver requisitos em IA local no computador](/ia-local/)).

---

## 1. Mapa das principais famílias abertas

| Provedor / Família | Modelos de destaque | Licença típica | Ponto forte real para criadores |
| :--- | :--- | :--- | :--- |
| **Alibaba Qwen** | `Qwen3 / Qwen3.5`, `Qwen3 Coder` | **Apache 2.0** (uso comercial livre) | **Melhor "faz-tudo" aberto em Português:** excelente multilíngue, ótima escrita estruturada, código e versões de 4B a 72B+ para qualquer PC |
| **DeepSeek** | `DeepSeek-V4 (Pro / Flash)`, `DeepSeek-R1` | **MIT / Permissiva** | **Rei do custo-benefício em raciocínio pesado:** análises profundas, lógica, planejamento de roteiros complexos e código por fração do preço |
| **Meta Llama** | `Llama 4 (Scout / Maverick)` | *Llama Community License* (grátis p/ uso comercial abaixo de 700M usuários) | **Maior ecossistema da comunidade:** multimodalidade nativa, janelas gigantes (*Scout*) e suporte imediato em qualquer ferramenta |
| **Google Gemma** | `Gemma 3 / Gemma 4` | **Apache 2.0 / Developer-friendly** | **Melhor eficiência em GPU única:** entrega ótima qualidade em tamanhos compactos para placas de 8 GB–16 GB VRAM |
| **Mistral AI** | `Mistral Large 3`, `Mistral Small 4`, `Devstral` | **Apache 2.0** (vários checkpoints) | Modelos densos, rápidos, ótimos em idiomas latinos (incluindo português) e código local (`Devstral`) |
| **Moonshot Kimi** | `Kimi K2.6`, `Kimi K3 / K3.1 Pro` | Pesos abertos / API | Excelente em **contexto longo** e execução de tarefas agênticas multi-etapas |
| **Z.ai GLM** | `GLM-5 / GLM-5.2` | Pesos abertos / API | Forte em uso de ferramentas (*tool calling*) e automação agêntica de código |

---

## 2. Qual modelo aberto escolher na prática?

- **Tenho PC com 8 GB a 12 GB de VRAM e quero escrever/resumir em português offline:** vá de **`Qwen3 / Qwen2.5` (7B–14B)** ou **`Gemma` (9B–12B)** no Ollama.
- **Quero fazer automação barata no n8n (processar 100 comentários, traduzir `.srt`, gerar rascunhos em lote):** use **`DeepSeek`** ou **`Qwen`** via API (ou OpenRouter) — sai por fração de centavo por execução.
- **Quero ler pastas enormes de pesquisa ou transcrições longas com baixo custo:** **`Llama 4 Scout`** ou **`Kimi`** entregam janelas enormes sem o preço dos modelos fechados de ponta.

---

## 3. Tabela Prática: Qual Tamanho Roda na Sua GPU (Ollama + Quantização Q4)

Quantização (`Q4_K_M`) compacta os pesos do modelo com perda mínima de qualidade para caber em placas domésticas. Comandos prontos para testar hoje no [Ollama](/00-fundamentos/playbook-ollama-ia-local):

| Sua VRAM / Memória | Faixa de Parâmetros (Q4) | Comandos prontos recomendados (PT-BR) | Uso ideal |
| :--- | :--- | :--- | :--- |
| **8 GB VRAM** *(RTX 3060 8G / 4060)* | 7B a 9B | `ollama run qwen3:8b` ou `ollama run gemma3:4b` | Rascunhos rápidos, resumo de pautas, revisão ortográfica e tradução leve |
| **12 GB VRAM** *(RTX 3060 12G / 4070)* | 12B a 14B | `ollama run qwen3:14b` ou `ollama run gemma3:12b` | **Ponto doce de entrada:** ótima escrita em português, roteiros e JSON para n8n |
| **16 GB VRAM** *(RTX 4060 Ti 16G / 4080)* | 14B a 24B | `ollama run mistral-small:24b` ou `ollama run qwen3:14b` (contexto maior) | Leitura de transcrições médias, análise editorial e código local |
| **24 GB+ VRAM** *(RTX 3090/4090 ou Mac 32 GB+)* | 27B a 32B | `ollama run qwen3:32b` ou `ollama run gemma3:27b` | Qualidade muito próxima a modelos proprietários intermediários, 100% offline |

---

## 4. O que "Open-Weight" NÃO significa (honestidade técnica)

1. **Os modelos gigantes (MoE de 200B–600B+ parâmetros como DeepSeek-V4 ou Llama 4 completo) NÃO cabem em um PC comum** — para usar esses gigantes sem servidor próprio, você consome via API de provedores de inferência (OpenRouter, Together, Fireworks, DeepSeek API) pagando centavos por milhão de tokens.
2. **Privacidade depende de ONDE o modelo roda:** rodar DeepSeek ou Qwen **localmente no Ollama** é 100% privado; usar o **site/app oficial gratuito** de qualquer provedor envia seus dados para os servidores da empresa (leia [Privacidade e Termos de Uso](./privacidade-termos-de-uso-e-custos-ocultos-ias) antes de colar contratos ou dados sensíveis).
