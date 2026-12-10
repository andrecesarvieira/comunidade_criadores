<script setup lang="ts">
import { ref } from 'vue'
import { withBase } from 'vitepress'

type CamadaGoogle = 'app' | 'labs' | 'workspace' | 'dev' | 'aberto'

interface FerramentaGoogle {
  nome: string
  url: string
  ondeAbrir: string
  camada: CamadaGoogle
  camadaLabel: string
  planoMinimo: string
  custoELimite: string
  pontoForte: string
  limitacao: string
  guiaLink?: string
  guiaLabel?: string
}

interface TarefaGoogle {
  id: string
  atalho: string
  titulo: string
  subtitulo: string
  recomendada: FerramentaGoogle & { motivoEscolha: string }
  alternativas: FerramentaGoogle[]
}

const abertas = ref<Record<string, boolean>>({})
const toggleAlternativas = (id: string) => {
  abertas.value[id] = !abertas.value[id]
}

const tarefas: TarefaGoogle[] = [
  {
    id: 'escrever-e-planejar',
    atalho: 'Escrever e Gems',
    titulo: '1. Escrever roteiros, textos e manter seu estilo',
    subtitulo: 'Use o Gemini com Canvas para editar lado a lado e salve instruções fixas em Gems para não repetir prompts.',
    recomendada: {
      nome: 'Gemini App (Canvas e Gems)',
      url: 'https://gemini.google.com',
      ondeAbrir: 'gemini.google.com (navegador ou app Android/iOS)',
      camada: 'app',
      camadaLabel: 'App Gemini',
      planoMinimo: 'Gratuito (conta Google)',
      custoELimite: 'Plano gratuito (R$ 0) com modelos padrão; Google AI Plus (R$ 24,99) e Pro (R$ 96,99) liberam modelos Gemini 4 avançados e cotas maiores.',
      motivoEscolha: 'Reúne escrita interativa no Canvas, Gems reutilizáveis, voz ao vivo (Gemini Live) e integração nativa com Drive e YouTube.',
      pontoForte: 'Permite selecionar trechos no Canvas para encurtar, mudar o tom ou revisar sem reescrever o texto inteiro.',
      limitacao: 'No plano gratuito, o volume de pedidos nos modelos mais pesados é limitado por janela de uso.',
      guiaLink: '/02-gemini-e-workspace/playbook-gems-e-tom-de-voz',
      guiaLabel: 'Criar seu primeiro Gem'
    },
    alternativas: [
      {
        nome: 'Gemini no Google Docs e Gmail',
        url: 'https://workspace.google.com/solutions/ai/',
        ondeAbrir: 'docs.google.com · mail.google.com',
        camada: 'workspace',
        camadaLabel: 'Google Workspace',
        planoMinimo: 'Google AI Pro (pessoal) ou Workspace pago',
        custoELimite: 'Incluído no Google AI Pro (R$ 96,99/mês em Gmail pessoal) ou nas licenças Google Workspace comerciais.',
        pontoForte: 'Escreve, resume e revisa direto dentro dos documentos, planilhas, apresentações e e-mails que você já usa.',
        limitacao: 'Exige assinatura paga (pessoal ou corporativa) para os botões nativos dentro dos apps.',
        guiaLink: '/02-gemini-e-workspace/gemini-no-google-workspace',
        guiaLabel: 'Ver guia do Workspace'
      },
      {
        nome: 'Google AI Studio (Playground)',
        url: 'https://aistudio.google.com',
        ondeAbrir: 'aistudio.google.com',
        camada: 'dev',
        camadaLabel: 'AI Studio',
        planoMinimo: 'Gratuito (conta Google)',
        custoELimite: 'Free Tier gratuito com controle total de System Instructions, temperatura e contexto longo; Paid Tier cobrado por token.',
        pontoForte: 'Ideal para textos gigantes, leitura de vídeos/PDFs longos e testes controlados de modelos Gemini 4 e Flash.',
        limitacao: 'No Free Tier do AI Studio, seus envios podem ser usados para melhorar produtos do Google — não envie dados sigilosos.',
        guiaLink: '/07-ai-studio-api-e-gemma/playbook-google-ai-studio',
        guiaLabel: 'Dominar o AI Studio'
      }
    ]
  },
  {
    id: 'pesquisar-fontes',
    atalho: 'Pesquisar fontes',
    titulo: '2. Pesquisar documentos e checar dados sem inventar',
    subtitulo: 'Ancore as respostas nos seus PDFs, links e vídeos do YouTube, ou peça um relatório completo na web com citações.',
    recomendada: {
      nome: 'NotebookLM',
      url: 'https://notebooklm.google.com',
      ondeAbrir: 'notebooklm.google.com (web e mobile)',
      camada: 'app',
      camadaLabel: 'NotebookLM',
      planoMinimo: 'Gratuito (conta Google)',
      custoELimite: 'Gratuito: até 50 fontes por notebook · Plus: 100 fontes · Pro: 300 fontes · Ultra: 500–600 fontes e maior volume de Audio/Video Overviews.',
      motivoEscolha: 'Responde estritamente a partir das fontes que você carregou, com citações clicáveis e conversão direta em Audio Overview ou Video Overview.',
      pontoForte: 'Reduz drasticamente alucinações e transforma PDFs densos em roteiros, podcasts e AI Shorts de ~60 segundos.',
      limitacao: 'Não substitui checar o documento original quando você cita números críticos ou políticas.',
      guiaLink: '/03-notebooklm/playbook-pesquisa-com-fontes',
      guiaLabel: 'Abrir playbook do NotebookLM'
    },
    alternativas: [
      {
        nome: 'Gemini Deep Research',
        url: 'https://gemini.google.com',
        ondeAbrir: 'gemini.google.com (opção Deep Research)',
        camada: 'app',
        camadaLabel: 'App Gemini',
        planoMinimo: 'Gratuito (limitado) · Plus / Pro / Ultra ampliam cota',
        custoELimite: 'Cota inicial gratuita no Gemini; planos Plus, Pro e Ultra aumentam o número de relatórios profundos e usam modelos avançados.',
        pontoForte: 'Navega em dezenas de páginas da web em várias etapas e entrega um relatório estruturado com links verificáveis.',
        limitacao: 'Leva alguns minutos por relatório e exige conferência final das fontes citadas.',
        guiaLink: '/02-gemini-e-workspace/canvas-deep-research-e-gemini-live',
        guiaLabel: 'Ver guia Deep Research'
      },
      {
        nome: 'Gemini Live (voz, câmera e tela)',
        url: 'https://gemini.google.com',
        ondeAbrir: 'App Gemini no celular (Android/iOS)',
        camada: 'app',
        camadaLabel: 'App Gemini',
        planoMinimo: 'Gratuito (conta Google)',
        custoELimite: 'Disponível gratuitamente no app móvel com limites mais amplos nos planos pagos.',
        pontoForte: 'Permite conversar em tempo real, apontar a câmera ou compartilhar a tela para tirar dúvidas e estruturar ideias falando.',
        limitacao: 'Excelente para brainstorming e revisão rápida; para citações rigorosas, prefira NotebookLM ou Deep Research.'
      }
    ]
  },
  {
    id: 'criar-video-flow',
    atalho: 'Vídeo no Flow',
    titulo: '3. Criar vídeos cinematográficos e cenas com áudio nativo',
    subtitulo: 'O Google Flow reúne geração de vídeo (Veo / Gemini Omni), consistência visual (Whisk) e montagem de cenas no navegador.',
    recomendada: {
      nome: 'Google Flow (Veo + Whisk + Scene Builder)',
      url: 'https://labs.google/flow',
      ondeAbrir: 'labs.google/flow (navegador)',
      camada: 'labs',
      camadaLabel: 'Google Labs / Flow',
      planoMinimo: 'Gratuito (50 créditos/dia)',
      custoELimite: 'Gratuito: 50 créditos diários (modelos Lite/Flash) · Plus: +~200/mês · Pro: +~1.000/mês · Ultra: 10.000+ créditos/mês e 4K.',
      motivoEscolha: 'É o estúdio audiovisual principal do Google: combina Scene Builder, Flow Agent, controle de câmera, extensão de cenas e áudio sincronizado.',
      pontoForte: 'Mostra o custo exato em créditos antes de gerar cada clipe (4s a 8s) e integra o Whisk para manter o mesmo personagem e estilo.',
      limitacao: 'Consome créditos rapidamente em resoluções altas (1080p/4K) — planeje as cenas com texto/imagens antes de gerar vídeo.',
      guiaLink: '/04-google-flow-e-video/playbook-primeiro-video-google-flow',
      guiaLabel: 'Criar primeiro vídeo no Flow'
    },
    alternativas: [
      {
        nome: 'NotebookLM Video Overviews (AI Shorts)',
        url: 'https://notebooklm.google.com',
        ondeAbrir: 'notebooklm.google.com',
        camada: 'app',
        camadaLabel: 'NotebookLM',
        planoMinimo: 'Gratuito (conta Google)',
        custoELimite: 'Incluído no plano gratuito com limites diários ampliados nos planos Plus, Pro e Ultra.',
        pontoForte: 'Converte documentos e pesquisas em vídeos explicativos narrados e Shorts verticais de ~60 segundos automaticamente.',
        limitacao: 'Menos controle cinematográfico de câmera do que o Google Flow — focado em explicação e síntese visual.',
        guiaLink: '/03-notebooklm/audio-overviews-e-video-overviews',
        guiaLabel: 'Ver Video Overviews'
      },
      {
        nome: 'Google Vids (com Veo integrado)',
        url: 'https://workspace.google.com/products/vids/',
        ondeAbrir: 'vids.google.com',
        camada: 'workspace',
        camadaLabel: 'Google Workspace',
        planoMinimo: 'Google Workspace / planos Google AI compatíveis',
        custoELimite: 'Integrado às assinaturas Workspace elegíveis; inclui roteiro, storyboard, narração e geração de clipes Veo.',
        pontoForte: 'Mais rápido para vídeos corporativos, aulas, tutoriais de produto e apresentações narradas.',
        limitacao: 'Disponibilidade de recursos avançados varia conforme o tipo de conta Workspace.',
        guiaLink: '/06-vids-e-youtube/playbook-google-vids-com-veo',
        guiaLabel: 'Abrir guia Google Vids'
      },
      {
        nome: 'Gemini Omni Flash / Genie 4 (via API)',
        url: 'https://aistudio.google.com',
        ondeAbrir: 'aistudio.google.com · Gemini API',
        camada: 'dev',
        camadaLabel: 'Gemini API',
        planoMinimo: 'Paid Tier (cobrança por uso)',
        custoELimite: 'Saída de vídeo a ~US$ 17,50/1M tokens (~US$ 0,07–0,10 por segundo em 720p).',
        pontoForte: 'Permite automatizar geração multimodal de vídeo + áudio ou mundos interativos em tempo real (Genie 4) via código.',
        limitacao: 'Voltado a desenvolvedores e pipelines automatizados; exige faturamento ativo na API.'
      }
    ]
  },
  {
    id: 'imagens-e-capas',
    atalho: 'Imagens e capas',
    titulo: '4. Criar capas (thumbnails), ilustrações e consistência visual',
    subtitulo: 'Gere imagens do zero, edite áreas específicas ou misture sujeito, cena e estilo sem perder a identidade do projeto.',
    recomendada: {
      nome: 'Nano Banana 3 (no Gemini)',
      url: 'https://gemini.google.com',
      ondeAbrir: 'gemini.google.com (geração e edição de imagem)',
      camada: 'app',
      camadaLabel: 'App Gemini',
      planoMinimo: 'Gratuito (conta Google)',
      custoELimite: 'Geração e edição disponíveis na conta gratuita; planos pagos aumentam volume e prioridade; via API custa ~US$ 0,034 a US$ 0,15/imagem.',
      motivoEscolha: 'Oferece edição granular nativa (Select, Restyle, Erase, Resize), ótimo texto embutido e pacotes de estilo salvos com @menções.',
      pontoForte: 'Ajusta proporção (16:9 para YouTube, 9:16 para Shorts) e corrige partes exatas da capa sem destruir o resto da imagem.',
      limitacao: 'Sempre revise legibilidade do texto em tamanho pequeno (teste na tela do celular) e lembre da marca SynthID.',
      guiaLink: '/05-imagem-voz-e-musica/playbook-capas-e-imagens-nano-banana',
      guiaLabel: 'Fazer capa no Nano Banana 3'
    },
    alternativas: [
      {
        nome: 'Whisk (no Google Flow)',
        url: 'https://labs.google/fx/tools/whisk',
        ondeAbrir: 'labs.google/flow · Whisk',
        camada: 'labs',
        camadaLabel: 'Google Labs / Flow',
        planoMinimo: 'Gratuito (conta Google)',
        custoELimite: 'Integrado ao fluxo do Google Flow com uso gratuito diário e cotas maiores nos planos Plus/Pro/Ultra.',
        pontoForte: 'Usa imagens de referência para travar Sujeito + Cena + Estilo antes de animar a cena no Veo.',
        limitacao: 'Focado em conceito e consistência visual de cenas; para texto fino de thumbnail, combine com Nano Banana 3.',
        guiaLink: '/04-google-flow-e-video/whisk-consistencia-visual-e-personagens',
        guiaLabel: 'Usar Whisk para consistência'
      },
      {
        nome: 'Pomelli e Mixboard (Google Labs)',
        url: 'https://labs.google',
        ondeAbrir: 'labs.google',
        camada: 'labs',
        camadaLabel: 'Google Labs',
        planoMinimo: 'Gratuito (experimentos Labs)',
        custoELimite: 'Experimentos gratuitos sujeitos à disponibilidade regional e evolução do Google Labs.',
        pontoForte: 'Mixboard organiza moodboards visuais; Pomelli lê o DNA da sua marca/site para gerar campanhas e peças de redes sociais.',
        limitacao: 'Por serem experimentos do Labs, recursos e disponibilidade no Brasil podem mudar sem aviso longo.',
        guiaLink: '/08-labs-e-agentes/opal-pomelli-mixboard-e-stitch',
        guiaLabel: 'Explorar Google Labs'
      }
    ]
  },
  {
    id: 'narracao-voz',
    atalho: 'Narração por IA',
    titulo: '5. Gerar narração por IA (voz sintética natural)',
    subtitulo: 'Transforme roteiros em voz natural dirigindo ritmo, pausa e emoção em linguagem simples.',
    recomendada: {
      nome: 'Google AI Studio — Gemini TTS (Speech)',
      url: 'https://aistudio.google.com',
      ondeAbrir: 'aistudio.google.com (Speech / Generate Audio)',
      camada: 'dev',
      camadaLabel: 'AI Studio',
      planoMinimo: 'Gratuito (Free Tier)',
      custoELimite: 'Free Tier gratuito para testar e gerar áudios; na API paga (Gemini Flash/Pro TTS) custa cerca de US$ 0,01 a US$ 0,027 por minuto de áudio.',
      motivoEscolha: 'Permite controlar estilo de leitura por prompt (ex.: calmo, didático, ritmo conversacional) e escolher vozes limpas em português sem mensalidade.',
      pontoForte: 'Aceita narração com 1 locutor ou diálogo entre 2 vozes e exporta áudio pronto para levar ao YouTube Create ou Google Vids.',
      limitacao: 'No Free Tier do AI Studio, não envie textos confidenciais; confira pronúncia de siglas e palavras estrangeiras antes de publicar.',
      guiaLink: '/05-imagem-voz-e-musica/playbook-narracao-google-ai-studio-tts',
      guiaLabel: 'Gerar narração no AI Studio'
    },
    alternativas: [
      {
        nome: 'NotebookLM Audio Overviews',
        url: 'https://notebooklm.google.com',
        ondeAbrir: 'notebooklm.google.com',
        camada: 'app',
        camadaLabel: 'NotebookLM',
        planoMinimo: 'Gratuito (conta Google)',
        custoELimite: 'Disponível gratuitamente; planos Plus, Pro e Ultra aumentam a cota diária de gerações.',
        pontoForte: 'Cria automaticamente um debate em formato de podcast entre dois apresentadores a partir das suas fontes.',
        limitacao: 'Não lê um roteiro palavra por palavra — sintetiza e conversa sobre os documentos carregados.',
        guiaLink: '/03-notebooklm/audio-overviews-e-video-overviews',
        guiaLabel: 'Ver Audio Overviews'
      },
      {
        nome: 'Google Vids (narração integrada)',
        url: 'https://workspace.google.com/products/vids/',
        ondeAbrir: 'vids.google.com',
        camada: 'workspace',
        camadaLabel: 'Google Workspace',
        planoMinimo: 'Google Workspace elegível',
        custoELimite: 'Incluído no Google Vids sem cobrança avulsa por caractere.',
        pontoForte: 'Sincroniza a narração diretamente com cada cena do storyboard e aceita gravação com teleprompter da sua própria voz.',
        limitacao: 'Depende de conta com acesso ao Google Vids.'
      }
    ]
  },
  {
    id: 'musica-e-trilhas',
    atalho: 'Música e trilhas',
    titulo: '6. Criar trilhas sonoras, músicas e stems',
    subtitulo: 'Gere música sob medida para o ritmo do seu vídeo usando a família Lyria do Google.',
    recomendada: {
      nome: 'Lyria 3 Pro (no Gemini) e Flow Music',
      url: 'https://gemini.google.com',
      ondeAbrir: 'gemini.google.com · labs.google/flow',
      camada: 'labs',
      camadaLabel: 'Gemini / Flow Music',
      planoMinimo: 'Gratuito (com limites) · Plus / Pro / Ultra ampliam acesso',
      custoELimite: 'Criação musical integrada ao Gemini e ao Flow Music com limites conforme o plano Google AI.',
      motivoEscolha: 'Gera faixas completas em alta fidelidade a partir de descrições de gênero, instrumentos e clima, com opção de stems no Flow Music.',
      pontoForte: 'Evita buscas intermináveis em bancos genéricos e permite ajustar a energia da trilha para a introdução ou encerramento.',
      limitacao: 'Verifique sempre os termos vigentes de uso comercial e a marca d\'água SynthID antes de monetizar fora do YouTube.',
      guiaLink: '/05-imagem-voz-e-musica/musica-e-trilhas-lyria-flow-music',
      guiaLabel: 'Criar trilhas com Lyria'
    },
    alternativas: [
      {
        nome: 'MusicFX (Google Labs)',
        url: 'https://labs.google/fx/tools/music-fx',
        ondeAbrir: 'labs.google/fx/tools/music-fx',
        camada: 'labs',
        camadaLabel: 'Google Labs',
        planoMinimo: 'Gratuito (conta Google)',
        custoELimite: 'Experimento gratuito do Google Labs para criar loops e trilhas instrumentais curtas.',
        pontoForte: 'Interface direta para testar combinações de instrumentos, BPM e clima em segundos.',
        limitacao: 'Faixas mais curtas e caráter experimental sujeito à disponibilidade regional.'
      }
    ]
  },
  {
    id: 'editar-e-youtube',
    atalho: 'Editar e YouTube',
    titulo: '7. Editar vídeos, legendar e crescer no YouTube',
    subtitulo: 'Edite no celular sem marca d\'água, limpe o áudio e use a IA nativa do YouTube Studio com segurança nas políticas.',
    recomendada: {
      nome: 'YouTube Create + YouTube Studio (Ask Studio)',
      url: 'https://studio.youtube.com',
      ondeAbrir: 'App YouTube Create (celular/desktop) · studio.youtube.com',
      camada: 'app',
      camadaLabel: 'YouTube IA',
      planoMinimo: 'Gratuito (R$ 0)',
      custoELimite: '100% gratuito, sem marca d\'água, com limpeza de áudio, legendas automáticas, recursos generativos (Gemini Omni), Ask Studio e Teste A/B.',
      motivoEscolha: 'Conecta gravação/edição direto à publicação no YouTube com biblioteca de áudio liberada, legendas, dublagem automática e análise de canal.',
      pontoForte: 'O Ask Studio analisa os dados reais do seu canal para sugerir ideias e o Teste A/B compara miniaturas e títulos sem achismo.',
      limitacao: 'Focado no fluxo de criadores YouTube/Shorts; para apresentações corporativas em equipe, prefira o Google Vids.',
      guiaLink: '/06-vids-e-youtube/playbook-youtube-create-celular',
      guiaLabel: 'Editar no YouTube Create'
    },
    alternativas: [
      {
        nome: 'Google Vids',
        url: 'https://workspace.google.com/products/vids/',
        ondeAbrir: 'vids.google.com',
        camada: 'workspace',
        camadaLabel: 'Google Workspace',
        planoMinimo: 'Google Workspace elegível',
        custoELimite: 'Incluído no Workspace; exporta MP4 pronto para YouTube, aulas ou apresentações.',
        pontoForte: 'Combina slides do Google, gravação de tela, narração e clipes Veo no mesmo editor colaborativo no navegador.',
        limitacao: 'Não tem ferramentas avançadas de color grading; ideal para vídeos explicativos e institucionais.',
        guiaLink: '/06-vids-e-youtube/playbook-google-vids-com-veo',
        guiaLabel: 'Ver guia do Google Vids'
      }
    ]
  },
  {
    id: 'apps-e-agentes',
    atalho: 'Labs e Agentes',
    titulo: '8. Criar mini-apps, automações e projetos com agentes Google',
    subtitulo: 'Do sem-código (Opal e Stitch) até apps completos na nuvem (Firebase Studio) e agentes autônomos (Jules e Antigravity).',
    recomendada: {
      nome: 'Opal (sem código) e Google AI Studio (Build)',
      url: 'https://labs.google',
      ondeAbrir: 'labs.google · aistudio.google.com',
      camada: 'labs',
      camadaLabel: 'Google Labs / AI Studio',
      planoMinimo: 'Gratuito (conta Google)',
      custoELimite: 'Prototipagem gratuita no navegador; publicação em produção usa cota paga do Gemini API / Google Cloud conforme o tráfego.',
      motivoEscolha: 'Permitem transformar uma sequência de prompts ou uma ideia de ferramenta em mini-app funcional e compartilhável em minutos, sem precisar programar.',
      pontoForte: 'Opal encadeia etapas visuais em linguagem natural; o modo Build do AI Studio gera apps web interativos conectados ao Gemini.',
      limitacao: 'Para projetos com banco de dados, login e código versionado, evolua para Firebase Studio, Jules ou Antigravity.',
      guiaLink: '/08-labs-e-agentes/opal-pomelli-mixboard-e-stitch',
      guiaLabel: 'Explorar Opal, Stitch e Labs'
    },
    alternativas: [
      {
        nome: 'Stitch (design de interface UI/UX)',
        url: 'https://labs.google',
        ondeAbrir: 'labs.google (Stitch)',
        camada: 'labs',
        camadaLabel: 'Google Labs',
        planoMinimo: 'Gratuito (experimento Labs)',
        custoELimite: 'Gratuito no Google Labs para gerar telas e fluxos de interface a partir de texto.',
        pontoForte: 'Converte descrições simples em layouts prontos para exportar código ou levar para o Firebase Studio.',
        limitacao: 'Ferramenta experimental em evolução contínua.'
      },
      {
        nome: 'Firebase Studio',
        url: 'https://firebase.studio',
        ondeAbrir: 'firebase.studio (navegador)',
        camada: 'dev',
        camadaLabel: 'Google Cloud / Firebase',
        planoMinimo: 'Gratuito (Spark) · Pay-as-you-go (Blaze)',
        custoELimite: 'Camada gratuita generosa para desenvolvimento e apps iniciais; escala sob demanda no Google Cloud.',
        pontoForte: 'Ambiente completo na nuvem com Gemini integrado para construir, autenticar, armazenar dados e publicar apps.',
        limitacao: 'Exige atenção ao configurar limites de faturamento se ativar o plano Blaze.',
        guiaLink: '/08-labs-e-agentes/firebase-studio-jules-e-antigravity',
        guiaLabel: 'Ver guia de construtores'
      },
      {
        nome: 'Google Antigravity, Gemini CLI e Jules',
        url: 'https://jules.google',
        ondeAbrir: 'Antigravity (desktop/CLI) · jules.google (GitHub)',
        camada: 'dev',
        camadaLabel: 'Agentes Google',
        planoMinimo: 'Conta Google / GitHub (planos gratuitos e pagos)',
        custoELimite: 'Opções gratuitas com cota diária e limites ampliados nos planos Google AI Pro / Ultra e Google Cloud.',
        pontoForte: 'Jules executa correções e testes assíncronos em repositórios GitHub; Antigravity coordena múltiplos agentes para construir projetos inteiros.',
        limitacao: 'Voltados a quem constrói software, automações ou sites técnicos (como esta própria comunidade).'
      }
    ]
  }
]

