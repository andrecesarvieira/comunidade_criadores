<script setup lang="ts">
import { withBase } from 'vitepress'
import NovidadesRecentes from './NovidadesRecentes.vue'
import StatsBar from './StatsBar.vue'

interface ProjetoPrincipal {
  badge: string
  titulo: string
  resultado: string
  tempo: string
  custo: string
  cta: string
  link: string
}

interface TarefaRapida {
  titulo: string
  meta: string
  resumo: string
  link: string
}

const projetosPrincipais: ProjetoPrincipal[] = [
  {
    badge: 'Google Flow · Veo + Whisk',
    titulo: 'Criar um vídeo cinematográfico no Google Flow',
    resultado: '1 cena ou mini-filme com visual consistente e áudio nativo',
    tempo: '30 a 45 minutos (roteiro no Gemini, Whisk e Scene Builder)',
    custo: 'R$ 0 para testar (50 créditos/dia grátis) ou planos Plus/Pro/Ultra',
    cta: 'Começar no Google Flow',
    link: '/04-google-flow-e-video/playbook-primeiro-video-google-flow'
  },
  {
    badge: 'NotebookLM · Pesquisa para Mídia',
    titulo: 'Transformar documentos em podcast ou vídeo curto',
    resultado: 'Resumo fiel às fontes + Audio Overview ou AI Short (~60s)',
    tempo: '15 a 25 minutos (subir PDFs/links e gerar a peça)',
    custo: 'R$ 0 (até 50 fontes/notebook grátis; 100 a 600 nos planos pagos)',
    cta: 'Abrir guia do NotebookLM',
    link: '/03-notebooklm/audio-overviews-e-video-overviews'
  }
]

const tarefasRapidas: TarefaRapida[] = [
  {
    titulo: 'Criar um Gem no Gemini',
    meta: '10 min · Gemini App',
    resumo: 'Configure um assistente fixo com seu tom de voz e regras.',
    link: '/02-gemini-e-workspace/playbook-gems-e-tom-de-voz'
  },
  {
    titulo: 'Fazer capa no Nano Banana 3',
    meta: '15 min · Imagem Google',
    resumo: 'Gere e edite thumbnails com Select, Restyle, Erase e estilos.',
    link: '/05-imagem-voz-e-musica/playbook-capas-e-imagens-nano-banana'
  },
  {
    titulo: 'Narração por IA grátis',
    meta: '10 min · Google AI Studio',
    resumo: 'Gere voz natural com controle de entonação no Gemini TTS.',
    link: '/05-imagem-voz-e-musica/playbook-narracao-google-ai-studio-tts'
  },
  {
    titulo: 'Escolher ferramenta Google',
    meta: 'Por objetivo · 100% Google',
    resumo: 'Veja qual app Google abrir para texto, vídeo, voz, música ou apps.',
    link: '/09-biblioteca/catalogo-ferramentas-google'
  }
]

const recursosSecundarios = [
  {
    titulo: 'Planos e Simulador Google',
    detalhe: 'Brasil · R$ 0 a API',
    resumo: 'Compare Gratuito, Plus (R$ 24,99), Pro (R$ 96,99), Ultra e Gemini API.',
    link: '/07-ai-studio-api-e-gemma/simulador-custos-google-planos-vs-api#simulador-de-custo'
  },
  {
    titulo: 'Vídeos Google curados',
    detalhe: 'Objetivo → Ferramenta',
    resumo: 'Tutoriais selecionados de Flow, Gemini, NotebookLM, Vids e AI Studio.',
    link: '/09-biblioteca/videos-google'
  },
  {
    titulo: 'Google Labs e Agentes',
    detalhe: 'Opal · Pomelli · Antigravity',
    resumo: 'Mini-apps sem código, campanhas, Firebase Studio, Jules e Gemma.',
    link: '/08-labs-e-agentes/'
  },
  {
    titulo: 'Índice completo',
    detalhe: '9 módulos · 5 trilhas',
    resumo: 'Navegue por todas as páginas e busque por objetivo ou ferramenta.',
    link: '/indice'
  }
]
</script>

