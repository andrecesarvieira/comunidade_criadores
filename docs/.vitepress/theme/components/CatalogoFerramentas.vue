<script setup lang="ts">
import { ref } from 'vue'
import { withBase } from 'vitepress'

type ExecucaoTipo = 'nuvem' | 'aparelho' | 'misto' | 'local'

interface FerramentaOpcao {
  nome: string
  url?: string
  ondeAbrir: string
  execucao: ExecucaoTipo
  execucaoLabel: string
  exigeConta: string
  custoELimite: string
  pontoForte: string
  limitacao: string
  guiaLink?: string
  guiaLabel?: string
}

interface TarefaCatalogo {
  id: string
  legacyId?: string
  atalho: string
  titulo: string
  subtitulo: string
  recomendada: FerramentaOpcao & { motivoEscolha: string }
  alternativas: FerramentaOpcao[]
}

const abertas = ref<Record<string, boolean>>({})
const toggleAlternativas = (id: string) => {
  abertas.value[id] = !abertas.value[id]
}

const tarefas: TarefaCatalogo[] = [
  {
    id: 'escrever',
    atalho: 'Escrever',
    titulo: '1. Escrever roteiros e revisar textos',
    subtitulo: 'Comece por um chat direto no navegador ou no celular. Você só precisa de API quando for montar automações.',
    recomendada: {
      nome: 'Claude (Anthropic)',
      url: 'https://claude.ai',
      ondeAbrir: 'claude.ai (navegador ou app Android/iOS)',
      execucao: 'nuvem',
      execucaoLabel: 'Serviço na nuvem',
      exigeConta: 'Sim (conta gratuita)',
      custoELimite: 'Plano gratuito com limite de mensagens por janela de horas; plano Pro pago (~US$ 20/mês) amplia o volume.',
      motivoEscolha: 'Mantém um português mais natural para roteiros falados e respeita bem o seu estilo quando você cola exemplos reais.',
      pontoForte: 'Escrita natural em português e alta fidelidade ao seu tom de voz.',
      limitacao: 'A cota gratuita esgota rápido em conversas longas — abra um chat novo para cada vídeo.',
      guiaLink: '/02-texto-e-roteiros/roteiros-youtube-e-videos-curtos',
      guiaLabel: 'Abrir guia de roteiros'
    },
    alternativas: [
      {
        nome: 'Google Gemini / AI Studio',
        url: 'https://aistudio.google.com',
        ondeAbrir: 'gemini.google.com ou aistudio.google.com',
        execucao: 'nuvem',
        execucaoLabel: 'Serviço na nuvem',
        exigeConta: 'Sim (conta Google gratuita)',
        custoELimite: 'Cota gratuita diária generosa; plano pago (~US$ 20/mês) ou API cobrada por uso.',
        pontoForte: 'Lê textos muito longos, PDFs, áudios e vídeos inteiros no mesmo pedido.',
        limitacao: 'No plano gratuito do AI Studio, seus envios podem ser usados para melhorar o serviço — não envie dados sigilosos.'
      },
      {
        nome: 'ChatGPT (OpenAI)',
        url: 'https://chatgpt.com',
        ondeAbrir: 'chatgpt.com (navegador ou app)',
        execucao: 'nuvem',
        execucaoLabel: 'Serviço na nuvem',
        exigeConta: 'Opcional para testes básicos; conta gratuita salva histórico',
        custoELimite: 'Gratuito com limite nos modelos avançados; planos pagos a partir de ~US$ 20/mês.',
        pontoForte: 'Reúne escrita, busca na web, modo de voz e geração de imagem no mesmo lugar.',
        limitacao: 'Tende a usar frases genéricas se você não passar exemplos concretos do seu tema.'
      },
      {
        nome: 'OpenRouter (via API)',
        url: 'https://openrouter.ai',
        ondeAbrir: 'openrouter.ai (API na nuvem)',
        execucao: 'nuvem',
        execucaoLabel: 'Serviço na nuvem (API)',
        exigeConta: 'Sim + créditos pré-pagos (há modelos com cota gratuita)',
        custoELimite: 'Cobrança por uso em dólar; permite colocar limite rígido de gasto na carteira.',
        pontoForte: 'Testa dezenas de modelos proprietários e abertos com 1 única chave de API.',
        limitacao: 'Mais indicado para quem já usa automações ou quer comparar custos por token.',
        guiaLink: '/14-provedores-e-modelos-de-ia/agregadores-apis-e-chat-vs-api#simulador-de-custo',
        guiaLabel: 'Simular custo de API'
      }
    ]
  },
  {
    id: 'pesquisar',
    atalho: 'Pesquisar',
    titulo: '2. Pesquisar fontes e checar informações',
    subtitulo: 'Use ferramentas que apontam o link original de cada dado para você conferir antes de gravar.',
    recomendada: {
      nome: 'NotebookLM (Google)',
      url: 'https://notebooklm.google.com',
      ondeAbrir: 'notebooklm.google.com (navegador)',
      execucao: 'nuvem',
      execucaoLabel: 'Serviço na nuvem',
      exigeConta: 'Sim (conta Google gratuita)',
      custoELimite: 'Gratuito com limite de cadernos e fontes por caderno (plano pago amplia limites).',
      motivoEscolha: 'Responde estritamente a partir dos PDFs, links e vídeos que você sobe, citando o trecho exato de origem.',
      pontoForte: 'Reduz invenção de fatos ao cruzar seus próprios documentos e entrevistas.',
      limitacao: 'Não substitui busca aberta na web — você precisa escolher boas fontes primeiro.',
      guiaLink: '/01-estrategia-pesquisa/playbook-pesquisa-e-verificacao',
      guiaLabel: 'Ver guia de pesquisa'
    },
    alternativas: [
      {
        nome: 'Perplexity',
        url: 'https://www.perplexity.ai',
        ondeAbrir: 'perplexity.ai (navegador ou app)',
        execucao: 'nuvem',
        execucaoLabel: 'Serviço na nuvem',
        exigeConta: 'Opcional para buscas rápidas; conta gratuita salva histórico',
        custoELimite: 'Buscas básicas ilimitadas e cota diária de buscas avançadas (Pro pago ~US$ 20/mês).',
        pontoForte: 'Busca atualizada na web com links numerados ao lado de cada afirmação.',
        limitacao: 'Sempre clique na fonte original antes de citar números, preços ou regras.'
      },
      {
        nome: 'Google Gemini com pesquisa',
        url: 'https://gemini.google.com',
        ondeAbrir: 'gemini.google.com (navegador ou app)',
        execucao: 'nuvem',
        execucaoLabel: 'Serviço na nuvem',
        exigeConta: 'Sim (conta Google gratuita)',
        custoELimite: 'Gratuito com cota diária em conta Google.',
        pontoForte: 'Prático para resumir vídeos longos do YouTube e artigos extensos.',
        limitacao: 'Pode misturar informações antigas se você não pedir para priorizar fontes recentes.'
      }
    ]
  },
  {
    id: 'criar-capa',
    atalho: 'Criar capa',
    titulo: '3. Criar uma capa (thumbnail) e imagens de apoio',
    subtitulo: 'Para capas legíveis no YouTube, monte o recorte e o texto em um editor no navegador sem instalar Photoshop.',
    recomendada: {
      nome: 'Photopea',
      url: 'https://www.photopea.com',
      ondeAbrir: 'photopea.com (direto no navegador)',
      execucao: 'nuvem',
      execucaoLabel: 'No navegador (grátis)',
      exigeConta: 'Não exige conta',
      custoELimite: 'Gratuito com anúncios laterais (sem marca d’água na exportação; plano pago apenas remove anúncios).',
      motivoEscolha: 'Abre instantaneamente sem cadastro, recorta fundo em 1 clique e entrega o controle exato de contraste e texto para YouTube.',
      pontoForte: 'Compatível com arquivos .PSD, recorte de fundo e filtros de destaque facial sem instalar nada.',
      limitacao: 'É um editor de imagem, não um gerador de IA principal; para criar cenas novas, combine com um gerador abaixo.',
      guiaLink: '/03-imagem-e-design/playbook-thumbnail-photopea',
      guiaLabel: 'Abrir passo a passo da capa'
    },
    alternativas: [
      {
        nome: 'Canva Free',
        url: 'https://www.canva.com',
        ondeAbrir: 'canva.com ou app Android/iOS',
        execucao: 'nuvem',
        execucaoLabel: 'Serviço na nuvem',
        exigeConta: 'Sim (conta gratuita)',
        custoELimite: 'Gratuito para criar e exportar capas; remoção de fundo com 1 clique e itens com coroa ficam no plano Pro.',
        pontoForte: 'Muito rápido no celular e no computador usando modelos prontos.',
        limitacao: 'Confira antes de exportar se nenhum elemento usado tem selo Pro.'
      },
      {
        nome: 'Ideogram',
        url: 'https://ideogram.ai',
        ondeAbrir: 'ideogram.ai (navegador)',
        execucao: 'nuvem',
        execucaoLabel: 'Serviço na nuvem',
        exigeConta: 'Sim (conta gratuita)',
        custoELimite: 'Créditos gratuitos semanais limitados; planos pagos a partir de ~US$ 8/mês.',
        pontoForte: 'Gera imagens com texto legível melhor do que a maioria dos geradores.',
        limitacao: 'No plano gratuito, as imagens geradas costumam ficar visíveis na galeria pública.'
      },
      {
        nome: 'ChatGPT / Gemini (geração de imagem)',
        url: 'https://chatgpt.com',
        ondeAbrir: 'chatgpt.com ou gemini.google.com',
        execucao: 'nuvem',
        execucaoLabel: 'Serviço na nuvem',
        exigeConta: 'Sim (conta gratuita)',
        custoELimite: 'Cota diária gratuita limitada de gerações.',
        pontoForte: 'Prático para gerar cenários e ilustrações dentro da mesma conversa do roteiro.',
        limitacao: 'Menor controle fino de enquadramento e consistência facial entre várias cenas.'
      },
      {
        nome: 'Figma',
        url: 'https://www.figma.com',
        ondeAbrir: 'figma.com (navegador)',
        execucao: 'nuvem',
        execucaoLabel: 'Serviço na nuvem',
        exigeConta: 'Sim (conta gratuita)',
        custoELimite: 'Plano Starter gratuito para uso individual com limite de arquivos em equipe.',
        pontoForte: 'Excelente controle de tipografia e reaproveitamento de layouts de série.',
        limitacao: 'Leva cerca de 30 minutos para se acostumar com os atalhos.'
      }
    ]
  },
  {
    id: 'gerar-legendas',
    legacyId: '_3-transcrever-audio-e-gerar-legendas',
    atalho: 'Gerar legendas',
    titulo: '4. Gerar legendas e transcrever áudio',
    subtitulo: 'Aqui vale observar para onde o seu arquivo vai: serviços online enviam o áudio para servidores externos; a opção offline no PC é opcional.',
    recomendada: {
      nome: 'Edits (Meta) — para celular · YouTube Studio — para vídeos longos',
      url: 'https://studio.youtube.com',
      ondeAbrir: 'App Edits (Android/iOS) ou studio.youtube.com (navegador)',
      execucao: 'misto',
      execucaoLabel: 'App + Nuvem',
      exigeConta: 'Sim (conta Instagram/Meta no Edits; conta YouTube no Studio)',
      custoELimite: 'Gratuitos e sem marca d’água para gerar e editar legendas automáticas em português.',
      motivoEscolha: 'Resolvem 90% dos casos sem pagar assinatura nem instalar Python: Edits para vídeos curtos no celular e YouTube Studio para vídeos longos.',
      pontoForte: 'Sincronização automática em português com correção rápida de palavras.',
      limitacao: 'O áudio é processado nos servidores do serviço; sempre revise nomes próprios e pontuação.',
      guiaLink: '/13-criacao-pelo-celular/playbook-edicao-legendas-e-thumbnails-celular#como-legendar-video-pelo-celular',
      guiaLabel: 'Ver passo a passo de legendas'
    },
    alternativas: [
      {
        nome: 'Google AI Studio (transcrição com horários)',
        url: 'https://aistudio.google.com',
        ondeAbrir: 'aistudio.google.com (navegador)',
        execucao: 'nuvem',
        execucaoLabel: 'Serviço na nuvem',
        exigeConta: 'Sim (conta Google gratuita)',
        custoELimite: 'Cota gratuita diária; API paga opcional sem uso de dados para treino.',
        pontoForte: 'Transcreve áudios e vídeos longos entregando texto limpo e marcações de tempo.',
        limitacao: 'Não envie entrevistas confidenciais no plano gratuito.'
      },
      {
        nome: 'TurboScribe / Riverside (web)',
        url: 'https://turboscribe.ai',
        ondeAbrir: 'turboscribe.ai ou riverside.fm/transcription',
        execucao: 'nuvem',
        execucaoLabel: 'Serviço na nuvem',
        exigeConta: 'TurboScribe exige conta gratuita (até 3 transcrições/dia de até 30 min)',
        custoELimite: 'Cota diária gratuita no navegador; planos pagos para volume alto.',
        pontoForte: 'Exporta arquivo .SRT pronto para importar no YouTube ou editor.',
        limitacao: 'Verifique a política de exclusão de arquivos se o áudio for sensível.'
      },
      {
        nome: 'CapCut Free',
        url: 'https://www.capcut.com',
        ondeAbrir: 'App Android/iOS ou navegador',
        execucao: 'misto',
        execucaoLabel: 'App + Nuvem',
        exigeConta: 'Sim (conta gratuita)',
        custoELimite: 'Cota limitada: parte das legendas automáticas e exportações foi movida para o plano Pro.',
        pontoForte: 'Muitos estilos visuais prontos para vídeos curtos.',
        limitacao: 'Confira antes de editar se o estilo escolhido não exige assinatura Pro na exportação.'
      }
    ]
  },
  {
    id: 'limpar-audio',
    atalho: 'Limpar áudio',
    titulo: '5. Limpar o áudio e nivelar o volume da voz',
    subtitulo: 'Você pode limpar ruído e eco pelo navegador em 1 minuto ou usar um editor de áudio gratuito instalado no computador.',
    recomendada: {
      nome: 'Adobe Podcast Enhance (web)',
      url: 'https://podcast.adobe.com/enhance',
      ondeAbrir: 'podcast.adobe.com/enhance (navegador)',
      execucao: 'nuvem',
      execucaoLabel: 'Serviço na nuvem',
      exigeConta: 'Sim (conta Adobe gratuita)',
      custoELimite: 'Plano gratuito com limite diário de minutos e tamanho de arquivo (plano pago libera controle de intensidade e vídeos).',
      motivoEscolha: 'Remove eco de quarto vazio e chiado em poucos cliques no navegador, sem precisar configurar filtros técnicos.',
      pontoForte: 'Salva gravações feitas em ambiente comum sem microfone caro.',
      limitacao: 'O arquivo de áudio é enviado ao servidor da Adobe; se a gravação original estiver muito distante, a voz pode soar artificial.',
      guiaLink: '/05-audio-e-voz/audio-limpeza-tts-e-podcasts',
      guiaLabel: 'Abrir guia de áudio limpo'
    },
    alternativas: [
      {
        nome: 'Audacity (editor no computador)',
        url: 'https://www.audacityteam.org',
        ondeAbrir: 'audacityteam.org (Windows, Mac e Linux)',
        execucao: 'aparelho',
        execucaoLabel: 'Editor no computador',
        exigeConta: 'Não exige conta',
        custoELimite: '100% gratuito e aberto (o plugin OpenVINO para filtros de IA offline é opcional).',
        pontoForte: 'Redução de ruído controlada, compressor e nivelamento exato em -14 LUFS sem enviar o áudio para fora.',
        limitacao: 'Visual mais técnico nas primeiras vezes.',
        guiaLink: '/05-audio-e-voz/playbook-audio-estudio-gratis',
        guiaLabel: 'Ver receita pronta no Audacity'
      },
      {
        nome: 'OBS Studio (filtros ao gravar)',
        url: 'https://obsproject.com',
        ondeAbrir: 'obsproject.com (Windows, Mac e Linux)',
        execucao: 'aparelho',
        execucaoLabel: 'Editor/gravador no PC',
        exigeConta: 'Não exige conta',
        custoELimite: '100% gratuito e aberto.',
        pontoForte: 'Já limpa o ruído do microfone enquanto você grava a tela ou a câmera.',
        limitacao: 'Exige 10 minutos de configuração inicial da cadeia de filtros.',
        guiaLink: '/04-video-e-animacao/playbook-obs-microfone-e-gravacao',
        guiaLabel: 'Ver filtros no OBS'
      }
    ]
  },
  {
    id: 'editar-video',
    atalho: 'Editar vídeo',
    titulo: '6. Editar vídeos (celular e computador)',
    subtitulo: 'Editores instalados no celular ou no PC são aplicativos comuns — eles não exigem modelos de IA local.',
    recomendada: {
      nome: 'VN Video Editor (celular) · DaVinci Resolve (computador)',
      url: 'https://www.blackmagicdesign.com/products/davinciresolve',
      ondeAbrir: 'VN na Play Store / App Store · DaVinci em blackmagicdesign.com',
      execucao: 'aparelho',
      execucaoLabel: 'Editor no aparelho',
      exigeConta: 'VN não exige conta · DaVinci pede apenas formulário rápido de download',
      custoELimite: 'Gratuitos e sem marca d’água (a versão DaVinci Studio é paga e opcional).',
      motivoEscolha: 'Entregam exportação limpa em 1080p sem trancar funções básicas atrás de assinatura mensal.',
      pontoForte: 'VN é leve e completo no celular; DaVinci oferece corte, cor e áudio de nível profissional no PC.',
      limitacao: 'No VN, apague o trecho preto final automático; no DaVinci em PC antigo, ative arquivos Proxy.',
      guiaLink: '/04-video-e-animacao/playbook-davinci-resolve-criadores',
      guiaLabel: 'Ver guia de edição'
    },
    alternativas: [
      {
        nome: 'Edits (Meta)',
        url: 'https://www.instagram.com',
        ondeAbrir: 'Play Store / App Store (Android e iOS)',
        execucao: 'misto',
        execucaoLabel: 'App no celular + Nuvem',
        exigeConta: 'Sim (conta Instagram/Meta)',
        custoELimite: 'Gratuito, sem marca d’água.',
        pontoForte: 'Combina corte simples no celular com legendas automáticas rápidas em português.',
        limitacao: 'Focado em vídeos verticais curtos.'
      },
      {
        nome: 'Kdenlive',
        url: 'https://kdenlive.org',
        ondeAbrir: 'kdenlive.org (Windows, Mac e Linux)',
        execucao: 'aparelho',
        execucaoLabel: 'Editor no computador',
        exigeConta: 'Não exige conta',
        custoELimite: '100% gratuito e open-source.',
        pontoForte: 'Mais leve que o DaVinci em notebooks simples e funciona muito bem no Linux.',
        limitacao: 'Menos automações prontas de legenda e efeitos.'
      }
    ]
  },
  {
    id: 'voz-e-automacao',
    atalho: 'Voz e automação',
    titulo: '7. Narração com voz sintética e automação (opcional)',
    subtitulo: 'Sempre que puder, grave com a sua própria voz (R$ 0). Só automatize quando o processo manual já estiver redondo.',
    recomendada: {
      nome: 'Google AI Studio (voz na nuvem) · Make (automação na nuvem)',
      url: 'https://aistudio.google.com',
      ondeAbrir: 'aistudio.google.com · make.com',
      execucao: 'nuvem',
      execucaoLabel: 'Serviço na nuvem',
      exigeConta: 'Sim (contas gratuitas com limite)',
      custoELimite: 'Cotas gratuitas para testes; uso recorrente passa para cobrança por uso/plano.',
      motivoEscolha: 'Permitem testar narração ou automações simples pelo navegador antes de configurar servidores próprios.',
      pontoForte: 'Começo rápido sem precisar instalar Node, Docker ou modelos locais.',
      limitacao: 'Confira sempre os limites de operações e os termos de uso comercial antes de escalar.',
      guiaLink: '/06-automacao-e-agentes/',
      guiaLabel: 'Ver guias de automação'
    },
    alternativas: [
      {
        nome: 'ElevenLabs (voz sintética)',
        url: 'https://elevenlabs.io',
        ondeAbrir: 'elevenlabs.io (navegador)',
        execucao: 'nuvem',
        execucaoLabel: 'Serviço na nuvem',
        exigeConta: 'Sim (conta gratuita)',
        custoELimite: 'Plano gratuito limitado SEM uso comercial; planos pagos a partir de ~US$ 5–22/mês.',
        pontoForte: 'Alta naturalidade em português e controle de entonação.',
        limitacao: 'O plano gratuito não libera monetização comercial — verifique o plano antes de publicar.'
      },
      {
        nome: 'n8n (orquestração de fluxos)',
        url: 'https://n8n.io',
        ondeAbrir: 'n8n.io (auto-hospedado no PC/servidor ou n8n Cloud)',
        execucao: 'misto',
        execucaoLabel: 'App + API na nuvem',
        exigeConta: 'Auto-hospedado grátis (fair-code) · n8n Cloud pago',
        pontoForte: 'Organiza rascunhos, feeds RSS e reaproveitamento com etapa obrigatória de aprovação humana.',
        limitacao: 'Quando chama Gemini/OpenAI, o custo da API continua separado; exige instalação se auto-hospedado.',
        guiaLink: '/06-automacao-e-agentes/playbook-n8n-repurposing',
        guiaLabel: 'Ver guia de n8n'
      }
    ]
  }
]