const modelosGemma = [
  {
    modelo: 'Gemma (pesos abertos compactos — 2B a 9B)',
    uso: 'Testes offline, classificação de texto, resumos privados e protótipos leves',
    equipamento: 'Notebook/PC com 8–16 GB RAM (CPU ou GPU de entrada)',
    quandoUsar: 'Opcional — use apenas se precisar rodar 100% offline sem enviar dados à nuvem Google.'
  },
  {
    modelo: 'Gemma (pesos abertos maiores — 12B a 27B+)',
    uso: 'Escrita, análise multimodal e automações dedicadas em servidor próprio ou Google Cloud',
    equipamento: 'GPU com 12–24 GB+ VRAM ou instância no Google Cloud / Vertex AI',
    quandoUsar: 'Exige hardware dedicado ou nuvem própria; na maioria dos casos, Gemini via AI Studio/API é mais simples e barato.'
  }
]
</script>

<template>
  <div class="cat-root">
    <!-- Atalhos rápidos por objetivo logo na abertura -->
    <nav class="cat-jump" aria-label="Ir direto para um objetivo">
      <a v-for="t in tarefas" :key="t.id" :href="`#${t.id}`" class="cat-jump-pill">
        {{ t.atalho }}
      </a>
      <a href="#gemma-modelos-abertos" class="cat-jump-pill is-local">
        Gemma (aberto / offline)
      </a>
    </nav>

    <!-- Blocos por objetivo -->
    <section
      v-for="t in tarefas"
      :id="t.id"
      :key="t.id"
      class="cat-task"
      :aria-labelledby="`heading-${t.id}`"
    >
      <h2 :id="`heading-${t.id}`" class="cat-task-title">{{ t.titulo }}</h2>
      <p class="cat-task-sub">{{ t.subtitulo }}</p>

      <!-- Ferramenta Google recomendada para começar -->
      <article class="cat-start-card">
        <div class="cat-start-top">
          <div>
            <span class="cat-start-kicker">Para começar agora</span>
            <h3 class="cat-start-name">{{ t.recomendada.nome }}</h3>
          </div>
          <span class="cat-badge" :class="`camada-${t.recomendada.camada}`">
            {{ t.recomendada.camadaLabel }}
          </span>
        </div>

        <p class="cat-start-reason">{{ t.recomendada.motivoEscolha }}</p>

        <dl class="cat-meta-grid">
          <div>
            <dt>Onde abrir</dt>
            <dd>
              <a :href="t.recomendada.url" target="_blank" rel="noopener">
                {{ t.recomendada.ondeAbrir }}
              </a>
            </dd>
          </div>
          <div>
            <dt>Plano mínimo</dt>
            <dd>{{ t.recomendada.planoMinimo }}</dd>
          </div>
          <div class="cat-meta-full">
            <dt>Limite gratuito e planos Google</dt>
            <dd>{{ t.recomendada.custoELimite }}</dd>
          </div>
          <div class="cat-meta-full">
            <dt>Ponto de atenção</dt>
            <dd>{{ t.recomendada.limitacao }}</dd>
          </div>
        </dl>

        <div class="cat-start-actions">
          <a
            v-if="t.recomendada.guiaLink"
            :href="withBase(t.recomendada.guiaLink)"
            class="cat-guide-link"
          >
            {{ t.recomendada.guiaLabel || 'Ver guia prático' }} →
          </a>

          <button
            type="button"
            class="cat-alt-btn"
            :aria-expanded="Boolean(abertas[t.id])"
            :aria-controls="`alts-${t.id}`"
            @click="toggleAlternativas(t.id)"
          >
            {{ abertas[t.id] ? 'Ocultar outras opções Google' : `Comparar opções Google (${t.alternativas.length})` }}
          </button>
        </div>
      </article>

      <!-- Comparar alternativas: tabela no desktop, fichas no celular -->
      <div v-if="abertas[t.id]" :id="`alts-${t.id}`" class="cat-alts">
        <div class="cat-desktop-only">
          <table class="cat-table">
            <thead>
              <tr>
                <th>Ferramenta Google</th>
                <th>Área</th>
                <th>Plano e limite</th>
                <th>Quando escolher</th>
                <th>Limitação / cuidado</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="alt in t.alternativas" :key="alt.nome">
                <td>
                  <strong>
                    <a :href="alt.url" target="_blank" rel="noopener">{{ alt.nome }}</a>
                  </strong>
                  <span class="cat-small">{{ alt.ondeAbrir }}</span>
                </td>
                <td>
                  <span class="cat-badge" :class="`camada-${alt.camada}`">{{ alt.camadaLabel }}</span>
                </td>
                <td>
                  <strong>{{ alt.planoMinimo }}</strong>
                  <span class="cat-small">{{ alt.custoELimite }}</span>
                </td>
                <td>{{ alt.pontoForte }}</td>
                <td>
                  {{ alt.limitacao }}
                  <a v-if="alt.guiaLink" :href="withBase(alt.guiaLink)" class="cat-inline-guide">
                    {{ alt.guiaLabel || 'Ver guia' }} →
                  </a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="cat-mobile-only">
          <article v-for="alt in t.alternativas" :key="`m-${alt.nome}`" class="cat-alt-card">
            <div class="cat-alt-head">
              <strong>
                <a :href="alt.url" target="_blank" rel="noopener">{{ alt.nome }}</a>
              </strong>
              <span class="cat-badge" :class="`camada-${alt.camada}`">{{ alt.camadaLabel }}</span>
            </div>
            <dl class="cat-alt-dl">
              <div>
                <dt>Plano e limite</dt>
                <dd>{{ alt.planoMinimo }} · {{ alt.custoELimite }}</dd>
              </div>
              <div>
                <dt>Quando escolher</dt>
                <dd>{{ alt.pontoForte }}</dd>
              </div>
              <div>
                <dt>Limitação</dt>
                <dd>{{ alt.limitacao }}</dd>
              </div>
            </dl>
            <a v-if="alt.guiaLink" :href="withBase(alt.guiaLink)" class="cat-inline-guide">
              {{ alt.guiaLabel || 'Abrir guia' }} →
            </a>
          </article>
        </div>
      </div>
    </section>

    <!-- Legenda das camadas do ecossistema Google -->
    <div class="cat-legend" role="region" aria-label="Camadas do ecossistema IA Google">
      <div class="cat-legend-item">
        <span class="cat-badge camada-app">App Gemini / NotebookLM / YouTube</span>
        <p>Pronto para usar na conta Google pessoal (navegador ou celular), com opção gratuita.</p>
      </div>
      <div class="cat-legend-item">
        <span class="cat-badge camada-labs">Google Labs / Flow</span>
        <p>Estúdios e experimentos criativos (Flow, Whisk, Lyria, Opal, Pomelli, Mixboard, Stitch).</p>
      </div>
      <div class="cat-legend-item">
        <span class="cat-badge camada-dev">AI Studio / API / Workspace / Gemma</span>
        <p>Recursos avançados para produtividade em equipe, cobrança por uso na API ou modelos abertos.</p>
      </div>
    </div>

    <!-- Seção dedicada para Gemma (modelos abertos do Google) -->
    <section id="gemma-modelos-abertos" class="cat-local-section" aria-labelledby="cat-gemma-heading">
      <div class="cat-local-head">
        <div>
          <span class="cat-badge camada-aberto">Opcional · Pesos abertos Google</span>
          <h2 id="cat-gemma-heading" class="cat-task-title">Gemma: modelos abertos do próprio Google</h2>
          <p class="cat-task-sub">
            Se você precisa rodar IA <strong>offline no seu computador</strong> ou hospedar modelos abertos em infraestrutura própria sem sair da família Google, a linha <strong>Gemma</strong> é a alternativa aberta oficial derivada da mesma pesquisa do Gemini.
          </p>
        </div>
        <a :href="withBase('/07-ai-studio-api-e-gemma/gemma-modelos-abertos-google')" class="cat-local-hub-btn">
          Abrir guia completo do Gemma →
        </a>
      </div>

      <div class="cat-desktop-only">
        <table class="cat-table">
          <thead>
            <tr>
              <th>Família Gemma</th>
              <th>Melhor uso</th>
              <th>Hardware estimado</th>
              <th>Obrigatório ou opcional?</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="g in modelosGemma" :key="g.modelo">
              <td><strong>{{ g.modelo }}</strong></td>
              <td>{{ g.uso }}</td>
              <td>{{ g.equipamento }}</td>
              <td>{{ g.quandoUsar }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="cat-mobile-only">
        <article v-for="g in modelosGemma" :key="`mg-${g.modelo}`" class="cat-alt-card">
          <div class="cat-alt-head">
            <strong>{{ g.modelo }}</strong>
            <span class="cat-badge camada-aberto">Gemma</span>
          </div>
          <dl class="cat-alt-dl">
            <div>
              <dt>Melhor uso</dt>
              <dd>{{ g.uso }}</dd>
            </div>
            <div>
              <dt>Hardware</dt>
              <dd>{{ g.equipamento }}</dd>
            </div>
            <div>
              <dt>Quando usar</dt>
              <dd>{{ g.quandoUsar }}</dd>
            </div>
          </dl>
        </article>
      </div>
    </section>
  </div>
</template>

<style scoped>
.cat-root {
  margin-top: 0.9rem;
}

.cat-jump {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-bottom: 1.4rem;
}

.cat-jump-pill {
  display: inline-flex;
  align-items: center;
  min-height: 40px;
  padding: 0.35rem 0.85rem;
  border-radius: 999px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1) !important;
  font-size: 0.84rem;
  font-weight: 600;
  text-decoration: none !important;
  transition: border-color 0.15s ease, color 0.15s ease;
}

