<script setup lang="ts">
import { computed, ref } from 'vue'
import { data as catalog } from '../../data/videosCatalog.data'
import { data as videos } from '../../data/videos.data'
import RecomendacaoVideo from './RecomendacaoVideo.vue'

type LangFilter = 'todos' | 'pt' | 'en'

const selectedEtapa = ref<string>(catalog.etapas[0]?.id || 'planejar-escrever')
const selectedObjetivo = ref<string>(
  catalog.objetivos.find((o) => o.etapa === selectedEtapa.value)?.id || catalog.objetivos[0]?.id || 'todos'
)
const langFilter = ref<LangFilter>('todos')
const searchQuery = ref<string>('')

const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()

const matchesLang = (videoId: string) => {
  if (langFilter.value === 'todos') return true
  const v = videos[videoId]
  if (!v) return false
  const isPt = v.idiomaBadge.includes('PT')
  return langFilter.value === 'pt' ? isPt : !isPt
}

const isSearching = computed(() => normalize(searchQuery.value).length > 0)

const selectEtapa = (etapaId: string) => {
  selectedEtapa.value = etapaId
  if (etapaId === 'todos') {
    selectedObjetivo.value = 'todos'
    return
  }
  const firstInEtapa = catalog.objetivos.find((o) => o.etapa === etapaId)
  selectedObjetivo.value = firstInEtapa?.id || 'todos'
}

const etapaCounts = computed(() => {
  const map: Record<string, number> = {}
  for (const e of catalog.etapas) {
    map[e.id] = catalog.objetivos
      .filter((o) => o.etapa === e.id)
      .reduce((acc, o) => acc + o.videoIds.filter(matchesLang).length, 0)
  }
  return map
})

const totalLangVideos = computed(() =>
  catalog.objetivos.reduce((acc, o) => acc + o.videoIds.filter(matchesLang).length, 0)
)

const activeEtapaInfo = computed(() =>
  catalog.etapas.find((e) => e.id === selectedEtapa.value) || null
)

// Objetivos exibidos na etapa selecionada (com contagem filtrada por idioma)
const objetivosDaEtapa = computed(() => {
  const base =
    selectedEtapa.value === 'todos'
      ? catalog.objetivos
      : catalog.objetivos.filter((o) => o.etapa === selectedEtapa.value)

  return base.map((o) => ({
    ...o,
    filteredIds: o.videoIds.filter(matchesLang)
  }))
})

// Grupos de vídeos exibidos abaixo (por busca livre em TODOS os objetivos ou pelo objetivo selecionado)
const visibleGroups = computed(() => {
  const q = normalize(searchQuery.value)
  if (q) {
    return catalog.objetivos
      .map((o) => {
        const metaMatch = normalize(`${o.objetivo} ${o.ferramenta} ${o.titulo}`).includes(q)
        const matchingIds = o.videoIds.filter((vid) => {
          if (!matchesLang(vid)) return false
          if (metaMatch) return true
          const v = videos[vid]
          if (!v) return false
          return normalize(`${v.titulo} ${v.canal}`).includes(q)
        })
        return { ...o, filteredIds: matchingIds }
      })
      .filter((o) => o.filteredIds.length > 0)
  }

  if (selectedObjetivo.value === 'todos') {
    return objetivosDaEtapa.value.filter((o) => o.filteredIds.length > 0)
  }

  const picked = catalog.objetivos.find((o) => o.id === selectedObjetivo.value)
  if (!picked) return []
  return [{ ...picked, filteredIds: picked.videoIds.filter(matchesLang) }]
})

const totalVisible = computed(() =>
  visibleGroups.value.reduce((acc, g) => acc + g.filteredIds.length, 0)
)
</script>

