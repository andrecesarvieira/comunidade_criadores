<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { data as videos } from '../../data/videos.data'

const props = withDefaults(
  defineProps<{
    id: string
    mostrarDetalhes?: boolean
  }>(),
  {
    mostrarDetalhes: false
  }
)

const item = computed(() => videos[props.id] || null)

const badgeClass = computed(() => {
  if (!item.value) return 'st-rev'
  if (item.value.estado === 'CONTEUDO_AUDITADO') return 'st-ok'
  if (item.value.estado === 'TRIAGEM_AUTOMATICA_CONCLUIDA') return 'st-tri'
  if (item.value.estado === 'REPROVADO') return 'st-bad'
  return 'st-rev'
})
</script>

<template>
  <article
    v-if="item"
    class="rv-card"
    :data-video-id="item.videoId"
    :class="{ 'is-pendente': !item.elegivelTrilhaPrincipal }"
  >
    <div class="rv-meta-row">
      <span class="rv-badge" :class="badgeClass">
        {{ item.estadoIcone }} {{ item.estadoPublico }}
      </span>
      <span class="rv-pill">{{ item.tipoConteudoRotulo }}</span>
      <span class="rv-pill rv-muted">{{ item.idiomaBadge }} · ~{{ item.duracaoMin }} min</span>
      <span v-if="!item.elegivelTrilhaPrincipal" class="rv-pill rv-warn-pill">
        Fora da trilha principal
      </span>
    </div>

    <p v-if="item.ressalvaAntesLink" class="rv-caveat">
      <strong>Antes de assistir:</strong> {{ item.ressalvaAntesLink }}
    </p>

    <div class="rv-title-row">
      <a :href="item.url" target="_blank" rel="noopener" class="rv-link">
        {{ item.titulo }}
      </a>
      <span class="rv-channel">— {{ item.canal }}</span>
    </div>

    <p class="rv-summary">{{ item.linhaLeitor }}</p>

    <p v-if="item.fonteOficial" class="rv-official">
      <strong>Referência oficial vigente:</strong>{{ ' ' }}<a :href="item.fonteOficial.url" target="_blank" rel="noopener">{{ item.fonteOficial.nome }}</a><span v-if="item.fonteOficial.data_consulta_ptbr">{{ ' ' }}(consultada em {{ item.fonteOficial.data_consulta_ptbr }})</span>
    </p>

    <div v-if="!props.mostrarDetalhes" class="rv-footer-link">
      <a :href="withBase('/07-ferramentas/videos-auditados')">
        Ver os 5 critérios e o histórico no catálogo de vídeos →
      </a>
    </div>

    <details v-else class="rv-details">
      <summary>Ver detalhes da verificação e dos 5 critérios</summary>
      <dl class="rv-dl">
        <div v-if="item.tema">
          <dt>Seção</dt>
          <dd>{{ item.tema }}</dd>
        </div>
        <div v-if="item.servicoContexto">
          <dt>Contexto / serviço</dt>
          <dd>{{ item.servicoContexto }}</dd>
        </div>
        <div>
          <dt>Trilha principal</dt>
          <dd>{{ item.elegivelTrilhaPrincipal ? 'Elegível' : 'Não elegível' }} — {{ item.motivoElegibilidade }}</dd>
        </div>
        <div>
          <dt>Reprodução prática</dt>
          <dd>{{ item.reproducaoPratica ? 'Sim' : `Não${item.notaReproducaoPratica ? ` (${item.notaReproducaoPratica})` : ''}` }}</dd>
        </div>
        <div v-if="item.oQueAindaVale">
          <dt>O que ainda vale</dt>
          <dd>{{ item.oQueAindaVale }}</dd>
        </div>
        <div v-if="item.oQueMudou">
          <dt>O que mudou / atenção</dt>
          <dd>{{ item.oQueMudou }}</dd>
        </div>
        <div v-if="item.limitacaoTeste">
          <dt>Limitação do teste</dt>
          <dd>{{ item.limitacaoTeste }}</dd>
        </div>
        <div v-if="item.coberturaTranscricao">
          <dt>Cobertura analisada</dt>
          <dd>{{ item.coberturaTranscricao }}</dd>
        </div>
        <div v-if="item.criteriosNaoAvaliados.length > 0">
          <dt>Critérios sem avaliação</dt>
          <dd>{{ item.criteriosNaoAvaliados.join(', ') }}</dd>
        </div>
      </dl>
    </details>
  </article>
