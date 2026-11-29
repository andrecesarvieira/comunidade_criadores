# Fontes e Radar Automatizado

Este documento descreve como mantemos a base de conhecimento sempre atualizada de forma **automatizada e auditável**.

## Fonte Única da Verdade

Todas as fontes monitoradas ficam em [`sources/fontes.json`](sources/fontes.json). A partir desse arquivo são gerados e alimentados:

1. **Arquivo OPML ([`sources/fontes.opml`](sources/fontes.opml)):** pronto para importar em qualquer leitor RSS (Feedly, Inoreader, FreshRSS, NetNewsWire).
   - Regere com: `npm run sources:opml`
2. **Radar Semanal Automatizado (`scripts/fetch-radar.mjs`):** coleta todos os feeds RSS/Atom ativos dos últimos 7 dias e gera um resumo organizado por categoria.
   - Rode localmente com: `npm run radar:run`
   - No GitHub Actions (`.github/workflows/radar-semanal.yml`), roda toda segunda-feira e abre automaticamente uma **Issue de triagem** com as novidades da semana.
3. **Detector de Conteúdo Desatualizado (`scripts/check-stale.mjs`):** verifica o campo `ultima_revisao` no frontmatter de todas as páginas em `docs/` e lista arquivos sem revisão há mais de 180 dias.
   - Rode localmente com: `npm run docs:stale`
   - No GitHub Actions (`.github/workflows/check-stale.yml`), roda no dia 1º de cada mês e abre uma **Issue de manutenção**.

---

## Como adicionar uma nova fonte

1. Edite [`sources/fontes.json`](sources/fontes.json) seguindo o padrão existente (`id`, `nome`, `categoria`, `tipo`, `url`, `feed_url`, `prioridade`, `ativo`).
2. Rode `npm run sources:opml` para atualizar o arquivo OPML.
3. Teste a coleta com `npm run radar:run`.
4. Abra um Pull Request.

---

## Integração futura com n8n / Agentes

Como `sources/fontes.json` é estruturado e `scripts/fetch-radar.mjs` suporta saída em Markdown ou JSON (`--json`), o mesmo radar pode alimentar diretamente:
- Um fluxo no **n8n** que resume os itens com LLM e cria rascunhos de PR;
- Um canal de curadoria no Discord/Telegram;
- Uma newsletter semanal automática da comunidade.
