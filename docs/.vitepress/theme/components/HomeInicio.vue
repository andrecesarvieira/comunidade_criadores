<script setup lang="ts">
import { withBase } from 'vitepress'

const projectPaths = [
  {
    id: 'celular-45s',
    badge: 'Celular · App no aparelho + Nuvem',
    title: 'Gravar um vídeo de 45 segundos no celular',
    resultado: '1 vídeo vertical pronto (~45 segundos de duração)',
    tempo: 'Cerca de 45 minutos de atividade (roteiro, gravação e edição)',
    custo: 'R$ 0 (apps grátis no celular + chat no navegador)',
    action: 'Começar o vídeo de 45s',
    link: '/13-criacao-pelo-celular/piloto-video-45s-celular'
  },
  {
    id: 'youtube-longo',
    badge: 'YouTube · Serviços na nuvem + Editor gratuito',
    title: 'Produzir um vídeo longo para o YouTube',
    resultado: '1 vídeo longo publicado com capa, descrição e capítulos',
    tempo: '2h30 a 3h nas primeiras vezes (6 etapas guiadas)',
    custo: 'R$ 0 (contas gratuitas na nuvem + editor comum)',
    action: 'Abrir guia em 6 etapas',
    link: '/09-workflows-praticos/do-tema-ao-video-youtube'
  }
]

const quickTasks = [
  {
    title: 'Escrever um roteiro',
    meta: '10 min · Navegador',
    desc: 'Estruturar fala e visual em 2 colunas sem soar robótico.',
    link: '/02-texto-e-roteiros/roteiros-youtube-e-videos-curtos'
  },
  {
    title: 'Fazer uma capa',
    meta: '15 min · Navegador',
    desc: 'Montar thumbnail legível no Photopea grátis, sem instalar nada.',
    link: '/03-imagem-e-design/playbook-thumbnail-photopea'
  },
  {
    title: 'Legendar um vídeo',
    meta: '10 min · Celular ou nuvem',
    desc: 'Gerar e revisar legendas automáticas sem marca d’água.',
    link: '/13-criacao-pelo-celular/playbook-edicao-legendas-e-thumbnails-celular#como-legendar-video-pelo-celular'
  },
  {
    title: 'Escolher uma ferramenta',
    meta: 'Por tarefa · Nuvem',
    desc: 'Qual serviço abrir grátis para escrever, criar capa, legendar ou limpar áudio.',
    link: '/07-ferramentas/catalogo-gratuito-e-freemium'
  }
]

const explorePaths = [
  {
    title: 'IA local no computador',
    badge: 'Opcional · Exige GPU/RAM',
    desc: 'Para baixar e rodar Ollama, ComfyUI ou Whisper offline na sua máquina.',
    link: '/ia-local/'
  },
  {
    title: 'Simulador de custos de API',
    badge: 'Interativo · Em reais',
    desc: 'Calcule quanto custa usar APIs sob demanda conforme quantos vídeos você produz.',
    link: '/14-provedores-e-modelos-de-ia/agregadores-apis-e-chat-vs-api#simulador-de-custo'
  },
  {
    title: 'Vídeos de referência',
    badge: 'Por ferramenta',
    desc: 'Aulas gratuitas no YouTube em português e inglês organizadas por tema.',
    link: '/07-ferramentas/videos-auditados'
  },
  {
    title: 'Índice completo e trilhas',
    badge: 'Mapa do site',
    desc: 'Filtre todos os guias entre nuvem, celular, fluxos mistos e IA local.',
    link: '/indice'
  }
]
</script>

