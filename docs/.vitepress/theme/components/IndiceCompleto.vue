<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import { data as indiceData, type IndexPageItem, type IndexSection } from '../../data/indice.data'

type FilterKey = 'todos' | 'nuvem_geral' | 'local' | 'misto'

const activeFilter = ref<FilterKey>('todos')
const searchQuery = ref('')
const expanded = ref<Record<string, boolean>>({
  '00-fundamentos': true,
  '02-texto-e-roteiros': true,
  '07-ferramentas': true,
  '09-workflows-praticos': true,
  '13-criacao-pelo-celular': true,
  'ia-local': true
})

const normalize = (txt: string) =>
  txt
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

const queryTokens = computed(() =>
  normalize(searchQuery.value)
    .split(' ')
    .filter((t) => t.length >= 2 && !['de', 'da', 'do', 'no', 'na', 'para', 'pelo', 'pela', 'com', 'um', 'uma', 'como'].includes(t))
)

const hasSearch = computed(() => queryTokens.value.length > 0)

const matchesItem = (item: IndexPageItem) => {
  if (!hasSearch.value) return true
  const hay = normalize(`${item.title} ${item.description} ${item.tags.join(' ')} ${item.sectionTitle}`)
  return queryTokens.value.every((tok) => hay.includes(tok))
}

