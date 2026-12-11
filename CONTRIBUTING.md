# Como Contribuir — Comunidade IA Google

Obrigado pelo interesse em fortalecer a base de conhecimento aberta e gratuita sobre o universo de Inteligência Artificial do Google! Toda contribuição é bem-vinda: novos guias de Gemini, Google Flow, Veo, Whisk, Nano Banana, NotebookLM, Google Vids, YouTube IA, AI Studio, Gemma ou Google Labs, além de prompts testados, correções de português e atualização de limites/preços no Brasil.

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
3. Salve o arquivo dentro da pasta correspondente em `docs/` usando nomes em minúsculas e hífens (ex.: `docs/04-google-flow-e-video/dicas-scene-builder.md`).
4. Preencha o cabeçalho (frontmatter YAML) no topo do arquivo:

```yaml
---
title: Título claro e objetivo
description: Resumo em 1 frase para busca e SEO.
ultima_revisao: 2026-12-10
tags: [google-flow, gemini]
---
```

5. Novos arquivos salvos em `docs/` entram automaticamente na busca global (`Ctrl K`), no mapa completo (`/indice`) e nas rotas do site Astro (se quiser destacar em uma trilha da Academia, edite `src/data/academyTracks.ts` ou avise no PR).
6. Rode `npm run build` (ou `npm run docs:build`) e `npm run test:curadoria` para garantir que o build e os testes passam.
7. Abra o **Pull Request** preenchendo o checklist.

---

## Padrões Editoriais

- **100% foco no ecossistema IA Google:** o conteúdo é dedicado a ferramentas, modelos e fluxos oficiais do Google (incluindo YouTube IA, Google Workspace, Google Labs e Gemma).
- **Prático acima de teórico:** sempre que possível, inclua exemplos reais (*prompt → resultado*).
- **Zero spam ou afiliados:** não aceitamos links de afiliado, autopromoção disfarçada ou promessas irreais.
- **Linguagem clara:** escreva em Português (PT-BR) acessível; explique termos técnicos na primeira menção ou adicione ao `docs/09-biblioteca/glossario-google-ia.md`.
- **Honestidade sobre limites:** mencione custos no Brasil, cotas gratuitas e diferenças entre Free Tier e Paid Tier sempre que aplicável.