<template>
  <div class="home-inicio">
    <header class="hi-hero">
      <h1 class="hi-title">IA para Criadores</h1>
      <p class="hi-lead">
        Escolha o que você quer criar, abra uma ferramenta gratuita no navegador ou no celular e execute o primeiro passo hoje — sem placa de vídeo e sem cursos fechados.
      </p>
    </header>

    <section class="hi-section" aria-labelledby="hi-intent-heading">
      <div class="hi-section-head">
        <h2 id="hi-intent-heading">O que você quer criar?</h2>
        <p>Comece por um projeto completo passo a passo (compare resultado, tempo de atividade e custo):</p>
      </div>

      <div class="hi-projects-grid">
        <a
          v-for="item in projectPaths"
          :key="item.id"
          :href="withBase(item.link)"
          class="hi-project-card"
        >
          <span class="hi-tag">{{ item.badge }}</span>
          <h3 class="hi-card-title">{{ item.title }}</h3>
          <dl class="hi-specs">
            <div>
              <dt>Resultado</dt>
              <dd>{{ item.resultado }}</dd>
            </div>
            <div>
              <dt>Tempo de trabalho</dt>
              <dd>{{ item.tempo }}</dd>
            </div>
            <div>
              <dt>Custo estimado</dt>
              <dd>{{ item.custo }}</dd>
            </div>
          </dl>
          <span class="hi-card-cta">{{ item.action }} →</span>
        </a>
      </div>

      <p class="hi-distinction-note">
        <strong>Dica rápida:</strong> no projeto de celular, <strong>45 segundos</strong> é a duração do vídeo pronto; a atividade inteira leva <strong>cerca de 45 minutos</strong>. Os dois caminhos funcionam sem instalar modelos de IA no computador.
      </p>
    </section>

    <section class="hi-section" aria-labelledby="hi-tasks-heading">
      <div class="hi-section-head">
        <h2 id="hi-tasks-heading">Ou resolva uma tarefa específica agora</h2>
        <p>Atalhos diretos para uma etapa pronta em poucos minutos:</p>
      </div>

      <div class="hi-tasks-grid">
        <a
          v-for="task in quickTasks"
          :key="task.link"
          :href="withBase(task.link)"
          class="hi-task-card"
        >
          <span class="hi-task-meta">{{ task.meta }}</span>
          <strong class="hi-task-title">{{ task.title }}</strong>
          <span class="hi-task-desc">{{ task.desc }}</span>
        </a>
      </div>
    </section>

    <section class="hi-section hi-secondary-wrap" aria-labelledby="hi-other-heading">
      <h2 id="hi-other-heading" class="hi-sub-heading">Ferramentas, vídeos e IA no computador</h2>
      <div class="hi-secondary-grid">
        <a
          v-for="item in explorePaths"
          :key="item.link"
          :href="withBase(item.link)"
          class="hi-sec-card"
        >
          <span class="hi-sec-badge">{{ item.badge }}</span>
          <strong>{{ item.title }}</strong>
          <span>{{ item.desc }}</span>
        </a>
      </div>
    </section>

    <NovidadesRecentes :limite="3" />

    <section class="hi-section hi-about" aria-labelledby="hi-about-heading">
      <h2 id="hi-about-heading" class="hi-sub-heading">Como esta base é mantida</h2>
      <p class="hi-about-text">
        Todo o conteúdo é gratuito, sem links de afiliado e atualizado em português. Você também encontra arquivos prontos na
        <a :href="withBase('/07-ferramentas/central-de-blueprints')">Central de Blueprints</a>,
        <a :href="withBase('/trilhas/')">7 trilhas guiadas</a> e
        <a :href="withBase('/07-ferramentas/videos-auditados')">vídeos de referência organizados por tema</a>.
      </p>
    </section>
  </div>
</template>

<style scoped>
.home-inicio {
  padding-top: 1rem;
}

.hi-hero {
  margin-bottom: 1.15rem;
}

.hi-title {
  margin: 0 0 0.4rem;
  font-size: clamp(1.65rem, 4.2vw, 2.35rem);
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.02em;
  color: var(--vp-c-text-1);
}

.hi-lead {
  margin: 0;
  max-width: 68ch;
  font-size: clamp(0.95rem, 2vw, 1.08rem);
  line-height: 1.5;
  color: var(--vp-c-text-2);
}

.hi-section {
  margin-top: 1.35rem;
}

.hi-section-head {
  margin-bottom: 0.75rem;
}

.hi-section-head h2 {
  margin: 0;
  padding: 0;
  border: 0;
  font-size: clamp(1.15rem, 2.6vw, 1.4rem);
  font-weight: 700;
  line-height: 1.25;
  color: var(--vp-c-text-1);
}

.hi-section-head p {
  margin: 0.2rem 0 0;
  font-size: 0.9rem;
  color: var(--vp-c-text-2);
}

