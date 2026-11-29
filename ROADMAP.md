# Roadmap do Projeto

Este roadmap acompanha a evolução real da base de conhecimento, separando o que **já está implementado no repositório** do que **ainda depende de revisão editorial, execução prática ou participação da comunidade**.

## Fase 1 — Fundação (Concluída)

- [x] Arquitetura de pastas e taxonomia de conteúdo (`00` a `14`)
- [x] Site estático com VitePress, busca local e estrutura pronta para i18n
- [x] Governança, templates de conteúdo, Issue Forms e GitHub Actions
- [x] Radar configurável de fontes (`sources/fontes.json` com 18 fontes ativas, 13 feeds OPML e 9 selecionados na coleta semanal padrão)
- [x] Guias essenciais de `00-fundamentos` a `06-automacao-e-agentes`, `11-canais-dark`, `12-avatares-digitais`, `13-criacao-pelo-celular` e `14-provedores-e-modelos-de-ia`
- [x] Primeiros workflows ponta a ponta em `09-workflows-praticos` e 7 trilhas guiadas em `docs/trilhas/`

## Fase 2 — Playbooks, Blueprints, Indicadores e Curadoria Honesta (Concluída)

- [x] Central de Blueprints com 16 arquivos gratuitos (`.json` n8n/ComfyUI, `.yaml` LoRA, scripts `.sh`/`.ps1`, tabelas CSV de cenários e templates editoriais) com distinção entre artefatos executados e conferidos por inspeção
- [x] Playbooks técnicos com parâmetros explícitos e simuladores interativos (Hardware/VRAM, Viabilidade de Canal e Custo de API por token/cache)
- [x] Automação de alerta mensal para revisão de artigos com mais de 180 dias já configurada (`scripts/check-stale.mjs` + `.github/workflows/check-stale.yml`)
- [x] Protocolo de curadoria de vídeos com 4 estados públicos (`Conteúdo auditado`, `Triagem automática concluída`, `Em revisão` e `Reprovado`) e preservação de decisões humanas em `sources/videos-auditados.json`
- [x] Glossário completo A–Z com **52 termos técnicos**
- [x] Biblioteca expandida com **22 prompts** prontos para copiar (9 básicos + 13 avançados)
- [x] Piloto completo de criação pelo celular (vídeo autoral de ~45 segundos) + formulário de relato prático para coleta comunitária

## Fase 3 — Validação Editorial, Testes em Campo e Comunidade (Em aberto)

Estes itens dependem de **execução prática em ambientes externos, revisão humana contínua ou relatos reais de leitores**:

- [ ] **Reprodução prática e auditoria de vídeos pendentes:** testar passo a passo os vídeos atualmente em `Triagem automática concluída` e concluir a revisão dos itens em `Em revisão` (incluindo registros históricos sem transcrição)
- [ ] **Validação em ambiente real dos blueprints externos:** executar ponta a ponta os workflows de n8n (incluindo aprovação/recusa com Telegram/Notion), os grafos ComfyUI em GPU, o `ai-toolkit` YAML e o script Windows PowerShell `.ps1`
- [ ] **Selo "Testado pela Comunidade":** formulário de relato prático já pronto em `.github/ISSUE_TEMPLATE/relato-pratico.yml`, mas a atribuição do selo depende de relatos reais enviados por leitores
- [ ] **Novos templates de automação (n8n / Make) com testes reais** em `06-automacao-e-agentes`
- [ ] **Traduções futuras (Inglês `docs/en/` e Espanhol `docs/es/`):** mantidas em espera enquanto a prioridade permanece no fortalecimento da base em português (PT-BR)