const opcoesLocais = [
  {
    tarefa: 'Escrever e conversar offline',
    programa: 'Ollama + Open WebUI',
    requisito: '8 GB VRAM ou 16 GB RAM · ~6 GB em disco',
    quandoUsar: 'Opcional — útil se você quer privacidade total offline ou já tem PC compatível.',
    link: '/00-fundamentos/playbook-ollama-ia-local'
  },
  {
    tarefa: 'Transcrever áudio e gerar .SRT offline',
    programa: 'Faster-Whisper + FFmpeg',
    requisito: 'Funciona até na CPU (GPU acelera) · ~3 GB em disco',
    quandoUsar: 'Opcional — ideal para entrevistas sigilosas ou lotes grandes sem enviar áudio à nuvem.',
    link: '/04-video-e-animacao/playbook-whisper-legendas-e-cortes'
  },
  {
    tarefa: 'Gerar imagens e consistência visual',
    programa: 'ComfyUI + Flux / SDXL',
    requisito: 'Exige GPU NVIDIA 8–12 GB+ VRAM · ~25 GB em disco',
    quandoUsar: 'Exige equipamento compatível (ou GPU alugada) — para quem quer controle avançado sem créditos por imagem.',
    link: '/03-imagem-e-design/playbook-comfyui-flux-local'
  },
  {
    tarefa: 'Narração sintética sem mensalidade',
    programa: 'Kokoro / F5-TTS',
    requisito: 'CPU moderna ou GPU 8 GB+ · ~4 GB em disco',
    quandoUsar: 'Opcional — alternativa local caso precise narrar muitos minutos sem pagar planos de voz.',
    link: '/05-audio-e-voz/playbook-tts-local-gratis'
  }
]
</script>

