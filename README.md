# IA para Criadores — Base de Conhecimento Gratuita

> A maior base de conhecimento gratuita, aberta e prática sobre o uso de Inteligência Artificial na criação de conteúdo.

🌐 **Acesse o site da base de conhecimento:** https://andrecesarvieira.github.io/comunidade_criadores/

Este projeto nasceu para ajudar criadores de conteúdo — do iniciante absoluto ao avançado — a usar IA de forma **prática, ética e autoral**, sem hype, sem paywall e sem links de afiliado disfarçados.

---

## O que você encontra aqui

| Seção | Descrição |
| :--- | :--- |
| [Trilhas de Aprendizado](docs/trilhas/index.md) | 7 trilhas guiadas por objetivo e nível de experiência |
| [00. Fundamentos](docs/00-fundamentos/index.md) | Conceitos, engenharia de prompt, ética e direitos autorais |
| [01. Estratégia e Pesquisa](docs/01-estrategia-pesquisa/index.md) | Nicho, pautas, tendências, calendário editorial e SEO/AEO |
| [02. Texto e Roteiros](docs/02-texto-e-roteiros/index.md) | Copy, roteiros, newsletters, carrosséis e tom de voz |
| [03. Imagem e Design](docs/03-imagem-e-design/index.md) | Thumbnails, identidade visual, consistência e edição |
| [04. Vídeo e Animação](docs/04-video-e-animacao/index.md) | Geração de vídeo, cortes automáticos, legendas e B-roll |
| [05. Áudio e Voz](docs/05-audio-e-voz/index.md) | Limpeza de áudio, TTS, clonagem de voz, podcasts e trilhas |
| [06. Automação e Agentes](docs/06-automacao-e-agentes/index.md) | Fluxos (n8n/Make), agentes e repurposing em escala |
| [07. Catálogo de Ferramentas, Blueprints e Vídeos](docs/07-ferramentas/index.md) | Comparativos honestos, [Central de Blueprints](docs/07-ferramentas/central-de-blueprints.md) (16 arquivos gratuitos) e [Curadoria de Vídeos](docs/07-ferramentas/videos-auditados.md) |
| [08. Prompts e Templates](docs/08-prompts-e-templates/index.md) | 22 prompts estruturados (9 básicos + 13 avançados) prontos para copiar |
| [09. Workflows Práticos](docs/09-workflows-praticos/index.md) | Processos completos ponta a ponta (YouTube, Podcast 1→10, 7 Shorts em 1 Tarde) |
| [10. Glossário](docs/10-glossario/index.md) | 52 termos de IA, áudio, vídeo, avatares e monetização traduzidos (A–Z) |
| [11. Canais Dark (Sem Paywall)](docs/11-canais-dark/index.md) | Playbooks de Canal Dark R$ 0, packaging, B-roll/direitos autorais, políticas YPP, custos reais e terceirização |
| [12. Avatares Digitais (Sem Paywall)](docs/12-avatares-digitais/index.md) | Playbooks de Avatar Digital (nuvem vs. local ComfyUI/LoRA/Lip-Sync), V2V, VTubing/lives, segurança e UGC |
| [13. Criação 100% pelo Celular](docs/13-criacao-pelo-celular/index.md) | Gravação, iluminação, áudio, edição, legendas e piloto guiado de vídeo autoral de 45s (R$ 0) |
| [14. Provedores e Modelos de IA](docs/14-provedores-e-modelos-de-ia/index.md) | OpenAI, Anthropic, Google, xAI, Perplexity, modelos abertos, multimodais, privacidade e simulador de API |

---

## Automações e Auditoria do Repositório

Este projeto é mantido com automações transparentes (veja [FONTES.md](FONTES.md) e [CURADORIA.md](CURADORIA.md)):

```bash
npm run docs:dev          # Sobe o site localmente com busca e Mermaid
npm run docs:build        # Valida links internos e gera o build de produção
npm run sources:opml      # Atualiza sources/fontes.opml a partir de sources/fontes.json
npm run radar:run         # Coleta novidades dos 9 feeds selecionados em sources/fontes.json (--all inclui Reddit)
npm run docs:stale        # Verifica páginas sem revisão há mais de 180 dias
npm run audit:video -- URL # Faz triagem da transcrição + descrição + links de 1 vídeo do YouTube
npm run youtube:pipeline  # Pesquisa/tria vídeos (PT/EN) preservando decisões humanas e gera videos-auditados.md
```

---

## Como contribuir

Qualquer pessoa pode contribuir — **mesmo sem saber Git ou programação**!

- **Sem usar Git:** abra uma Issue usando nossos formulários prontos para sugerir uma ferramenta, enviar um prompt ou pedir um guia.
- **Via Pull Request:** consulte o [CONTRIBUTING.md](CONTRIBUTING.md) e use os modelos em [`templates/`](templates/).

Veja o [ROADMAP.md](ROADMAP.md) para encontrar temas prioritários abertos para contribuição.

---

## Licença

- **Conteúdo (textos, guias, prompts e workflows):** [CC BY-SA 4.0](LICENSE) — você pode compartilhar e adaptar, dando os créditos e mantendo a mesma licença aberta.
- **Código e configurações do site:** Licença MIT.