<template>
  <div class="hi-wrap">
    <header class="hi-hero">
      <h1 class="hi-title">Comunidade IA Google</h1>
      <p class="hi-lead">
        Guias práticos e gratuitos para dominar todo o universo de IA do Google — <strong>Gemini</strong>, <strong>Google Flow</strong>, <strong>Veo</strong>, <strong>Whisk</strong>, <strong>Nano Banana</strong>, <strong>NotebookLM</strong>, <strong>Google Vids</strong>, <strong>YouTube IA</strong>, <strong>AI Studio</strong>, <strong>Gemma</strong> e <strong>Google Labs</strong>.
      </p>
    </header>

    <!-- 1. Ponto de partida: projetos completos no ecossistema Google -->
    <section class="hi-section" aria-labelledby="hi-start-heading">
      <h2 id="hi-start-heading" class="hi-h2">O que você quer criar com IA do Google?</h2>
      <p class="hi-sub">Comece por um projeto completo passo a passo (compare resultado, tempo e custo):</p>

      <div class="hi-projects-grid">
        <a
          v-for="p in projetosPrincipais"
          :key="p.link"
          :href="withBase(p.link)"
          class="hi-project-card"
        >
          <span class="hi-pill">{{ p.badge }}</span>
          <strong class="hi-project-title">{{ p.titulo }}</strong>
          <dl class="hi-specs">
            <div>
              <dt>Resultado</dt>
              <dd>{{ p.resultado }}</dd>
            </div>
            <div>
              <dt>Tempo de trabalho</dt>
              <dd>{{ p.tempo }}</dd>
            </div>
            <div>
              <dt>Custo estimado</dt>
              <dd>{{ p.custo }}</dd>
            </div>
          </dl>
          <span class="hi-cta">{{ p.cta }} →</span>
        </a>
      </div>

      <p class="hi-note-compare">
        <strong>Tudo começa com uma conta Google gratuita (R$ 0):</strong> você pode testar Gemini, NotebookLM, Google Flow (créditos diários), YouTube Create e Google AI Studio direto no navegador ou no celular, sem instalar nada.
      </p>
    </section>

    <!-- 2. Tarefas rápidas -->
    <section class="hi-section" aria-labelledby="hi-tasks-heading">
      <h2 id="hi-tasks-heading" class="hi-h2">Ou resolva uma tarefa específica agora</h2>
      <p class="hi-sub">Atalhos diretos para abrir a ferramenta certa do Google em poucos minutos:</p>

      <div class="hi-tasks-grid">
        <a
          v-for="t in tarefasRapidas"
          :key="t.link"
          :href="withBase(t.link)"
          class="hi-task-card"
        >
          <span class="hi-task-meta">{{ t.meta }}</span>
          <strong class="hi-task-title">{{ t.titulo }}</strong>
          <span class="hi-task-desc">{{ t.resumo }}</span>
        </a>
      </div>
    </section>

    <!-- 3. Planos, vídeos, Labs e índice -->
    <section class="hi-section" aria-labelledby="hi-more-heading">
      <h2 id="hi-more-heading" class="hi-h2">Planos, vídeos, Google Labs e mapa do site</h2>
      <div class="hi-secondary-grid">
        <a
          v-for="r in recursosSecundarios"
          :key="r.link"
          :href="withBase(r.link)"
          class="hi-sec-card"
        >
          <span class="hi-sec-meta">{{ r.detalhe }}</span>
          <strong>{{ r.titulo }}</strong>
          <span class="hi-sec-desc">{{ r.resumo }}</span>
        </a>
      </div>
    </section>

    <!-- 4. Novidades e estatísticas sincronizadas -->
    <NovidadesRecentes :limite="3" :compacto="true" />
    <StatsBar />

    <!-- 5. Sobre a comunidade -->
    <section class="hi-about" aria-labelledby="hi-about-heading">
      <h2 id="hi-about-heading" class="hi-h2">Como mantemos esta base</h2>
      <p>
        A <strong>Comunidade IA Google</strong> é um projeto independente e aberto (licença CC BY-SA 4.0), sem paywall, sem cursos disfarçados e sem links de afiliado. Todos os números de guias, vídeos, templates e tarifas são calculados automaticamente a partir das fontes do repositório e revisados com foco nos limites reais do Brasil.
      </p>
      <div class="hi-about-links">
        <a :href="withBase('/01-ecossistema-e-planos/planos-e-limites-brasil')">Comparar planos Google no Brasil →</a>
        <a :href="withBase('/trilhas/')">Ver as 5 trilhas guiadas →</a>
        <a :href="withBase('/09-biblioteca/templates-e-blueprints')">Baixar templates e prompts →</a>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hi-wrap {
  max-width: 1120px;
  margin: 0 auto;
  padding: 1.5rem 1.25rem 2.5rem;
}

.hi-hero {
  margin-bottom: 1.5rem;
}

.hi-title {
  margin: 0 0 0.5rem !important;
  font-size: clamp(1.85rem, 4.2vw, 2.55rem);
  line-height: 1.15;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--vp-c-text-1);
}

.hi-lead {
  margin: 0;
  max-width: 72ch;
  font-size: 1.02rem;
  line-height: 1.55;
  color: var(--vp-c-text-2);
}

.hi-section {
  margin-top: 1.8rem;
}

