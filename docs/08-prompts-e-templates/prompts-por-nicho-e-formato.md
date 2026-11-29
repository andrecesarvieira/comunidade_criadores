---
title: Prompts Avançados por Formato e Tarefa Real (13 Prompts)
description: Prompts prontos para traduzir legendas .srt mantendo horários, gerar capítulos do YouTube, testar títulos e capas, escrever roteiro em 2 colunas, estruturar JSON para n8n e montar propostas B2B.
nivel: intermediario
ultima_revisao: 2026-11-29
tags: [prompts, avancado, srt, youtube, seo, b2b, pesquisa, canal-dark, json]
---

# Prompts Avançados por Formato e Tarefa Real (13 Prompts)

Complemento técnico da [Biblioteca Inicial de Prompts](./biblioteca-de-prompts), focado em tarefas específicas que economizam horas toda semana.

---

## 1. Tradução Adaptada de Legenda `.srt` (Preservando Timestamps)

```text
Traduza o arquivo .srt abaixo de [IDIOMA ORIGEM] para [IDIOMA DESTINO].
Regras obrigatórias:
- NUNCA altere os números dos blocos nem os timestamps (ex.: 00:01:12,400 --> 00:01:15,200).
- Adapte expressões idiomáticas para soar natural na fala (não traduza ao pé da letra).
- Mantenha cada linha com no máximo 42 caracteres para boa leitura na tela.
- Retorne APENAS o conteúdo .srt pronto para salvar.

Arquivo .srt:
[COLE AQUI]
```

## 2. Gerador de Capítulos do YouTube + Descrição SEO a partir do `.srt`

```text
Analise a transcrição .srt abaixo e entregue:
1. Capítulos do YouTube (começando obrigatoriamente em 00:00, entre 5 e 10 capítulos com títulos curtos e claros).
2. Descrição otimizada: os 2 primeiros parágrafos resumem o valor prático do vídeo usando naturalmente as palavras-chave "[PALAVRA-CHAVE 1]" e "[PALAVRA-CHAVE 2]".
3. 1 comentário fixado com uma pergunta aberta específica para estimular respostas reais.

Transcrição .srt:
[COLE AQUI]
```

## 3. Destilador de Artigo Científico / PDF Longo para Linguagem de Criador

```text
Leia o artigo/relatório técnico abaixo e traduza os achados principais para uma audiência de [SEU PÚBLICO] sem distorcer os fatos:
1. Qual problema real foi testado/investigado? (2 frases)
2. Quais foram os 3 resultados mais surpreendentes (com os números exatos do estudo)?
3. Quais são as limitações do estudo (o que ele NÃO prova)?
4. Como um criador/profissional pode aplicar isso na prática amanhã?

Texto fonte:
[COLE AQUI]
```

## 4. Auditor de Lacunas de Concorrentes (*Content Gap Analysis*)

```text
Abaixo estão a transcrição de um vídeo popular do meu nicho e 30 comentários de espectadores.
Identifique:
1. O que o vídeo explicou bem (para eu não perder tempo repetindo igual).
2. Quais 3 dúvidas importantes o público perguntou nos comentários e o vídeo NÃO respondeu.
3. Um ângulo superior para o meu conteúdo que cubra essas lacunas com exemplos mais práticos.

Material:
[COLE AQUI]
```

## 5. Roteiro Documental / Mini-Documentário (Storytelling de Tensão)

```text
Estruture um mini-documentário de 12 minutos sobre "[TEMA HISTÓRICO/ESTUDO DE CASO]" usando APENAS os fatos cronológicos abaixo.
Use a curva narrativa:
- Ato 1 (0–2 min): Cena de impacto no meio da história (*in medias res*) + pergunta central que só será respondida no final.
- Ato 2 (2–9 min): Escalada em 3 viradas reais (cada virada termina com uma pergunta aberta para o próximo bloco).
- Ato 3 (9–12 min): Resolução + lição atemporal que conecta com o presente.
Indique sugestões de arquivo visual (recorte de jornal, mapa, gráfico, B-roll) para cada cena.

Fatos verificados:
[COLE AQUI]
```

## 6. Briefing de Thumbnail para Designer ou Geração de Imagem

```text
Crie um briefing visual objetivo para a thumbnail do vídeo "[TÍTULO DO VÍDEO]".
Entregue:
- Emoção principal a transmitir em 1 segundo:
- Elemento central (máximo 1 sujeito/objeto):
- Elemento de contraste (antes/depois, erro/acerto, escala):
- Texto na imagem (0 a 3 palavras que NÃO repetem o título):
- Paleta (máximo 2 cores dominantes + 1 cor de destaque):
- O que deixar vazio (canto inferior direito reservado ao selo de duração do YouTube).
```

## 7. Gerador de FAQ Estruturado para SEO e AEO