<template>
  <div class="cat-root">
    <!-- Atalhos rápidos por tarefa logo na abertura -->
    <nav class="cat-jump" aria-label="Ir direto para uma tarefa">
      <a v-for="t in tarefas" :key="t.id" :href="`#${t.id}`" class="cat-jump-pill">
        {{ t.atalho }}
      </a>
      <a href="#quero-fazer-no-meu-computador" class="cat-jump-pill is-local">
        Quero no meu PC (IA local)
      </a>
    </nav>

    <!-- Blocos por tarefa -->
    <section
      v-for="t in tarefas"
      :id="t.id"
      :key="t.id"
      class="cat-task"
      :aria-labelledby="`heading-${t.id}`"
    >
      <span v-if="t.legacyId" :id="t.legacyId" class="cat-legacy-anchor" aria-hidden="true" />
      <h2 :id="`heading-${t.id}`" class="cat-task-title">{{ t.titulo }}</h2>
      <p class="cat-task-sub">{{ t.subtitulo }}</p>

      <!-- Opção recomendada para começar -->
      <article class="cat-start-card">
        <div class="cat-start-top">
          <div>
            <span class="cat-start-kicker">Para começar agora</span>
            <h3 class="cat-start-name">{{ t.recomendada.nome }}</h3>
          </div>
          <span class="cat-badge" :class="`exec-${t.recomendada.execucao}`">
            {{ t.recomendada.execucaoLabel }}
          </span>
        </div>

        <p class="cat-start-reason">{{ t.recomendada.motivoEscolha }}</p>

        <dl class="cat-meta-grid">
          <div>
            <dt>Onde abrir</dt>
            <dd>
              <a
                v-if="t.recomendada.url"
                :href="t.recomendada.url"
                target="_blank"
                rel="noopener"
              >
                {{ t.recomendada.ondeAbrir }}
              </a>
              <span v-else>{{ t.recomendada.ondeAbrir }}</span>
            </dd>
          </div>
          <div>
            <dt>Exige conta?</dt>
            <dd>{{ t.recomendada.exigeConta }}</dd>
          </div>
          <div class="cat-meta-full">
            <dt>Limite gratuito documentado</dt>
            <dd>{{ t.recomendada.custoELimite }}</dd>
          </div>
          <div class="cat-meta-full">
            <dt>Cuidado real</dt>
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
            {{ abertas[t.id] ? 'Ocultar alternativas' : `Comparar alternativas (${t.alternativas.length})` }}
          </button>
        </div>
      </article>

      <!-- Comparar alternativas: tabela no desktop, fichas no celular -->
      <div v-if="abertas[t.id]" :id="`alts-${t.id}`" class="cat-alts">
        <!-- Desktop table -->
        <div class="cat-desktop-only">
          <table class="cat-table">
            <thead>
              <tr>
                <th>Ferramenta</th>
                <th>Onde roda</th>
                <th>Conta e limite gratuito</th>
                <th>Ponto forte</th>
                <th>Limitação / cuidado</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="alt in t.alternativas" :key="alt.nome">
                <td>
                  <strong>
                    <a v-if="alt.url" :href="alt.url" target="_blank" rel="noopener">{{ alt.nome }}</a>
                    <span v-else>{{ alt.nome }}</span>
                  </strong>
                  <span class="cat-small">{{ alt.ondeAbrir }}</span>
                </td>
                <td>
                  <span class="cat-badge" :class="`exec-${alt.execucao}`">{{ alt.execucaoLabel }}</span>
                </td>
                <td>
                  <strong>{{ alt.exigeConta }}</strong>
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

        <!-- Mobile cards (zero rolagem lateral) -->
        <div class="cat-mobile-only">
          <article v-for="alt in t.alternativas" :key="`m-${alt.nome}`" class="cat-alt-card">
            <div class="cat-alt-head">
              <strong>
                <a v-if="alt.url" :href="alt.url" target="_blank" rel="noopener">{{ alt.nome }}</a>
                <span v-else>{{ alt.nome }}</span>
              </strong>
              <span class="cat-badge" :class="`exec-${alt.execucao}`">{{ alt.execucaoLabel }}</span>
            </div>
            <dl class="cat-alt-dl">
              <div>
                <dt>Conta e custo</dt>
                <dd>{{ alt.exigeConta }} · {{ alt.custoELimite }}</dd>
              </div>
              <div>
                <dt>Ponto forte</dt>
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

    <!-- Legenda clara das 3 categorias de execução + seção dedicada para IA local no computador -->
    <div class="cat-legend" role="region" aria-label="Diferença entre nuvem, editor no aparelho e IA local">
      <div class="cat-legend-item">
        <span class="cat-badge exec-nuvem">Serviço na nuvem</span>
        <p>Roda nos servidores do serviço pelo navegador ou app. Não exige placa de vídeo nem instalação de modelos.</p>
      </div>
      <div class="cat-legend-item">
        <span class="cat-badge exec-aparelho">Editor no aparelho</span>
        <p>Aplicativo comum instalado no celular ou PC (ex.: VN, DaVinci, Audacity). <strong>Não é IA local.</strong></p>
      </div>
      <div class="cat-legend-item">
        <span class="cat-badge exec-local">IA local (opcional)</span>
        <p>Modelo de IA baixado para rodar offline no computador. Exige espaço em disco e hardware compatível.</p>
      </div>
    </div>

    <!-- Seção dedicada para IA local no computador -->
    <section id="quero-fazer-no-meu-computador" class="cat-local-section" aria-labelledby="cat-local-heading">
      <div class="cat-local-head">
        <div>
          <span class="cat-badge exec-local">Área opcional · Modelos locais</span>
          <h2 id="cat-local-heading" class="cat-task-title">Quero fazer isso no meu computador (IA local)</h2>
          <p class="cat-task-sub">
            Nenhuma das tarefas acima exige instalar modelos de IA. Esta seção é para quem quer <strong>privacidade offline</strong> ou já possui um computador compatível com <strong>RAM / GPU (placa de vídeo)</strong> para rodar modelos abertos sem depender de cotas na nuvem.
          </p>
        </div>
        <a :href="withBase('/ia-local/')" class="cat-local-hub-btn">
          Abrir área IA local e simulador de GPU →
        </a>
      </div>

      <!-- Desktop table -->
      <div class="cat-desktop-only">
        <table class="cat-table">
          <thead>
            <tr>
              <th>Tarefa no computador</th>
              <th>Programa principal</th>
              <th>Requisito de GPU / RAM / disco</th>
              <th>É obrigatório ou opcional?</th>
              <th>Guia</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="loc in opcoesLocais" :key="loc.programa">
              <td><strong>{{ loc.tarefa }}</strong></td>
              <td>{{ loc.programa }}</td>
              <td>{{ loc.requisito }}</td>
              <td>{{ loc.quandoUsar }}</td>
              <td><a :href="withBase(loc.link)">Abrir guia →</a></td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Mobile cards -->
      <div class="cat-mobile-only">
        <article v-for="loc in opcoesLocais" :key="`ml-${loc.programa}`" class="cat-alt-card">
          <div class="cat-alt-head">
            <strong>{{ loc.programa }}</strong>
            <span class="cat-badge exec-local">IA local no PC</span>
          </div>
          <dl class="cat-alt-dl">
            <div>
              <dt>Tarefa</dt>
              <dd>{{ loc.tarefa }}</dd>
            </div>
            <div>
              <dt>Equipamento</dt>
              <dd>{{ loc.requisito }}</dd>
            </div>
            <div>
              <dt>Quando usar</dt>
              <dd>{{ loc.quandoUsar }}</dd>
            </div>
          </dl>
          <a :href="withBase(loc.link)" class="cat-inline-guide">Abrir passo a passo →</a>
        </article>
      </div>
    </section>
  </div>
