<script setup lang="ts">
import { ref } from 'vue'
import { withBase } from 'vitepress'

export interface OpcaoDecisao {
  id: string
  badge: string
  badgeTipo?: 'nuvem' | 'pago' | 'local' | 'misto'
  titulo: string
  resumoCurto?: string
  recomendacao: string
  passos?: string[]
  proximoPassoLabel?: string
  proximoPassoHref?: string
}

const props = withDefaults(
  defineProps<{
    pergunta: string
    subtitulo?: string
    opcoes: OpcaoDecisao[]
    rotuloDiagrama?: string
  }>(),
  {
    subtitulo: '',
    rotuloDiagrama: 'Ver desenho completo do fluxograma (visão complementar)'
  }
)

const selecionadas = ref<Record<string, boolean>>({
  [props.opcoes[0]?.id || '']: true
})
const mostrarDiagrama = ref(false)

const isOpen = (id: string) => Boolean(selecionadas.value[id])

const toggleOpcao = (id: string) => {
  selecionadas.value[id] = !selecionadas.value[id]
}

const abrirTodas = () => {
  const allOpen = props.opcoes.every((o) => selecionadas.value[o.id])
  for (const o of props.opcoes) {
    selecionadas.value[o.id] = !allOpen
  }
}

const todasAbertas = () => props.opcoes.every((o) => selecionadas.value[o.id])

const resolveHref = (href?: string) => {
  if (!href) return ''
  if (href.startsWith('http://') || href.startsWith('https://') || href.startsWith('#')) return href
  return withBase(href)
}
</script>

<template>
  <section class="ad-box" :aria-label="props.pergunta">
    <div class="ad-head">
      <div>
        <strong class="ad-question">{{ props.pergunta }}</strong>
        <p v-if="props.subtitulo" class="ad-sub">{{ props.subtitulo }}</p>
      </div>
      <button type="button" class="ad-all-btn" @click="abrirTodas">
        {{ todasAbertas() ? 'Recolher opções' : 'Comparar todas abertas' }}
      </button>
    </div>

    <div class="ad-options" role="list">
      <div
        v-for="(op, idx) in props.opcoes"
        :key="op.id"
        class="ad-option"
        :class="{ open: isOpen(op.id) }"
        role="listitem"
      >
        <button
          type="button"
          class="ad-trigger"
          :aria-expanded="isOpen(op.id)"
          :aria-controls="`ad-panel-${op.id}`"
          @click="toggleOpcao(op.id)"
        >
          <span class="ad-num" :class="{ active: isOpen(op.id) }" aria-hidden="true">
            {{ isOpen(op.id) ? '✓' : idx + 1 }}
          </span>
          <span class="ad-trigger-main">
            <span class="ad-trigger-top">
              <span class="ad-badge" :class="`tp-${op.badgeTipo || 'nuvem'}`">{{ op.badge }}</span>
            </span>
            <strong class="ad-opt-title">{{ op.titulo }}</strong>
            <span v-if="op.resumoCurto" class="ad-opt-short">{{ op.resumoCurto }}</span>
          </span>
          <span class="ad-chev" :class="{ open: isOpen(op.id) }" aria-hidden="true">▾</span>
        </button>

        <div
          v-show="isOpen(op.id)"
          :id="`ad-panel-${op.id}`"
          class="ad-panel"
        >
          <p class="ad-rec"><strong>Recomendação:</strong> {{ op.recomendacao }}</p>
          <ul v-if="op.passos && op.passos.length > 0" class="ad-steps">
            <li v-for="passo in op.passos" :key="passo">{{ passo }}</li>
          </ul>
          <a
            v-if="op.proximoPassoHref && op.proximoPassoLabel"
            :href="resolveHref(op.proximoPassoHref)"
            class="ad-next-btn"
          >
            {{ op.proximoPassoLabel }} →
          </a>
        </div>
      </div>
    </div>

    <div v-if="$slots.default" class="ad-diagram-wrap">
      <button
        type="button"
        class="ad-diagram-toggle"
        :aria-expanded="mostrarDiagrama"
        @click="mostrarDiagrama = !mostrarDiagrama"
      >
        <span>{{ mostrarDiagrama ? 'Ocultar desenho completo do fluxograma' : props.rotuloDiagrama }}</span>
        <span class="ad-chev" :class="{ open: mostrarDiagrama }" aria-hidden="true">▾</span>
      </button>

      <!-- Mantém largura ativa para o Mermaid renderizar o SVG com dimensões reais antes de abrir -->
      <div
        class="ad-diagram-slot"
        :class="{ collapsed: !mostrarDiagrama }"
        :aria-hidden="!mostrarDiagrama"
        :inert="!mostrarDiagrama ? true : undefined"
      >
        <slot />
      </div>
    </div>
  </section>
</template>

<style scoped>
.ad-box {
  margin: 1.25rem 0 1.6rem;
  padding: 1.05rem;
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  border: 1.5px solid var(--vp-c-border);
}

.ad-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.65rem;
  margin-bottom: 0.85rem;
}

