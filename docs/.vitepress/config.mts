import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'

export default withMermaid(defineConfig({
  base: '/comunidade_criadores/',
  title: 'IA para Criadores',
  description: 'Guias práticos e gratuitos para criar vídeos, roteiros e artes usando serviços de IA online, além de área dedicada para IA local no computador.',
  cleanUrls: true,
  lastUpdated: true,

  // Estrutura preparada para internacionalização (PT-BR na raiz; idiomas futuros em docs/<lang>/)
  locales: {
    root: {
      label: 'Português (BR)',
      lang: 'pt-BR',
      themeConfig: {
        nav: [
          { text: 'Ferramentas', link: '/07-ferramentas/catalogo-gratuito-e-freemium' },
          { text: 'Celular', link: '/13-criacao-pelo-celular/piloto-video-45s-celular' },
          { text: 'IA local', link: '/ia-local/' },
          { text: 'Novidades', link: '/novidades' },
          { text: 'Índice', link: '/indice' }
        ],

        sidebar: [
          {
            text: 'Comece por aqui',
            collapsed: false,
            items: [
              { text: 'Índice completo', link: '/indice' },
              { text: 'Trilhas guiadas (7)', link: '/trilhas/' },
              { text: 'Últimas atualizações', link: '/novidades' }
            ]
          },
          {
            text: '00. Fundamentos',
            link: '/00-fundamentos/',
            collapsed: true,
            items: [
              { text: 'Modelos e custos', link: '/00-fundamentos/modelos-capacidades-e-custos' },
              { text: 'Engenharia de prompt', link: '/00-fundamentos/engenharia-de-prompt' },
              { text: 'Ética e direitos autorais', link: '/00-fundamentos/etica-direitos-autorais-e-transparencia' }
            ]
          },
          {
            text: '01. Estratégia e Pesquisa',
            link: '/01-estrategia-pesquisa/',
            collapsed: true,
            items: [
              { text: 'Nicho, persona e pautas', link: '/01-estrategia-pesquisa/nicho-persona-e-pautas' },
              { text: 'Pesquisa e checagem', link: '/01-estrategia-pesquisa/playbook-pesquisa-e-verificacao' },
              { text: 'Sistema editorial', link: '/01-estrategia-pesquisa/sistema-editorial-segundo-cerebro' },
              { text: 'SEO e AEO com IA', link: '/01-estrategia-pesquisa/seo-e-aeo-com-ia' },
              { text: 'Analytics e retenção', link: '/01-estrategia-pesquisa/analytics-e-retencao-com-ia' }
            ]
          },
          {
            text: '02. Texto e Roteiros',
            link: '/02-texto-e-roteiros/',
            collapsed: true,
            items: [
              { text: 'Roteiros de vídeo', link: '/02-texto-e-roteiros/roteiros-youtube-e-videos-curtos' },
              { text: 'Newsletter e LinkedIn', link: '/02-texto-e-roteiros/playbook-newsletter-e-linkedin' },
              { text: 'Tom de voz natural', link: '/02-texto-e-roteiros/tom-de-voz-e-desrobotizacao' }
            ]
          },
          {
            text: '03. Imagem e Design',
            link: '/03-imagem-e-design/',
            collapsed: true,
            items: [
              { text: 'Thumbnail no Photopea', link: '/03-imagem-e-design/playbook-thumbnail-photopea' },
              { text: 'Fotografia de produto', link: '/03-imagem-e-design/playbook-fotografia-produto-ecommerce' },
              { text: 'Prompts visuais e capas', link: '/03-imagem-e-design/prompts-visuais-e-thumbnails' }
            ]
          },
          {
            text: '04. Vídeo e Edição',
            link: '/04-video-e-animacao/',
            collapsed: true,
            items: [
              { text: 'DaVinci Resolve grátis', link: '/04-video-e-animacao/playbook-davinci-resolve-criadores' },
              { text: 'OBS Studio e microfone', link: '/04-video-e-animacao/playbook-obs-microfone-e-gravacao' },
              { text: 'Gráficos animados', link: '/04-video-e-animacao/playbook-graficos-animados-e-explicativos' },
              { text: 'Geração e edição de vídeo', link: '/04-video-e-animacao/geracao-e-edicao-de-video' },
              { text: 'Lives e acessibilidade', link: '/04-video-e-animacao/lives-dublagem-e-acessibilidade' }
            ]
          },
          {
            text: '05. Áudio e Voz',
            link: '/05-audio-e-voz/',
            collapsed: true,
            items: [
              { text: 'Áudio limpo (-14 LUFS)', link: '/05-audio-e-voz/playbook-audio-estudio-gratis' },
              { text: 'Limpeza, voz e podcasts', link: '/05-audio-e-voz/audio-limpeza-tts-e-podcasts' },
              { text: 'Música, trilhas e SFX', link: '/05-audio-e-voz/musica-trilhas-e-sfx' }
            ]
          },
          {
            text: '06. Automação e APIs',
            link: '/06-automacao-e-agentes/',
            collapsed: true,
            items: [
              { text: 'n8n: 1 vídeo em 5 formatos', link: '/06-automacao-e-agentes/playbook-n8n-repurposing' },
              { text: 'n8n: radar de pautas RSS', link: '/06-automacao-e-agentes/playbook-n8n-radar-pautas' },
              { text: 'MCP para criadores', link: '/06-automacao-e-agentes/playbook-mcp-para-criadores' },
              { text: 'Fluxos e revisão humana', link: '/06-automacao-e-agentes/repurposing-e-fluxos-n8n' }
            ]
          },
          {
            text: '07. Ferramentas e Vídeos',
            link: '/07-ferramentas/',
            collapsed: true,
            items: [
              { text: 'Central de blueprints', link: '/07-ferramentas/central-de-blueprints' },
              { text: 'Catálogo por tarefa', link: '/07-ferramentas/catalogo-gratuito-e-freemium' },
              { text: 'Curadoria de vídeos', link: '/07-ferramentas/videos-auditados' },
              { text: 'Canais de referência', link: '/07-ferramentas/referencias-e-canais-youtube' }
            ]
          },
          {
            text: '08. Prompts e Templates',
            link: '/08-prompts-e-templates/',
            collapsed: true,
            items: [
              { text: 'Biblioteca de prompts', link: '/08-prompts-e-templates/biblioteca-de-prompts' },
              { text: 'Prompts por formato (13)', link: '/08-prompts-e-templates/prompts-por-nicho-e-formato' }
            ]
          },
          {
            text: '09. Workflows Práticos',
            link: '/09-workflows-praticos/',
            collapsed: true,
            items: [
              { text: 'Do tema ao vídeo YouTube', link: '/09-workflows-praticos/do-tema-ao-video-youtube' },
              { text: '1 podcast em 10 peças', link: '/09-workflows-praticos/podcast-em-10-pecas' },
              { text: '7 vídeos curtos em 1 tarde', link: '/09-workflows-praticos/workflow-shorts-e-reels-em-lote' }
            ]
          },
          {
            text: '10. Glossário (A–Z)',
            link: '/10-glossario/'
          },
          {
            text: '11. Canais Dark',
            link: '/11-canais-dark/',
            collapsed: true,
            items: [
              { text: 'Canal Dark do zero (R$ 0)', link: '/11-canais-dark/playbook-canal-dark-do-zero' },
              { text: 'Matriz de 20 nichos', link: '/11-canais-dark/matriz-de-nichos-canal-dark' },
              { text: 'Storytelling e retenção', link: '/11-canais-dark/storytelling-e-retencao-canal-dark' },
              { text: 'Títulos e thumbnails', link: '/11-canais-dark/packaging-titulos-e-thumbnails-canal-dark' },
              { text: 'B-Roll e direitos autorais', link: '/11-canais-dark/b-roll-acervo-visual-e-direitos-autorais-dark' },
              { text: 'Escala e terceirização', link: '/11-canais-dark/producao-em-escala-e-operacao-canal-dark' },
              { text: 'Plano de 90 dias (30 vídeos)', link: '/11-canais-dark/plano-90-dias-30-videos-canal-dark' },
              { text: 'Inglês e espanhol', link: '/11-canais-dark/canal-dark-multilingue-ingles-espanhol' },
              { text: 'Políticas e monetização', link: '/11-canais-dark/politicas-monetizacao-e-desmonetizacao' },
              { text: 'Custos e calculadora', link: '/11-canais-dark/custos-reais-canal-dark-e-avatar' },
              { text: 'Monetização para criadores', link: '/11-canais-dark/monetizacao-real-para-criadores' },
              { text: 'Canal Dark (resumo)', link: '/11-canais-dark/canal-dark-na-pratica' },
              { text: 'Cortes e clipes', link: '/11-canais-dark/cortes-e-clipes-virais' },
              { text: 'E-books e infoprodutos', link: '/11-canais-dark/ebooks-e-infoprodutos-com-ia' },
              { text: 'Perfis e carrosséis', link: '/11-canais-dark/perfis-tematicos-e-carrosseis' },
              { text: 'Checklist anti-ilusão', link: '/11-canais-dark/detector-de-promessas-falsas' }
            ]
          },
          {
            text: '12. Avatares Digitais',
            link: '/12-avatares-digitais/',
            collapsed: true,
            items: [
              { text: 'Avatar (nuvem vs. local)', link: '/12-avatares-digitais/playbook-avatar-digital-na-pratica' },
              { text: 'Corpo inteiro e movimento', link: '/12-avatares-digitais/video-to-video-e-movimento-corporal-avatar' },
              { text: 'Lives e VTubing (R$ 0)', link: '/12-avatares-digitais/avatar-em-tempo-real-lives-e-vtuber' },
              { text: 'Voz e clonagem ética', link: '/12-avatares-digitais/voz-e-clonagem-etica-para-avatares' },
              { text: 'Segurança e deepfakes', link: '/12-avatares-digitais/seguranca-identidade-e-protecao-contra-deepfake' },
              { text: 'Custos de avatar digital', link: '/12-avatares-digitais/custos-reais-avatar-digital' },
              { text: 'Conceitos e limites', link: '/12-avatares-digitais/avatar-autoridade-digital' },
              { text: 'UGC e anúncios', link: '/12-avatares-digitais/ugc-e-anuncios-com-ia' }
            ]
          },
          {
            text: '13. Criação pelo Celular',
            link: '/13-criacao-pelo-celular/',
            collapsed: true,
            items: [
              { text: 'Piloto: vídeo de 45s', link: '/13-criacao-pelo-celular/piloto-video-45s-celular' },
              { text: 'Gravação, luz e áudio', link: '/13-criacao-pelo-celular/playbook-gravacao-e-audio-celular' },
              { text: 'Edição, legendas e IA', link: '/13-criacao-pelo-celular/playbook-edicao-legendas-e-thumbnails-celular' }
            ]
          },
          {
            text: '14. Provedores e Modelos de IA',
            link: '/14-provedores-e-modelos-de-ia/',
            collapsed: true,
            items: [
              { text: 'Modelos proprietários', link: '/14-provedores-e-modelos-de-ia/modelos-proprietarios-openai-anthropic-google' },
              { text: 'Modelos abertos', link: '/14-provedores-e-modelos-de-ia/modelos-abertos-qwen-deepseek-llama-gemma-mistral' },
              { text: 'Imagem, vídeo, voz e música', link: '/14-provedores-e-modelos-de-ia/provedores-multimodais-imagem-video-audio' },
              { text: 'Chat vs. API (+ Simulador)', link: '/14-provedores-e-modelos-de-ia/agregadores-apis-e-chat-vs-api' },
              { text: 'Raciocínio e limites', link: '/14-provedores-e-modelos-de-ia/raciocinio-agentes-ferramentas-e-limites-dos-llms' },
              { text: 'Privacidade e preços', link: '/14-provedores-e-modelos-de-ia/privacidade-termos-de-uso-e-custos-ocultos-ias' },
              { text: 'Qual modelo por tarefa', link: '/14-provedores-e-modelos-de-ia/matriz-qual-modelo-usar-por-tarefa' }
            ]
          },
          {
            text: 'IA local no computador',
            link: '/ia-local/',
            collapsed: true,
            items: [
              { text: 'Hardware e VRAM', link: '/00-fundamentos/ia-local-e-hardware' },
              { text: 'Ollama + Open WebUI', link: '/00-fundamentos/playbook-ollama-ia-local' },
              { text: 'ComfyUI + Flux (imagens)', link: '/03-imagem-e-design/playbook-comfyui-flux-local' },
              { text: 'Whisper e legendas locais', link: '/04-video-e-animacao/playbook-whisper-legendas-e-cortes' },
              { text: 'Voz sintética local (TTS)', link: '/05-audio-e-voz/playbook-tts-local-gratis' },
              { text: 'Treinar LoRA (avançado)', link: '/12-avatares-digitais/playbook-treinamento-lora-personagem' },
              { text: 'Lip-Sync facial local', link: '/12-avatares-digitais/playbook-lipsync-e-animacao-facial' }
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
          message: 'Conteúdo aberto sob licença CC BY-SA 4.0. Feito pela comunidade para criadores.',
          copyright: 'IA para Criadores — Base de Conhecimento Gratuita'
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
            buttonAriaLabel: 'Buscar em todos os guias da base'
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
