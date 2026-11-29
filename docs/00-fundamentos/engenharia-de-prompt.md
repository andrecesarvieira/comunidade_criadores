---
title: Engenharia de Prompt na Prática para Criadores
description: Método direto em 5 blocos para sair de respostas genéricas e obter roteiros, ideias e análises de alto nível com qualquer LLM.
nivel: iniciante
ultima_revisao: 2026-11-28
tags: [prompts, fundamentos, llm, metodo]
---

# Engenharia de Prompt na Prática para Criadores

A maioria das pessoas acha que IA escreve mal porque usa prompts vagos como *"escreva um roteiro sobre produtividade"*. Modelos de linguagem respondem à **clareza do contexto e das restrições** que você fornece.

---

## 1. A estrutura em 5 blocos (que funciona em qualquer modelo)

Sempre que precisar de um resultado profissional, monte seu pedido com estes 5 elementos:

1. **Papel + Contexto:** quem a IA está simulando e para qual canal/audiência.
2. **Objetivo específico:** o que exatamente precisa sair pronto.
3. **Referências / Dados reais:** suas anotações, fatos, transcrições ou exemplos do seu estilo (*few-shot*).
4. **Restrições (o que NÃO fazer):** tamanho, tom, palavras proibidas, nível de profundidade.
5. **Formato de saída:** tabela, tópicos, roteiro com marcação de tela, JSON, etc.

### Antes vs. Depois

- **Prompt fraco:**
  > *"Me dê 5 ideias de vídeo sobre finanças pessoais."*
- **Prompt forte:**
  > *"Atue como estrategista de conteúdo para um canal do YouTube focado em jovens brasileiros (22–30 anos) que ganham até R$ 4.000 e querem sair das dívidas sem jargão de economês. Liste 5 ideias de vídeos longos (8–12 min) com ângulo contraintuitivo. Para cada ideia, entregue em tabela: Título (máx. 60 caracteres), Conceito da Thumbnail (máx. 3 palavras na imagem) e Gancho dos primeiros 15 segundos. Evite temas batidos como 'corte o cafezinho'."*

---

## 2. Três técnicas que elevam drasticamente a qualidade

### Few-shot (Mostrar em vez de apenas explicar)
Em vez de dizer *"escreva de forma leve e direta"*, cole **2 ou 3 exemplos reais** de textos seus e diga: *"siga o mesmo ritmo, tamanho de parágrafo e vocabulário dos exemplos abaixo"*.

### Dividir em etapas (nunca pedir tudo de uma vez)
Em vez de pedir *"pesquise, crie o roteiro, o título e a descrição"*, faça em passos:
1. Primeiro valide o **ângulo e o gancho**.
2. Depois aprove a **estrutura em tópicos**.
3. Só então desenvolva **bloco por bloco**.
4. Por fim, rode um prompt separado de **crítica e corte de enrolação**.

### Pedir crítica antes de publicar
Use a IA como um **editor rigoroso**:
> *"Aja como um espectador cético do meu nicho. Leia o roteiro abaixo e aponte exatamente: (1) onde você fecharia o vídeo por tédio, (2) quais frases soam artificiais ou óbvias, e (3) o que falta provar com exemplo concreto."*

---

## 3. Erros comuns para evitar

- **Aceitar a primeira resposta:** trate a resposta inicial como rascunho 0.1.
- **Misturar assuntos na mesma conversa:** quando mudar de tarefa, abra um chat novo para evitar "poluição" da janela de contexto.
- **Confiar em dados sem checar:** LLMs inventam estatísticas, leis e citações com tom convincente. Sempre valide números e datas em fontes primárias.