.ad-question {
  display: block;
  font-size: 1.04rem;
  font-weight: 800;
  line-height: 1.32;
  color: var(--vp-c-text-1);
}

.ad-sub {
  margin: 0.2rem 0 0 !important;
  font-size: 0.86rem;
  line-height: 1.45;
  color: var(--vp-c-text-2);
}

.ad-all-btn {
  min-height: 36px;
  padding: 0.3rem 0.7rem;
  border-radius: 8px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  color: var(--vp-c-brand-1);
  font-size: 0.82rem;
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;
}

.ad-all-btn:hover {
  border-color: var(--vp-c-brand-1);
}

.ad-options {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.ad-option {
  border-radius: 10px;
  background: var(--vp-c-bg);
  border: 1.5px solid var(--vp-c-border);
  overflow: hidden;
  transition: border-color 0.16s ease;
}

.ad-option.open {
  border-color: var(--vp-c-brand-1);
}

.ad-trigger {
  width: 100%;
  min-height: 52px;
  display: flex;
  align-items: flex-start;
  gap: 0.7rem;
  padding: 0.85rem 0.95rem;
  background: transparent;
  border: 0;
  text-align: left;
  cursor: pointer;
  color: var(--vp-c-text-1);
}

.ad-trigger:hover {
  background: var(--vp-c-bg-elv);
}

.ad-num {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1.75rem;
  height: 1.75rem;
  margin-top: 0.1rem;
  border-radius: 999px;
  border: 1.5px solid var(--vp-c-border);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 0.85rem;
  font-weight: 800;
}

.ad-num.active {
  background: var(--ipc-solid-bg);
  border-color: var(--ipc-solid-border);
  color: var(--ipc-solid-text);
}

.ad-trigger-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 0.22rem;
}

.ad-trigger-top {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
}

.ad-badge {
  display: inline-flex;
  align-items: center;
  padding: 0.12rem 0.5rem;
  border-radius: 999px;
  font-size: 0.73rem;
  font-weight: 700;
}

.ad-badge.tp-nuvem {
  background: rgba(16, 185, 129, 0.15);
  color: #065f46;
}

.dark .ad-badge.tp-nuvem {
  color: #34d399;
}

.ad-badge.tp-pago {
  background: rgba(245, 158, 11, 0.16);
  color: #92400e;
}

.dark .ad-badge.tp-pago {
  color: #fbbf24;
}

.ad-badge.tp-misto {
  background: rgba(245, 158, 11, 0.16);
  color: #92400e;
}

.dark .ad-badge.tp-misto {
  color: #fbbf24;
}

.ad-badge.tp-local {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.ad-opt-title {
  font-size: 0.98rem;
  font-weight: 700;
  line-height: 1.35;
  color: var(--vp-c-text-1);
}

.ad-opt-short {
  font-size: 0.85rem;
  line-height: 1.42;
  color: var(--vp-c-text-2);
}

.ad-chev {
  flex-shrink: 0;
  font-size: 0.95rem;
  color: var(--vp-c-text-2);
  margin-top: 0.25rem;
  transition: transform 0.16s ease;
}

.ad-chev.open {
  transform: rotate(180deg);
}

.ad-panel {
  padding: 0.85rem 1rem 1rem;
  border-top: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
}

.ad-rec {
  margin: 0 0 0.55rem !important;
  font-size: 0.94rem;
  line-height: 1.52;
  color: var(--vp-c-text-1);
}

.ad-steps {
  margin: 0 0 0.85rem !important;
  padding-left: 1.2rem !important;
  font-size: 0.9rem;
  line-height: 1.5;
  color: var(--vp-c-text-1);
}

.ad-steps li {
  margin: 0.28rem 0;
}

.ad-next-btn {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0.45rem 0.95rem;
  border-radius: 8px;
  background: var(--ipc-solid-bg);
  color: var(--ipc-solid-text) !important;
  font-size: 0.88rem;
  font-weight: 700;
  text-decoration: none !important;
}

.ad-next-btn:hover {
  background: var(--ipc-solid-bg-hover);
}

.ad-diagram-wrap {
  margin-top: 0.9rem;
  padding-top: 0.8rem;
  border-top: 1px solid var(--vp-c-divider);
}

.ad-diagram-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  min-height: 44px;
  padding: 0.45rem 0.85rem;
  border-radius: 8px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  color: var(--vp-c-brand-1);
  font-size: 0.86rem;
  font-weight: 700;
  cursor: pointer;
}

.ad-diagram-toggle:hover {
  border-color: var(--vp-c-brand-1);
}

.ad-diagram-slot {
  margin-top: 0.65rem;
}

.ad-diagram-slot.collapsed {
  height: 0;
  margin-top: 0;
  overflow: hidden;
  visibility: hidden;
  pointer-events: none;
}

@media (max-width: 640px) {
  .ad-box {
    padding: 0.85rem;
  }

  .ad-trigger {
    padding: 0.78rem 0.8rem;
  }

  .ad-panel {
    padding: 0.8rem 0.85rem 0.9rem;
  }

  .ad-next-btn,
  .ad-diagram-toggle {
    width: 100%;
    justify-content: center;
  }
}
</style>
