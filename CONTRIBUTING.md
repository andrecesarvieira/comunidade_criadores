# Como Contribuir

Obrigado pelo interesse em fortalecer a maior base de conhecimento gratuita sobre IA na criação de conteúdo! Toda contribuição é bem-vinda: novos guias, prompts testados, comparativos de ferramentas, correções de português, atualização de conteúdo antigo ou traduções.

---

## 1. Contribuir SEM saber Git (mais fácil)

Você não precisa instalar nada nem usar linha de comando:

1. Vá até a aba **Issues** do repositório no GitHub.
2. Clique em **New Issue**.
3. Escolha o formulário correspondente:
   - **Relatar Teste Prático de Guia ou Piloto** *(conte qual guia e ferramenta usou, até onde chegou e onde travou — base para a validação comunitária)*
   - **Sugerir Ferramenta**
   - **Enviar Prompt Testado**
   - **Sugerir Novo Guia ou Workflow**
   - **Reportar Conteúdo Desatualizado**
4. Preencha os campos e envie — a equipe e a comunidade transformam sua contribuição em página do site com os devidos créditos!

---

## 2. Contribuir via Pull Request

1. Faça um **Fork** do repositório e crie uma branch descritiva (ex.: `feat/guia-thumbnails-ctr` ou `fix/links-ferramentas`).
2. Escolha o modelo adequado na pasta [`templates/`](templates/):
   - `templates/artigo.md` — guias e tutoriais
   - `templates/prompt.md` — prompts prontos para copiar
   - `templates/ferramenta.md` — entrada no catálogo de ferramentas
   - `templates/workflow.md` — fluxo completo passo a passo
3. Salve o arquivo dentro da pasta correspondente em `docs/` usando nomes em minúsculas e hífens (ex.: `docs/03-imagem-e-design/thumbnails-alto-ctr.md`).
4. Preencha o cabeçalho (frontmatter YAML) no topo do arquivo:

```yaml
---
title: Título claro e objetivo
description: Resumo em 1 frase para busca e SEO.
nivel: iniciante # iniciante | intermediario | avancado | todos
ultima_revisao: 2026-11-28
tags: [tag1, tag2]
---
```

5. Se adicionou uma nova página, adicione o link na barra lateral em `docs/.vitepress/config.mts` (ou avise no PR que ajudamos).
6. Rode `npm run docs:build` para garantir que não há links quebrados.
7. Abra o **Pull Request** preenchendo o checklist.

---

## Padrões Editoriais

- **Prático acima de teórico:** sempre que possível, inclua exemplos reais (*antes/depois* ou *prompt → resultado*).
- **Zero spam ou afiliados:** não aceitamos links de afiliado, autopromoção disfarçada ou textos promocionais de ferramentas.
- **Linguagem clara:** escreva em Português (PT-BR) acessível; explique termos técnicos na primeira menção ou adicione ao `10-glossario`.
- **Honestidade sobre limites:** mencione custos, limitações e alternativas gratuitas/open-source sempre que existirem.
