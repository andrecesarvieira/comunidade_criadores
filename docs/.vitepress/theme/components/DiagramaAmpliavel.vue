<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref, useId } from 'vue'

const props = withDefaults(
  defineProps<{
    titulo: string
    resumo?: string
  }>(),
  {
    resumo: ''
  }
)

const aberto = ref(false)
const zoomPct = ref(130)
const svgMarkup = ref('')

const previewRef = ref<HTMLElement | null>(null)
const triggerBtnRef = ref<HTMLButtonElement | null>(null)
const closeBtnRef = ref<HTMLButtonElement | null>(null)
const dialogRef = ref<HTMLElement | null>(null)

const titleId = `diagrama-modal-${useId()}`

const prepararSvgClonado = () => {
  const svg = previewRef.value?.querySelector('svg')
  if (!svg) {
    svgMarkup.value = ''
    return
  }
  const clone = svg.cloneNode(true) as SVGElement
  clone.removeAttribute('style')
  clone.setAttribute('width', '100%')
  clone.removeAttribute('height')
  clone.style.maxWidth = 'none'
  clone.style.height = 'auto'
  clone.style.display = 'block'
  svgMarkup.value = clone.outerHTML
}

const onKeydown = (e: KeyboardEvent) => {
  if (!aberto.value) return
  if (e.key === 'Escape') {
    e.preventDefault()
    fecharModal()
    return
  }
  if (e.key === 'Tab' && dialogRef.value) {
    const focusables = dialogRef.value.querySelectorAll<HTMLElement>(
      'button:not([disabled]), [href], input, [tabindex]:not([tabindex="-1"])'
    )
    if (focusables.length === 0) return
    const first = focusables[0]
    const last = focusables[focusables.length - 1]
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }
}

const abrirModal = async () => {
  prepararSvgClonado()
  zoomPct.value = 130
  aberto.value = true
  if (typeof document !== 'undefined') {
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKeydown)
  }
  await nextTick()
  closeBtnRef.value?.focus()
}

const fecharModal = async () => {
  aberto.value = false
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
    document.removeEventListener('keydown', onKeydown)
  }
  await nextTick()
  triggerBtnRef.value?.focus()
}

const ajustarZoom = (delta: number) => {
  zoomPct.value = Math.min(260, Math.max(80, zoomPct.value + delta))
}

onBeforeUnmount(() => {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
    document.removeEventListener('keydown', onKeydown)
  }
})
</script>

<template>
  <figure class="da-box">
    <div class="da-head">
      <div class="da-head-text">
        <figcaption class="da-title">{{ props.titulo }}</figcaption>
        <p v-if="props.resumo" class="da-resumo">{{ props.resumo }}</p>
      </div>
      <button
        ref="triggerBtnRef"
        type="button"
        class="da-zoom-btn"
        aria-haspopup="dialog"
        @click="abrirModal"
      >
        Ampliar diagrama
      </button>
    </div>

    <div ref="previewRef" class="da-preview">
      <slot />
    </div>

    <details v-if="$slots.texto" class="da-text-alt">
      <summary>Ler versão em texto deste diagrama</summary>
      <div class="da-text-body">
        <slot name="texto" />
      </div>
    </details>

    <Teleport to="body">
      <div
        v-if="aberto"
        class="da-backdrop"
        @click.self="fecharModal"
      >
        <div
          ref="dialogRef"
          class="da-modal"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="titleId"
        >
          <div class="da-modal-bar">
            <strong :id="titleId" class="da-modal-title">{{ props.titulo }}</strong>
            <div class="da-modal-actions">
              <button
                type="button"
                class="da-ctrl-btn"
                aria-label="Diminuir zoom"
                @click="ajustarZoom(-25)"
              >
                −
              </button>
              <span class="da-zoom-val" aria-live="polite">{{ zoomPct }}%</span>
              <button
                type="button"
                class="da-ctrl-btn"
                aria-label="Aumentar zoom"
                @click="ajustarZoom(25)"
              >
                +
              </button>
              <button
                type="button"
                class="da-ctrl-btn"
                @click="zoomPct = 100"
              >
                100%
              </button>
              <button
                ref="closeBtnRef"
                type="button"
                class="da-close-btn"
                @click="fecharModal"
              >
                Fechar
              </button>
            </div>
          </div>

          <div class="da-modal-stage" tabindex="0" aria-label="Área ampliada do diagrama">
            <div
              v-if="svgMarkup"
              class="da-modal-canvas"
              :style="{ width: `${zoomPct}%` }"
              v-html="svgMarkup"
            />
            <p v-else class="da-fallback">
              Não foi possível copiar o desenho ampliado. Consulte a versão em texto logo abaixo do diagrama.
            </p>
          </div>
        </div>
      </div>
    </Teleport>
  </figure>
