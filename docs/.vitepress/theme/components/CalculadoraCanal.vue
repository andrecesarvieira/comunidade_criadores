<script setup lang="ts">
import { computed, ref } from 'vue'

const views = ref(50000)
const rpm = ref(10)
const custoMensal = ref(150)
const horasMes = ref(35)

const presets = [
  { label: 'Canal Dark R$ 0', views: 30000, rpm: 10, custo: 0, horas: 30 },
  { label: 'Shorts BR', views: 300000, rpm: 0.3, custo: 200, horas: 40 },
  { label: 'Avatar SaaS', views: 50000, rpm: 10, custo: 420, horas: 25 },
  { label: 'Canal Longo EUA', views: 80000, rpm: 35, custo: 150, horas: 45 }
]

function applyPreset(p: (typeof presets)[number]) {
  views.value = p.views
  rpm.value = p.rpm
  custoMensal.value = p.custo
  horasMes.value = p.horas
}

const receitaEstimada = computed(() => (views.value / 1000) * rpm.value)
const saldoAposFerramentas = computed(() => receitaEstimada.value - custoMensal.value)
const saldoPorHora = computed(() =>
  horasMes.value > 0 ? saldoAposFerramentas.value / horasMes.value : 0
)
const viewsBreakEvenFerramentas = computed(() =>
  rpm.value > 0 ? Math.ceil((custoMensal.value / rpm.value) * 1000) : 0
)

const fmtBRL = (v: number) =>
  v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
const fmtNum = (v: number) => v.toLocaleString('pt-BR')
</script>

<template>
  <div class="calc-box">
    <div class="calc-header">
      <strong>Simulador Interativo: Ferramentas vs. Receita Estimada (AdSense)</strong>
      <div class="calc-presets">
        <button
          v-for="p in presets"
          :key="p.label"
          type="button"
          class="preset-btn"
          @click="applyPreset(p)"
        >
          {{ p.label }}
        </button>
      </div>
    </div>

    <div class="calc-controls">
      <label class="ctrl">
        <span>Visualizações monetizadas/mês (premissa): <strong>{{ fmtNum(views) }}</strong></span>
        <input v-model.number="views" type="range" min="0" max="1000000" step="5000" />
      </label>

      <label class="ctrl">
        <span>RPM do cenário (R$ / 1.000 views): <strong>{{ fmtBRL(rpm) }}</strong></span>
        <input v-model.number="rpm" type="range" min="0.2" max="50" step="0.2" />
      </label>

      <label class="ctrl">
        <span>Despesa mensal só com ferramentas/créditos IA: <strong>{{ fmtBRL(custoMensal) }}</strong></span>
        <input v-model.number="custoMensal" type="range" min="0" max="1500" step="10" />
      </label>

      <label class="ctrl">
        <span>Horas dedicadas por mês: <strong>{{ horasMes }}h</strong></span>
        <input v-model.number="horasMes" type="range" min="5" max="160" step="5" />
      </label>
    </div>

    <div class="calc-results">
      <div class="res-card">
        <span class="res-label">Receita estimada (AdSense)</span>
        <span class="res-val">{{ fmtBRL(receitaEstimada) }}</span>
      </div>
      <div class="res-card" :class="saldoAposFerramentas >= 0 ? 'pos' : 'neg'">
        <span class="res-label">Saldo após pagar as ferramentas</span>
        <span class="res-val">{{ fmtBRL(saldoAposFerramentas) }}</span>
      </div>
      <div class="res-card">
        <span class="res-label">Saldo por hora dedicada</span>
        <span class="res-val">{{ fmtBRL(saldoPorHora) }}/h</span>
      </div>
      <div class="res-card">
        <span class="res-label">Views p/ cobrir só as ferramentas</span>
        <span class="res-val">{{ fmtNum(viewsBreakEvenFerramentas) }}</span>
      </div>
    </div>

    <div class="calc-formulas">
      <p>
        <strong>Como esta conta funciona:</strong>
        (1) <em>Saldo após pagar as ferramentas</em> = <code>Receita estimada − Despesa com ferramentas/créditos IA</code> (não desconta impostos, energia, internet, equipamentos nem freelancers).
        (2) <em>Saldo por hora dedicada</em> = <code>Saldo após pagar as ferramentas ÷ {{ horasMes }}h</code> — quanto mais horas você investe para o mesmo saldo, menor o ganho por hora (e quando o saldo é negativo, o valor por hora também fica negativo).
        (3) <em>Ponto de equilíbrio</em> = <code>⌈(Ferramentas ÷ RPM) × 1.000⌉</code> — inclui <strong>somente</strong> a despesa informada em ferramentas/créditos IA, sem contar o valor da sua hora nem outros custos operacionais.
      </p>
    </div>
  </div>
</template>

<style scoped>
.calc-box {
  margin: 1.5rem 0;
  padding: 1.25rem;
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
}

.calc-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.calc-presets {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.preset-btn {
  padding: 0.3rem 0.65rem;
  font-size: 0.8rem;
  border-radius: 999px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  cursor: pointer;
}

.preset-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.calc-controls {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1rem;
  margin-bottom: 1.25rem;
}

.ctrl {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  font-size: 0.88rem;
}

.ctrl input[type='range'] {
  accent-color: var(--vp-c-brand-1);
  cursor: pointer;
}

.calc-results {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 0.75rem;
}

.res-card {
  display: flex;
  flex-direction: column;
  padding: 0.85rem;
  border-radius: 10px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-border);
}

.res-card.pos {
  border-color: #10b981;
}

.res-card.neg {
  border-color: #ef4444;
}

.res-label {
  font-size: 0.75rem;
  color: var(--vp-c-text-2);
  margin-bottom: 0.25rem;
}

.res-val {
  font-size: 1.2rem;
  font-weight: 800;
  color: var(--vp-c-text-1);
}

.res-card.pos .res-val {
  color: #10b981;
}

.res-card.neg .res-val {
  color: #ef4444;
}

.calc-formulas {
  margin-top: 0.9rem;
  padding: 0.7rem 0.9rem;
  border-radius: 8px;
  background: var(--vp-c-bg);
  border-left: 3px solid var(--vp-c-brand-1);
  font-size: 0.8rem;
  line-height: 1.5;
  color: var(--vp-c-text-2);
}

.calc-formulas p {
  margin: 0;
}
</style>
