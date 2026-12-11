# Comunidade IA Google — Base de Conhecimento Gratuita

> Base de conhecimento aberta, gratuita e prática dedicada exclusivamente ao ecossistema de Inteligência Artificial do Google: **Gemini**, **Google Flow**, **Veo**, **Whisk**, **Nano Banana 3**, **NotebookLM**, **Lyria / Flow Music**, **Google Vids**, **YouTube IA**, **Google AI Studio**, **Gemma** e **Google Labs**.

🌐 **Acesse o site:** https://andrecesarvieira.github.io/comunidade_criadores/

Projeto independente e aberto (licença CC BY-SA 4.0), sem paywall, sem hype e sem links de afiliado — focado nos planos, limites e ferramentas reais disponíveis no Brasil.

---

## O que você encontra aqui

| Módulo | Descrição |
| :--- | :--- |
| [Trilhas Guiadas](docs/trilhas/index.md) | 5 trilhas passo a passo por objetivo dentro do ecossistema Google IA |
| [01. Ecossistema e Planos](docs/01-ecossistema-e-planos/index.md) | Planos no Brasil (Gratuito, Plus, Pro, Ultra e API), mapa de modelos Google, prompt engineering, privacidade e SynthID |
| [02. Gemini e Workspace](docs/02-gemini-e-workspace/index.md) | Gems e tom de voz, Canvas, Deep Research, Gemini Live e integração com Docs, Gmail, Planilhas e Drive |
| [03. NotebookLM](docs/03-notebooklm/index.md) | Pesquisa fiel a fontes (50 a 600 fontes), Audio Overviews (podcasts), Video Overviews e AI Shorts |
| [04. Google Flow, Veo e Whisk](docs/04-google-flow-e-video/index.md) | Primeiro vídeo em 6 etapas no Google Flow, Scene Builder, Flow Agent, controle de câmera, créditos e consistência no Whisk |
| [05. Imagem, Voz e Música](docs/05-imagem-voz-e-musica/index.md) | Capas e edição no Nano Banana 3, narração por IA grátis no Google AI Studio (TTS) e trilhas no Lyria / Flow Music / MusicFX |
| [06. Google Vids e YouTube IA](docs/06-vids-e-youtube/index.md) | Vídeos no Google Vids com Veo, edição e legendas grátis no YouTube Create, Ask Studio, Teste A/B e políticas YPP / selo de IA |
| [07. AI Studio, API e Gemma](docs/07-ai-studio-api-e-gemma/index.md) | Playbook do Google AI Studio, Simulador de Custos Google (Planos vs. Gemini API), Context Caching, Batch API e Gemma aberto |
| [08. Google Labs e Agentes](docs/08-labs-e-agentes/index.md) | Opal, Pomelli, Mixboard, Stitch, Firebase Studio, Gemini CLI, Jules e Google Antigravity |
| [09. Biblioteca e Vídeos](docs/09-biblioteca/index.md) | Catálogo de ferramentas Google por objetivo, curadoria de vídeos no YouTube, prompts/Gems prontos, templates e glossário A–Z |

---

## Comandos do repositório

```bash
npm run dev                # Sobe o site Astro localmente (alias: npm run docs:dev)
npm run build              # Gera o build estático em dist/ (alias: npm run docs:build)
npm run preview            # Visualiza o build de produção localmente
npm run sources:opml       # Atualiza sources/fontes.opml a partir de sources/fontes.json
npm run radar:run          # Coleta novidades dos feeds oficiais Google/YouTube
npm run docs:stale         # Verifica páginas sem revisão há mais de 180 dias
npm run test:curadoria     # Executa os testes automatizados da curadoria de vídeos
npm run youtube:pipeline   # Pesquisa/tria vídeos Google (PT/EN) e regenera docs/09-biblioteca/videos-google.md
```

---

## Como contribuir

Qualquer pessoa pode contribuir — **mesmo sem saber Git ou programação**! Consulte [CONTRIBUTING.md](CONTRIBUTING.md) e [CURADORIA.md](CURADORIA.md).

## Licença

- **Conteúdo (textos, guias, prompts e templates):** [CC BY-SA 4.0](LICENSE)
- **Código e configurações do site:** Licença MIT