const isExpanded = (folder: string) => {
  if (hasSearch.value || activeFilter.value === 'local' || activeFilter.value === 'misto') return true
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

const openGlobalSearch = () => {
  if (typeof document === 'undefined') return
  const btn = document.querySelector<HTMLButtonElement>(
    '#local-search .DocSearch-Button, .VPNavBarSearch button'
  )
  if (btn) {
    btn.click()
    if (searchQuery.value.trim()) {
      setTimeout(() => {
        const inp = document.querySelector<HTMLInputElement>('#localsearch-input')
        if (inp) {
          inp.value = searchQuery.value.trim()
          inp.dispatchEvent(new Event('input', { bubbles: true }))
        }
      }, 120)
    }
  }
}

const filteredNuvemSections = computed<IndexSection[]>(() => {
  if (activeFilter.value === 'local') return []
  return indiceData.nuvemGeralSections
    .map((sec) => {
      let items = sec.items
      if (activeFilter.value === 'misto') {
        items = items.filter((i) => i.categoria === 'misto')
      }
      if (hasSearch.value) {
        const secMatches = queryTokens.value.every((tok) => normalize(sec.title).includes(tok))
        items = secMatches ? items : items.filter(matchesItem)
      }
      return { ...sec, items }
    })
    .filter((sec) => {
      if (activeFilter.value === 'misto' || hasSearch.value) {
        if (sec.items.length > 0) return true
        return hasSearch.value && queryTokens.value.every((tok) => normalize(sec.title).includes(tok))
      }
      return true
    })
})

const filteredLocalItems = computed(() => {
  if (activeFilter.value === 'misto' || activeFilter.value === 'nuvem_geral') return []
  if (!hasSearch.value) return indiceData.localSection.items
  const hubMatches = queryTokens.value.every((tok) => normalize(indiceData.localSection.title).includes(tok))
  return hubMatches ? indiceData.localSection.items : indiceData.localSection.items.filter(matchesItem)
})

const showLocalBlock = computed(() => {
  if (activeFilter.value !== 'todos' && activeFilter.value !== 'local') return false
  if (!hasSearch.value) return true
  const hubMatches = queryTokens.value.every((tok) => normalize(indiceData.localSection.title).includes(tok))
  return hubMatches || filteredLocalItems.value.length > 0
})

const totalMatches = computed(() => {
  const nuvemItems = filteredNuvemSections.value.reduce((acc, s) => acc + s.items.length, 0)
  return nuvemItems + filteredLocalItems.value.length
})

const categoryLabel = (cat: string) => {
  if (cat === 'nuvem') return 'Nuvem'
  if (cat === 'aparelho') return 'Editor no aparelho'
  if (cat === 'misto') return 'App + Nuvem / API'
  if (cat === 'local') return 'IA local no PC'
  return ''
}

const filters: Array<{ key: FilterKey; label: string; count: number }> = [
  { key: 'todos', label: 'Tudo', count: indiceData.counts.totalPaginas },
  { key: 'nuvem_geral', label: 'Nuvem e guias gerais', count: indiceData.counts.nuvemGeral },
  { key: 'local', label: 'IA local no computador', count: indiceData.counts.local },
  { key: 'misto', label: 'App + Nuvem e APIs', count: indiceData.counts.misto }
]
</script>

<template>
  <div class="idx-root">
    <div class="idx-search-panel" role="search" aria-label="Buscar um guia">
      <div class="idx-search-row">
        <label for="idx-search-input" class="idx-search-label">Buscar um guia</label>
        <div class="idx-search-controls">
          <input
            id="idx-search-input"
            v-model="searchQuery"
            type="search"
            class="idx-search-input"
            placeholder="Ex.: legendar vídeo pelo celular, fazer capa para YouTube, áudio..."
            autocomplete="off"
          />
          <button
            type="button"
            class="idx-global-btn"
            @click="openGlobalSearch"
          >
            Buscar em todo o site
          </button>
        </div>
        <p class="idx-search-scope">
          O campo acima filtra <strong>títulos, resumos e temas desta lista</strong> na hora. Para procurar dentro de todos os textos e etapas, clique em <strong>Buscar em todo o site</strong>.
        </p>
      </div>
    </div>

    <div class="idx-toolbar" role="region" aria-label="Filtros do índice">
      <div class="idx-filters" role="group" aria-label="Filtrar por onde a ferramenta roda">
        <button
          v-for="f in filters"
          :key="f.key"
          type="button"
          class="idx-pill"
          :class="{ active: activeFilter === f.key }"
          :aria-pressed="activeFilter === f.key"
          @click="activeFilter = f.key"
        >
          <span v-if="activeFilter === f.key" class="idx-check" aria-hidden="true">✓</span>
          <span>{{ f.label }} ({{ f.count }})</span>
        </button>
      </div>

      <div v-if="!hasSearch && activeFilter !== 'local' && activeFilter !== 'misto'" class="idx-bulk">
        <button type="button" class="idx-link-btn" @click="expandAll">Expandir tudo</button>
        <span aria-hidden="true">·</span>
        <button type="button" class="idx-link-btn" @click="collapseAll">Recolher tudo</button>
      </div>
    </div>

    <p v-if="hasSearch" class="idx-search-status" role="status" aria-live="polite">
      <template v-if="totalMatches > 0">
        Encontrado(s) <strong>{{ totalMatches }}</strong> guia(s) na lista para “{{ searchQuery.trim() }}”.
      </template>
      <template v-else>
        Nenhum título corresponde exatamente a “{{ searchQuery.trim() }}”.
        <button type="button" class="idx-link-btn" @click="openGlobalSearch">
          Procurar dentro dos textos completos →
        </button>
      </template>
    </p>

    <div v-if="filteredNuvemSections.length > 0" class="idx-group">
      <h2 class="idx-group-title">
        {{ activeFilter === 'misto' ? 'Guias que combinam app/computador com serviços na nuvem e APIs' : 'Guias na nuvem, celular e fundamentos gerais' }}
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
                  {{ activeFilter === 'misto' || hasSearch ? `${sec.items.length} guia(s)` : `${sec.items.length + 1} páginas` }}
                </span>
              </button>
            </div>

            <ul
              v-show="isExpanded(sec.folder)"
              :id="`sec-panel-${sec.folder}`"
              class="idx-items"
            >
              <li v-if="activeFilter !== 'misto' && !hasSearch">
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
        Guias opcionais para instalar e rodar modelos de texto, imagem, áudio e transcrição na própria máquina (exigem espaço em disco e hardware compatível — diferente de editores comuns como DaVinci ou VN).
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
            <span class="idx-count">{{ filteredLocalItems.length + (hasSearch ? 0 : 1) }} página(s)</span>
          </button>
        </div>

        <ul
          v-show="isExpanded(indiceData.localSection.folder)"
          id="sec-panel-ia-local"
          class="idx-items"
        >
          <li v-if="!hasSearch">
            <a :href="withBase(indiceData.localSection.link)" class="idx-item-link">
              <strong>Ponto de partida: o que instalar e como verificar seu equipamento</strong>
              <span class="idx-badge cat-local">IA local no PC</span>
            </a>
          </li>
          <li v-for="item in filteredLocalItems" :key="item.link">
            <a :href="withBase(item.link)" class="idx-item-link">
              <span>{{ item.title }}</span>
              <span class="idx-badge cat-local">IA local no PC</span>
            </a>
          </li>
        </ul>
      </section>
    </div>
  </div>
</template>

<style scoped>
.idx-root {
  margin-top: 1.15rem;
}

.idx-search-panel {
  padding: 0.95rem 1rem;
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  border: 1.5px solid var(--vp-c-border);
  margin-bottom: 1rem;
}

.idx-search-label {
  display: block;
  font-size: 0.92rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
  margin-bottom: 0.45rem;
}

.idx-search-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
}

