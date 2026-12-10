<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import { data as indice, type AreaGoogle } from '../../data/indice.data'

type Filtro = 'tudo' | AreaGoogle

const filtro = ref<Filtro>('tudo')
const busca = ref('')
const expandAll = ref(true)

const areaLabels: Record<AreaGoogle, string> = {
  criacao: 'Flow, Imagem e Voz',
  pesquisa: 'Gemini e NotebookLM',
  planos_youtube: 'Planos, Vids e YouTube',
  construtores: 'AI Studio, Labs e Agentes'
}

const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()

const termosBusca = computed(() =>
  normalize(busca.value)
    .split(/\s+/)
    .filter((w) => w.length >= 2)
)

const matchesQuery = (text: string) => {
  if (termosBusca.value.length === 0) return true
  const hay = normalize(text)
  return termosBusca.value.every((t) => hay.includes(t))
}

const visibleSections = computed(() => {
  return indice.sections
    .filter((s) => filtro.value === 'tudo' || s.area === filtro.value)
    .map((s) => {
      const sectionMatches = matchesQuery(s.title)
      const items =
        termosBusca.value.length === 0 || sectionMatches
          ? s.items
          : s.items.filter((i) => matchesQuery(`${i.title} ${i.description} ${i.tags.join(' ')} ${s.title}`))
      return { ...s, items }
    })
    .filter((s) => termosBusca.value.length === 0 || s.items.length > 0 || matchesQuery(s.title))
})

const totalExibido = computed(() =>
  visibleSections.value.reduce((acc, s) => acc + s.items.length + 1, 0)
)

const abrirBuscaSite = () => {
  if (typeof document === 'undefined') return
  const btn = document.querySelector<HTMLButtonElement>('.VPNavBarSearch button, .DocSearch-Button')
  if (btn) {
    btn.click()
    if (busca.value.trim()) {
      setTimeout(() => {
        const input = document.querySelector<HTMLInputElement>('.VPLocalSearchBox input.search-input')
        if (input) {
          input.value = busca.value.trim()
          input.dispatchEvent(new Event('input', { bubbles: true }))
        }
      }, 120)
    }
  }
}
</script>

<template>
  <div class="idx-root">
    <!-- Campo de busca junto aos filtros com escopo explícito -->
    <div class="idx-search-card" role="search" aria-label="Buscar guias da Comunidade IA Google">
      <label for="idx-search-input" class="idx-search-label">Buscar um guia</label>
      <div class="idx-search-row">
        <input
          id="idx-search-input"
          v-model="busca"
          type="search"
          class="idx-search-input"
          placeholder="Ex.: Google Flow, narração, Nano Banana, NotebookLM, planos..."
          autocomplete="off"
        />
        <button type="button" class="idx-site-search-btn" @click="abrirBuscaSite">
          Buscar em todo o site
        </button>
      </div>
      <p class="idx-search-scope">
        O campo acima filtra <strong>títulos, resumos e temas desta lista</strong> na hora. Para procurar dentro de todos os textos e etapas, clique em <strong>Buscar em todo o site</strong>.
      </p>
    </div>

    <!-- Filtros acessíveis por área do universo Google -->
    <div class="idx-controls" role="region" aria-label="Filtrar páginas por área do universo Google">
      <div class="idx-pills" role="group" aria-label="Área do conteúdo">
        <button
          type="button"
          class="idx-pill"
          :class="{ active: filtro === 'tudo' }"
          :aria-pressed="filtro === 'tudo'"
          @click="filtro = 'tudo'"
        >
          <span v-if="filtro === 'tudo'" class="idx-check" aria-hidden="true">✓</span>
          Tudo ({{ indice.counts.totalPaginas }})
        </button>
        <button
          type="button"
          class="idx-pill"
          :class="{ active: filtro === 'pesquisa' }"
          :aria-pressed="filtro === 'pesquisa'"
          @click="filtro = 'pesquisa'"
        >
          <span v-if="filtro === 'pesquisa'" class="idx-check" aria-hidden="true">✓</span>
          Gemini e NotebookLM ({{ indice.counts.pesquisa }})
        </button>
        <button
          type="button"
          class="idx-pill"
          :class="{ active: filtro === 'criacao' }"
          :aria-pressed="filtro === 'criacao'"
          @click="filtro = 'criacao'"
        >
          <span v-if="filtro === 'criacao'" class="idx-check" aria-hidden="true">✓</span>
          Flow, Imagem e Voz ({{ indice.counts.criacao }})
        </button>
        <button
          type="button"
          class="idx-pill"
          :class="{ active: filtro === 'planos_youtube' }"
          :aria-pressed="filtro === 'planos_youtube'"
          @click="filtro = 'planos_youtube'"
        >
          <span v-if="filtro === 'planos_youtube'" class="idx-check" aria-hidden="true">✓</span>
          Planos, Vids e YouTube ({{ indice.counts.planos_youtube }})
        </button>
        <button
          type="button"
          class="idx-pill"
          :class="{ active: filtro === 'construtores' }"
          :aria-pressed="filtro === 'construtores'"
          @click="filtro = 'construtores'"
        >
          <span v-if="filtro === 'construtores'" class="idx-check" aria-hidden="true">✓</span>
          AI Studio, Labs e Agentes ({{ indice.counts.construtores }})
        </button>
      </div>

      <div class="idx-actions">
        <span class="idx-count" aria-live="polite">
          {{ totalExibido }} {{ totalExibido === 1 ? 'página exibida' : 'páginas exibidas' }}
        </span>
        <span aria-hidden="true">·</span>
        <button type="button" class="idx-text-btn" @click="expandAll = true">Expandir tudo</button>
        <span aria-hidden="true">·</span>
        <button type="button" class="idx-text-btn" @click="expandAll = false">Recolher tudo</button>
      </div>
    </div>

    <div v-if="visibleSections.length === 0" class="idx-empty">
      <p>Nenhum título desta lista corresponde a <strong>“{{ busca }}”</strong>.</p>
      <button type="button" class="idx-site-search-btn" @click="abrirBuscaSite">
        Procurar “{{ busca }}” dentro de todos os textos do site →
      </button>
    </div>

    <section v-else class="idx-group">
      <details
        v-for="sec in visibleSections"
        :key="`${sec.folder}-${expandAll}-${termosBusca.length > 0}`"
        class="idx-card"
        :open="expandAll || termosBusca.length > 0"
      >
        <summary class="idx-summary">
          <span class="idx-sec-title">{{ sec.title }}</span>
          <span class="idx-sec-meta">{{ sec.items.length + 1 }} {{ sec.items.length === 0 ? 'página' : 'páginas' }}</span>
        </summary>
        <ul class="idx-list">
          <li>
            <a :href="withBase(sec.link)" class="idx-hub-link">Visão geral: {{ sec.title }}</a>
            <span class="idx-tag">{{ areaLabels[sec.area] }}</span>
          </li>
          <li v-for="item in sec.items" :key="item.link">
            <a :href="withBase(item.link)">{{ item.title }}</a>
            <span v-if="item.isPlaybook" class="idx-tag is-playbook">Playbook</span>
          </li>
        </ul>
      </details>
    </section>
  </div>