.hi-h2 {
  margin: 0 0 0.3rem !important;
  padding: 0 !important;
  border: 0 !important;
  font-size: 1.22rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.hi-sub {
  margin: 0 0 0.9rem;
  font-size: 0.92rem;
  color: var(--vp-c-text-2);
}

.hi-projects-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.95rem;
}

.hi-project-card {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  padding: 1.15rem 1.2rem;
  border-radius: 14px;
  background: var(--vp-c-bg-soft);
  border: 1.5px solid var(--vp-c-border);
  text-decoration: none !important;
  color: inherit !important;
  transition: border-color 0.18s ease, transform 0.18s ease;
}

.hi-project-card:hover {
  border-color: var(--vp-c-brand-1);
  transform: translateY(-2px);
}

.hi-pill {
  align-self: flex-start;
  font-size: 0.74rem;
  font-weight: 700;
  padding: 0.2rem 0.6rem;
  border-radius: 999px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.hi-project-title {
  font-size: 1.08rem;
  line-height: 1.3;
  color: var(--vp-c-text-1);
}

.hi-specs {
  margin: 0;
  display: grid;
  gap: 0.4rem;
}

.hi-specs > div {
  display: grid;
  grid-template-columns: 118px minmax(0, 1fr);
  gap: 0.45rem;
  align-items: baseline;
  font-size: 0.87rem;
  line-height: 1.42;
}

.hi-specs dt {
  margin: 0;
  font-weight: 700;
  color: var(--vp-c-text-2);
}

.hi-specs dd {
  margin: 0;
  color: var(--vp-c-text-1);
}

.hi-cta {
  margin-top: auto;
  padding-top: 0.4rem;
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--vp-c-brand-1);
}

.hi-note-compare {
  margin: 0.85rem 0 0;
  padding: 0.65rem 0.9rem;
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  font-size: 0.85rem;
  line-height: 1.48;
  color: var(--vp-c-text-2);
}

.hi-tasks-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.75rem;
}

.hi-task-card {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 0.9rem 0.95rem;
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  text-decoration: none !important;
  color: inherit !important;
  min-height: 44px;
  transition: border-color 0.18s ease, transform 0.18s ease;
}

.hi-task-card:hover {
  border-color: var(--vp-c-brand-1);
  transform: translateY(-2px);
}

.hi-task-meta,
.hi-sec-meta {
  font-size: 0.74rem;
  font-weight: 700;
  color: var(--vp-c-brand-1);
}

.hi-task-title {
  font-size: 0.95rem;
  line-height: 1.3;
  color: var(--vp-c-text-1);
}

.hi-task-desc,
.hi-sec-desc {
  font-size: 0.82rem;
  line-height: 1.42;
  color: var(--vp-c-text-2);
}

.hi-secondary-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.75rem;
  margin-top: 0.7rem;
}

.hi-sec-card {
  display: flex;
  flex-direction: column;
  gap: 0.22rem;
  padding: 0.85rem 0.95rem;
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  text-decoration: none !important;
  color: inherit !important;
  transition: border-color 0.18s ease;
}

.hi-sec-card:hover {
  border-color: var(--vp-c-brand-1);
}

.hi-sec-card strong {
  font-size: 0.92rem;
  color: var(--vp-c-text-1);
}

.hi-about {
  margin-top: 2rem;
  padding: 1.15rem 1.25rem;
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
}

.hi-about p {
  margin: 0.4rem 0 0.8rem;
  font-size: 0.9rem;
  line-height: 1.55;
  color: var(--vp-c-text-2);
}

.hi-about-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 1.25rem;
}

.hi-about-links a {
  font-size: 0.88rem;
  font-weight: 700;
  color: var(--vp-c-brand-1);
  text-decoration: none;
}

.hi-about-links a:hover {
  text-decoration: underline;
}

@media (max-width: 900px) {
  .hi-projects-grid {
    grid-template-columns: 1fr;
  }

  .hi-tasks-grid,
  .hi-secondary-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 560px) {
  .hi-wrap {
    padding: 1rem 0.95rem 2rem;
  }

  .hi-hero {
    margin-bottom: 1.1rem;
  }

  .hi-lead {
    font-size: 0.94rem;
  }

  .hi-section {
    margin-top: 1.35rem;
  }

  .hi-project-card {
    padding: 0.95rem;
    gap: 0.5rem;
  }

  .hi-specs > div {
    grid-template-columns: 98px minmax(0, 1fr);
    font-size: 0.83rem;
  }

  .hi-tasks-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.55rem;
  }

  .hi-task-card {
    padding: 0.72rem 0.75rem;
  }

  .hi-task-desc {
    display: none;
  }

  .hi-secondary-grid {
    grid-template-columns: 1fr;
    gap: 0.55rem;
  }
}
</style>
