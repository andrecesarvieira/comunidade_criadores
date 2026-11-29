<script setup lang="ts">
export interface EtapaItem {
  numero?: string
  titulo: string
  tempo?: string
  detalhe?: string
  href?: string
  ambiente?: 'nuvem' | 'local' | 'misto' | 'aparelho'
  ambienteLabel?: string
}

const props = withDefaults(
  defineProps<{
    titulo?: string
    etapas: EtapaItem[]
    colunas?: 2 | 3 | 4
  }>(),
  {
    titulo: '',
    colunas: 3
  }
)

const badgeText = (e: EtapaItem) => {
  if (e.ambienteLabel) return e.ambienteLabel
  if (e.ambiente === 'nuvem') return 'Nuvem'
  if (e.ambiente === 'local') return 'Local'
  if (e.ambiente === 'misto') return 'Usa os dois'
  if (e.ambiente === 'aparelho') return 'No seu aparelho'
  return ''
}
</script>

<template>
  <div class="fe-wrap" role="region" :aria-label="props.titulo || 'Etapas do processo'">
    <p v-if="props.titulo" class="fe-heading">{{ props.titulo }}</p>
    <ol class="fe-grid" :class="`cols-${props.colunas}`">
      <li v-for="(etapa, idx) in props.etapas" :key="`${idx}-${etapa.titulo}`" class="fe-item">
        <component
          :is="etapa.href ? 'a' : 'div'"
          :href="etapa.href || undefined"
          class="fe-card"
          :class="{ 'is-link': Boolean(etapa.href) }"
        >
          <div class="fe-top">
            <span class="fe-num">{{ etapa.numero || String(idx + 1) }}</span>
            <span v-if="etapa.tempo" class="fe-time">{{ etapa.tempo }}</span>
            <span
              v-if="badgeText(etapa)"
              class="fe-env"
              :class="`env-${etapa.ambiente || 'nuvem'}`"
            >
              {{ badgeText(etapa) }}
            </span>
          </div>
          <strong class="fe-title">{{ etapa.titulo }}</strong>
          <p v-if="etapa.detalhe" class="fe-desc">{{ etapa.detalhe }}</p>
          <span v-if="etapa.href" class="fe-goto" aria-hidden="true">Ir para etapa ↓</span>
        </component>
      </li>
    </ol>
  </div>
</template>

<style scoped>
.fe-wrap {
  margin: 1.25rem 0 1.5rem;
}

.fe-heading {
  margin: 0 0 0.65rem !important;
  font-size: 0.92rem;
  font-weight: 700;
  color: var(--vp-c-text-2);
}

.fe-grid {
  display: grid;
  gap: 0.75rem;
  list-style: none !important;
  margin: 0 !important;
  padding: 0 !important;
}

.fe-grid.cols-2 {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.fe-grid.cols-3 {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.fe-grid.cols-4 {
  grid-template-columns: repeat(4, minmax(0, 1fr));
}

.fe-item {
  margin: 0 !important;
  display: flex;
}

.fe-card {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding: 0.9rem 0.95rem;
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  text-decoration: none !important;
  color: var(--vp-c-text-1) !important;
  transition: border-color 0.16s ease, transform 0.16s ease, background-color 0.16s ease;
}

.fe-card.is-link:hover {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-bg-elv);
  transform: translateY(-2px);
}

.fe-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem;
}

.fe-num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 1.55rem;
  height: 1.55rem;
  padding: 0 0.35rem;
  border-radius: 999px;
  background: var(--vp-c-brand-1);
  color: #ffffff;
  font-size: 0.8rem;
  font-weight: 700;
  line-height: 1;
}

.fe-time {
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--vp-c-text-2);
}

.fe-env {
  margin-left: auto;
  font-size: 0.72rem;
  font-weight: 700;
  padding: 0.1rem 0.45rem;
  border-radius: 999px;
  white-space: nowrap;
}

.fe-env.env-nuvem {
  background: rgba(16, 185, 129, 0.14);
  color: #047857;
}

.dark .fe-env.env-nuvem {
  color: #34d399;
}

.fe-env.env-local {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.fe-env.env-misto {
  background: rgba(245, 158, 11, 0.16);
  color: #b45309;
}

.dark .fe-env.env-misto {
  color: #fbbf24;
}

.fe-env.env-aparelho {
  background: rgba(100, 116, 139, 0.16);
  color: var(--vp-c-text-2);
}

.fe-title {
  font-size: 0.96rem;
  font-weight: 700;
  line-height: 1.35;
  color: var(--vp-c-text-1);
}

.fe-desc {
  margin: 0 !important;
  font-size: 0.84rem;
  line-height: 1.45;
  color: var(--vp-c-text-2);
  flex: 1;
}

.fe-goto {
  margin-top: 0.2rem;
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--vp-c-brand-1);
}

@media (max-width: 960px) {
  .fe-grid.cols-3,
  .fe-grid.cols-4 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .fe-grid.cols-2,
  .fe-grid.cols-3,
  .fe-grid.cols-4 {
    grid-template-columns: 1fr;
    gap: 0.65rem;
  }

  .fe-card {
    padding: 0.85rem 0.9rem;
  }
}
</style>
