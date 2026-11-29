<script setup lang="ts">
import { withBase } from 'vitepress'
import { data as novidades } from '../../data/novidades.data'

const ultimaNovidade = novidades.atualizacoes[0] || null

const primaryPaths = [
  {
    title: 'Fazer meu primeiro vídeo',
    desc: 'Seis etapas do tema à publicação no YouTube usando serviços online e editores comuns, sem instalar modelos.',
    action: 'Começar pelas 6 etapas',
    link: '/09-workflows-praticos/do-tema-ao-video-youtube',
    tag: 'Nuvem · 2h a 3h'
  },
  {
    title: 'Criar pelo celular',
    desc: 'Produza seu primeiro vídeo autoral de 45 segundos só com smartphone, com lista de apps e se exigem conta.',
    action: 'Abrir piloto de 45s',
    link: '/13-criacao-pelo-celular/piloto-video-45s-celular',
    tag: 'Celular · R$ 0'
  },
  {
    title: 'Escrever um roteiro',
    desc: 'Saia da tela em branco em 10 minutos no navegador com estrutura de abertura, duas colunas e revisão natural.',
    action: 'Montar roteiro agora',
    link: '/02-texto-e-roteiros/roteiros-youtube-e-videos-curtos',
    tag: 'Nuvem · 10 min'
  },
  {
    title: 'Escolher ferramentas',
    desc: 'Compare serviços online por tarefa — escrever, gerar imagens, transcrever e editar — com limites reais.',
    action: 'Ver por tarefa',
    link: '/07-ferramentas/catalogo-gratuito-e-freemium',
    tag: 'Por tarefa · Sem afiliados'
  }
]

const secondaryPaths = [
  {
    title: 'IA local no computador',
    desc: 'Para quem quer baixar e rodar Ollama, ComfyUI ou Whisper na própria máquina. Veja requisitos de GPU e VRAM.',
    link: '/ia-local/'
  },
  {
    title: 'Trilhas guiadas',
    desc: 'Sete percursos em ordem — do iniciante online até canais sem aparecer, avatares e automações.',
    link: '/trilhas/'
  },
  {
    title: 'Índice completo',
    desc: 'Navegue por todos os guias agrupados entre nuvem, guias gerais e IA local, com filtros e busca.',
    link: '/indice'
  },
  {
    title: 'Simulador de custos de API',
    desc: 'Calcule quanto custa usar APIs de IA sob demanda em reais e compare com assinaturas mensais.',
    link: '/14-provedores-e-modelos-de-ia/agregadores-apis-e-chat-vs-api'
  }
]
</script>

<template>
  <div class="home-inicio">
    <header class="hi-hero">
      <h1 class="hi-title">IA para Criadores</h1>
      <p class="hi-lead">
        Crie vídeos, roteiros e artes com serviços de IA direto no navegador ou no celular — sem precisar de placa de vídeo nem pagar cursos fechados.
      </p>
      <a v-if="ultimaNovidade" href="#nov-heading" class="hi-news-pill">
        <span class="hi-news-badge">Novidades · {{ ultimaNovidade.dataPtBr }}</span>
        <span class="hi-news-text">{{ ultimaNovidade.titulo }} ↓</span>
      </a>
    </header>

    <section class="hi-section" aria-labelledby="hi-intent-heading">
      <div class="hi-section-head">
        <h2 id="hi-intent-heading">O que você quer criar?</h2>
        <p>Escolha um caminho para abrir a primeira ação prática agora mesmo.</p>
      </div>

      <div class="hi-primary-grid">
        <a
          v-for="item in primaryPaths"
          :key="item.link"
          :href="withBase(item.link)"
          class="hi-card"
        >
          <span class="hi-tag">{{ item.tag }}</span>
          <h3 class="hi-card-title">{{ item.title }}</h3>
          <p class="hi-card-desc">{{ item.desc }}</p>
          <span class="hi-card-cta">{{ item.action }} →</span>
        </a>
      </div>
    </section>

    <section class="hi-section hi-secondary-wrap" aria-labelledby="hi-other-heading">
      <h2 id="hi-other-heading" class="hi-sub-heading">Outros caminhos e recursos</h2>
      <div class="hi-secondary-grid">
        <a
          v-for="item in secondaryPaths"
          :key="item.link"
          :href="withBase(item.link)"
          class="hi-sec-card"
        >
          <strong>{{ item.title }}</strong>
          <span>{{ item.desc }}</span>
        </a>
      </div>
    </section>

    <NovidadesRecentes :limite="4" />

    <section class="hi-section hi-about" aria-labelledby="hi-about-heading">
      <h2 id="hi-about-heading" class="hi-sub-heading">O que existe hoje na base</h2>
      <p class="hi-about-text">
        Guias abertos e gratuitos com contas verificáveis, arquivos prontos para baixar na
        <a :href="withBase('/07-ferramentas/central-de-blueprints')">Central de Blueprints</a> e
        <a :href="withBase('/07-ferramentas/videos-auditados')">curadoria transparente de vídeos</a> com quatro estados públicos.
      </p>
    </section>
  </div>
