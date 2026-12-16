export type ToolCategory = 'texto' | 'pesquisa' | 'video' | 'imagem' | 'audio' | 'youtube' | 'labs'

export interface GoogleToolCard {
  id: string
  category: ToolCategory
  categoryLabel: string
  free: boolean
  name: string
  url: string
  whereToOpen: string
  layer: 'App Google' | 'Google Labs / Flow' | 'Workspace' | 'AI Studio / Dev' | 'Pesos Abertos'
  minPlan: string
  costAndLimits: string
  bestFor: string
  caveat: string
  guideSlug?: string
  guideLabel?: string
}

export const GOOGLE_TOOLS: GoogleToolCard[] = [
  {
    id: 'gemini-app',
    category: 'texto',
    categoryLabel: 'Escrita & Gems',
    free: true,
    name: 'Gemini App (Canvas, Gems e Live)',
    url: 'https://gemini.google.com',
    whereToOpen: 'gemini.google.com · Android/iOS',
    layer: 'App Google',
    minPlan: 'Gratuito (R$ 0)',
    costAndLimits: 'Gratuito com modelos padrão; Plus (R$ 24,99) e Pro (R$ 96,99) ampliam cotas e liberam Gemini 4 avançados.',
    bestFor: 'Roteiros no Canvas, assistentes fixos com seu tom de voz (Gems) e conversa ao vivo por voz/câmera (Gemini Live).',
    caveat: 'No plano gratuito, o volume nos modelos mais pesados é limitado por janela de uso.',
    guideSlug: '02-gemini-e-workspace/playbook-gems-e-tom-de-voz',
    guideLabel: 'Criar seu primeiro Gem'
  },
  {
    id: 'gemini-workspace',
    category: 'texto',
    categoryLabel: 'Escrita & Gems',
    free: false,
    name: 'Gemini no Google Workspace (Docs, Gmail, Drive)',
    url: 'https://workspace.google.com/solutions/ai/',
    whereToOpen: 'docs.google.com · mail.google.com',
    layer: 'Workspace',
    minPlan: 'Google AI Pro (R$ 96,99) ou Workspace',
    costAndLimits: 'Incluído no Google AI Pro pessoal ou licenças comerciais do Google Workspace.',
    bestFor: 'Escrever, revisar e cruzar arquivos direto dentro do Docs, Gmail, Planilhas e Drive usando @menções.',
    caveat: 'Botões nativos dentro dos apps exigem plano pago; conexões básicas no app Gemini funcionam no gratuito.',
    guideSlug: '02-gemini-e-workspace/gemini-no-google-workspace',
    guideLabel: 'Guia do Workspace'
  },
  {
    id: 'notebooklm',
    category: 'pesquisa',
    categoryLabel: 'Pesquisa & Fontes',
    free: true,
    name: 'NotebookLM (Audio e Video Overviews)',
    url: 'https://notebooklm.google.com',
    whereToOpen: 'notebooklm.google.com (web e mobile)',
    layer: 'App Google',
    minPlan: 'Gratuito (R$ 0)',
    costAndLimits: 'Gratuito: 50 fontes/notebook · Plus: 100 · Pro: 300 · Ultra: 500–600 fontes e mais Overviews.',
    bestFor: 'Pesquisa fiel aos seus PDFs/links com citações clicáveis e conversão em podcast (Audio) ou AI Shorts (~60s).',
    caveat: 'Confira sempre a citação original para números críticos e adicione comentário autoral antes de publicar.',
    guideSlug: '03-notebooklm/playbook-pesquisa-com-fontes',
    guideLabel: 'Playbook NotebookLM'
  },
  {
    id: 'deep-research',
    category: 'pesquisa',
    categoryLabel: 'Pesquisa & Fontes',
    free: true,
    name: 'Gemini Deep Research',
    url: 'https://gemini.google.com',
    whereToOpen: 'gemini.google.com (modo Deep Research)',
    layer: 'App Google',
    minPlan: 'Gratuito (cota inicial)',
    costAndLimits: 'Cota inicial gratuita; Plus, Pro e Ultra aumentam relatórios profundos por mês.',
    bestFor: 'Pesquisar dezenas de páginas da web em várias etapas e gerar um dossiê estruturado com links verificáveis.',
    caveat: 'Leva alguns minutos por relatório e exige conferência final das fontes.',
    guideSlug: '02-gemini-e-workspace/canvas-deep-research-e-gemini-live',
    guideLabel: 'Guia Deep Research'
  },
  {
    id: 'google-flow',
    category: 'video',
    categoryLabel: 'Vídeo & Cinema',
    free: true,
    name: 'Google Flow (Flow Agent 60s + Veo + Whisk + Omni Extend)',
    url: 'https://labs.google/flow',
    whereToOpen: 'flow.google · labs.google/flow (desktop)',
    layer: 'Google Labs / Flow',
    minPlan: 'Gratuito (50 créd./dia)',
    costAndLimits: 'Chat do Flow Agent = 0 créditos (limite diário por plano). Gratuito: 50 créd./dia · Plus/Pro: Omni Extend (Omni Flash 1.2) + 200–1.000 créd./mês · Ultra: 10.000+ créd., 4K e acesso antecipado ao Flow Agent 60s (Deep Thinking).',
    bestFor: 'Produzir desde clipes curtos até vídeos multi-cenas de 60s com motion graphics/logos, narração, trilha Lyria sincronizada, edição cirúrgica, histórico de versões e exportação 16:9, 9:16 ou 1:1.',
    caveat: 'No plano gratuito, o vídeo pode ter limite no horário de pico (~11h–14h BRT); planeje tudo no chat do Agent antes de gerar mídia.',
    guideSlug: '04-google-flow-e-video/scene-builder-flow-agent-e-veo',
    guideLabel: 'Guia Flow Agent (60s)'
  },
  {
    id: 'google-vids',
    category: 'video',
    categoryLabel: 'Vídeo & Cinema',
    free: false,
    name: 'Google Vids (com Veo integrado)',
    url: 'https://workspace.google.com/products/vids/',
    whereToOpen: 'vids.google.com',
    layer: 'Workspace',
    minPlan: 'Google Workspace / planos compatíveis',
    costAndLimits: 'Integrado às assinaturas Workspace elegíveis; inclui storyboard, teleprompter, narração e clipes Veo.',
    bestFor: 'Vídeos explicativos, aulas, apresentações corporativas e tutoriais colaborativos direto do Google Drive.',
    caveat: 'Disponibilidade de recursos avançados varia conforme a licença Workspace.',
    guideSlug: '06-vids-e-youtube/playbook-google-vids-com-veo',
    guideLabel: 'Playbook Google Vids'
  },
  {
    id: 'nano-banana',
    category: 'imagem',
    categoryLabel: 'Imagens & Capas',
    free: true,
    name: 'Nano Banana 3 (no Gemini)',
    url: 'https://gemini.google.com',
    whereToOpen: 'gemini.google.com',
    layer: 'App Google',
    minPlan: 'Gratuito (R$ 0)',
    costAndLimits: 'Disponível na conta gratuita com limites maiores nos planos pagos; na API ~US$ 0,034–0,15/imagem.',
    bestFor: 'Capas (thumbnails 16:9) com texto nítido, edição seletiva (Select, Erase, Restyle, Resize) e estilos salvos.',
    caveat: 'Teste sempre a legibilidade em tamanho pequeno (Teste dos 15% no celular).',
    guideSlug: '05-imagem-voz-e-musica/playbook-capas-e-imagens-nano-banana',
    guideLabel: 'Playbook de Capas'
  },
  {
    id: 'whisk',
    category: 'imagem',
    categoryLabel: 'Imagens & Capas',
    free: true,
    name: 'Whisk (Consistência Visual)',
    url: 'https://labs.google/fx/tools/whisk',
    whereToOpen: 'labs.google/flow · Whisk',
    layer: 'Google Labs / Flow',
    minPlan: 'Gratuito (R$ 0)',
    costAndLimits: 'Integrado ao Google Flow com uso gratuito diário e limites expandidos em Plus/Pro/Ultra.',
    bestFor: 'Combinar 3 imagens de referência (Sujeito + Cena + Estilo) para manter o mesmo personagem em várias cenas.',
    caveat: 'Focado em conceito e consistência; para texto fino de thumbnail, finalize no Nano Banana 3.',
    guideSlug: '04-google-flow-e-video/whisk-consistencia-visual-e-personagens',
    guideLabel: 'Guia do Whisk'
  },
  {
    id: 'ai-studio-tts',
    category: 'audio',
    categoryLabel: 'Voz & Música',
    free: true,
    name: 'Google AI Studio — Gemini TTS (Narração)',
    url: 'https://aistudio.google.com',
    whereToOpen: 'aistudio.google.com (Speech)',
    layer: 'AI Studio / Dev',
    minPlan: 'Gratuito (Free Tier)',
    costAndLimits: 'Free Tier gratuito para testar; na API paga custa ~US$ 0,01 a US$ 0,027 por minuto de áudio.',
    bestFor: 'Narração natural em português (1 ou 2 vozes) dirigindo emoção, pausas e ritmo em texto simples.',
    caveat: 'No Free Tier os envios podem aprimorar produtos Google — use Paid Tier para dados sigilosos.',
    guideSlug: '05-imagem-voz-e-musica/playbook-narracao-google-ai-studio-tts',
    guideLabel: 'Playbook de Narração'
  },
  {
    id: 'lyria-flow-music',
    category: 'audio',
    categoryLabel: 'Voz & Música',
    free: true,
    name: 'Lyria 3 Pro, Flow Music e MusicFX',
    url: 'https://gemini.google.com',
    whereToOpen: 'gemini.google.com · labs.google/flow',
    layer: 'Google Labs / Flow',
    minPlan: 'Gratuito (com limites)',
    costAndLimits: 'Disponível no Gemini, Flow Music (com separação de stems) e MusicFX conforme o plano.',
    bestFor: 'Trilhas instrumentais sob medida (sem vocais) para não competir com a narração dos vídeos.',
    caveat: 'Carrega SynthID; no YouTube Music há restrições de repasse para faixas 100% IA.',
    guideSlug: '05-imagem-voz-e-musica/musica-e-trilhas-lyria-flow-music',
    guideLabel: 'Guia Lyria e Trilhas'
  },
  {
    id: 'youtube-create-studio',
    category: 'youtube',
    categoryLabel: 'YouTube IA',
    free: true,
    name: 'YouTube Create, Shorts IA & Ask Studio',
    url: 'https://studio.youtube.com',
    whereToOpen: 'App YouTube Create · studio.youtube.com',
    layer: 'App Google',
    minPlan: 'Gratuito (R$ 0)',
    costAndLimits: '100% grátis, sem marca d’água: Edit with AI, Audio Cleanup, legendas, Veo 3 Fast nos Shorts, Speech to Song, Ask Studio, Teste A/B e Dublagem (27 idiomas + Expressive Speech em PT).',
    bestFor: 'Editar no celular, gerar primeiro corte com IA, analisar retenção com dados reais e expandir para outros idiomas.',
    caveat: 'Respeite sempre as políticas de Conteúdo Inautêntico (YPP) e selo de mídia realista.',
    guideSlug: '06-vids-e-youtube/playbook-youtube-create-celular',
    guideLabel: 'Playbook YouTube Create'
  },
  {
    id: 'ai-studio-api',
    category: 'labs',
    categoryLabel: 'Labs, API & Agentes',
    free: true,
    name: 'Google AI Studio & Gemini API',
    url: 'https://aistudio.google.com',
    whereToOpen: 'aistudio.google.com',
    layer: 'AI Studio / Dev',
    minPlan: 'Gratuito (Free Tier) / Por uso',
    costAndLimits: 'Free Tier para testes e modo Build; Paid Tier cobra por token com Context Caching e Batch API (-50%).',
    bestFor: 'System Instructions avançadas, leitura de vídeos/PDFs gigantes, prototipagem rápida e automações baratas.',
    caveat: 'Faturamento da API é separado dos planos pessoais Google AI Plus/Pro/Ultra.',
    guideSlug: '07-ai-studio-api-e-gemma/playbook-google-ai-studio',
    guideLabel: 'Playbook AI Studio'
  },
  {
    id: 'opal-stitch-pomelli',
    category: 'labs',
    categoryLabel: 'Labs, API & Agentes',
    free: true,
    name: 'Opal, Pomelli, Mixboard e Stitch (Google Labs)',
    url: 'https://labs.google',
    whereToOpen: 'labs.google',
    layer: 'Google Labs / Flow',
    minPlan: 'Gratuito (experimentos Labs)',
    costAndLimits: 'Experimentos gratuitos no navegador sujeitos à disponibilidade regional.',
    bestFor: 'Criar mini-apps de prompts sem código (Opal), campanhas on-brand (Pomelli), moodboards (Mixboard) e telas UI/UX (Stitch).',
    caveat: 'Por serem projetos do Labs, nomes e disponibilidade podem evoluir rapidamente.',
    guideSlug: '08-labs-e-agentes/opal-pomelli-mixboard-e-stitch',
    guideLabel: 'Explorar Google Labs'
  },
  {
    id: 'firebase-jules-antigravity',
    category: 'labs',
    categoryLabel: 'Labs, API & Agentes',
    free: true,
    name: 'Firebase Studio, Gemini CLI, Jules & Antigravity',
    url: 'https://firebase.studio',
    whereToOpen: 'firebase.studio · jules.google · Desktop/CLI',
    layer: 'AI Studio / Dev',
    minPlan: 'Camada gratuita + planos pagos',
    costAndLimits: 'Opções gratuitas com cota diária; escala sob demanda no Google Cloud / planos Pro e Ultra.',
    bestFor: 'Publicar apps web/mobile na nuvem (Firebase Studio), automatizar PRs no GitHub (Jules) e coordenar projetos inteiros com agentes (Antigravity).',
    caveat: 'Voltados para quem constrói sites, aplicativos e pipelines técnicos.',
    guideSlug: '08-labs-e-agentes/firebase-studio-jules-e-antigravity',
    guideLabel: 'Guia de Construtores'
  },
  {
    id: 'gemma',
    category: 'labs',
    categoryLabel: 'Labs, API & Agentes',
    free: true,
    name: 'Gemma (Modelos de Pesos Abertos Google)',
    url: 'https://ai.google.dev/gemma',
    whereToOpen: 'ai.google.dev/gemma · Colab · Local',
    layer: 'Pesos Abertos',
    minPlan: 'Aberto (R$ 0 sem custo de API)',
    costAndLimits: 'Modelos 2B–9B rodam em notebooks de 8–16 GB RAM; 12B–27B+ pedem GPU de 12–24 GB+ VRAM ou Cloud.',
    bestFor: 'Operação 100% offline, privacidade local absoluta ou fine-tuning dedicado sem sair da tecnologia Google.',
    caveat: 'Opcional — para a maioria dos criadores, Gemini na nuvem é mais simples e capaz.',
    guideSlug: '07-ai-studio-api-e-gemma/gemma-modelos-abertos-google',
    guideLabel: 'Guia do Gemma'
  }
]