</template>

<style scoped>
.cat-root {
  margin-top: 1rem;
}

.cat-legend {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.65rem;
  padding: 0.85rem;
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  margin-bottom: 1rem;
}

.cat-legend-item p {
  margin: 0.35rem 0 0 !important;
  font-size: 0.82rem;
  line-height: 1.42;
  color: var(--vp-c-text-2);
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
  padding: 0.35rem 0.78rem;
  border-radius: 999px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  color: var(--vp-c-text-1) !important;
  font-size: 0.84rem;
  font-weight: 600;
  text-decoration: none !important;
  transition: border-color 0.15s ease, background-color 0.15s ease;
}

.cat-jump-pill:hover {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-bg-elv);
}

.cat-jump-pill.is-local {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1) !important;
}

.cat-task {
  position: relative;
  margin-bottom: 1.9rem;
  padding-top: 0.2rem;
}

.cat-legacy-anchor {
  position: absolute;
  top: 0;
  left: 0;
}

.cat-task-title {
  margin: 0 0 0.25rem !important;
  padding: 0 !important;
  border: 0 !important;
  font-size: 1.2rem !important;
  font-weight: 700;
  line-height: 1.3;
  color: var(--vp-c-text-1);
}

.cat-task-sub {
  margin: 0 0 0.8rem !important;
  font-size: 0.9rem;
  line-height: 1.48;
  color: var(--vp-c-text-2);
}

