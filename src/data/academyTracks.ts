export interface AcademyLesson {
  id: string
  number: number
  title: string
  duration: string
  tool: string
  summary: string
  guideSlug: string
  videoIds: string[]
  checklist: string[]
}

export interface AcademyTrack {
  id: string
  number: number
  level: string
  badge: string
  title: string
  shortTitle: string
  duration: string
  cost: string
  description: string
  outcome: string
  lessons: AcademyLesson[]
}

export const ACADEMY_TRACKS: AcademyTrack[] = [
  {
    id: 'comecar',
    number: 1,
    level: 'Iniciante',
    badge: 'Comece aqui · R$ 0',
    title: 'Trilha 1: Fundamentos Google IA no Brasil',
    shortTitle: 'Fundamentos (R$ 0)',
    duration: '45 min',
    cost: 'R$ 0',
    description:
      'Entenda o que funciona de graça na sua conta Google, configure seu tom de voz com Gems e pesquise sem alucinações no NotebookLM.',
    outcome: '1 Gem configurado + 1 caderno de pesquisa fiel no NotebookLM + clareza total sobre planos no Brasil.',
    lessons: [
      {
        id: 'comecar-1',
        number: 1,
        title: 'O que você faz de graça (R$ 0) vs. Plus, Pro, Ultra e API',
        duration: '10 min',
        tool: 'Planos Google Brasil',
        summary:
          'Compare limites reais de Gemini, 50 créditos/dia do Flow, 50 fontes do NotebookLM e descubra quando vale (ou não) assinar um plano.',
        guideSlug: '01-ecossistema-e-planos/planos-e-limites-brasil',
        videoIds: ['LPZh9BOjkQs'],
        checklist: [
          'Validar seus fluxos por 2 semanas no plano gratuito (R$ 0) antes de assinar',
          'Entender a diferença entre assinatura pessoal (Plus/Pro/Ultra) e Gemini API',
          'Conhecer a regra de privacidade do Free Tier vs. Paid Tier'
        ]
      },
      {
        id: 'comecar-2',
        number: 2,
        title: 'Escrever prompts práticos sem fórmulas mágicas',
        duration: '10 min',
        tool: 'Gemini App + Canvas',
        summary:
          'Use os 4 blocos práticos (papel, contexto multimodal, formato e exemplo real) e edite trechos no Canvas sem reescrever tudo.',
        guideSlug: '01-ecossistema-e-planos/engenharia-de-prompt-gemini',
        videoIds: ['9IBNaIUJzdQ'],
        checklist: [
          'Pedir primeiro 3 ângulos de abertura em vez de um texto pronto inteiro',
          'Anexar um exemplo real do seu estilo no pedido',
          'Refinar parágrafos específicos direto no Gemini Canvas'
        ]
      },
      {
        id: 'comecar-3',
        number: 3,
        title: 'Criar seu primeiro Gem com seu tom de voz',
        duration: '12 min',
        tool: 'Gemini Gems',
        summary:
          'Salve instruções fixas e 2 exemplos reais seus na aba Conhecimento para nunca mais receber roteiros robóticos cheios de clichês.',
        guideSlug: '02-gemini-e-workspace/playbook-gems-e-tom-de-voz',
        videoIds: ['v6aX4B2GGo0'],
        checklist: [
          'Abrir Explorar Gems → Novo Gem em gemini.google.com',
          'Anexar seu Manual de Tom de Voz ou 2 textos reais seus',
          'Testar o Gem lendo o primeiro parágrafo em voz alta'
        ]
      },
      {
        id: 'comecar-4',
        number: 4,
        title: 'Pesquisa fiel a fontes e podcasts no NotebookLM',
        duration: '15 min',
        tool: 'NotebookLM',
        summary:
          'Anexe PDFs, links e vídeos do YouTube, confira fatos clicando nas citações [1][2] e converta em Audio ou Video Overviews.',
        guideSlug: '03-notebooklm/playbook-pesquisa-com-fontes',
        videoIds: ['AmKZCo5Dtn0', 'QKa4-0bK5w8'],
        checklist: [
          'Criar um notebook com 3 a 8 fontes primárias confiáveis',
          'Extrair fatos e limitações conferindo as citações originais',
          'Gerar um Audio Overview ou Video Overview personalizado em PT-BR'
        ]
      }
    ]
  },
  {
    id: 'flow',
    number: 2,
    level: 'Criador Visual',
    badge: 'Vídeo + Áudio',
    title: 'Trilha 2: Vídeos Cinematográficos no Google Flow',
    shortTitle: 'Google Flow & Mídia',
    duration: '55 min',
    cost: 'R$ 0 (50 créd./dia)',
    description:
      'Domine o estúdio audiovisual do Google: roteiro em 4 cenas, consistência de personagem no Whisk, Scene Builder no Veo, narração TTS e trilhas Lyria.',
    outcome: '1 sequência curta (20s–40s) com personagem consistente, movimento controlado, voz natural e trilha original.',
    lessons: [
      {
        id: 'flow-1',
        number: 1,
        title: 'Criar seu primeiro vídeo em 6 etapas no Google Flow',
        duration: '15 min',
        tool: 'Google Flow + Veo',
        summary:
          'O fluxo econômico completo: quebrar em planos de 4s–8s, travar imagem antes do vídeo e testar primeiro em 720p Lite/Flash.',
        guideSlug: '04-google-flow-e-video/playbook-primeiro-video-google-flow',
        videoIds: ['M91IJYd3fAA', '0vQ7UEe7rLg'],
        checklist: [
          'Dividir sua história em 4 planos curtos no Gemini',
          'Conferir o custo em créditos antes de gerar cada clipe',
          'Fazer upscale 1080p/4K apenas nas cenas aprovadas'
        ]
      },
      {
        id: 'flow-2',
        number: 2,
        title: 'Travar personagem e estética no Whisk sem treinar modelos',
        duration: '12 min',
        tool: 'Whisk (Google Flow)',
        summary:
          'Use os 3 blocos visuais (Sujeito + Cena + Estilo) para evitar troca de rosto, roupa ou iluminação entre planos.',
        guideSlug: '04-google-flow-e-video/whisk-consistencia-visual-e-personagens',
        videoIds: ['oCcU1C8WilI'],
        checklist: [
          'Criar uma imagem-base neutra do sujeito com roupa marcante',
          'Fixar Sujeito e Estilo no Whisk trocando apenas a Cena',
          'Guardar o kit de referências no Google Drive para reuso'
        ]
      },
      {
        id: 'flow-3',
        number: 3,
        title: 'Scene Builder, Flow Agent, câmera e economia de créditos',
        duration: '15 min',
        tool: 'Scene Builder + Veo',
        summary:
          'Conecte cenas com Extensão e Primeiro/Último Frame usando vocabulário objetivo de câmera que o Veo executa sem distorções.',
        guideSlug: '04-google-flow-e-video/scene-builder-flow-agent-e-veo',
        videoIds: ['Qg0VG_qqxww'],
        checklist: [
          'Usar apenas 1 comando claro de câmera por clipe de 4s–6s',
          'Testar Primeiro e Último Frame para transições precisas',
          'Usar o Flow Agent para corrigir prompts com artefatos'
        ]
      },
      {
        id: 'flow-4',
        number: 4,
        title: 'Narração natural (AI Studio TTS) e trilhas no Lyria',
        duration: '13 min',
        tool: 'AI Studio TTS + Lyria',
        summary:
          'Combine voz em português dirigida por estilo no Gemini TTS com trilhas instrumentais sem vocais no Lyria 3 Pro / Flow Music.',
        guideSlug: '05-imagem-voz-e-musica/playbook-narracao-google-ai-studio-tts',
        videoIds: ['GkUpQOwyUNg', 'mQUpaaU02DM'],
        checklist: [
          'Gerar a narração em blocos curtos dirigindo ritmo e pausas',
          'Especificar "instrumental, sem vocais" na trilha do Lyria',
          'Conferir a diferença entre Free Tier e Paid Tier no AI Studio'
        ]
      }
    ]
  },
  {
    id: 'youtube',
    number: 3,
    level: 'YouTube IA',
    badge: '100% Oficial Google',
    title: 'Trilha 3: Canal no YouTube com IA Google (e YPP Seguro)',
    shortTitle: 'YouTube IA & YPP',
    duration: '50 min',
    cost: 'R$ 0',
    description:
      'Crie capas clicáveis no Nano Banana 3, edite grátis no YouTube Create com Edit with AI e Veo 3 Fast, cresça com Ask Studio/Dublagem e proteja sua monetização.',
    outcome: 'Fluxo completo de publicação no YouTube com Teste A/B, Dublagem Expressive e conformidade total com YPP.',
    lessons: [
      {
        id: 'youtube-1',
        number: 1,
        title: 'Capas (Thumbnails) e edição seletiva no Nano Banana 3',
        duration: '12 min',
        tool: 'Nano Banana 3',
        summary:
          'Crie capas legíveis até no celular usando 1 foco visual, 2–4 palavras e edição pontual com Select, Erase, Restyle e Resize.',
        guideSlug: '05-imagem-voz-e-musica/playbook-capas-e-imagens-nano-banana',
        videoIds: ['wrgbg5bB3WM'],
        checklist: [
          'Aplicar o Teste dos 15% (ler a capa reduzida no celular)',
          'Limpar o canto inferior direito com Erase',
          'Gerar 2 variações distintas para Teste A/B no YouTube Studio'
        ]
      },
      {
        id: 'youtube-2',
        number: 2,
        title: 'YouTube Create, Edit with AI, legendas e Shorts com Veo 3 Fast',
        duration: '15 min',
        tool: 'YouTube Create + Shorts',
        summary:
          'Monte o primeiro corte com Edit with AI, limpe áudio em 1 toque, gere legendas em PT-BR e use Dream Screen / Add Motion / Speech to Song.',
        guideSlug: '06-vids-e-youtube/playbook-youtube-create-celular',
        videoIds: ['yh-GPRDewQ8'],
        checklist: [
          'Ativar Audio Cleanup na faixa de voz',
          'Revisar nomes próprios nas legendas automáticas em 2 minutos',
          'Explorar Veo 3 Fast (Add Motion / Stylize / Add Objects) nos Shorts'
        ]
      },
      {
        id: 'youtube-3',
        number: 3,
        title: 'Ask Studio, Teste A/B e Dublagem Automática (Expressive Speech)',
        duration: '13 min',
        tool: 'YouTube Studio',
        summary:
          'Use o parceiro conversacional do Studio para ler retenção, teste miniaturas com dados reais e alcance até 27 idiomas com Expressive Speech em português.',
        guideSlug: '06-vids-e-youtube/ask-studio-teste-ab-e-retencao',
        videoIds: ['jKRiib3Xzoo', 'ImqahdmBXo8'],
        checklist: [
          'Fazer 3 perguntas sobre retenção e comentários no Ask Studio',
          'Subir 2–3 miniaturas em Testar e Comparar',
          'Configurar Publicar manualmente em Dublagem e idiomas'
        ]
      },
      {
        id: 'youtube-4',
        number: 4,
        title: 'Políticas YPP: Conteúdo Inautêntico, Selo IA e Likeness Detection',
        duration: '10 min',
        tool: 'Políticas Oficiais YouTube',
        summary:
          'Saiba exatamente quando marcar o selo sintético, como evitar penalidades de "AI slop" e como funciona a proteção facial e vocal (Likeness).',
        guideSlug: '06-vids-e-youtube/politicas-youtube-ia-e-monetizacao',
        videoIds: ['YPrCfgbX71E'],
        checklist: [
          'Conferir a tabela oficial de quando o selo sintético é obrigatório',
          'Garantir comentário autoral e edição humana em todo vídeo monetizado',
          'Verificar o recurso de proteção facial/vocal (Likeness Detection)'
        ]
      }
    ]
  },
  {
    id: 'builders',
    number: 4,
    level: 'Construtor',
    badge: 'API + Labs + Agentes',
    title: 'Trilha 4: AI Studio, Gemini API, Labs e Agentes',
    shortTitle: 'AI Studio, Labs & Apps',
    duration: '60 min',
    cost: 'R$ 0 → Por uso',
    description:
      'Vá além do chat: domine o Google AI Studio, economize na Gemini API com Caching e Batch (-50%), crie mini-apps no Opal/Stitch e construa com Firebase Studio, Jules e Antigravity.',
    outcome: 'Clareza de custos API vs. assinatura + capacidade de prototipar e publicar ferramentas próprias com IA Google.',
    lessons: [
      {
        id: 'builders-1',
        number: 1,
        title: 'Dominar o Google AI Studio (Playground, vídeo longo e Build)',
        duration: '15 min',
        tool: 'Google AI Studio',
        summary:
          'Configure System Instructions, envie vídeos inteiros para gerar capítulos, use Grounding na Busca e prototipe ferramentas no modo Build.',
        guideSlug: '07-ai-studio-api-e-gemma/playbook-google-ai-studio',
        videoIds: ['Y6ufrXn_cZs', 'WN5O4vWCa54'],
        checklist: [
          'Configurar System Instructions e temperatura adequada',
          'Testar análise de um vídeo ou áudio longo direto do Drive',
          'Criar sua chave API com variável de ambiente (nunca em código público)'
        ]
      },
      {
        id: 'builders-2',
        number: 2,
        title: 'Simulador de custos: Planos pessoais vs. Gemini API',
        duration: '12 min',
        tool: 'Gemini API',
        summary:
          'Calcule em reais o custo de Gemini 3.6 Flash-Lite, 3.8 Flash e Gemini 4 (Hydrogen, Neon, Carbon) com Context Caching e Batch API (-50%).',
        guideSlug: '07-ai-studio-api-e-gemma/simulador-custos-google-planos-vs-api',
        videoIds: ['WN5O4vWCa54'],
        checklist: [
          'Simular seu ritmo mensal no Simulador de Custos Google IA',
          'Ativar Context Caching em prompts com instruções longas fixas',
          'Usar Batch API (-50%) em lotes que não precisam de resposta imediata'
        ]
      },
      {
        id: 'builders-3',
        number: 3,
        title: 'Google Labs sem código: Opal, Pomelli, Mixboard e Stitch',
        duration: '15 min',
        tool: 'Google Labs',
        summary:
          'Monte mini-apps de prompts no Opal, campanhas alinhadas à marca no Pomelli, moodboards no Mixboard e telas UI/UX no Stitch.',
        guideSlug: '08-labs-e-agentes/opal-pomelli-mixboard-e-stitch',
        videoIds: ['FOjMM7Z8oFw', '_3rN7PczEak'],
        checklist: [
          'Transformar 1 tarefa repetitiva em mini-app no Opal',
          'Prototipar 1 tela de interface a partir de texto no Stitch',
          'Conhecer o caráter experimental de disponibilidade do Labs'
        ]
      },
      {
        id: 'builders-4',
        number: 4,
        title: 'Firebase Studio, Gemini CLI, Jules, Antigravity e Gemma aberto',
        duration: '18 min',
        tool: 'Construtores & Gemma',
        summary:
          'Saiba exatamente quando escolher Firebase Studio, Jules (PRs no GitHub), Google Antigravity (agentes multi-arquivo) ou Gemma offline.',
        guideSlug: '08-labs-e-agentes/firebase-studio-jules-e-antigravity',
        videoIds: ['DC4nSUX9pCc', 'w0bxhdrVkEM', 'rBy0i0cbbew'],
        checklist: [
          'Comparar qual construtor Google atende o tamanho do seu projeto',
          'Entender quando Gemma aberto faz sentido (offline / controle total)',
          'Baixar os exemplos oficiais Node.js da Gemini API na Biblioteca'
        ]
      }
    ]
  }
]

export const ALL_LESSONS_FLAT = ACADEMY_TRACKS.flatMap((track) =>
  track.lessons.map((lesson) => ({ ...lesson, trackId: track.id, trackTitle: track.title }))
)
