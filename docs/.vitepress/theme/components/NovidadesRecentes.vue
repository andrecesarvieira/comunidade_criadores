<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { data as novidades } from '../../data/novidades.data'

const props = withDefaults(
  defineProps<{
    limite?: number
    mostrarCabecalho?: boolean
    mostrarRevisados?: boolean
  }>(),
  {
    limite: 4,
    mostrarCabecalho: true,
    mostrarRevisados: false
  }
)

const itensVisiveis = computed(() =>
  props.limite > 0 ? novidades.atualizacoes.slice(0, props.limite) : novidades.atualizacoes
)
</script>

<template>
  <section class="nov-section" aria-labelledby="nov-heading">
    <div v-if="props.mostrarCabecalho" class="nov-head">
      <div>
        <h2 id="nov-heading" class="nov-title">Novidades e atualizações recentes</h2>
        <p v-if="novidades.atualizadoEmPtBr" class="nov-sub">
          Último registro em {{ novidades.atualizadoEmPtBr }} · {{ novidades.totalPaginasComData }} guias com data de revisão.
        </p>
      </div>
      <a
        v-if="props.limite > 0"
        :href="withBase('/novidades')"
        class="nov-all-link"
      >
        Ver histórico completo →
      </a>
    </div>

    <ol class="nov-list">
      <li v-for="item in itensVisiveis" :key="item.id" class="nov-item">
        <a :href="withBase(item.link)" class="nov-card">
          <div class="nov-meta">
            <time :datetime="item.data" class="nov-date">{{ item.dataPtBr }}</time>
            <span class="nov-cat">{{ item.categoria }}</span>
          </div>
          <strong class="nov-item-title">{{ item.titulo }}</strong>
          <p class="nov-item-desc">{{ item.resumo }}</p>
        </a>
      </li>
    </ol>

    <details v-if="props.mostrarRevisados && novidades.paginasRevisadasRecentes.length > 0" class="nov-rev-box">
      <summary>
        Ver últimos {{ novidades.paginasRevisadasRecentes.length }} guias revisados (gerado automaticamente por data de revisão)
      </summary>
      <ul class="nov-rev-list">
        <li v-for="p in novidades.paginasRevisadasRecentes" :key="p.link">
          <time :datetime="p.ultimaRevisao" class="nov-rev-date">{{ p.ultimaRevisaoPtBr }}</time>
          <a :href="withBase(p.link)">{{ p.title }}</a>
        </li>
      </ul>
    </details>
  </section>
</template>

<style scoped>
.nov-section {
  margin-top: 2rem;
  scroll-margin-top: 84px;
}

.nov-head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem 1rem;
  margin-bottom: 0.85rem;
}

.nov-title {
  margin: 0 !important;
  padding: 0 !important;
  border: 0 !important;
  font-size: 1.15rem !important;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.nov-sub {
  margin: 0.2rem 0 0 !important;
  font-size: 0.85rem;
  color: var(--vp-c-text-2);
}

.nov-all-link {
  font-size: 0.88rem;
  font-weight: 700;
  color: var(--vp-c-brand-1);
  text-decoration: none;
  white-space: nowrap;
}

.nov-all-link:hover {
  text-decoration: underline;
}

.nov-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem;
  list-style: none !important;
  margin: 0 !important;
  padding: 0 !important;
}

.nov-item {
  margin: 0 !important;
  display: flex;
}

.nov-card {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  padding: 0.9rem 1rem;
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  text-decoration: none !important;
  color: inherit;
  transition: border-color 0.16s ease, background-color 0.16s ease;
}

.nov-card:hover {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-bg-elv);
}

.nov-meta {
  display: flex;
  align-items: center;
  gap: 0.45rem;
}

.nov-date {
  font-size: 0.76rem;
  font-weight: 700;
  color: var(--vp-c-text-2);
}

.nov-cat {
  font-size: 0.72rem;
  font-weight: 700;
  padding: 0.1rem 0.48rem;
  border-radius: 999px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.nov-item-title {
  font-size: 0.94rem;
  line-height: 1.35;
  color: var(--vp-c-text-1);
}

.nov-item-desc {
  margin: 0 !important;
  font-size: 0.83rem;
  line-height: 1.45;
  color: var(--vp-c-text-2);
}

.nov-rev-box {
  margin-top: 1.25rem;
  padding: 0.75rem 0.95rem;
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
}

.nov-rev-box summary {
  cursor: pointer;
  font-size: 0.88rem;
  font-weight: 700;
  color: var(--vp-c-brand-1);
}

.nov-rev-list {
  list-style: none !important;
  margin: 0.7rem 0 0 !important;
  padding: 0 !important;
  display: grid;
  gap: 0.4rem;
  font-size: 0.88rem;
}

.nov-rev-list li {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  align-items: baseline;
}

.nov-rev-date {
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--vp-c-text-2);
  white-space: nowrap;
}

@media (max-width: 720px) {
  .nov-list {
    grid-template-columns: 1fr;
  }
}
</style>