.cat-jump-pill:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1) !important;
}

.cat-jump-pill.is-local {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1) !important;
}

.cat-task {
  margin-bottom: 2rem;
}

.cat-task-title {
  margin: 0 0 0.25rem !important;
  padding: 0 !important;
  border: 0 !important;
  font-size: 1.2rem;
  font-weight: 700;
}

.cat-task-sub {
  margin: 0 0 0.8rem !important;
  font-size: 0.9rem;
  color: var(--vp-c-text-2);
}

.cat-start-card {
  padding: 1.05rem 1.15rem;
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  border: 1.5px solid var(--vp-c-border);
  border-left: 4px solid var(--vp-c-brand-1);
}

.cat-start-top {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.5rem;
}

.cat-start-kicker {
  display: block;
  font-size: 0.72rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--vp-c-brand-1);
}

.cat-start-name {
  margin: 0.15rem 0 0 !important;
  font-size: 1.06rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.cat-start-reason {
  margin: 0.55rem 0 0.8rem !important;
  font-size: 0.9rem;
  line-height: 1.5;
  color: var(--vp-c-text-1);
}

.cat-meta-grid {
  margin: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.65rem;
  padding: 0.75rem 0.85rem;
  border-radius: 10px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
}

.cat-meta-full {
  grid-column: 1 / -1;
}

.cat-meta-grid dt {
  margin: 0 0 0.15rem;
  font-size: 0.74rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  color: var(--vp-c-text-2);
}

.cat-meta-grid dd {
  margin: 0;
  font-size: 0.87rem;
  line-height: 1.45;
  color: var(--vp-c-text-1);
}

.cat-start-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.65rem;
  margin-top: 0.9rem;
}