</template>

<style scoped>
.da-box {
  margin: 1.25rem 0 1.5rem;
  padding: 1rem;
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
}

.da-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 0.75rem;
}

.da-head-text {
  flex: 1 1 220px;
}

.da-title {
  font-size: 0.96rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
  line-height: 1.35;
}

.da-resumo {
  margin: 0.2rem 0 0 !important;
  font-size: 0.84rem;
  line-height: 1.45;
  color: var(--vp-c-text-2);
}

.da-zoom-btn {
  min-height: 44px;
  padding: 0.42rem 0.85rem;
  border-radius: 8px;
  border: 1.5px solid var(--vp-c-brand-1);
  background: var(--vp-c-bg);
  color: var(--vp-c-brand-1);
  font-size: 0.84rem;
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.da-zoom-btn:hover {
  background: var(--ipc-solid-bg);
  border-color: var(--ipc-solid-border);
  color: var(--ipc-solid-text);
}

.da-preview {
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  padding: 0.75rem;
  border-radius: 8px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
}

.da-preview :deep(.mermaid) {
  display: flex;
  justify-content: center;
  margin: 0;
}

.da-preview :deep(svg) {
  max-width: 100%;
  height: auto !important;
}

.da-text-alt {
  margin-top: 0.75rem;
  border-radius: 8px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  padding: 0.55rem 0.85rem;
}

.da-text-alt summary {
  cursor: pointer;
  font-size: 0.86rem;
  font-weight: 600;
  color: var(--vp-c-brand-1);
}

.da-text-body {
  margin-top: 0.65rem;
  font-size: 0.88rem;
  line-height: 1.55;
  color: var(--vp-c-text-1);
}

.da-text-body :deep(ul) {
  margin: 0.35rem 0;
  padding-left: 1.2rem;
}

.da-backdrop {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: rgba(15, 23, 42, 0.75);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
}

.da-modal {
  width: min(1160px, 100%);
  max-height: 92vh;
  display: flex;
  flex-direction: column;
  border-radius: 12px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-border);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35);
  overflow: hidden;
}

.da-modal-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.6rem;
  padding: 0.75rem 1rem;
  background: var(--vp-c-bg-soft);
  border-bottom: 1px solid var(--vp-c-divider);
}

.da-modal-title {
  font-size: 0.96rem;
  color: var(--vp-c-text-1);
}

.da-modal-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem;
}

.da-ctrl-btn,
.da-close-btn {
  min-height: 40px;
  min-width: 40px;
  padding: 0.35rem 0.7rem;
  border-radius: 6px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 0.84rem;
  font-weight: 700;
  cursor: pointer;
}

.da-close-btn {
  background: var(--ipc-solid-bg);
  border-color: var(--ipc-solid-border);
  color: var(--ipc-solid-text);
}

.da-zoom-val {
  min-width: 3.1rem;
  text-align: center;
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--vp-c-text-2);
}

.da-modal-stage {
  flex: 1;
  overflow: auto;
  -webkit-overflow-scrolling: touch;
  padding: 1.25rem;
  background: var(--vp-c-bg);
}

.da-modal-canvas {
  min-width: 320px;
  margin: 0 auto;
}

.da-fallback {
  margin: 0;
  color: var(--vp-c-text-2);
}

@media (max-width: 640px) {
  .da-box {
    padding: 0.8rem;
  }

  .da-backdrop {
    padding: 0.4rem;
  }

  .da-modal-stage {
    padding: 0.75rem;
  }
}
</style>