```text
Para o artigo/guia sobre "[TEMA]", crie 6 perguntas frequentes (FAQ) que pessoas reais digitam no Google ou perguntam para assistentes de IA.
Para cada pergunta:
- Responda de forma direta na primeira frase (40–60 palavras no total).
- Evite respostas vagas como "depende de vários fatores" sem explicar imediatamente de quais fatores depende.
```

## 8. Proposta Comercial B2B Honesta (Para Prestação de Serviços de Conteúdo)

```text
Escreva uma mensagem curta e respeitosa de abordagem/proposta (máx. 150 palavras) oferecendo meu serviço de [EX: PRODUÇÃO DE 20 CORTES MENSAIS / THUMBNAILS / AUTOMAÇÃO N8N] para [TIPO DE CLIENTE: EX: PODCASTER / CLÍNICA / CANAL MÉDIO].
Regras:
- Zero promessa garantida de "viralizar" ou "dobrar faturamento".
- Foque em economia de tempo, consistência e qualidade técnica.
- Inclua oferta de 1 peça-teste ou análise gratuita de 3 minutos do canal/perfil atual.
```

## 9. Verificador de Afirmações Factuais (Anti-Alucinação)

```text
Leia o rascunho abaixo e extraia uma tabela de auditoria com TODAS as afirmações factuais (números, preços, datas, nomes de ferramentas, limites técnicos, políticas de plataformas).
Colunas: Trecho exato | Tipo de dado | O que preciso verificar na fonte oficial antes de publicar.
Não reescreva o texto; apenas audite.

Rascunho:
[COLE AQUI]
```

## 10. Transformador de Live/Aula em Checklist Acionável (Isca Digital)

```text
Transforme a transcrição da aula/live abaixo em um Checklist Prático de 1 página (pronto para virar PDF gratuito ou página no Notion).
Estrutura:
- Objetivo final em 1 frase
- Pré-requisitos
- Passos ordenados com checkboxes `- [ ]` (verbos no imperativo, curtos e verificáveis)
- 3 erros mais comuns para checar antes de concluir.

Transcrição:
[COLE AQUI]
```

## 11. Laboratório de Packaging e Teste A/B para Canal Dark (Sem Rosto)

```text
Atue como estrategista de packaging para YouTube (Canal Dark documental sobre [SEU NICHO]).
Para o tema "[TEMA DO VÍDEO]", crie 3 conceitos REALMENTE DISTINTOS para usar no recurso "Testar e Comparar" (Teste A/B nativo do YouTube):

- Conceito A (Visual Puro / Zero Texto na Capa): foco em 1 único objeto ou cena de alto contraste.
- Conceito B (Contraste Antes × Depois ou Escala Numérica): máximo de 2 a 3 palavras/números que NÃO repetem o título.
- Conceito C (Mapa, Diagrama ou Zoom no Erro): foco no mecanismo técnico ou mistério geográfico.

Para cada conceito entregue:
1. Título principal (ideia forte nos primeiros 55 caracteres, sem clickbait mentiroso)
2. Descrição exata da thumbnail (máximo 3 elementos visuais, canto inferior direito livre)
3. Primeira frase falada (0:00–0:08) que confirma imediatamente a promessa da capa.
```

## 12. Conversor de Roteiro em Storyboard de 2 Colunas (Com Fonte/Licença Visual)

```text
Pegue o roteiro narrado abaixo e divida em blocos de 15 a 25 palavras (troca visual a cada 5–10 segundos) em uma tabela Markdown com 4 colunas:
| Bloco / Tempo | Narração Exata | Sugestão Visual (Alternando 40% Gráfico/Mapa, 30% Domínio Público/Stock, 20% Ilustração IA, 10% Recorte Anotado) | Termo de Busca em Inglês / Tipo de Licença |

Regras:
- Nunca coloque duas imagens estáticas de IA em sequência sem variar com mapa, dado animado ou B-roll real.
- Para cada cena que sugerir ilustração IA, gere o prompt já usando meu estilo fixo: "[COLE SEU SUFIXO DE ESTILO AQUI]".

Roteiro:
[COLE AQUI]
```

## 13. Arquiteto de System Prompt + Saída JSON Estruturada (Para n8n / API)

```text
Converta a tarefa editorial abaixo em um par pronto para rodar via API (OpenRouter / Gemini Flash / Ollama no n8n) com custo mínimo e zero quebra de JSON:
1. SYSTEM PROMPT fixo (otimizado para Prompt Caching: todas as regras permanentes, proibições e tom de voz no topo).
2. USER PROMPT com variáveis `{{tema}}` e `{{fonte}}` no final.
3. JSON Schema estrito com os campos exatos que o modelo deve devolver (sem texto solto nem blocos Markdown ```json).

Tarefa que quero automatizar:
[DESCREVA AQUI]
```
