import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'

export default withMermaid(defineConfig({
  base: '/comunidade_criadores/',
  title: 'IA para Criadores',
  description: 'A maior base de conhecimento gratuita e aberta sobre o uso de Inteligência Artificial na criação de conteúdo.',
  cleanUrls: true,
  lastUpdated: true,

  // Estrutura preparada para internacionalização (PT-BR na raiz; idiomas futuros em docs/<lang>/)
  locales: {
    root: {
      label: 'Português (BR)',
      lang: 'pt-BR',
      themeConfig: {
        nav: [
          { text: 'Comece Aqui', link: '/00-fundamentos/' },
          { text: 'Trilhas', link: '/trilhas/' },
          { text: 'Canais Dark & Avatares', link: '/11-canais-dark-e-avatares/' },
          { text: 'Prompts', link: '/08-prompts-e-templates/' },
          { text: 'Ferramentas', link: '/07-ferramentas/' }
        ],

        sidebar: [
          {
            text: 'Guia Inicial',
            items: [
              { text: 'Trilhas de Aprendizado', link: '/trilhas/' },
              { text: '00. Fundamentos (Visão Geral)', link: '/00-fundamentos/' },
              { text: 'Modelos, Capacidades e Custos', link: '/00-fundamentos/modelos-capacidades-e-custos' },
              { text: 'IA Local e Hardware (VRAM)', link: '/00-fundamentos/ia-local-e-hardware' },
              { text: 'Engenharia de Prompt na Prática', link: '/00-fundamentos/engenharia-de-prompt' },
              { text: 'Ética, Direitos Autorais e Regras', link: '/00-fundamentos/etica-direitos-autorais-e-transparencia' }
            ]
          },
          {
            text: 'Jornada de Criação',
            items: [
              { text: '01. Estratégia e Pesquisa', link: '/01-estrategia-pesquisa/' },
              { text: 'Nicho, Persona e Pautas', link: '/01-estrategia-pesquisa/nicho-persona-e-pautas' },
              { text: 'SEO e AEO com IA', link: '/01-estrategia-pesquisa/seo-e-aeo-com-ia' },
              { text: 'Analytics, CTR e Retenção', link: '/01-estrategia-pesquisa/analytics-e-retencao-com-ia' },
              { text: '02. Texto e Roteiros', link: '/02-texto-e-roteiros/' },
              { text: 'Roteiros (YouTube e Curtos)', link: '/02-texto-e-roteiros/roteiros-youtube-e-videos-curtos' },
              { text: 'Tom de Voz e Desrobotização', link: '/02-texto-e-roteiros/tom-de-voz-e-desrobotizacao' },
              { text: '03. Imagem e Design', link: '/03-imagem-e-design/' },
              { text: 'Prompts Visuais e Thumbnails', link: '/03-imagem-e-design/prompts-visuais-e-thumbnails' },
              { text: '04. Vídeo e Animação', link: '/04-video-e-animacao/' },
              { text: 'Geração e Edição de Vídeo', link: '/04-video-e-animacao/geracao-e-edicao-de-video' },
              { text: 'Playbook: Whisper, Legendas e Cortes', link: '/04-video-e-animacao/playbook-whisper-legendas-e-cortes' },
              { text: 'Lives, Dublagem e Acessibilidade', link: '/04-video-e-animacao/lives-dublagem-e-acessibilidade' },
              { text: '05. Áudio e Voz', link: '/05-audio-e-voz/' },
              { text: 'Playbook: Áudio de Estúdio R$ 0', link: '/05-audio-e-voz/playbook-audio-estudio-gratis' },
              { text: 'Limpeza, TTS e Podcasts', link: '/05-audio-e-voz/audio-limpeza-tts-e-podcasts' },
              { text: 'Música, Trilhas e SFX', link: '/05-audio-e-voz/musica-trilhas-e-sfx' },
              { text: '06. Automação e Agentes', link: '/06-automacao-e-agentes/' },
              { text: 'Playbook: n8n Repurposing (JSON)', link: '/06-automacao-e-agentes/playbook-n8n-repurposing' },
              { text: 'Repurposing e Fluxos n8n', link: '/06-automacao-e-agentes/repurposing-e-fluxos-n8n' }
            ]
          },
          {
            text: 'Sem Paywall (Anti-Hype)',
            items: [
              { text: '11. Visão Geral (Manifesto)', link: '/11-canais-dark-e-avatares/' },
              { text: 'Monetização Real para Criadores', link: '/11-canais-dark-e-avatares/monetizacao-real-para-criadores' },
              { text: 'Canal Dark na Prática', link: '/11-canais-dark-e-avatares/canal-dark-na-pratica' },
              { text: 'Avatar de Autoridade Digital', link: '/11-canais-dark-e-avatares/avatar-autoridade-digital' },
              { text: 'Fábrica de Cortes e Clipes', link: '/11-canais-dark-e-avatares/cortes-e-clipes-virais' },
              { text: 'E-books, PLRs e Infoprodutos', link: '/11-canais-dark-e-avatares/ebooks-e-infoprodutos-com-ia' },
              { text: 'Perfis Temáticos e Carrosséis', link: '/11-canais-dark-e-avatares/perfis-tematicos-e-carrosseis' },
              { text: 'UGC e Anúncios de Produtos', link: '/11-canais-dark-e-avatares/ugc-e-anuncios-com-ia' },
              { text: 'Checklist Anti-Ilusão', link: '/11-canais-dark-e-avatares/detector-de-promessas-falsas' }
            ]
          },
          {
            text: 'Recursos Práticos',
            items: [
              { text: '07. Catálogo de Ferramentas', link: '/07-ferramentas/' },
              { text: 'Comparativo Gratuito & Freemium', link: '/07-ferramentas/catalogo-gratuito-e-freemium' },
              { text: 'Vídeos Auditados (Transcrição)', link: '/07-ferramentas/videos-auditados' },
              { text: 'Canais Confiáveis no YouTube', link: '/07-ferramentas/referencias-e-canais-youtube' },
              { text: '08. Prompts e Templates', link: '/08-prompts-e-templates/' },
              { text: 'Biblioteca de Prompts Prontos', link: '/08-prompts-e-templates/biblioteca-de-prompts' },
              { text: '09. Workflows Práticos', link: '/09-workflows-praticos/' },
              { text: 'Do Tema ao Vídeo no YouTube', link: '/09-workflows-praticos/do-tema-ao-video-youtube' },
              { text: '1 Podcast em 10 Peças', link: '/09-workflows-praticos/podcast-em-10-pecas' },
              { text: '10. Glossário', link: '/10-glossario/' }
            ]
          }
        ],

        outline: {
          label: 'Nesta página',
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
        sidebarMenuLabel: 'Menu',
        returnToTopLabel: 'Voltar ao topo',

        footer: {
          message: 'Conteúdo aberto sob licença CC BY-SA 4.0. Feito pela comunidade para criadores.',
          copyright: 'IA para Criadores — Base de Conhecimento Gratuita'
        }
      }
    }
    // Exemplo para adicionar inglês no futuro:
    // en: {
    //   label: 'English',
    //   lang: 'en-US',
    //   link: '/en/'
    // }
  },

  themeConfig: {
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: 'Buscar',
            buttonAriaLabel: 'Buscar na base de conhecimento'
          },
          modal: {
            noResultsText: 'Nenhum resultado encontrado para',
            resetButtonTitle: 'Limpar busca',
            footer: {
              selectText: 'selecionar',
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
