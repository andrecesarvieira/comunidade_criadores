<script setup lang="ts">
import { withBase } from 'vitepress'
import { data as stats } from '../../data/stats.data'
</script>

<template>
  <div class="stats-grid" role="region" aria-label="Números da base Comunidade IA Google">
    <a :href="withBase('/indice')" class="stat-card">
      <span class="stat-value">{{ stats.totalPaginas }}</span>
      <span class="stat-label">Guias Google IA</span>
      <span class="stat-sub">{{ stats.totalPlaybooks }} playbooks · {{ stats.totalTrilhas }} trilhas guiadas</span>
    </a>

    <a :href="withBase('/09-biblioteca/videos-google')" class="stat-card">
      <span class="stat-value">{{ stats.videosDisponiveis }}</span>
      <span class="stat-label">Vídeos Google</span>
      <span class="stat-sub">
        {{ stats.videosAuditados }} auditoria detalhada · {{ stats.videosReferenciasAprovadas }} aprovados
        <template v-if="stats.videosEmRevisao > 0"> · {{ stats.videosEmRevisao }} em revisão</template>
      </span>
    </a>

    <a :href="withBase('/09-biblioteca/templates-e-blueprints')" class="stat-card">
      <span class="stat-value">{{ stats.totalBlueprints }}</span>
      <span class="stat-label">Templates Google</span>
      <span class="stat-sub">Gems, Flow, Whisk, NotebookLM e scripts API</span>
    </a>

    <a :href="withBase('/09-biblioteca/prompts-e-gems-prontos')" class="stat-card">
      <span class="stat-value">{{ stats.totalPrompts }}</span>
      <span class="stat-label">Prompts e Gems</span>
      <span class="stat-sub">{{ stats.totalTermosGlossario }} termos no glossário · {{ stats.fontesAtivas }} fontes Google</span>
    </a>
  </div>
</template>

<style scoped>
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 0.9rem;
  margin: 1.5rem 0 2rem;
}

.stat-card {
  display: flex;
  flex-direction: column;
  padding: 1.15rem 1.25rem;
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  text-decoration: none !important;
  transition: border-color 0.2s ease, transform 0.2s ease;
}

.stat-card:hover {
  border-color: var(--vp-c-brand-1);
  transform: translateY(-2px);
}

.stat-value {
  font-size: 1.85rem;
  font-weight: 800;
  line-height: 1.1;
  color: var(--vp-c-brand-1);
}

.stat-label {
  margin-top: 0.35rem;
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.stat-sub {
  margin-top: 0.2rem;
  font-size: 0.8rem;
  line-height: 1.4;
  color: var(--vp-c-text-2);
}
</style>
