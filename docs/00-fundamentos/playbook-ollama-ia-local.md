---
title: Playbook — IA Local Gratuita com Ollama + Open WebUI
description: Passo a passo exato para rodar modelos de linguagem localmente sem mensalidade, escolher o modelo certo para sua VRAM/RAM e ter uma interface web estilo ChatGPT.
nivel: intermediario
ultima_revisao: 2026-11-29
tags: [playbook, ollama, local, open-webui, vram, gratuito, privacidade]
---

# Playbook: IA Local Gratuita com Ollama + Open WebUI

- **O que você vai construir:** seu próprio assistente de IA rodando 100% offline/localmente, com interface web igual ao ChatGPT, privacidade total e **custo zero de assinatura**.
- **Tempo de montagem:** 10 minutos.
- **Custo:** R$ 0.

---

## 1. Qual modelo baixar para o seu computador?

A regra prática para quantização padrão (`Q4_K_M`, melhor equilíbrio entre qualidade e memória) é reservar cerca de **0,7 GB de VRAM/RAM por bilhão de parâmetros**:

| Memória disponível (VRAM da GPU ou RAM unificada Mac) | Tamanho ideal do modelo | Exemplos recomendados (bom Português) |
| :--- | :--- | :--- |
| **8 GB** | 7B a 9B | `qwen2.5:7b`, `gemma2:9b`, `llama3.1:8b` |
| **12 GB a 16 GB** | 12B a 14B | `qwen2.5:14b`, `gemma2:9b` (ultra rápido) |
| **24 GB+** | 27B a 32B | `qwen2.5:32b`, `gemma2:27b` |

---

## 2. Instalação e primeiros comandos (3 minutos)

### Linux
```bash
curl -fsSL https://ollama.com/install.sh | sh
```

### Windows / macOS
Baixe o instalador oficial em [ollama.com/download](https://ollama.com/download).

### Baixar e testar seu primeiro modelo no terminal
```bash
# Baixa e abre um chat direto no terminal (ex.: para PCs com 8GB–12GB)
ollama run qwen2.5:7b

# Listar modelos já baixados
ollama list

# Ver quanto de VRAM/CPU o modelo está consumindo agora
ollama ps
```

---

## 3. Interface Web estilo ChatGPT (Open WebUI em 1 comando)

Se você prefere interface visual (com histórico, pastas, upload de PDFs e System Prompts salvos), suba o **Open WebUI** via Docker:

```bash
docker run -d -p 3000:8080 \
  --add-host=host.docker.internal:host-gateway \
  -v open-webui:/app/backend/data \
  --name open-webui \
  --restart always \
  ghcr.io/open-webui/open-webui:main
```

Acesse **`http://localhost:3000`**, crie sua conta local (fica só na sua máquina) e selecione o modelo do Ollama no topo da tela.

---

## 4. Como conectar o Ollama no n8n (custo zero de API)

O Ollama expõe automaticamente uma API compatível com OpenAI em `http://localhost:11434/v1`. No **n8n**, basta configurar uma credencial **OpenAI API** apontando a *Base URL* para `http://host.docker.internal:11434/v1` (ou `http://localhost:11434/v1` se o n8n rodar via `npx n8n`).

---

## Troubleshooting (Erros Reais e Soluções)

| Problema | Causa | Como resolver |
| :--- | :--- | :--- |
| **Respostas muito lentas (1–2 palavras/seg)** | O modelo não coube inteiro na VRAM e transbordou para a CPU | Rode `ollama ps` para confirmar a divisão `GPU/CPU` e baixe uma versão menor (ex.: `7b` em vez de `14b`). |
| **Modelo "esquece" o início de transcrições longas** | Janela de contexto padrão do Ollama costuma iniciar em `2048` ou `4096` tokens | Aumente `num_ctx` (ex.: `8192` ou `16384`) nas configurações do modelo no Open WebUI ou via `Modelfile`. |
| **Português misturado com espanhol/inglês** | Falta de instrução explícita no System Prompt | Fixe no System Prompt: *"Responda SEMPRE em Português do Brasil (PT-BR) natural e direto."* |

---

## Apoio visual e documentação oficial (Status da Curadoria)

- **Documentação oficial:** [ollama.com/download](https://ollama.com/download) e [Open WebUI (GitHub)](https://github.com/open-webui/open-webui).
- *Recomendação em vídeo em aberto:* o candidato recente `fHIrFDwDKhE` (`18/08/2026`, *Triagem automática concluída*) ainda aguarda reprodução prática registrada dos comandos para poder entrar na trilha principal. Veja detalhes em [Curadoria de Vídeos do YouTube](/07-ferramentas/videos-auditados).
