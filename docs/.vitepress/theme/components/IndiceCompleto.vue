<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import { data as indiceData, type IndexSection } from '../../data/indice.data'

type FilterKey = 'todos' | 'nuvem_geral' | 'local' | 'misto'

const activeFilter = ref<FilterKey>('todos')
const expanded = ref<Record<string, boolean>>({
  '00-fundamentos': true,
  '02-texto-e-roteiros': true,
  '07-ferramentas': true,
  '09-workflows-praticos': true,
  '13-criacao-pelo-celular': true,
  'ia-local': true
})

const isExpanded = (folder: string) => {
  if (activeFilter.value === 'local' || activeFilter.value === 'misto') return true
  return Boolean(expanded.value[folder])
}

const toggleSection = (folder: string) => {
  expanded.value[folder] = !expanded.value[folder]
}

const allSectionFolders = computed(() => [
  ...indiceData.nuvemGeralSections.map((s) => s.folder),
  indiceData.localSection.folder
])

const expandAll = () => {
  for (const f of allSectionFolders.value) expanded.value[f] = true
}

const collapseAll = () => {
  for (const f of allSectionFolders.value) expanded.value[f] = false
}

const filteredNuvemSections = computed<IndexSection[]>(() => {
  if (activeFilter.value === 'local') return []
  if (activeFilter.value === 'misto') {
    return indiceData.nuvemGeralSections
      .map((sec) => ({
        ...sec,
        items: sec.items.filter((i) => i.categoria === 'misto')
      }))
      .filter((sec) => sec.items.length > 0)
  }
  return indiceData.nuvemGeralSections
})

const showLocalBlock = computed(
  () => activeFilter.value === 'todos' || activeFilter.value === 'local'
)

const categoryLabel = (cat: string) => {
  if (cat === 'nuvem') return 'Nuvem'
  if (cat === 'misto') return 'Usa os dois'
  if (cat === 'local') return 'Local'
  return ''
}
</script>

<template>
  <div class="idx-root">
    <div class="idx-toolbar" role="region" aria-label="Filtros do índice">
      <div class="idx-filters" role="group" aria-label="Filtrar por tipo de execução">
        <button
          type="button"
          class="idx-pill"
          :class="{ active: activeFilter === 'todos' }"
          :aria-pressed="activeFilter === 'todos'"
          @click="activeFilter = 'todos'"
        >
          Tudo ({{ indiceData.counts.totalPaginas }})
        </button>
        <button
          type="button"
          class="idx-pill"
          :class="{ active: activeFilter === 'nuvem_geral' }"
          :aria-pressed="activeFilter === 'nuvem_geral'"
          @click="activeFilter = 'nuvem_geral'"
        >
          Nuvem e guias gerais ({{ indiceData.counts.nuvemGeral }})
        </button>
        <button
          type="button"
          class="idx-pill"
          :class="{ active: activeFilter === 'local' }"
          :aria-pressed="activeFilter === 'local'"
          @click="activeFilter = 'local'"
        >
          IA local no computador ({{ indiceData.counts.local }})
        </button>
        <button
          type="button"
          class="idx-pill"
          :class="{ active: activeFilter === 'misto' }"
          :aria-pressed="activeFilter === 'misto'"
          @click="activeFilter = 'misto'"
        >
          Fluxos mistos e APIs ({{ indiceData.counts.misto }})
        </button>
      </div>

      <div v-if="activeFilter !== 'local' && activeFilter !== 'misto'" class="idx-bulk">
        <button type="button" class="idx-link-btn" @click="expandAll">Expandir tudo</button>
        <span aria-hidden="true">·</span>
        <button type="button" class="idx-link-btn" @click="collapseAll">Recolher tudo</button>
      </div>
    </div>

    <div v-if="filteredNuvemSections.length > 0" class="idx-group">
      <h2 class="idx-group-title">
        {{ activeFilter === 'misto' ? 'Fluxos mistos e APIs na nuvem' : 'Guias na nuvem e fundamentos gerais' }}
      </h2>

      <div class="idx-list-stack">
        <section
          v-for="sec in filteredNuvemSections"
          :key="sec.folder"
          class="idx-sec"
          :class="{ compact: sec.items.length === 0 }"
        >
          <template v-if="sec.items.length === 0">
            <div class="idx-compact-row">
              <a :href="withBase(sec.link)" class="idx-compact-link">{{ sec.title }}</a>
              <span class="idx-count">1 página</span>
            </div>
          </template>

          <template v-else>
            <div class="idx-sec-head">
              <button
                type="button"
                class="idx-toggle"
                :aria-expanded="isExpanded(sec.folder)"
                :aria-controls="`sec-panel-${sec.folder}`"
                @click="toggleSection(sec.folder)"
              >
                <span class="idx-chevron" :class="{ open: isExpanded(sec.folder) }" aria-hidden="true">▸</span>
                <span class="idx-sec-title">{{ sec.title }}</span>
                <span class="idx-count">
                  {{ activeFilter === 'misto' ? `${sec.items.length} guia(s)` : `${sec.items.length + 1} páginas` }}
                </span>
              </button>
            </div>

            <ul
              v-show="isExpanded(sec.folder)"
              :id="`sec-panel-${sec.folder}`"
              class="idx-items"
            >
              <li v-if="activeFilter !== 'misto'">
                <a :href="withBase(sec.link)" class="idx-item-link">
                  <strong>Visão geral da seção</strong>
                </a>
              </li>
              <li v-for="item in sec.items" :key="item.link">
                <a :href="withBase(item.link)" class="idx-item-link">
                  <span>{{ item.title }}</span>
                  <span
                    v-if="categoryLabel(item.categoria)"
                    class="idx-badge"
                    :class="`cat-${item.categoria}`"
                  >
                    {{ categoryLabel(item.categoria) }}
                  </span>
                </a>
              </li>
            </ul>
          </template>
        </section>
      </div>
    </div>

    <div v-if="showLocalBlock" class="idx-group idx-local-group">
      <h2 class="idx-group-title">Área dedicada: IA local no computador</h2>
      <p class="idx-group-desc">
        Guias para instalar e executar modelos de texto, imagem, áudio e transcrição na própria máquina (exigem espaço em disco e hardware compatível).
      </p>

      <section class="idx-sec idx-sec-local">
        <div class="idx-sec-head">
          <button
            type="button"
            class="idx-toggle"
            :aria-expanded="isExpanded(indiceData.localSection.folder)"
            aria-controls="sec-panel-ia-local"
            @click="toggleSection(indiceData.localSection.folder)"
          >
            <span class="idx-chevron" :class="{ open: isExpanded(indiceData.localSection.folder) }" aria-hidden="true">▸</span>
            <span class="idx-sec-title">{{ indiceData.localSection.title }}</span>
            <span class="idx-count">{{ indiceData.localSection.items.length + 1 }} páginas</span>
          </button>
        </div>

        <ul
          v-show="isExpanded(indiceData.localSection.folder)"
          id="sec-panel-ia-local"
          class="idx-items"
        >
          <li>
            <a :href="withBase(indiceData.localSection.link)" class="idx-item-link">
              <strong>Ponto de partida: o que instalar e como verificar seu equipamento</strong>
              <span class="idx-badge cat-local">Local</span>
            </a>
          </li>
          <li v-for="item in indiceData.localSection.items" :key="item.link">
            <a :href="withBase(item.link)" class="idx-item-link">
              <span>{{ item.title }}</span>
              <span class="idx-badge cat-local">Local</span>
            </a>
          </li>
        </ul>
      </section>
    </div>
  </div>
