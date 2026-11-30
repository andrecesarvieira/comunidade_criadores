<script setup lang="ts">
import { computed, ref } from 'vue'
import { data as catalog } from '../../data/videosCatalog.data'
import { data as videos } from '../../data/videos.data'
import RecomendacaoVideo from './RecomendacaoVideo.vue'

type LangFilter = 'todos' | 'pt' | 'en'

const selectedTopic = ref<string>(catalog.topicos[0]?.id || 'todos')
const langFilter = ref<LangFilter>('todos')

const matchesLang = (videoId: string) => {
  if (langFilter.value === 'todos') return true
  const v = videos[videoId]
  if (!v) return false
  const isPt = v.idiomaBadge.includes('PT')
  return langFilter.value === 'pt' ? isPt : !isPt
}

const visibleGroups = computed(() => {
  const base =
    selectedTopic.value === 'todos'
      ? catalog.topicos
      : catalog.topicos.filter((t) => t.id === selectedTopic.value)

  return base
    .map((t) => ({
      ...t,
      filteredIds: t.videoIds.filter(matchesLang)
    }))
    .filter((t) => t.filteredIds.length > 0 || selectedTopic.value !== 'todos')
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

    <!-- Controles de escolha de tema e idioma logo na abertura -->
    <div class="cv-controls" role="region" aria-label="Filtrar vídeos por tema e idioma">
      <div class="cv-select-wrap">
        <label for="cv-topic-select" class="cv-label">Escolha o tema ou ferramenta</label>
        <select id="cv-topic-select" v-model="selectedTopic" class="cv-select">
          <option value="todos">
            Todos os temas ({{ catalog.resumo.disponiveisConsulta }} vídeos)
          </option>
          <option v-for="t in catalog.topicos" :key="t.id" :value="t.id">
            {{ t.tituloCurto }} ({{ t.videoIds.length }})
          </option>
        </select>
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

    <!-- Atalhos de temas em chips para troca em 1 clique -->
    <div class="cv-topic-pills" role="group" aria-label="Atalhos rápidos de temas">
      <button
        type="button"
        class="cv-topic-btn"
        :class="{ active: selectedTopic === 'todos' }"
        :aria-pressed="selectedTopic === 'todos'"
        @click="selectedTopic = 'todos'"
      >
        <span v-if="selectedTopic === 'todos'" aria-hidden="true">✓ </span>Todos ({{ catalog.resumo.disponiveisConsulta }})
      </button>
      <button
        v-for="t in catalog.topicos"
        :key="`pill-${t.id}`"
        type="button"
        class="cv-topic-btn"
        :class="{ active: selectedTopic === t.id }"
        :aria-pressed="selectedTopic === t.id"
        @click="selectedTopic = t.id"
      >
        <span v-if="selectedTopic === t.id" aria-hidden="true">✓ </span>{{ t.tituloCurto }} ({{ t.videoIds.length }})
      </button>
    </div>

    <p class="cv-result-count" role="status" aria-live="polite">
      Exibindo <strong>{{ totalVisible }}</strong> {{ totalVisible === 1 ? 'vídeo' : 'vídeos' }}.
      <span class="cv-en-tip">Em vídeos 🇺🇸 EN, ative <strong>Configurações (⚙️) → Legendas → Traduzir para Português</strong> no YouTube.</span>
    </p>

    <!-- Lista de vídeos do tema escolhido -->
    <div v-for="g in visibleGroups" :key="g.id" class="cv-group">
      <h2 class="cv-group-title">{{ g.titulo }} ({{ g.filteredIds.length }})</h2>
      <p v-if="g.filteredIds.length === 0" class="cv-empty">
        Nenhum vídeo neste idioma para este tema. Troque o filtro para <strong>Todos</strong> para ver as referências disponíveis.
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
  margin-top: 0.9rem;
}

.cv-summary-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem 0.55rem;
  padding: 0.7rem 0.9rem;
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  font-size: 0.85rem;
  line-height: 1.45;
  color: var(--vp-c-text-2);
  margin-bottom: 0.9rem;
}

.cv-summary-bar strong {
  color: var(--vp-c-text-1);
}

.cv-controls {
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);
  gap: 0.85rem;
  padding: 0.95rem 1rem;
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  border: 1.5px solid var(--vp-c-border);
  margin-bottom: 0.85rem;
}

.cv-label {
  display: block;
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--vp-c-text-2);
  margin-bottom: 0.35rem;
}

.cv-select {
  width: 100%;
  min-height: 44px;
  padding: 0.45rem 0.75rem;
  border-radius: 8px;
  border: 1.5px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 0.9rem;
  font-weight: 600;
}

.cv-lang-group {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.cv-pill,
.cv-topic-btn {
  min-height: 40px;
  padding: 0.32rem 0.75rem;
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
.cv-topic-btn:hover {
  border-color: var(--vp-c-brand-1);
}

.cv-pill.active,
.cv-topic-btn.active {
  background: var(--ipc-solid-bg);
  border-color: var(--ipc-solid-border);
  color: var(--ipc-solid-text);
  font-weight: 700;
}

.cv-topic-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-bottom: 0.9rem;
}

.cv-result-count {
  margin: 0 0 0.85rem !important;
  font-size: 0.86rem;
  color: var(--vp-c-text-2);
}

.cv-en-tip {
  display: inline;
  margin-left: 0.35rem;
}

.cv-group {
  margin-bottom: 1.6rem;
}

.cv-group-title {
  margin: 0.2rem 0 0.75rem !important;
  padding: 0 0 0.35rem !important;
  border-top: 0 !important;
  border-bottom: 1px solid var(--vp-c-divider) !important;
  font-size: 1.12rem !important;
  font-weight: 700;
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
    margin-top: 0.55rem;
  }

  .cv-summary-bar {
    padding: 0.5rem 0.7rem;
    font-size: 0.8rem;
    line-height: 1.38;
    margin-bottom: 0.6rem;
  }

  .cv-controls {
    grid-template-columns: 1fr;
    gap: 0.55rem;
    padding: 0.68rem 0.75rem;
    margin-bottom: 0.55rem;
  }

  .cv-label {
    margin-bottom: 0.25rem;
  }

  .cv-select {
    min-height: 40px;
    font-size: 0.85rem;
  }

  .cv-pill {
    min-height: 36px;
    padding: 0.24rem 0.65rem;
    font-size: 0.8rem;
  }

  .cv-result-count {
    margin-bottom: 0.5rem !important;
    font-size: 0.81rem;
    line-height: 1.38;
  }

  .cv-group-title {
    margin: 0.1rem 0 0.5rem !important;
    font-size: 1rem !important;
  }

  /* No celular, o seletor nativo <select> acima já escolhe o tema sem ocupar metade da tela com 17 chips */
  .cv-topic-pills {
    display: none;
  }

  .cv-en-tip {
    display: block;
    margin-left: 0;
    margin-top: 0.15rem;
  }
}
</style>