<template>
  <div class="cv-root">
    <!-- Resumo sincronizado com a página inicial (mesma fonte única) -->
    <div class="cv-summary-bar" role="region" aria-label="Resumo dos vídeos disponíveis">
      <span><strong>{{ catalog.resumo.disponiveisConsulta }}</strong> vídeos disponíveis para consulta</span>
      <span aria-hidden="true">·</span>
      <span><strong>{{ catalog.resumo.auditoriaDetalhada }}</strong> com auditoria detalhada</span>
      <span aria-hidden="true">·</span>
      <span><strong>{{ catalog.resumo.referenciasAprovadas }}</strong> referências aprovadas</span>
      <span aria-hidden="true">·</span>
      <span><strong>{{ catalog.resumo.emRevisao }}</strong> em revisão</span>
    </div>

    <!-- Busca rápida + filtro de idioma -->
    <div class="cv-toolbar" role="region" aria-label="Buscar por objetivo ou ferramenta e filtrar idioma">
      <div class="cv-search-wrap">
        <label for="cv-search-input" class="cv-label">Buscar objetivo ou ferramenta</label>
        <div class="cv-search-box">
          <input
            id="cv-search-input"
            v-model="searchQuery"
            type="search"
            class="cv-search-input"
            placeholder="Ex.: Google Flow, narração, NotebookLM, Whisk, Nano Banana"
            autocomplete="off"
          />
          <button
            v-if="searchQuery"
            type="button"
            class="cv-clear-btn"
            aria-label="Limpar busca"
            @click="searchQuery = ''"
          >
            Limpar
          </button>
        </div>
      </div>

      <div class="cv-lang-wrap">
        <span class="cv-label">Idioma</span>
        <div class="cv-lang-group" role="group" aria-label="Filtrar por idioma do vídeo">
          <button
            type="button"
            class="cv-pill"
            :class="{ active: langFilter === 'todos' }"
            :aria-pressed="langFilter === 'todos'"
            @click="langFilter = 'todos'"
          >
            <span v-if="langFilter === 'todos'" aria-hidden="true">✓ </span>Todos
          </button>
          <button
            type="button"
            class="cv-pill"
            :class="{ active: langFilter === 'pt' }"
            :aria-pressed="langFilter === 'pt'"
            @click="langFilter = 'pt'"
          >
            <span v-if="langFilter === 'pt'" aria-hidden="true">✓ </span>🇧🇷 Português
          </button>
          <button
            type="button"
            class="cv-pill"
            :class="{ active: langFilter === 'en' }"
            :aria-pressed="langFilter === 'en'"
            @click="langFilter = 'en'"
          >
            <span v-if="langFilter === 'en'" aria-hidden="true">✓ </span>🇺🇸 Inglês
          </button>
        </div>
      </div>
    </div>

    <!-- Navegação em 2 níveis claros: 1. Etapa -> 2. Objetivo -> Ferramenta -->
    <template v-if="!isSearching">
      <div class="cv-stages-wrap" role="region" aria-label="Escolher etapa da criação">
        <span class="cv-step-kicker">1. Escolha a etapa</span>
        <div class="cv-stages" role="tablist" aria-label="Etapas do processo de criação">
          <button
            v-for="etapa in catalog.etapas"
            :key="etapa.id"
            type="button"
            role="tab"
            class="cv-stage-btn"
            :class="{ active: selectedEtapa === etapa.id }"
            :aria-selected="selectedEtapa === etapa.id"
            @click="selectEtapa(etapa.id)"
          >
            <span v-if="selectedEtapa === etapa.id" aria-hidden="true">✓ </span>{{ etapa.titulo }}
            <span class="cv-stage-count">({{ etapaCounts[etapa.id] ?? 0 }})</span>
          </button>
          <button
            type="button"
            role="tab"
            class="cv-stage-btn"
            :class="{ active: selectedEtapa === 'todos' }"
            :aria-selected="selectedEtapa === 'todos'"
            @click="selectEtapa('todos')"
          >
            <span v-if="selectedEtapa === 'todos'" aria-hidden="true">✓ </span>Ver todos
            <span class="cv-stage-count">({{ totalLangVideos }})</span>
          </button>
        </div>
        <p v-if="activeEtapaInfo" class="cv-stage-desc">{{ activeEtapaInfo.descricao }}</p>
      </div>

      <div v-if="selectedEtapa !== 'todos'" class="cv-objectives-wrap" role="region" aria-label="Escolher objetivo na etapa">
        <span class="cv-step-kicker">2. Escolha o objetivo (e veja a ferramenta correspondente)</span>
        <div class="cv-objectives-grid">
          <button
            v-for="obj in objetivosDaEtapa"
            :key="obj.id"
            type="button"
            class="cv-obj-card"
            :class="{ active: selectedObjetivo === obj.id }"
            :aria-pressed="selectedObjetivo === obj.id"
            @click="selectedObjetivo = obj.id"
          >
            <span class="cv-obj-head">
              <strong class="cv-obj-title">
                <span v-if="selectedObjetivo === obj.id" class="cv-obj-check" aria-hidden="true">✓ </span>{{ obj.objetivo }}
              </strong>
              <span class="cv-obj-badge">
                {{ obj.filteredIds.length }} {{ obj.filteredIds.length === 1 ? 'vídeo' : 'vídeos' }}
              </span>
            </span>
            <span class="cv-obj-tool">→ {{ obj.ferramenta }}</span>
          </button>
        </div>
      </div>
    </template>

    <p class="cv-result-count" role="status" aria-live="polite">
      <template v-if="isSearching">
        Encontrados <strong>{{ totalVisible }}</strong> {{ totalVisible === 1 ? 'vídeo' : 'vídeos' }} para
        <strong>“{{ searchQuery.trim() }}”</strong>.
      </template>
      <template v-else>
        Exibindo <strong>{{ totalVisible }}</strong> {{ totalVisible === 1 ? 'vídeo' : 'vídeos' }}.
      </template>
      <span class="cv-en-tip">Em vídeos 🇺🇸 EN, ative <strong>Configurações (⚙️) → Legendas → Traduzir para Português</strong> no YouTube.</span>
    </p>

    <p v-if="visibleGroups.length === 0" class="cv-empty">
      Nenhum vídeo encontrado com esse filtro. Limpe a busca ou troque o idioma para <strong>Todos</strong>.
    </p>

    <!-- Lista de vídeos do objetivo escolhido (ou resultados da busca) -->
    <div v-for="g in visibleGroups" :key="g.id" class="cv-group">
      <div class="cv-group-header">
        <h2 class="cv-group-title">{{ g.objetivo }}</h2>
        <span class="cv-group-tool">→ {{ g.ferramenta }} · {{ g.filteredIds.length }} {{ g.filteredIds.length === 1 ? 'vídeo' : 'vídeos' }}</span>
      </div>
      <p v-if="g.filteredIds.length === 0" class="cv-empty">
        Nenhum vídeo neste idioma para este objetivo. Troque o filtro de idioma para <strong>Todos</strong> para ver as referências disponíveis.
      </p>
      <RecomendacaoVideo
        v-for="vid in g.filteredIds"
        :key="vid"
        :id="vid"
        :mostrar-detalhes="true"
      />
    </div>
  </div>