.cat-start-card {
  padding: 1rem 1.1rem;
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
  margin-bottom: 0.45rem;
}

.cat-start-kicker {
  display: block;
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--vp-c-brand-1);
}

.cat-start-name {
  margin: 0.15rem 0 0 !important;
  font-size: 1.06rem !important;
  font-weight: 800;
  line-height: 1.3;
  color: var(--vp-c-text-1);
}

.cat-start-reason {
  margin: 0 0 0.75rem !important;
  font-size: 0.91rem;
  line-height: 1.5;
  color: var(--vp-c-text-1);
}

.cat-meta-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.55rem 0.9rem;
  margin: 0 0 0.85rem;
  padding: 0.75rem;
  border-radius: 8px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
}

.cat-meta-grid .cat-meta-full {
  grid-column: 1 / -1;
}

.cat-meta-grid dt {
  margin: 0;
  font-size: 0.74rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  color: var(--vp-c-text-2);
}

.cat-meta-grid dd {
  margin: 0.12rem 0 0;
  font-size: 0.87rem;
  line-height: 1.45;
  color: var(--vp-c-text-1);
  overflow-wrap: anywhere;
}

.cat-start-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem;
}

.cat-guide-link {
  font-size: 0.88rem;
  font-weight: 700;
  color: var(--vp-c-brand-1);
  text-decoration: underline;
  text-underline-offset: 2px;
}

