import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'

export default withMermaid(defineConfig({
  base: '/comunidade_criadores/',
  title: 'Comunidade IA Google',
  description:
    'Base de conhecimento gratuita e prática dedicada ao ecossistema de IA do Google: Gemini, Google Flow, Veo, Whisk, Nano Banana, NotebookLM, Google Vids, YouTube IA, Google AI Studio, Gemma e Google Labs.',
  cleanUrls: true,
  lastUpdated: true,
  srcExclude: ['public/**'],

  locales: {
    root: {
      label: 'Português (BR)',
      lang: 'pt-BR',
      themeConfig: {
        nav: [
          { text: 'Ferramentas Google', link: '/09-biblioteca/catalogo-ferramentas-google' },
          { text: 'Google Flow', link: '/04-google-flow-e-video/playbook-primeiro-video-google-flow' },
          { text: 'Simulador', link: '/07-ai-studio-api-e-gemma/simulador-custos-google-planos-vs-api#simulador-de-custo' },
          { text: 'Vídeos', link: '/09-biblioteca/videos-google' },
          { text: 'Índice', link: '/indice' }
        ],

        sidebar: [
          {
            text: 'Comece por aqui',
            collapsed: false,
            items: [
              { text: 'Índice completo', link: '/indice' },
              { text: 'Trilhas guiadas (5)', link: '/trilhas/' },
              { text: 'Últimas atualizações', link: '/novidades' }
            ]
          },
          {
            text: '01. Ecossistema e Planos',
            link: '/01-ecossistema-e-planos/',
            collapsed: true,
            items: [
              { text: 'Planos no Brasil e limites', link: '/01-ecossistema-e-planos/planos-e-limites-brasil' },
              { text: 'Modelos Google (Gemini, Veo, Lyria)', link: '/01-ecossistema-e-planos/modelos-google-gemini-veo-imagen-lyria' },
              { text: 'Engenharia de prompt no Gemini', link: '/01-ecossistema-e-planos/engenharia-de-prompt-gemini' },
              { text: 'Privacidade, SynthID e ética', link: '/01-ecossistema-e-planos/privacidade-synthid-e-etica' }
            ]
          },
          {
            text: '02. Gemini e Workspace',
            link: '/02-gemini-e-workspace/',
            collapsed: true,
            items: [
              { text: 'Gems e tom de voz', link: '/02-gemini-e-workspace/playbook-gems-e-tom-de-voz' },
              { text: 'Canvas, Deep Research e Live', link: '/02-gemini-e-workspace/canvas-deep-research-e-gemini-live' },
              { text: 'Gemini no Google Workspace', link: '/02-gemini-e-workspace/gemini-no-google-workspace' }
            ]
          },
          {
            text: '03. NotebookLM',
            link: '/03-notebooklm/',
            collapsed: true,
            items: [
              { text: 'Pesquisa fiel a fontes', link: '/03-notebooklm/playbook-pesquisa-com-fontes' },
              { text: 'Audio e Video Overviews', link: '/03-notebooklm/audio-overviews-e-video-overviews' }
            ]
          },
          {
            text: '04. Google Flow, Veo e Whisk',
            link: '/04-google-flow-e-video/',
            collapsed: true,
            items: [
              { text: 'Primeiro vídeo no Google Flow', link: '/04-google-flow-e-video/playbook-primeiro-video-google-flow' },
              { text: 'Scene Builder, Flow Agent e Veo', link: '/04-google-flow-e-video/scene-builder-flow-agent-e-veo' },
              { text: 'Whisk e consistência visual', link: '/04-google-flow-e-video/whisk-consistencia-visual-e-personagens' }
            ]
          },
          {
            text: '05. Imagem, Voz e Música',
            link: '/05-imagem-voz-e-musica/',
            collapsed: true,
            items: [
              { text: 'Capas e imagens (Nano Banana 3)', link: '/05-imagem-voz-e-musica/playbook-capas-e-imagens-nano-banana' },
              { text: 'Narração por IA (AI Studio TTS)', link: '/05-imagem-voz-e-musica/playbook-narracao-google-ai-studio-tts' },
              { text: 'Música e trilhas (Lyria e Flow Music)', link: '/05-imagem-voz-e-musica/musica-e-trilhas-lyria-flow-music' }
            ]
          },
          {
            text: '06. Google Vids e YouTube IA',
            link: '/06-vids-e-youtube/',
            collapsed: true,
            items: [
              { text: 'Google Vids com Veo', link: '/06-vids-e-youtube/playbook-google-vids-com-veo' },
              { text: 'YouTube Create no celular', link: '/06-vids-e-youtube/playbook-youtube-create-celular' },
              { text: 'Ask Studio, Teste A/B e retenção', link: '/06-vids-e-youtube/ask-studio-teste-ab-e-retencao' },
              { text: 'Políticas YPP e selo de IA', link: '/06-vids-e-youtube/politicas-youtube-ia-e-monetizacao' }
            ]
          },
          {
            text: '07. AI Studio, API e Gemma',
            link: '/07-ai-studio-api-e-gemma/',
            collapsed: true,
            items: [
              { text: 'Dominar o Google AI Studio', link: '/07-ai-studio-api-e-gemma/playbook-google-ai-studio' },
              { text: 'Planos vs API (+ Simulador)', link: '/07-ai-studio-api-e-gemma/simulador-custos-google-planos-vs-api' },
              { text: 'Gemma (modelos abertos Google)', link: '/07-ai-studio-api-e-gemma/gemma-modelos-abertos-google' }
            ]
          },
          {
            text: '08. Google Labs e Agentes',
            link: '/08-labs-e-agentes/',
            collapsed: true,
            items: [
              { text: 'Opal, Pomelli, Mixboard e Stitch', link: '/08-labs-e-agentes/opal-pomelli-mixboard-e-stitch' },
              { text: 'Firebase Studio, Jules e Antigravity', link: '/08-labs-e-agentes/firebase-studio-jules-e-antigravity' }
            ]
          },
          {
            text: '09. Biblioteca e Vídeos',
            link: '/09-biblioteca/',
            collapsed: true,
            items: [
              { text: 'Catálogo de ferramentas Google', link: '/09-biblioteca/catalogo-ferramentas-google' },
              { text: 'Curadoria de vídeos Google', link: '/09-biblioteca/videos-google' },
              { text: 'Prompts e Gems prontos', link: '/09-biblioteca/prompts-e-gems-prontos' },
              { text: 'Templates e downloads', link: '/09-biblioteca/templates-e-blueprints' },
              { text: 'Glossário Google IA (A–Z)', link: '/09-biblioteca/glossario-google-ia' }
            ]
          }
        ],

        outline: {
          label: 'Tópicos deste guia',
          level: [2, 3]
        },

        docFooter: {
          prev: 'Página anterior',
          next: 'Próxima página'
        },

        lastUpdated: {
          text: 'Atualizado em'
        },

        editLink: {
          pattern: 'https://github.com/andrecesarvieira/comunidade_criadores/edit/main/docs/:path',
          text: 'Editar esta página no GitHub'
        },

        darkModeSwitchLabel: 'Tema',
        lightModeSwitchTitle: 'Mudar para tema claro',
        darkModeSwitchTitle: 'Mudar para tema escuro',
        sidebarMenuLabel: 'Todos os guias',
        returnToTopLabel: 'Voltar ao topo',

        footer: {
          message: 'Conteúdo aberto sob licença CC BY-SA 4.0. Comunidade independente dedicada ao ecossistema de IA do Google.',
          copyright: 'Comunidade IA Google — Base de Conhecimento Gratuita'
        }
      }
    }
  },

  themeConfig: {
    search: {
      provider: 'local',
      options: {
        miniSearch: {
          searchOptions: {
            fuzzy: 0.15,
            prefix: true,
            boost: {
              title: 6,
              titles: 4,
              text: 1
            }
          }
        },
        translations: {
          button: {
            buttonText: 'Buscar um guia',
            buttonAriaLabel: 'Buscar em todos os guias da Comunidade IA Google'
          },
          modal: {
            noResultsText: 'Nenhum guia ou seção encontrado para',
            resetButtonTitle: 'Limpar busca',
            footer: {
              selectText: 'abrir',
              navigateText: 'navegar',
              closeText: 'fechar'
            }
          }
        }
      }
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/andrecesarvieira/comunidade_criadores' }
    ]
  }
}))