</template>

<style scoped>
.cv-root {
  margin-top: 0.75rem;
}

.cv-summary-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 0.5rem;
  padding: 0.65rem 0.85rem;
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  font-size: 0.84rem;
  line-height: 1.42;
  color: var(--vp-c-text-2);
  margin-bottom: 0.85rem;
}

.cv-summary-bar strong {
  color: var(--vp-c-text-1);
}

.cv-toolbar {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 0.8rem;
  align-items: end;
  padding: 0.75rem 0.9rem;
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  margin-bottom: 0.85rem;
}

.cv-label {
  display: block;
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--vp-c-text-2);
  margin-bottom: 0.32rem;
}

.cv-search-box {
  display: flex;
  gap: 0.4rem;
}

.cv-search-input {
  flex: 1 1 auto;
  min-width: 0;
  min-height: 42px;
  padding: 0.42rem 0.75rem;
  border-radius: 8px;
  border: 1.5px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 0.88rem;
}

.cv-search-input:focus {
  border-color: var(--vp-c-brand-1);
  outline: none;
}

.cv-clear-btn {
  min-height: 42px;
  padding: 0 0.7rem;
  border-radius: 8px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
}

.cv-lang-group {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.cv-pill {
  min-height: 40px;
  padding: 0.3rem 0.72rem;
  border-radius: 999px;
  border: 1.5px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.15s ease, background-color 0.15s ease, color 0.15s ease;
}

.cv-pill:hover,
.cv-stage-btn:hover {
  border-color: var(--vp-c-brand-1);
}

.cv-pill.active,
.cv-stage-btn.active {
  background: var(--ipc-solid-bg);
  border-color: var(--ipc-solid-border);
  color: var(--ipc-solid-text);
  font-weight: 700;
}

.cv-step-kicker {
  display: block;
  font-size: 0.76rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--vp-c-text-2);
  margin-bottom: 0.45rem;
}

.cv-stages-wrap {
  margin-bottom: 0.9rem;
}

.cv-stages {
  display: flex;
  flex-wrap: wrap;
  gap: 0.42rem;
}

