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
          { text: 'Índice Completo', link: '/indice' },
          { text: 'Comece Aqui', link: '/00-fundamentos/' },
          { text: 'Canais Dark', link: '/11-canais-dark/' },
          { text: 'Avatares Digitais', link: '/12-avatares-digitais/' },
          { text: 'Provedores IA', link: '/14-provedores-e-modelos-de-ia/' },
          { text: 'Blueprints', link: '/07-ferramentas/central-de-blueprints' }
        ],

        sidebar: [
          {
            text: 'Navegação Rápida',
            collapsed: false,
            items: [
              { text: 'Índice Completo (00 a 14)', link: '/indice' },
              { text: 'Trilhas de Aprendizado (7 Trilhas)', link: '/trilhas/' },
              { text: 'Central de Blueprints (Downloads)', link: '/07-ferramentas/central-de-blueprints' }
            ]
          },
          {
            text: '00. Fundamentos',
            link: '/00-fundamentos/',
            collapsed: true,
            items: [
              { text: 'Modelos, Capacidades e Custos', link: '/00-fundamentos/modelos-capacidades-e-custos' },
              { text: 'IA Local e Hardware (VRAM)', link: '/00-fundamentos/ia-local-e-hardware' },
              { text: 'Playbook: Ollama + Open WebUI', link: '/00-fundamentos/playbook-ollama-ia-local' },
              { text: 'Engenharia de Prompt na Prática', link: '/00-fundamentos/engenharia-de-prompt' },
              { text: 'Ética, Direitos Autorais e Regras', link: '/00-fundamentos/etica-direitos-autorais-e-transparencia' }
            ]
          },
          {
            text: '01. Estratégia e Pesquisa',
            link: '/01-estrategia-pesquisa/',
            collapsed: true,
            items: [
              { text: 'Nicho, Persona e Pautas', link: '/01-estrategia-pesquisa/nicho-persona-e-pautas' },
              { text: 'Playbook: Pesquisa e Fact-Checking', link: '/01-estrategia-pesquisa/playbook-pesquisa-e-verificacao' },
              { text: 'Sistema Editorial (Segundo Cérebro)', link: '/01-estrategia-pesquisa/sistema-editorial-segundo-cerebro' },
              { text: 'SEO e AEO com IA', link: '/01-estrategia-pesquisa/seo-e-aeo-com-ia' },
              { text: 'Analytics, CTR e Retenção', link: '/01-estrategia-pesquisa/analytics-e-retencao-com-ia' }
            ]
          },
          {
            text: '02. Texto e Roteiros',
            link: '/02-texto-e-roteiros/',
            collapsed: true,
            items: [
              { text: 'Roteiros (YouTube e Curtos)', link: '/02-texto-e-roteiros/roteiros-youtube-e-videos-curtos' },
              { text: 'Playbook: Newsletter e LinkedIn', link: '/02-texto-e-roteiros/playbook-newsletter-e-linkedin' },
              { text: 'Tom de Voz e Desrobotização', link: '/02-texto-e-roteiros/tom-de-voz-e-desrobotizacao' }
            ]
          },
          {
            text: '03. Imagem e Design',
            link: '/03-imagem-e-design/',
            collapsed: true,
            items: [
              { text: 'Playbook: ComfyUI + Flux (JSON)', link: '/03-imagem-e-design/playbook-comfyui-flux-local' },
              { text: 'Playbook: Thumbnail no Photopea', link: '/03-imagem-e-design/playbook-thumbnail-photopea' },
              { text: 'Playbook: Fotografia de Produto (R$ 0)', link: '/03-imagem-e-design/playbook-fotografia-produto-ecommerce' },
              { text: 'Prompts Visuais e Direção de Arte', link: '/03-imagem-e-design/prompts-visuais-e-thumbnails' }
            ]
          },
          {
            text: '04. Vídeo e Animação',
            link: '/04-video-e-animacao/',
            collapsed: true,
            items: [
              { text: 'Playbook: DaVinci Resolve Grátis', link: '/04-video-e-animacao/playbook-davinci-resolve-criadores' },
              { text: 'Playbook: OBS Studio + Microfone', link: '/04-video-e-animacao/playbook-obs-microfone-e-gravacao' },
              { text: 'Playbook: Whisper, Legendas e Cortes', link: '/04-video-e-animacao/playbook-whisper-legendas-e-cortes' },
              { text: 'Playbook: Gráficos Animados / Doc', link: '/04-video-e-animacao/playbook-graficos-animados-e-explicativos' },
              { text: 'Geração e Edição de Vídeo', link: '/04-video-e-animacao/geracao-e-edicao-de-video' },
              { text: 'Lives, Dublagem e Acessibilidade', link: '/04-video-e-animacao/lives-dublagem-e-acessibilidade' }
            ]
          },
          {
            text: '05. Áudio e Voz',
            link: '/05-audio-e-voz/',
            collapsed: true,
            items: [
              { text: 'Playbook: Áudio de Estúdio R$ 0', link: '/05-audio-e-voz/playbook-audio-estudio-gratis' },
              { text: 'Playbook: TTS Local Gratuito', link: '/05-audio-e-voz/playbook-tts-local-gratis' },
              { text: 'Limpeza, TTS e Podcasts', link: '/05-audio-e-voz/audio-limpeza-tts-e-podcasts' },
              { text: 'Música, Trilhas e SFX', link: '/05-audio-e-voz/musica-trilhas-e-sfx' }
            ]
          },
          {
            text: '06. Automação e Agentes',
            link: '/06-automacao-e-agentes/',
            collapsed: true,
            items: [
              { text: 'Playbook: n8n Repurposing (JSON)', link: '/06-automacao-e-agentes/playbook-n8n-repurposing' },
              { text: 'Playbook: n8n Radar RSS (JSON)', link: '/06-automacao-e-agentes/playbook-n8n-radar-pautas' },
              { text: 'Playbook: MCP para Criadores', link: '/06-automacao-e-agentes/playbook-mcp-para-criadores' },
              { text: 'Repurposing e Fluxos n8n', link: '/06-automacao-e-agentes/repurposing-e-fluxos-n8n' }
            ]
          },
          {
            text: '07. Ferramentas e Vídeos',
            link: '/07-ferramentas/',
            collapsed: true,
            items: [
              { text: 'Central de Blueprints (Downloads)', link: '/07-ferramentas/central-de-blueprints' },
              { text: 'Comparativo Gratuito & Freemium', link: '/07-ferramentas/catalogo-gratuito-e-freemium' },
              { text: 'Vídeos Auditados (Transcrição)', link: '/07-ferramentas/videos-auditados' },
              { text: 'Canais Confiáveis no YouTube', link: '/07-ferramentas/referencias-e-canais-youtube' }
            ]
          },
          {
            text: '08. Prompts e Templates',
            link: '/08-prompts-e-templates/',
            collapsed: true,
            items: [
              { text: 'Biblioteca de Prompts Prontos', link: '/08-prompts-e-templates/biblioteca-de-prompts' },
              { text: 'Prompts Avançados por Formato (13)', link: '/08-prompts-e-templates/prompts-por-nicho-e-formato' }
            ]
          },
          {
            text: '09. Workflows Práticos',
            link: '/09-workflows-praticos/',
            collapsed: true,
            items: [
              { text: 'Do Tema ao Vídeo no YouTube', link: '/09-workflows-praticos/do-tema-ao-video-youtube' },
              { text: '1 Podcast em 10 Peças', link: '/09-workflows-praticos/podcast-em-10-pecas' },
              { text: '7 Vídeos Curtos em 1 Tarde', link: '/09-workflows-praticos/workflow-shorts-e-reels-em-lote' }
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
              { text: 'Playbook: Canal Dark do Zero (R$ 0)', link: '/11-canais-dark/playbook-canal-dark-do-zero' },
              { text: 'Matriz de 20 Nichos (RPM e Risco)', link: '/11-canais-dark/matriz-de-nichos-canal-dark' },
              { text: 'Storytelling e Retenção Documental', link: '/11-canais-dark/storytelling-e-retencao-canal-dark' },
              { text: 'Packaging: Títulos, Thumbs e Teste A/B', link: '/11-canais-dark/packaging-titulos-e-thumbnails-canal-dark' },
              { text: 'B-Roll, Acervo Sem Strike e Fair Use', link: '/11-canais-dark/b-roll-acervo-visual-e-direitos-autorais-dark' },
              { text: 'Operação em Lote e Terceirização', link: '/11-canais-dark/producao-em-escala-e-operacao-canal-dark' },
              { text: 'Plano de 90 Dias (30 Vídeos)', link: '/11-canais-dark/plano-90-dias-30-videos-canal-dark' },
              { text: 'Canal Dark em Inglês e Espanhol', link: '/11-canais-dark/canal-dark-multilingue-ingles-espanhol' },
              { text: 'Políticas e Desmonetização (YPP/IA)', link: '/11-canais-dark/politicas-monetizacao-e-desmonetizacao' },
              { text: 'Custos Reais e Break-Even', link: '/11-canais-dark/custos-reais-canal-dark-e-avatar' },
              { text: 'Monetização Real para Criadores', link: '/11-canais-dark/monetizacao-real-para-criadores' },
              { text: 'Canal Dark (Resumo)', link: '/11-canais-dark/canal-dark-na-pratica' },
              { text: 'Fábrica de Cortes e Clipes', link: '/11-canais-dark/cortes-e-clipes-virais' },
              { text: 'E-books, PLRs e Infoprodutos', link: '/11-canais-dark/ebooks-e-infoprodutos-com-ia' },
              { text: 'Perfis Temáticos e Carrosséis', link: '/11-canais-dark/perfis-tematicos-e-carrosseis' },
              { text: 'Checklist Anti-Ilusão', link: '/11-canais-dark/detector-de-promessas-falsas' }
            ]
          },
          {
            text: '12. Avatares Digitais',
            link: '/12-avatares-digitais/',
            collapsed: true,
            items: [
              { text: 'Playbook: Avatar Digital (Nuvem vs Local)', link: '/12-avatares-digitais/playbook-avatar-digital-na-pratica' },
              { text: 'Playbook: Treinar LoRA (~R$ 3)', link: '/12-avatares-digitais/playbook-treinamento-lora-personagem' },
              { text: 'Playbook: Lip-Sync e Animação Facial', link: '/12-avatares-digitais/playbook-lipsync-e-animacao-facial' },
              { text: 'Corpo Inteiro, Mãos e Video-to-Video', link: '/12-avatares-digitais/video-to-video-e-movimento-corporal-avatar' },
              { text: 'Lives, Tempo Real e VTubing (R$ 0)', link: '/12-avatares-digitais/avatar-em-tempo-real-lives-e-vtuber' },
              { text: 'Voz e Clonagem Ética (F5-TTS / Real)', link: '/12-avatares-digitais/voz-e-clonagem-etica-para-avatares' },
              { text: 'Segurança, Contrato e Deepfakes', link: '/12-avatares-digitais/seguranca-identidade-e-protecao-contra-deepfake' },
              { text: 'Custos Reais de Avatar Digital', link: '/12-avatares-digitais/custos-reais-avatar-digital' },
              { text: 'Avatar Digital (Conceitos e Limites)', link: '/12-avatares-digitais/avatar-autoridade-digital' },
              { text: 'UGC e Anúncios de Produtos', link: '/12-avatares-digitais/ugc-e-anuncios-com-ia' }
            ]
          },
          {
            text: '13. Criação pelo Celular',
            link: '/13-criacao-pelo-celular/',
            collapsed: true,
            items: [
              { text: 'Playbook: Gravação, Luz e Áudio', link: '/13-criacao-pelo-celular/playbook-gravacao-e-audio-celular' },
              { text: 'Playbook: Edição, Legendas e IA', link: '/13-criacao-pelo-celular/playbook-edicao-legendas-e-thumbnails-celular' }
            ]
          },
          {
            text: '14. Provedores e Modelos (IA)',
            link: '/14-provedores-e-modelos-de-ia/',
            collapsed: true,
            items: [
              { text: 'OpenAI, Anthropic, Google, xAI e Perplexity', link: '/14-provedores-e-modelos-de-ia/modelos-proprietarios-openai-anthropic-google' },
              { text: 'Modelos Abertos (Qwen, DeepSeek, Llama...)', link: '/14-provedores-e-modelos-de-ia/modelos-abertos-qwen-deepseek-llama-gemma-mistral' },
              { text: 'Provedores: Imagem, Vídeo, Voz e Música', link: '/14-provedores-e-modelos-de-ia/provedores-multimodais-imagem-video-audio' },
              { text: 'Chat vs. API vs. OpenRouter (+ Simulador)', link: '/14-provedores-e-modelos-de-ia/agregadores-apis-e-chat-vs-api' },
              { text: 'Raciocínio, Contexto Longo e Limites', link: '/14-provedores-e-modelos-de-ia/raciocinio-agentes-ferramentas-e-limites-dos-llms' },
              { text: 'Privacidade e 5 Armadilhas de Preço', link: '/14-provedores-e-modelos-de-ia/privacidade-termos-de-uso-e-custos-ocultos-ias' },
              { text: 'Matriz: Qual Modelo por Tarefa', link: '/14-provedores-e-modelos-de-ia/matriz-qual-modelo-usar-por-tarefa' }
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
