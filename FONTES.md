# Fontes e Radar Automatizado

Este documento descreve como mantemos o monitoramento de novidades de forma **auditável** a partir da fonte única de verdade [`sources/fontes.json`](sources/fontes.json).

## Fonte Única da Verdade e Contagens Reais

Em [`sources/fontes.json`](sources/fontes.json), nem toda fonte cadastrada possui feed RSS/Atom e nem todo feed entra na coleta semanal padrão no CI. A mesma regra usada por [`scripts/fetch-radar.mjs`](scripts/fetch-radar.mjs) e pelo painel da página inicial (`docs/.vitepress/data/stats.data.ts`) separa **3 indicadores distintos**:

1. **Fontes ativas cadastradas (`ativo: true`):** **18 fontes** (inclui páginas web/benchmarks/políticas sem feed RSS, como Anthropic News, The Batch, LMArena, Artificial Analysis e YouTube AI Policy).
2. **Fontes ativas com feed RSS/Atom (`ativo: true` e `feed_url != null`):** **13 fontes** — todas exportadas para o arquivo OPML ([`sources/fontes.opml`](sources/fontes.opml)) para uso em leitores pessoais.
3. **Feeds selecionados para a coleta semanal padrão (`ativo: true`, `feed_url != null` e `coletar_no_ci !== false`):** **9 feeds** — os 4 feeds do Reddit (`r/LocalLLaMA`, `r/comfyui`, `r/aivideo`, `r/n8n`) ficam marcados com `"coletar_no_ci": false` para evitar bloqueios HTTP 429/404 em runners de CI (podem ser incluídos localmente rodando `node scripts/fetch-radar.mjs --all`).

> **Regra de honestidade sobre coleta:** o cadastro de 9 feeds selecionados **não significa êxito automático de coleta**. O sucesso ou erro de cada feed só pode ser afirmado a partir do registro real de uma execução (`radar-digest.md` ou log do workflow).

---

## Automação configurada no repositório

1. **Arquivo OPML ([`sources/fontes.opml`](sources/fontes.opml)):** pronto para importar em qualquer leitor RSS (Feedly, Inoreader, FreshRSS, NetNewsWire).
   - Regere com: `npm run sources:opml`
2. **Radar Semanal (`scripts/fetch-radar.mjs` + `.github/workflows/radar-semanal.yml`):** configurado para rodar toda segunda-feira às 09:00 UTC e registrar na saída quantos feeds foram selecionados, quantos responderam sem erro e quantos falharam.
   - Rode localmente com: `npm run radar:run` (ou `node scripts/fetch-radar.mjs --all` para incluir Reddit localmente)
3. **Detector de Conteúdo Desatualizado (`scripts/check-stale.mjs` + `.github/workflows/check-stale.yml`):** verifica o campo `ultima_revisao` no frontmatter de todas as páginas em `docs/` e lista arquivos sem revisão há mais de 180 dias (agendado para o dia 1º de cada mês).
   - Rode localmente com: `npm run docs:stale`

---

## Como adicionar uma nova fonte

1. Edite [`sources/fontes.json`](sources/fontes.json) seguindo o padrão existente (`id`, `nome`, `categoria`, `tipo`, `url`, `feed_url`, `prioridade`, `ativo` e opcionalmente `coletar_no_ci`).
2. Rode `npm run sources:opml` para atualizar o arquivo OPML.
3. Teste a coleta com `npm run radar:run` e confira se o novo feed responde sem erro.
4. Abra um Pull Request.