.cv-stage-btn {
  min-height: 40px;
  padding: 0.35rem 0.8rem;
  border-radius: 9px;
  border: 1.5px solid var(--vp-c-border);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 0.84rem;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.15s ease, background-color 0.15s ease, color 0.15s ease;
}

.cv-stage-count {
  opacity: 0.82;
  font-size: 0.78rem;
  margin-left: 0.18rem;
}

.cv-stage-desc {
  margin: 0.45rem 0 0 !important;
  font-size: 0.83rem;
  line-height: 1.45;
  color: var(--vp-c-text-2);
}

.cv-objectives-wrap {
  margin-bottom: 1rem;
}

.cv-objectives-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.55rem;
}

.cv-obj-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.28rem;
  padding: 0.72rem 0.85rem;
  border-radius: 10px;
  border: 1.5px solid var(--vp-c-border);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  text-align: left;
  cursor: pointer;
  transition: border-color 0.15s ease, background-color 0.15s ease, box-shadow 0.15s ease;
}

.cv-obj-card:hover {
  border-color: var(--vp-c-brand-1);
}

.cv-obj-card.active {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  box-shadow: inset 3px 0 0 var(--vp-c-brand-1);
}

.cv-obj-head {
  display: flex;
  width: 100%;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.5rem;
}

.cv-obj-title {
  font-size: 0.92rem;
  line-height: 1.32;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.cv-obj-check {
  color: var(--vp-c-brand-1);
}

.cv-obj-badge {
  flex: 0 0 auto;
  padding: 0.14rem 0.5rem;
  border-radius: 999px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-border);
  color: var(--vp-c-text-2);
  font-size: 0.74rem;
  font-weight: 700;
  white-space: nowrap;
}

.cv-obj-card.active .cv-obj-badge {
  background: var(--ipc-solid-bg);
  border-color: var(--ipc-solid-border);
  color: var(--ipc-solid-text);
}

.cv-obj-tool {
  font-size: 0.82rem;
  line-height: 1.35;
  color: var(--vp-c-text-2);
  font-weight: 500;
}

.cv-obj-card.active .cv-obj-tool {
  color: var(--vp-c-text-1);
}

.cv-result-count {
  margin: 0 0 0.75rem !important;
  font-size: 0.84rem;
  color: var(--vp-c-text-2);
}

.cv-en-tip {
  display: inline;
  margin-left: 0.35rem;
}

.cv-group {
  margin-bottom: 1.5rem;
}

.cv-group-header {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.35rem 0.65rem;
  padding-bottom: 0.45rem;
  margin-bottom: 0.75rem;
  border-bottom: 1px solid var(--vp-c-divider);
}

.cv-group-title {
  margin: 0 !important;
  padding: 0 !important;
  border: 0 !important;
  font-size: 1.12rem !important;
  font-weight: 700;
  line-height: 1.3;
}

.cv-group-tool {
  font-size: 0.86rem;
  font-weight: 600;
  color: var(--vp-c-brand-1);
}

.cv-empty {
  padding: 0.8rem 0.95rem;
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
  font-size: 0.88rem;
  color: var(--vp-c-text-2);
}

@media (max-width: 720px) {
  .cv-root {
    margin-top: 0.5rem;
  }

  .cv-summary-bar {
    padding: 0.5rem 0.7rem;
    font-size: 0.79rem;
    line-height: 1.36;
    margin-bottom: 0.6rem;
  }

  .cv-toolbar {
    grid-template-columns: 1fr;
    gap: 0.55rem;
    padding: 0.68rem 0.75rem;
    margin-bottom: 0.7rem;
  }

  .cv-search-input,
  .cv-clear-btn {
    min-height: 40px;
    font-size: 0.85rem;
  }

  .cv-pill {
    min-height: 36px;
    padding: 0.24rem 0.64rem;
    font-size: 0.8rem;
  }

  .cv-stages {
    gap: 0.35rem;
  }

  .cv-stage-btn {
    min-height: 36px;
    padding: 0.28rem 0.64rem;
    font-size: 0.8rem;
  }

  .cv-stage-desc {
    display: none;
  }

  .cv-objectives-grid {
    grid-template-columns: 1fr;
    gap: 0.45rem;
  }

  .cv-obj-card {
    padding: 0.62rem 0.75rem;
  }

  .cv-obj-title {
    font-size: 0.88rem;
  }

  .cv-en-tip {
    display: block;
    margin-left: 0;
    margin-top: 0.15rem;
  }
}
</style>