export interface BrazilPlan {
  id: string
  name: string
  brl: number
  badge: string
  models: string
  notebooklm: string
  flow: string
  extras: string
  bestFor: string
}

export const BRAZIL_PLANS: BrazilPlan[] = [
  {
    id: 'gratuito',
    name: 'Gratuito',
    brl: 0,
    badge: 'Comece aqui',
    models: 'Gemini padrão (com cota)',
    notebooklm: 'Até 50 fontes / notebook',
    flow: '50 créditos/dia (Lite/Flash)',
    extras: '15 GB Google One, Gemini Live, YouTube Create, AI Studio Free Tier',
    bestFor: 'Validar formatos e aprender por 2 semanas sem gastar nada.'
  },
  {
    id: 'plus',
    name: 'Google AI Plus',
    brl: 24.99,
    badge: 'Entrada acessível',
    models: 'Intermediários + cota ampliada',
    notebooklm: 'Até 100 fontes · 2× Audio Overviews',
    flow: '+~200 créditos/mês',
    extras: 'Mais armazenamento e gerações mais longas no Flow',
    bestFor: 'Quem produz com frequência leve e precisa de um respiro de cota.'
  },
  {
    id: 'pro',
    name: 'Google AI Pro',
    brl: 96.99,
    badge: 'Mais popular',
    models: 'Avançados (Pro / Neon) · ~4× cota',
    notebooklm: 'Até 300 fontes + prioridade',
    flow: '~1.000 créditos/mês',
    extras: 'Gemini no Gmail e Docs + armazenamento robusto',
    bestFor: 'Criadores semanais usando Gemini, NotebookLM, Workspace e Flow.'
  },
  {
    id: 'ultra',
    name: 'Google AI Ultra',
    brl: 779.9,
    badge: 'Estúdio / Pesado',
    models: 'Fronteira (5–20× cota do Pro)',
    notebooklm: 'Até 500–600 fontes',
    flow: '10.000–25.000+ créditos/mês + 4K',
    extras: 'Prioridade de fila, recursos de fronteira e 20 TB+ na nuvem',
    bestFor: 'Produção audiovisual pesada em 4K e pesquisa de grande volume.'
  }
]