</template>

<style scoped>
.idx-root {
  margin-top: 1.25rem;
}

.idx-search-card {
  padding: 0.95rem 1.05rem;
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  border: 1.5px solid var(--vp-c-border);
  margin-bottom: 1rem;
}

.idx-search-label {
  display: block;
  font-size: 0.86rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
  margin-bottom: 0.45rem;
}

.idx-search-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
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
  outline: none;
}

.idx-site-search-btn {
  min-height: 44px;
  padding: 0.5rem 0.95rem;
  border-radius: 8px;
  border: 1.5px solid var(--ipc-solid-border);
  background: var(--ipc-solid-bg);
  color: var(--ipc-solid-text);
  font-size: 0.86rem;
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 0.15s ease;
}

.idx-site-search-btn:hover {
  background: var(--ipc-solid-bg-hover);
}

.idx-search-scope {
  margin: 0.5rem 0 0 !important;
  font-size: 0.8rem;
  line-height: 1.45;
  color: var(--vp-c-text-2);
}

.idx-controls {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-bottom: 1.25rem;
}

.idx-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.idx-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  min-height: 42px;
  padding: 0.4rem 0.9rem;
  border-radius: 999px;
  border: 1.5px solid var(--vp-c-border);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 0.86rem;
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
}

.idx-check {
  font-weight: 800;
}

.idx-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.84rem;
  color: var(--vp-c-text-2);
}

.idx-count {
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.idx-text-btn {
  background: none;
  border: 0;
  padding: 0.2rem 0.25rem;
  min-height: 36px;
  color: var(--vp-c-brand-1);
  font-weight: 600;
  cursor: pointer;
  text-decoration: underline;
}

.idx-empty {
  padding: 1.1rem;
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  margin-bottom: 1.5rem;
}

.idx-empty p {
  margin: 0 0 0.75rem !important;
  font-size: 0.92rem;
}

.idx-group {
  margin-bottom: 1.5rem;
}

.idx-card {
  border: 1px solid var(--vp-c-border);
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
  margin-bottom: 0.65rem;
  overflow: hidden;
}

.idx-summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.78rem 1rem;
  cursor: pointer;
  font-weight: 700;
  color: var(--vp-c-text-1);
  list-style: none;
}

.idx-summary::-webkit-details-marker {
  display: none;
}

.idx-summary::before {
  content: '▸';
  color: var(--vp-c-text-2);
  margin-right: 0.35rem;
  flex-shrink: 0;
}

.idx-card[open] > .idx-summary::before {
  content: '▾';
}

.idx-sec-title {
  flex: 1;
  line-height: 1.35;
}

.idx-sec-meta {
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--vp-c-text-2);
  white-space: nowrap;
}

.idx-list {
  margin: 0 !important;
  padding: 0.45rem 1rem 0.85rem 1.8rem !important;
  border-top: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
}

.idx-list li {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem;
  margin: 0.4rem 0;
  line-height: 1.45;
}

.idx-hub-link {
  font-weight: 700;
}

.idx-tag {
  font-size: 0.72rem;
  font-weight: 700;
  padding: 0.1rem 0.48rem;
  border-radius: 999px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  color: var(--vp-c-text-2);
}

.idx-tag.is-playbook {
  background: var(--vp-c-brand-soft);
  border-color: transparent;
  color: var(--vp-c-brand-1);
}

@media (max-width: 600px) {
  .idx-site-search-btn {
    width: 100%;
  }
}
</style>