</template>

<style scoped>
.rv-card {
  margin: 0.9rem 0;
  padding: 0.95rem 1.05rem;
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  border-left: 3px solid var(--vp-c-brand-1);
  max-width: 100%;
  box-sizing: border-box;
}

.rv-card.is-pendente {
  border-left-color: #d97706;
}

.rv-meta-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem;
  margin-bottom: 0.55rem;
}

.rv-badge,
.rv-pill {
  display: inline-flex;
  align-items: center;
  padding: 0.16rem 0.55rem;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 700;
  line-height: 1.3;
}

.rv-badge.st-ok {
  background: rgba(16, 185, 129, 0.15);
  color: #047857;
}

.dark .rv-badge.st-ok {
  color: #34d399;
}

.rv-badge.st-tri {
  background: rgba(59, 130, 246, 0.14);
  color: #1d4ed8;
}

.dark .rv-badge.st-tri {
  color: #93c5fd;
}

.rv-badge.st-rev {
  background: rgba(245, 158, 11, 0.16);
  color: #b45309;
}

.dark .rv-badge.st-rev {
  color: #fbbf24;
}

.rv-badge.st-bad {
  background: rgba(239, 68, 68, 0.15);
  color: #b91c1c;
}

.dark .rv-badge.st-bad {
  color: #f87171;
}

.rv-pill {
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-1);
  font-weight: 600;
}

.rv-pill.rv-muted {
  color: var(--vp-c-text-2);
}

.rv-pill.rv-warn-pill {
  background: rgba(245, 158, 11, 0.14);
  border-color: rgba(217, 119, 6, 0.35);
  color: #b45309;
}

.dark .rv-pill.rv-warn-pill {
  color: #fbbf24;
}

.rv-caveat {
  margin: 0 0 0.5rem !important;
  padding: 0.45rem 0.7rem;
  border-radius: 6px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  font-size: 0.84rem;
  line-height: 1.45;
  color: var(--vp-c-text-1);
}

.rv-title-row {
  margin-bottom: 0.4rem;
  line-height: 1.4;
}

.rv-link {
  font-size: 0.98rem;
  font-weight: 700;
  color: var(--vp-c-brand-1);
  text-decoration: underline;
  text-underline-offset: 2px;
  overflow-wrap: anywhere;
}

.rv-channel {
  margin-left: 0.35rem;
  font-size: 0.88rem;
  color: var(--vp-c-text-2);
}

.rv-summary {
  margin: 0 0 0.5rem !important;
  font-size: 0.89rem;
  line-height: 1.5;
  color: var(--vp-c-text-1);
}

.rv-official {
  margin: 0 0 0.45rem !important;
  font-size: 0.84rem;
  line-height: 1.45;
  color: var(--vp-c-text-2);
}

.rv-footer-link {
  margin-top: 0.35rem;
  font-size: 0.81rem;
}

.rv-details {
  margin-top: 0.55rem;
  padding-top: 0.5rem;
  border-top: 1px solid var(--vp-c-divider);
}

.rv-details summary {
  cursor: pointer;
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--vp-c-brand-1);
}

.rv-dl {
  margin: 0.55rem 0 0;
  display: grid;
  gap: 0.35rem;
  font-size: 0.82rem;
  line-height: 1.45;
}

.rv-dl > div {
  display: grid;
  grid-template-columns: 150px 1fr;
  gap: 0.45rem;
}

.rv-dl dt {
  margin: 0;
  font-weight: 700;
  color: var(--vp-c-text-2);
}

.rv-dl dd {
  margin: 0;
  color: var(--vp-c-text-1);
  overflow-wrap: anywhere;
}

@media (max-width: 640px) {
  .rv-card {
    padding: 0.85rem 0.9rem;
  }

  .rv-dl > div {
    grid-template-columns: 1fr;
    gap: 0.1rem;
  }
}
</style>