.cat-alt-btn {
  min-height: 44px;
  padding: 0.45rem 0.9rem;
  border-radius: 8px;
  border: 1.5px solid var(--vp-c-brand-1);
  background: var(--vp-c-bg);
  color: var(--vp-c-brand-1);
  font-size: 0.85rem;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.cat-alt-btn:hover {
  background: var(--ipc-solid-bg);
  border-color: var(--ipc-solid-border);
  color: var(--ipc-solid-text);
}

.cat-badge {
  display: inline-flex;
  align-items: center;
  padding: 0.16rem 0.52rem;
  border-radius: 999px;
  font-size: 0.73rem;
  font-weight: 700;
  white-space: nowrap;
}

.cat-badge.exec-nuvem {
  background: rgba(16, 185, 129, 0.15);
  color: #065f46;
}

.dark .cat-badge.exec-nuvem {
  color: #34d399;
}

.cat-badge.exec-aparelho {
  background: rgba(100, 116, 139, 0.16);
  color: var(--vp-c-text-1);
}

.cat-badge.exec-misto {
  background: rgba(245, 158, 11, 0.16);
  color: #92400e;
}

.dark .cat-badge.exec-misto {
  color: #fbbf24;
}

.cat-badge.exec-local {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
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
  font-size: 0.84rem;
  margin: 0 !important;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  overflow: hidden;
}

.cat-table th,
.cat-table td {
  padding: 0.6rem 0.7rem;
  border-bottom: 1px solid var(--vp-c-divider);
  text-align: left;
  vertical-align: top;
}

.cat-table th {
  background: var(--vp-c-bg-soft);
  font-weight: 700;
  font-size: 0.8rem;
}

.cat-small {
  display: block;
  font-size: 0.77rem;
  color: var(--vp-c-text-2);
  margin-top: 0.15rem;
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

.cat-alt-head strong {
  font-size: 0.94rem;
  color: var(--vp-c-text-1);
}

.cat-alt-dl {
  margin: 0;
  display: grid;
  gap: 0.4rem;
}

.cat-alt-dl dt {
  margin: 0;
  font-size: 0.73rem;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--vp-c-text-2);
}

.cat-alt-dl dd {
  margin: 0.08rem 0 0;
  font-size: 0.85rem;
  line-height: 1.42;
  color: var(--vp-c-text-1);
}

.cat-local-section {
  margin-top: 2.2rem;
  padding: 1.15rem;
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  border: 1.5px solid var(--vp-c-border);
}

.cat-local-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 0.9rem;
}

.cat-local-hub-btn {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0.5rem 0.95rem;
  border-radius: 8px;
  background: var(--ipc-solid-bg);
  color: var(--ipc-solid-text) !important;
  font-size: 0.86rem;
  font-weight: 700;
  text-decoration: none !important;
  white-space: nowrap;
}

.cat-local-hub-btn:hover {
  background: var(--ipc-solid-bg-hover);
}

@media (max-width: 768px) {
  .cat-legend {
    grid-template-columns: 1fr;
  }

  .cat-meta-grid {
    grid-template-columns: 1fr;
  }

  .cat-desktop-only {
    display: none;
  }

  .cat-mobile-only {
    display: block;
  }

  .cat-start-card {
    padding: 0.9rem 0.95rem;
  }

  .cat-alt-btn,
  .cat-local-hub-btn {
    width: 100%;
    justify-content: center;
  }
}
</style>
