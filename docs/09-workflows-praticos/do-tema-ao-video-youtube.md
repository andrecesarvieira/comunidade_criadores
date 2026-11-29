---
title: Workflow — Do Tema ao Vídeo Publicado no YouTube
description: Processo ponta a ponta em 6 blocos para pesquisar, roteirizar, gravar/editar e publicar um vídeo no YouTube com IA e custo zero.
nivel: iniciante
ultima_revisao: 2026-11-28
tags: [workflow, youtube, producao, gratuito]
---

# Workflow: Do Tema ao Vídeo Publicado no YouTube

- **Resultado final:** 1 vídeo longo pronto e publicado + thumbnail + título + descrição com capítulos.
- **Tempo estimado:** 2h a 3h (com prática).
- **Custo estimado:** R\$ 0 (usando o stack gratuito).

```mermaid
flowchart LR
    A["1. Validação (15m)"] --> B["2. Capa e Título (15m)"]
    B --> C["3. Roteiro + Auditoria (30m)"]
    C --> D["4. Gravação e Áudio (30m)"]
    D --> E["5. Edição e B-roll (45m)"]
    E --> F["6. Publicação e Capítulos (15m)"]
```

---

## Etapa 1 — Validação de pauta (15 min)
1. Escolha 1 dúvida real coletada nos comentários do seu nicho (veja [Nicho, Persona e Pautas](/01-estrategia-pesquisa/nicho-persona-e-pautas)).
2. Liste em 5 tópicos **o que você realmente tem a acrescentar** (experiência própria, teste prático, comparativo ou exemplo real).

## Etapa 2 — Título e Thumbnail ANTES do roteiro (15 min)
1. Use o prompt **Laboratório de Títulos e Thumbnails** da [Biblioteca de Prompts](/08-prompts-e-templates/biblioteca-de-prompts).
2. Escolha 1 título claro (até 60 caracteres) e esboce a capa. Se o conceito não parece clicável, ajuste o ângulo antes de perder horas gravando.

## Etapa 3 — Roteiro e Auditoria (30 min)
1. Use o prompt **Roteiro de Vídeo Longo em 2 Colunas** alimentando-o com seus 5 tópicos reais.
2. Rode o prompt **Editor Crítico** para cortar introdução inútil e frases robóticas.
3. Leia o roteiro em voz alta ajustando o ritmo para o jeito que você realmente fala.

## Etapa 4 — Gravação e Tratamento de Áudio (30 min)
1. Grave sua voz/câmera (ou tela + voz).
2. Limpe ruído e nivele o áudio para `-14 LUFS` no Audacity ou DaVinci Resolve (veja [Limpeza de Áudio](/05-audio-e-voz/audio-limpeza-tts-e-podcasts)).

## Etapa 5 — Edição rápida e B-roll (45 min)
1. Remova silêncios automaticamente (`auto-editor` ou corte rápido no DaVinci/CapCut).
2. Insira B-rolls, prints e destaques visuais nos momentos marcados na coluna visual do roteiro.
3. Finalize a thumbnail no Photopea/Figma testando a leitura em tamanho miniatura.

## Etapa 6 — Publicação otimizada (15 min)
1. Gere a transcrição com Whisper e peça à IA para criar:
   - **Capítulos com timestamps** (`00:00`, `01:25`...)
   - **Descrição clara** com resumo nos 2 primeiros parágrafos
   - **Comentário fixado** com pergunta aberta para estimular discussão.

## Onde o toque humano é obrigatório
- Escolha do ângulo real e verificação de fatos.
- Revisão em voz alta do roteiro (garante autenticidade).
- Teste visual da thumbnail em tamanho pequeno.
