export type TrackIconKey = 'spark' | 'film' | 'youtube' | 'code'
export type TrackAccentKey = 'blue' | 'indigo' | 'red' | 'emerald'

export interface AcademyLesson {
  id: string
  number: number
  title: string
  duration: string
  tool: string
  toolUrl: string
  toolActionLabel: string
  costTag: string
  summary: string
  guideSlug: string
  videoIds: string[]
  checklist: string[]
}

export interface AcademyTrack {
  id: string
  number: number
  icon: TrackIconKey
  accent: TrackAccentKey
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
    icon: 'spark',
    accent: 'blue',
    level: 'Passo 1 · Iniciante',
    badge: 'Comece aqui · R$ 0',
    title: 'Trilha 1: Comece do Zero com IA do Google',
    shortTitle: 'Comece do Zero',
    duration: '45 min',
    cost: 'Grátis (R$ 0)',
    description:
      'Entenda o que funciona de graça na sua conta Google, escreva pedidos claros, crie seu primeiro assistente (Gem) e pesquise sem inventar dados no NotebookLM.',
    outcome: 'Você termina com seu próprio Gem configurado, 1 caderno confiável no NotebookLM e clareza total sobre planos no Brasil.',
    lessons: [
      {
        id: 'comecar-1',
        number: 1,
        title: 'O que você faz de graça (R$ 0) vs. planos pagos',
        duration: '10 min',
        tool: 'Conta Google (R$ 0)',
        toolUrl: 'https://one.google.com/about/google-ai-plans/',
        toolActionLabel: 'Ver planos oficiais Google',
        costTag: 'Grátis · R$ 0',
        summary:
          'Descubra tudo que já está liberado de graça na sua conta Google (Gemini, 50 créditos/dia no Flow e 50 fontes no NotebookLM) antes de pensar em pagar.',
        guideSlug: '01-ecossistema-e-planos/planos-e-limites-brasil',
        videoIds: ['LPZh9BOjkQs'],
        checklist: [
          'Use o plano gratuito (R$ 0) por 2 semanas antes de assinar qualquer plano',
          'Entenda a diferença entre planos pessoais (Plus/Pro/Ultra) e a API de programação',
          'Confira a regra de privacidade antes de enviar documentos sigilosos'
        ]
      },
      {
        id: 'comecar-2',
        number: 2,
        title: 'Como pedir bem ao Gemini (sem fórmulas mágicas)',
        duration: '10 min',
        tool: 'Gemini App + Canvas',
        toolUrl: 'https://gemini.google.com',
        toolActionLabel: 'Abrir Gemini grátis',
        costTag: 'Grátis · R$ 0',
        summary:
          'Aprenda os 4 blocos simples (papel, contexto, formato e exemplo real) e edite só os trechos que quiser no Gemini Canvas.',
        guideSlug: '01-ecossistema-e-planos/engenharia-de-prompt-gemini',
        videoIds: ['9IBNaIUJzdQ'],
        checklist: [
          'Abra gemini.google.com e peça primeiro 3 ideias de abertura em vez do texto inteiro',
          'Cole um exemplo real de como você escreve ou fala para o Gemini imitar o tom',
          'Ative o modo Canvas para ajustar parágrafos específicos sem perder o resto'
        ]
      },
      {
        id: 'comecar-3',
        number: 3,
        title: 'Criar seu primeiro Gem com o seu jeito de escrever',
        duration: '12 min',
        tool: 'Gemini Gems',
        toolUrl: 'https://gemini.google.com',
        toolActionLabel: 'Criar Gem no Gemini',
        costTag: 'Grátis · R$ 0',
        summary:
          'Salve instruções fixas e 2 textos seus uma única vez para nunca mais receber respostas genéricas e robóticas.',
        guideSlug: '02-gemini-e-workspace/playbook-gems-e-tom-de-voz',
        videoIds: ['v6aX4B2GGo0'],
        checklist: [
          'No Gemini, clique em "Explorar Gems" no menu lateral e depois em "Novo Gem"',
          'Anexe seu Manual de Tom de Voz (disponível na Biblioteca) ou 2 textos reais seus',
          'Teste o Gem em uma tarefa real e leia o primeiro parágrafo em voz alta'
        ]
      },
      {
        id: 'comecar-4',
        number: 4,
        title: 'Pesquisar PDFs e gerar podcasts fiéis no NotebookLM',
        duration: '15 min',
        tool: 'NotebookLM',
        toolUrl: 'https://notebooklm.google.com',
        toolActionLabel: 'Abrir NotebookLM grátis',
        costTag: 'Grátis · R$ 0',
        summary:
          'Envie seus PDFs, links ou vídeos do YouTube, confira cada resposta clicando nas citações [1][2] e transforme tudo em áudio em português.',
        guideSlug: '03-notebooklm/playbook-pesquisa-com-fontes',
        videoIds: ['AmKZCo5Dtn0', 'QKa4-0bK5w8'],
        checklist: [
          'Crie um caderno novo em notebooklm.google.com com 3 a 8 fontes confiáveis',
          'Peça um resumo dos pontos principais e clique nos números [1][2] para checar as citações',
          'Gere um Audio Overview (podcast) ou Video Overview personalizado em português'
        ]
      }
    ]
  },
  {
    id: 'flow',
    number: 2,
    icon: 'film',
    accent: 'indigo',
    level: 'Passo 2 · Vídeo e Áudio',
    badge: 'Vídeo + Voz + Música',
    title: 'Trilha 2: Criar Vídeos e Áudio no Google Flow',
    shortTitle: 'Vídeos & Áudio',
    duration: '55 min',
    cost: 'Grátis (50 créd./dia)',
    description:
      'Monte desde clipes curtos até vídeos multi-cenas de 60s: roteiro de cenas, consistência no Whisk, Flow Agent (Deep Thinking + edição cirúrgica), Omni Extend, narração e trilhas no Lyria.',
    outcome: 'Você produz sequências prontas (até 60s) com personagem consistente, movimento controlado, voz natural, motion graphics e trilha original.',
    lessons: [
      {
        id: 'flow-1',
        number: 1,
        title: 'Criar seu primeiro vídeo em 6 etapas no Google Flow',
        duration: '15 min',
        tool: 'Google Flow + Veo',
        toolUrl: 'https://labs.google/flow',
        toolActionLabel: 'Abrir Google Flow grátis',
        costTag: 'Grátis · 50 créd./dia',
        summary:
          'Siga a ordem que economiza créditos: quebre em 4 cenas curtas, aprove a imagem primeiro e teste movimento no modo leve (720p).',
        guideSlug: '04-google-flow-e-video/playbook-primeiro-video-google-flow',
        videoIds: ['M91IJYd3fAA', '0vQ7UEe7rLg'],
        checklist: [
          'Escreva 4 cenas curtas (4s–8s cada) descrevendo quem aparece e o que muda',
          'Olhe o custo em créditos na tela antes de clicar em Gerar no Google Flow',
          'Faça upscale (1080p/4K) somente nas cenas finais que você aprovou'
        ]
      },
      {
        id: 'flow-2',
        number: 2,
        title: 'Manter o mesmo personagem em todas as cenas (Whisk)',
        duration: '12 min',
        tool: 'Whisk (Google Flow)',
        toolUrl: 'https://labs.google/fx/tools/whisk',
        toolActionLabel: 'Abrir Whisk no Flow',
        costTag: 'Grátis · R$ 0',
        summary:
          'Combine 3 caixinhas visuais (Sujeito + Cena + Estilo) para que rosto, roupa e cores não mudem de um plano para o outro.',
        guideSlug: '04-google-flow-e-video/whisk-consistencia-visual-e-personagens',
        videoIds: ['oCcU1C8WilI'],
        checklist: [
          'Escolha ou gere 1 foto-base nítida do personagem com roupa marcante',
          'Deixe Sujeito e Estilo travados no Whisk e troque apenas o bloco de Cena',
          'Salve suas imagens aprovadas em uma pasta no Google Drive para reutilizar'
        ]
      },
      {
        id: 'flow-3',
        number: 3,
        title: 'Vídeos longos até 60s no Flow Agent, Omni Extend e Scene Builder',
        duration: '15 min',
        tool: 'Flow Agent + Scene Builder',
        toolUrl: 'https://labs.google/flow',
        toolActionLabel: 'Abrir Google Flow Agent',
        costTag: 'Chat Agent = 0 créd.',
        summary:
          'Use o Flow Agent (Standard / Deep Thinking) para planejar vídeos multi-cenas de até 60s, fazer edição cirúrgica sem regerar tudo e estender cenas com Omni Extend.',
        guideSlug: '04-google-flow-e-video/scene-builder-flow-agent-e-veo',
        videoIds: ['Qg0VG_qqxww'],
        checklist: [
          'Ative "Agent" no prompt do Flow e aprove o plano de cenas antes de gerar vídeo (chat = 0 créditos)',
          'Use edição cirúrgica (arraste 1 clipe ao Agent) para ajustar só um plano, texto ou voz sem refazer tudo',
          'Use Omni Extend (com até 3 referências) ou Jump To no Scene Builder para ampliar sequências contínuas'
        ]
      },
      {
        id: 'flow-4',
        number: 4,
        title: 'Criar narração em português e música original sem direitos',
        duration: '13 min',
        tool: 'AI Studio TTS + Lyria',
        toolUrl: 'https://aistudio.google.com',
        toolActionLabel: 'Abrir AI Studio (Narração)',
        costTag: 'Grátis para testar',
        summary:
          'Gere voz natural em português dirigindo emoção e pausas no AI Studio, e combine com trilhas instrumentais criadas no Lyria.',
        guideSlug: '05-imagem-voz-e-musica/playbook-narracao-google-ai-studio-tts',
        videoIds: ['GkUpQOwyUNg', 'mQUpaaU02DM'],
        checklist: [
          'Gere a narração em blocos curtos indicando o ritmo desejado (ex.: calmo e claro)',
          'Peça sempre "instrumental, sem vocais" na trilha do Lyria para não atrapalhar a voz',
          'Lembre que no modo gratuito do AI Studio os envios podem treinar modelos Google'
        ]
      }
    ]
  },
  {
    id: 'youtube',
    number: 3,
    icon: 'youtube',
    accent: 'red',
    level: 'Passo 3 · YouTube IA',
    badge: '100% Oficial YouTube',
    title: 'Trilha 3: Produzir e Crescer no YouTube com IA',
    shortTitle: 'YouTube IA',
    duration: '50 min',
    cost: 'Grátis (R$ 0)',
    description:
      'Crie capas que chamam atenção no Nano Banana 3, edite grátis no celular com YouTube Create, melhore resultados no Ask Studio e siga as regras oficiais de monetização.',
    outcome: 'Você domina todo o fluxo do YouTube: capa testada (A/B), edição sem marca d’água, dublagem em outros idiomas e monetização protegida.',
    lessons: [
      {
        id: 'youtube-1',
        number: 1,
        title: 'Fazer capas (thumbnails) legíveis no Nano Banana 3',
        duration: '12 min',
        tool: 'Nano Banana 3',
        toolUrl: 'https://gemini.google.com',
        toolActionLabel: 'Criar capa no Gemini',
        costTag: 'Grátis · R$ 0',
        summary:
          'Crie miniaturas limpas com 1 foco principal e 2 a 4 palavras, ajustando detalhes com Select, Erase, Restyle e Resize.',
        guideSlug: '05-imagem-voz-e-musica/playbook-capas-e-imagens-nano-banana',
        videoIds: ['wrgbg5bB3WM'],
        checklist: [
          'Aplique o Teste dos 15%: reduza a capa no celular e veja se ainda dá para ler fácil',
          'Deixe o canto inferior direito livre (onde o YouTube mostra o tempo do vídeo)',
          'Gere 2 versões bem diferentes para testar qual recebe mais cliques'
        ]
      },
      {
        id: 'youtube-2',
        number: 2,
        title: 'Editar grátis no celular (YouTube Create + Shorts IA)',
        duration: '15 min',
        tool: 'YouTube Create + Shorts',
        toolUrl: 'https://www.youtube.com/creators/youtube-create/',
        toolActionLabel: 'Conhecer YouTube Create',
        costTag: 'Grátis · Sem marca d’água',
        summary:
          'Monte o primeiro corte com Edit with AI, limpe ruído de fundo em 1 toque, gere legendas em português e crie cenas com Veo 3 Fast.',
        guideSlug: '06-vids-e-youtube/playbook-youtube-create-celular',
        videoIds: ['yh-GPRDewQ8'],
        checklist: [
          'Ative a Limpeza de Áudio (Audio Cleanup) para tirar chiado da voz',
          'Revise nomes próprios nas legendas automáticas antes de exportar',
          'Experimente o Veo 3 Fast (Add Motion / Stylize) em um Short de teste'
        ]
      },
      {
        id: 'youtube-3',
        number: 3,
        title: 'Usar Ask Studio, Teste A/B de capas e Dublagem Automática',
        duration: '13 min',
        tool: 'YouTube Studio',
        toolUrl: 'https://studio.youtube.com',
        toolActionLabel: 'Abrir YouTube Studio',
        costTag: 'Grátis no Studio',
        summary:
          'Pergunte ao Ask Studio onde as pessoas saem do seu vídeo, teste até 3 capas com dados reais e duble seu canal para outros idiomas.',
        guideSlug: '06-vids-e-youtube/ask-studio-teste-ab-e-retencao',
        videoIds: ['jKRiib3Xzoo', 'ImqahdmBXo8'],
        checklist: [
          'Pergunte ao Ask Studio quais trechos tiveram mais queda de audiência',
          'Envie 2 ou 3 capas diferentes em "Testar e comparar" no YouTube Studio',
          'Configure "Revisar antes de publicar" na aba de Dublagem automática'
        ]
      },
      {
        id: 'youtube-4',
        number: 4,
        title: 'Regras oficiais: Selo de IA e como proteger sua monetização',
        duration: '10 min',
        tool: 'Regras Oficiais YouTube',
        toolUrl: 'https://support.google.com/youtube/answer/14328491',
        toolActionLabel: 'Ler política oficial Google',
        costTag: 'Essencial · R$ 0',
        summary:
          'Veja em linguagem direta quando o selo de IA é obrigatório (não desmonetiza!), o que gera penalidade e como proteger seu rosto e voz.',
        guideSlug: '06-vids-e-youtube/politicas-youtube-ia-e-monetizacao',
        videoIds: ['YPrCfgbX71E'],
        checklist: [
          'Consulte a tabela simples para saber se sua cena realista exige marcar o selo',
          'Garanta sempre narração, opinião ou edição humana (evite vídeos automáticos repetitivos)',
          'Conheça a proteção facial/vocal (Likeness Detection) no YouTube Studio'
        ]
      }
    ]
  },
  {
    id: 'builders',
    number: 4,
    icon: 'code',
    accent: 'emerald',
    level: 'Passo 4 · Avançado / Apps',
    badge: 'Opcional · Apps & API',
    title: 'Trilha 4: Criar Ferramentas, Automações e Apps',
    shortTitle: 'Apps, Labs & API',
    duration: '60 min',
    cost: 'Grátis → Por uso',
    description:
      'Para quem quer ir além do chat: use o Google AI Studio, entenda custos da Gemini API, monte mini-apps sem programar no Opal/Stitch e conheça Firebase Studio, Jules e Gemma.',
    outcome: 'Você sabe criar pequenos aplicativos e automações sob medida sem pagar caro nem precisar saber programar do zero.',
    lessons: [
      {
        id: 'builders-1',
        number: 1,
        title: 'Usar o Google AI Studio (analisar vídeos longos e modo Build)',
        duration: '15 min',
        tool: 'Google AI Studio',
        toolUrl: 'https://aistudio.google.com',
        toolActionLabel: 'Abrir Google AI Studio',
        costTag: 'Grátis para testar',
        summary:
          'Envie vídeos ou áudios longos para gerar capítulos, configure instruções fixas e crie protótipos clicáveis descrevendo o que deseja.',
        guideSlug: '07-ai-studio-api-e-gemma/playbook-google-ai-studio',
        videoIds: ['Y6ufrXn_cZs', 'WN5O4vWCa54'],
        checklist: [
          'Teste enviar um vídeo ou PDF grande no AI Studio para gerar resumo ou capítulos',
          'Experimente o modo Build descrevendo uma ferramenta simples em português',
          'Se gerar uma chave de API, guarde em local privado (nunca publique na internet)'
        ]
      },
      {
        id: 'builders-2',
        number: 2,
        title: 'Quanto custa a Gemini API na prática (vs. assinatura mensal)',
        duration: '12 min',
        tool: 'Simulador de Custos',
        toolUrl: 'https://ai.google.dev/gemini-api/docs/pricing',
        toolActionLabel: 'Ver preços oficiais da API',
        costTag: 'Pague só o que usar',
        summary:
          'Simule em reais quando vale pagar por uso na API em vez de assinar um plano mensal, aproveitando Context Caching e Batch (-50%).',
        guideSlug: '07-ai-studio-api-e-gemma/simulador-custos-google-planos-vs-api',
        videoIds: ['WN5O4vWCa54'],
        checklist: [
          'Abra o Simulador de Custos na aba Ferramentas & Custos para testar seu volume',
          'Entenda que Context Caching evita pagar duas vezes pelo mesmo texto fixo',
          'Use Batch API (-50%) quando puder esperar algumas horas pela resposta em lote'
        ]
      },
      {
        id: 'builders-3',
        number: 3,
        title: 'Criar mini-apps e telas sem programar no Google Labs',
        duration: '15 min',
        tool: 'Google Labs (Opal & Stitch)',
        toolUrl: 'https://labs.google',
        toolActionLabel: 'Explorar Google Labs',
        costTag: 'Grátis (experimentos)',
        summary:
          'Transforme tarefas repetitivas em mini-apps no Opal, desenhe telas de sites/apps descrevendo no Stitch e teste Pomelli e Mixboard.',
        guideSlug: '08-labs-e-agentes/opal-pomelli-mixboard-e-stitch',
        videoIds: ['FOjMM7Z8oFw', '_3rN7PczEak'],
        checklist: [
          'Escolha 1 tarefa repetitiva sua e monte um mini-app visual no Opal',
          'Descreva uma tela simples no Stitch para visualizar um layout pronto em minutos',
          'Verifique a disponibilidade no Brasil — recursos do Labs evoluem com frequência'
        ]
      },
      {
        id: 'builders-4',
        number: 4,
        title: 'Firebase Studio, Jules, Antigravity e Gemma offline',
        duration: '18 min',
        tool: 'Construtores & Gemma',
        toolUrl: 'https://firebase.studio',
        toolActionLabel: 'Abrir Firebase Studio',
        costTag: 'Grátis + Planos',
        summary:
          'Escolha a ferramenta certa para publicar um app web (Firebase Studio), automatizar código (Jules / Antigravity) ou rodar IA offline (Gemma).',
        guideSlug: '08-labs-e-agentes/firebase-studio-jules-e-antigravity',
        videoIds: ['DC4nSUX9pCc', 'w0bxhdrVkEM', 'rBy0i0cbbew'],
        checklist: [
          'Identifique qual ferramenta combina com seu projeto (site, app ou automação)',
          'Entenda quando vale rodar o Gemma no próprio computador (offline / privacidade)',
          'Baixe os exemplos prontos da Biblioteca se quiser testar seu primeiro script'
        ]
      }
    ]
  }
]

export const ALL_LESSONS_FLAT = ACADEMY_TRACKS.flatMap((track) =>
  track.lessons.map((lesson) => ({ ...lesson, trackId: track.id, trackTitle: track.title, trackShortTitle: track.shortTitle }))
)