.idx-search-input {
  flex: 1 1 240px;
  min-height: 44px;
  padding: 0.5rem 0.85rem;
  border-radius: 8px;
  border: 1.5px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 0.92rem;
}

.idx-search-input:focus {
  border-color: var(--vp-c-brand-1);
}

.idx-global-btn {
  min-height: 44px;
  padding: 0.5rem 0.95rem;
  border-radius: 8px;
  border: 1.5px solid var(--ipc-solid-border);
  background: var(--ipc-solid-bg);
  color: var(--ipc-solid-text);
  font-size: 0.88rem;
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 0.15s ease;
}

.idx-global-btn:hover {
  background: var(--ipc-solid-bg-hover);
}

.idx-search-scope {
  margin: 0.5rem 0 0 !important;
  font-size: 0.82rem;
  line-height: 1.45;
  color: var(--vp-c-text-2);
}

.idx-search-status {
  margin: 0 0 1rem !important;
  font-size: 0.88rem;
  color: var(--vp-c-text-2);
}

.idx-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 1.15rem;
}

.idx-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.idx-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  min-height: 44px;
  padding: 0.42rem 0.85rem;
  border-radius: 999px;
  border: 1.5px solid var(--vp-c-border);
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
  background: var(--ipc-solid-bg);
  border-color: var(--ipc-solid-border);
  color: var(--ipc-solid-text);
  font-weight: 700;
  box-shadow: 0 0 0 1px var(--ipc-solid-border);
}

.idx-check {
  font-weight: 800;
  font-size: 0.88rem;
  line-height: 1;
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
  min-height: 36px;
  padding: 0.25rem 0.35rem;
  color: var(--vp-c-brand-1);
  font-size: 0.84rem;
  font-weight: 600;
  cursor: pointer;
  text-decoration: underline;
  text-underline-offset: 2px;
}

.idx-group {
  margin-bottom: 1.85rem;
}

.idx-group-title {
  margin: 0 0 0.7rem !important;
  padding: 0 !important;
  border: 0 !important;
  font-size: 1.12rem !important;
  font-weight: 700;
}

.idx-group-desc {
  margin: -0.3rem 0 0.8rem;
  font-size: 0.88rem;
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
  min-height: 48px;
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
  min-height: 48px;
  display: flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.75rem 1rem;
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
  margin: 0.38rem 0;
}

.idx-item-link {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.92rem;
  line-height: 1.45;
  text-decoration: none;
  padding: 0.15rem 0;
}

.idx-item-link:hover {
  text-decoration: underline;
}

.idx-badge {
  display: inline-block;
  font-size: 0.72rem;
  font-weight: 700;
  padding: 0.1rem 0.48rem;
  border-radius: 999px;
  white-space: nowrap;
}

.idx-badge.cat-nuvem {
  background: rgba(16, 185, 129, 0.15);
  color: #065f46;
}

.dark .idx-badge.cat-nuvem {
  color: #34d399;
}

.idx-badge.cat-aparelho {
  background: rgba(100, 116, 139, 0.16);
  color: var(--vp-c-text-1);
}

.idx-badge.cat-misto {
  background: rgba(245, 158, 11, 0.16);
  color: #92400e;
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
    padding-left: 1.05rem !important;
  }

  .idx-global-btn {
    width: 100%;
  }
}
</style>