.cat-guide-link {
  display: inline-flex;
  align-items: center;
  min-height: 42px;
  padding: 0.45rem 0.95rem;
  border-radius: 8px;
  background: var(--ipc-solid-bg);
  color: var(--ipc-solid-text) !important;
  font-size: 0.86rem;
  font-weight: 700;
  text-decoration: none !important;
}

.cat-guide-link:hover {
  background: var(--ipc-solid-bg-hover);
}

.cat-alt-btn {
  min-height: 42px;
  padding: 0.45rem 0.95rem;
  border-radius: 8px;
  border: 1.5px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 0.86rem;
  font-weight: 600;
  cursor: pointer;
}

.cat-alt-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.cat-badge {
  display: inline-flex;
  align-items: center;
  font-size: 0.74rem;
  font-weight: 700;
  padding: 0.2rem 0.58rem;
  border-radius: 999px;
  white-space: nowrap;
}

.cat-badge.camada-app {
  background: rgba(16, 185, 129, 0.14);
  color: #047857;
}

.dark .cat-badge.camada-app {
  color: #6ee7b7;
}

.cat-badge.camada-labs {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.cat-badge.camada-workspace {
  background: rgba(245, 158, 11, 0.16);
  color: #b45309;
}

.dark .cat-badge.camada-workspace {
  color: #fcd34d;
}

.cat-badge.camada-dev,
.cat-badge.camada-aberto {
  background: var(--vp-c-default-soft);
  color: var(--vp-c-text-1);
}

.cat-alts {
  margin-top: 0.75rem;
}

.cat-desktop-only {
  display: block;
}

.cat-mobile-only {
  display: none;
}

.cat-table {
  display: table !important;
  width: 100%;
  border-collapse: collapse;
  font-size: 0.85rem;
  margin: 0 !important;
  background: var(--vp-c-bg);
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid var(--vp-c-border);
}

.cat-table th,
.cat-table td {
  padding: 0.65rem 0.75rem;
  border-bottom: 1px solid var(--vp-c-divider);
  text-align: left;
  vertical-align: top;
}

.cat-table th {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  color: var(--vp-c-text-2);
  background: var(--vp-c-bg-soft);
}

.cat-small {
  display: block;
  font-size: 0.78rem;
  color: var(--vp-c-text-2);
  margin-top: 0.2rem;
}

.cat-inline-guide {
  display: inline-block;
  margin-top: 0.35rem;
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--vp-c-brand-1);
}

