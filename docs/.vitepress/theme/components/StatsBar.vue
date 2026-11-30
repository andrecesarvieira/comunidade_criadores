<script setup lang="ts">
import { withBase } from 'vitepress'
import { data as stats } from '../../data/stats.data'

const cards = [
  {
    value: stats.totalPaginas,
    label: 'Guias e Artigos',
    detail: `${stats.totalPlaybooks} playbooks · ${stats.totalTrilhas} trilhas guiadas`,
    link: '/indice'
  },
  {
    value: stats.videosDisponiveis,
    label: 'Vídeos de Referência',
    detail: `${stats.videosAuditados} com auditoria detalhada · ${stats.videosReferenciasAprovadas} aprovados · ${stats.videosEmRevisao} em revisão`,
    link: '/07-ferramentas/videos-auditados'
  },
  {
    value: stats.totalBlueprints,
    label: 'Blueprints Baixáveis',
    detail: 'JSON, scripts, tabelas CSV e templates',
    link: '/07-ferramentas/central-de-blueprints'
  },
  {
    value: stats.totalPrompts,
    label: 'Prompts Prontos',
    detail: 'estruturados para copiar e adaptar',
    link: '/08-prompts-e-templates/biblioteca-de-prompts'
  },
  {
    value: stats.totalTermosGlossario,
    label: 'Termos no Glossário',
    detail: 'de A a Z em linguagem simples',
    link: '/10-glossario/'
  },
  {
    value: stats.feedsColetaSemanal,
    label: 'Feeds na Coleta Semanal',
    detail: `de ${stats.fontesComFeed} com feed · ${stats.fontesAtivas} fontes ativas`,
    link: '/07-ferramentas/referencias-e-canais-youtube'
  }
]
</script>

<template>
  <section class="stats-section" aria-label="Números atualizados da base de conhecimento">
    <div class="stats-grid">
      <a
        v-for="card in cards"
        :key="card.label"
        :href="withBase(card.link)"
        class="stat-card"
      >
        <span class="stat-value">{{ card.value }}</span>
        <span class="stat-label">{{ card.label }}</span>
        <span class="stat-detail">{{ card.detail }}</span>
      </a>
    </div>
  </section>
</template>

<style scoped>
.stats-section {
  margin: 1.5rem 0 2rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: 0.85rem;
}

.stat-card {
  display: flex;
  flex-direction: column;
  padding: 1rem 1rem;
  border-radius: 12px;
  background-color: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  text-decoration: none !important;
  transition: border-color 0.2s ease, transform 0.2s ease, background-color 0.2s ease;
}

.stat-card:hover {
  border-color: var(--vp-c-brand-1);
  background-color: var(--vp-c-bg-elv);
  transform: translateY(-2px);
}

.stat-value {
  font-size: 1.85rem;
  font-weight: 800;
  line-height: 1.1;
  color: var(--vp-c-brand-1);
  margin-bottom: 0.3rem;
}

.stat-label {
  font-size: 0.92rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
  margin-bottom: 0.2rem;
}

.stat-detail {
  font-size: 0.8rem;
  line-height: 1.38;
  color: var(--vp-c-text-2);
}

@media (max-width: 640px) {
  .stats-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.6rem;
  }

  .stat-card {
    padding: 0.85rem 0.85rem;
  }
}
</style>