.hi-projects-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.9rem;
}

.hi-project-card {
  display: flex;
  flex-direction: column;
  padding: 1.05rem 1.15rem;
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  border: 1.5px solid var(--vp-c-border);
  text-decoration: none !important;
  color: inherit;
  transition: border-color 0.18s ease, transform 0.18s ease, box-shadow 0.18s ease;
}

.hi-project-card:hover {
  border-color: var(--vp-c-brand-1);
  transform: translateY(-2px);
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.06);
}

.hi-tag {
  align-self: flex-start;
  font-size: 0.74rem;
  font-weight: 700;
  padding: 0.16rem 0.55rem;
  border-radius: 999px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  margin-bottom: 0.55rem;
}

.hi-card-title {
  margin: 0 0 0.65rem;
  font-size: 1.08rem;
  font-weight: 700;
  line-height: 1.3;
  color: var(--vp-c-text-1);
}

.hi-specs {
  margin: 0 0 0.85rem;
  display: grid;
  gap: 0.35rem;
  flex: 1;
}

.hi-specs > div {
  display: grid;
  grid-template-columns: 126px 1fr;
  gap: 0.4rem;
  font-size: 0.86rem;
  line-height: 1.4;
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

.hi-card-cta {
  display: inline-flex;
  align-items: center;
  min-height: 36px;
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--vp-c-brand-1);
}

.hi-distinction-note {
  margin: 0.65rem 0 0;
  padding: 0.55rem 0.8rem;
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  font-size: 0.84rem;
  line-height: 1.45;
  color: var(--vp-c-text-2);
}

.hi-tasks-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.7rem;
}

.hi-task-card {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 0.85rem 0.95rem;
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  text-decoration: none !important;
  transition: border-color 0.16s ease, background-color 0.16s ease;
}

.hi-task-card:hover {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-bg-elv);
}

.hi-task-meta {
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--vp-c-brand-1);
}

.hi-task-title {
  font-size: 0.95rem;
  font-weight: 700;
  line-height: 1.3;
  color: var(--vp-c-text-1);
}

.hi-task-desc {
  font-size: 0.82rem;
  line-height: 1.4;
  color: var(--vp-c-text-2);
}

.hi-secondary-wrap {
  margin-top: 1.65rem;
}

.hi-sub-heading {
  margin: 0 0 0.7rem;
  padding: 0;
  border: 0;
  font-size: 1.12rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.hi-secondary-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.7rem;
}

.hi-sec-card {
  display: flex;
  flex-direction: column;
  gap: 0.28rem;
  padding: 0.85rem 0.95rem;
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

.hi-sec-badge {
  font-size: 0.71rem;
  font-weight: 700;
  color: var(--vp-c-text-2);
}

.hi-sec-card strong {
  font-size: 0.93rem;
  color: var(--vp-c-text-1);
}

.hi-sec-card span:last-child {
  font-size: 0.82rem;
  line-height: 1.4;
  color: var(--vp-c-text-2);
}

.hi-about {
  margin-top: 2rem;
  padding-top: 1.1rem;
  border-top: 1px solid var(--vp-c-divider);
}

.hi-about-text {
  margin: 0;
  font-size: 0.92rem;
  line-height: 1.55;
  color: var(--vp-c-text-2);
  max-width: 72ch;
}

@media (max-width: 960px) {
  .hi-tasks-grid,
  .hi-secondary-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .home-inicio {
    padding-top: 0.45rem;
  }

  .hi-hero {
    margin-bottom: 0.85rem;
  }

  .hi-projects-grid {
    grid-template-columns: 1fr;
    gap: 0.65rem;
  }

  .hi-project-card {
    padding: 0.85rem 0.95rem;
  }

  .hi-specs > div {
    grid-template-columns: 108px 1fr;
    font-size: 0.82rem;
  }

  /* Composição compacta 2x2 no celular para ver as tarefas rápidas sem longa pilha vertical */
  .hi-tasks-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.55rem;
  }

  .hi-task-card {
    padding: 0.72rem 0.78rem;
  }

  .hi-task-desc {
    display: none;
  }

  .hi-secondary-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.55rem;
  }

  .hi-sec-card {
    padding: 0.75rem 0.8rem;
  }
}
</style>