export interface GeminiApiModel {
  id: string
  nome: string
  linha: string
  modalidade: string
  freeTier: string
  inputPor1M: number
  cacheWritePor1M: number
  cacheReadPor1M: number
  outputPor1M: number
  minPrefixTokens: number
  notaCache: string
  fonteUrl: string
}

export const GEMINI_API_MODELS: GeminiApiModel[] = [
  {
    id: 'gemini-3-6-flash-lite',
    nome: 'Gemini 3.6 Flash-Lite',
    linha: 'Leve e rápido',
    modalidade: 'Standard (Free Tier disponível)',
    freeTier: 'Sim (rate-limited)',
    inputPor1M: 0.3,
    cacheWritePor1M: 0.3,
    cacheReadPor1M: 0.03,
    outputPor1M: 2.5,
    minPrefixTokens: 1024,
    notaCache: 'Ideal para rascunhos em lote, classificação e tarefas rápidas; Batch API reduz 50%.',
    fonteUrl: 'https://ai.google.dev/gemini-api/docs/pricing'
  },
  {
    id: 'gemini-3-8-flash',
    nome: 'Gemini 3.8 Flash',
    linha: 'Custo-benefício',
    modalidade: 'Promo até 31/12/2026 (padrão US$ 1,50 / US$ 7,50 em 2027)',
    freeTier: 'Sim (rate-limited)',
    inputPor1M: 0.75,
    cacheWritePor1M: 0.75,
    cacheReadPor1M: 0.075,
    outputPor1M: 3.75,
    minPrefixTokens: 2048,
    notaCache: 'Cache com leitura reduzida; atenção à virada tarifária de janeiro/2027.',
    fonteUrl: 'https://ai.google.dev/gemini-api/docs/pricing'
  },
  {
    id: 'gemini-4-hydrogen',
    nome: 'Gemini 4 Hydrogen',
    linha: 'Família Gemini 4 · Equilíbrio',
    modalidade: 'Standard (Free Tier disponível)',
    freeTier: 'Sim (rate-limited)',
    inputPor1M: 1.5,
    cacheWritePor1M: 1.5,
    cacheReadPor1M: 0.075,
    outputPor1M: 7.5,
    minPrefixTokens: 2048,
    notaCache: 'Leitura de cache a US$ 0,075/1M tokens; ótimo equilíbrio entre qualidade e custo.',
    fonteUrl: 'https://ai.google.dev/gemini-api/docs/pricing'
  },
  {
    id: 'gemini-4-neon',
    nome: 'Gemini 4 Neon',
    linha: 'Família Gemini 4 · Raciocínio avançado',
    modalidade: 'Paid Tier (sem Free Tier)',
    freeTier: 'Não (Paid Tier)',
    inputPor1M: 3.0,
    cacheWritePor1M: 3.0,
    cacheReadPor1M: 0.15,
    outputPor1M: 15.0,
    minPrefixTokens: 4096,
    notaCache: 'Raciocínio profundo para pesquisa complexa, código e arquitetura (prefixo ≥ 4.096 tokens).',
    fonteUrl: 'https://ai.google.dev/gemini-api/docs/pricing'
  },
  {
    id: 'gemini-4-carbon',
    nome: 'Gemini 4 Carbon',
    linha: 'Família Gemini 4 · Flagship multimodal',
    modalidade: 'Paid Tier (tarifa padrão desde 01/12/2026)',
    freeTier: 'Não (Paid Tier)',
    inputPor1M: 4.0,
    cacheWritePor1M: 4.0,
    cacheReadPor1M: 0.2,
    outputPor1M: 20.0,
    minPrefixTokens: 4096,
    notaCache: 'Topo de linha multimodal; leitura de cache a US$ 0,20/1M tokens (prefixo ≥ 4.096 tokens).',
    fonteUrl: 'https://ai.google.dev/gemini-api/docs/pricing'
  }
]