</template>

<style scoped>
.home-inicio {
  padding-top: 1.25rem;
}

.hi-hero {
  margin-bottom: 1.25rem;
}

.hi-title {
  margin: 0 0 0.45rem;
  font-size: clamp(1.65rem, 4.2vw, 2.4rem);
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.02em;
  color: var(--vp-c-text-1);
}

.hi-lead {
  margin: 0;
  max-width: 66ch;
  font-size: clamp(0.98rem, 2vw, 1.12rem);
  line-height: 1.5;
  color: var(--vp-c-text-2);
}

.hi-news-pill {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem;
  margin-top: 0.7rem;
  padding: 0.32rem 0.7rem;
  border-radius: 999px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  text-decoration: none !important;
  font-size: 0.82rem;
  line-height: 1.35;
  color: var(--vp-c-text-1);
  transition: border-color 0.16s ease, background-color 0.16s ease;
}

.hi-news-pill:hover {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-bg-elv);
}

.hi-news-badge {
  font-weight: 700;
  color: var(--vp-c-brand-1);
  white-space: nowrap;
}

.hi-news-text {
  color: var(--vp-c-text-2);
}

.hi-section {
  margin-top: 1.25rem;
}

.hi-section-head {
  margin-bottom: 0.85rem;
}

.hi-section-head h2 {
  margin: 0;
  padding: 0;
  border: 0;
  font-size: clamp(1.2rem, 2.8vw, 1.45rem);
  font-weight: 700;
  line-height: 1.25;
  color: var(--vp-c-text-1);
}

.hi-section-head p {
  margin: 0.25rem 0 0;
  font-size: 0.92rem;
  color: var(--vp-c-text-2);
}

.hi-primary-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.9rem;
}

.hi-card {
  display: flex;
  flex-direction: column;
  padding: 1.05rem 1.1rem;
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  border: 1.5px solid var(--vp-c-border);
  text-decoration: none !important;
  color: inherit;
  transition: border-color 0.18s ease, transform 0.18s ease, box-shadow 0.18s ease;
}

.hi-card:hover {
  border-color: var(--vp-c-brand-1);
  transform: translateY(-2px);
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.06);
}

.hi-tag {
  align-self: flex-start;
  font-size: 0.74rem;
  font-weight: 600;
  padding: 0.16rem 0.55rem;
  border-radius: 999px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  margin-bottom: 0.55rem;
}

.hi-card-title {
  margin: 0 0 0.35rem;
  font-size: 1.08rem;
  font-weight: 700;
  line-height: 1.3;
  color: var(--vp-c-text-1);
}

.hi-card-desc {
  margin: 0 0 0.75rem;
  font-size: 0.9rem;
  line-height: 1.45;
  color: var(--vp-c-text-2);
  flex: 1;
}

.hi-card-cta {
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--vp-c-brand-1);
}

.hi-secondary-wrap {
  margin-top: 2rem;
}

.hi-sub-heading {
  margin: 0 0 0.75rem;
  padding: 0;
  border: 0;
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.hi-secondary-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.75rem;
}

.hi-sec-card {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  padding: 0.9rem 1rem;
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  text-decoration: none !important;
  transition: border-color 0.18s ease, background-color 0.18s ease;
}

.hi-sec-card:hover {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-bg-elv);
}

.hi-sec-card strong {
  font-size: 0.94rem;
  color: var(--vp-c-text-1);
}

.hi-sec-card span {
  font-size: 0.83rem;
  line-height: 1.4;
  color: var(--vp-c-text-2);
}

.hi-about {
  margin-top: 2.25rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--vp-c-divider);
}

.hi-about-text {
  margin: 0;
  font-size: 0.94rem;
  line-height: 1.55;
  color: var(--vp-c-text-2);
  max-width: 72ch;
}

@media (max-width: 960px) {
  .hi-secondary-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .home-inicio {
    padding-top: 0.6rem;
  }

  .hi-hero {
    margin-bottom: 0.9rem;
  }

  .hi-primary-grid,
  .hi-secondary-grid {
    grid-template-columns: 1fr;
    gap: 0.7rem;
  }

  .hi-card {
    padding: 0.9rem 0.95rem;
  }

  .hi-news-pill {
    border-radius: 10px;
    padding: 0.45rem 0.75rem;
    gap: 0.25rem 0.45rem;
  }
}
</style>