.cat-alt-card {
  padding: 0.85rem 0.95rem;
  border-radius: 10px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-border);
  margin-bottom: 0.65rem;
}

.cat-alt-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.4rem;
  margin-bottom: 0.55rem;
}

.cat-alt-dl {
  margin: 0;
  display: grid;
  gap: 0.45rem;
}

.cat-alt-dl dt {
  margin: 0;
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--vp-c-text-2);
}

.cat-alt-dl dd {
  margin: 0.1rem 0 0;
  font-size: 0.85rem;
  line-height: 1.42;
  color: var(--vp-c-text-1);
}

.cat-legend {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.65rem;
  padding: 0.85rem;
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  margin-bottom: 1.25rem;
}

.cat-legend-item p {
  margin: 0.35rem 0 0 !important;
  font-size: 0.82rem;
  line-height: 1.42;
  color: var(--vp-c-text-2);
}

.cat-local-section {
  margin-top: 1.25rem;
  padding: 1.15rem;
  border-radius: 14px;
  background: var(--vp-c-bg-soft);
  border: 1.5px solid var(--vp-c-border);
}

.cat-local-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.85rem;
  margin-bottom: 1rem;
}

.cat-local-head > div {
  flex: 1 1 320px;
}

.cat-local-head .cat-task-title {
  margin-top: 0.4rem !important;
}

.cat-local-hub-btn {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  background: var(--ipc-solid-bg);
  color: var(--ipc-solid-text) !important;
  font-size: 0.86rem;
  font-weight: 700;
  text-decoration: none !important;
}

.cat-local-hub-btn:hover {
  background: var(--ipc-solid-bg-hover);
}

@media (max-width: 860px) {
  .cat-legend {
    grid-template-columns: 1fr;
  }

  .cat-desktop-only {
    display: none;
  }

  .cat-mobile-only {
    display: block;
  }
}

@media (max-width: 600px) {
  .cat-meta-grid {
    grid-template-columns: 1fr;
  }

  .cat-guide-link,
  .cat-alt-btn,
  .cat-local-hub-btn {
    width: 100%;
    justify-content: center;
  }
}
</style>