</template>

<style scoped>
.idx-root {
  margin-top: 1.25rem;
}

.idx-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 1.25rem;
}

.idx-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.idx-pill {
  padding: 0.42rem 0.8rem;
  border-radius: 999px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.15s ease, background-color 0.15s ease, color 0.15s ease;
}

.idx-pill:hover {
  border-color: var(--vp-c-brand-1);
}

.idx-pill.active {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: #ffffff;
}

.idx-bulk {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.84rem;
  color: var(--vp-c-text-2);
}

.idx-link-btn {
  background: none;
  border: 0;
  padding: 0.2rem 0.25rem;
  color: var(--vp-c-brand-1);
  font-size: 0.84rem;
  font-weight: 600;
  cursor: pointer;
  text-decoration: underline;
  text-underline-offset: 2px;
}

.idx-group {
  margin-bottom: 2rem;
}

.idx-group-title {
  margin: 0 0 0.75rem !important;
  padding: 0 !important;
  border: 0 !important;
  font-size: 1.15rem !important;
  font-weight: 700;
}

.idx-group-desc {
  margin: -0.35rem 0 0.85rem;
  font-size: 0.9rem;
  color: var(--vp-c-text-2);
}

.idx-list-stack {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.idx-sec {
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  overflow: hidden;
}

.idx-sec-local {
  border-color: var(--vp-c-brand-soft);
}

.idx-compact-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
}

.idx-compact-link {
  font-weight: 700;
  font-size: 0.96rem;
  color: var(--vp-c-text-1);
  text-decoration: none;
}

.idx-compact-link:hover {
  color: var(--vp-c-brand-1);
  text-decoration: underline;
}

.idx-toggle {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.8rem 1rem;
  background: transparent;
  border: 0;
  text-align: left;
  cursor: pointer;
  color: var(--vp-c-text-1);
}

.idx-toggle:hover {
  background: var(--vp-c-bg-elv);
}

.idx-chevron {
  display: inline-block;
  font-size: 0.85rem;
  color: var(--vp-c-text-2);
  transition: transform 0.15s ease;
  flex-shrink: 0;
}

.idx-chevron.open {
  transform: rotate(90deg);
}

.idx-sec-title {
  font-size: 0.96rem;
  font-weight: 700;
  flex: 1;
  line-height: 1.35;
}

.idx-count {
  font-size: 0.78rem;
  color: var(--vp-c-text-2);
  white-space: nowrap;
}

.idx-items {
  list-style: none !important;
  margin: 0 !important;
  padding: 0.35rem 1rem 0.85rem 2.05rem !important;
  border-top: 1px solid var(--vp-c-divider);
}

.idx-items li {
  margin: 0.35rem 0;
}

.idx-item-link {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.92rem;
  line-height: 1.45;
  text-decoration: none;
}

.idx-item-link:hover {
  text-decoration: underline;
}

.idx-badge {
  display: inline-block;
  font-size: 0.7rem;
  font-weight: 700;
  padding: 0.08rem 0.45rem;
  border-radius: 999px;
  white-space: nowrap;
}

.idx-badge.cat-nuvem {
  background: rgba(16, 185, 129, 0.14);
  color: #047857;
}

.dark .idx-badge.cat-nuvem {
  color: #34d399;
}

.idx-badge.cat-misto {
  background: rgba(245, 158, 11, 0.15);
  color: #b45309;
}

.dark .idx-badge.cat-misto {
  color: #fbbf24;
}

.idx-badge.cat-local {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

@media (max-width: 640px) {
  .idx-items {
    padding-left: 1.1rem !important;
  }
}
</style>
