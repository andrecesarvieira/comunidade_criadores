<script setup lang="ts">
import { computed, ref } from 'vue'

const tarefasMes = ref(40)
const tokensEntradaPorTarefa = ref(4000)
const tokensSaidaPorTarefa = ref(1500)
const usarCaching = ref(true)
const cambio = ref(5.8)

interface ModeloAPI {
  nome: string
  provedor: string
  inputPor1M: number
  outputPor1M: number
  cacheDesconto: number
  perfil: string
}

const modelos: ModeloAPI[] = [
  {
    nome: 'Local no PC (Ollama — Qwen / Gemma)',
    provedor: '100% Offline',
    inputPor1M: 0,
    outputPor1M: 0,
    cacheDesconto: 0,
    perfil: 'Custo R$ 0 de API + privacidade total (exige GPU 8–16 GB VRAM)'
  },
  {
    nome: 'Gemini Flash / Qwen Flash',
    provedor: 'Google / Alibaba',
    inputPor1M: 0.25,
    outputPor1M: 1.0,
    cacheDesconto: 0.75,
    perfil: 'Automações n8n, resumos em lote, tradução de SRT e classificação'
  },
  {
    nome: 'DeepSeek V4 (API / OpenRouter)',
    provedor: 'DeepSeek',
    inputPor1M: 0.55,
    outputPor1M: 0.85,
    cacheDesconto: 0.75,
    perfil: 'Melhor custo-benefício em raciocínio, análise e código'
  },
  {
    nome: 'xAI Grok 4 / Mistral Large',
    provedor: 'xAI / Mistral',
    inputPor1M: 1.5,
    outputPor1M: 4.5,
    cacheDesconto: 0.5,
    perfil: 'Equilíbrio intermediário e boa fluência multilíngue'
  },
  {
    nome: 'GPT-6.2 Sol / Gemini 4 Carbon',
    provedor: 'OpenAI / Google',
    inputPor1M: 2.0,
    outputPor1M: 10.0,
    cacheDesconto: 0.75,
    perfil: 'Balanceado de fronteira (multimodalidade, pesquisa e produção diária)'
  },
  {
    nome: 'Claude Opus 5.5',
    provedor: 'Anthropic',
    inputPor1M: 4.0,
    outputPor1M: 20.0,
    cacheDesconto: 0.8,
    perfil: 'Escrita autoral de alta naturalidade, Tom de Voz e HTML/SVG'
  },
  {
    nome: 'Flagship Pesado (GPT-6.2 Astra / Claude Fable 5.2)',
    provedor: 'OpenAI / Anthropic',
    inputPor1M: 8.0,
    outputPor1M: 40.0,
    cacheDesconto: 0.8,
    perfil: 'Raciocínio pesado multi-etapas — use só quando realmente precisar'
  }
]

const totalInputM = computed(() => (tarefasMes.value * tokensEntradaPorTarefa.value) / 1_000_000)
const totalOutputM = computed(() => (tarefasMes.value * tokensSaidaPorTarefa.value) / 1_000_000)

const assinaturaMensalUSD = 20
const assinaturaMensalBRL = computed(() => assinaturaMensalUSD * cambio.value)

const resultados = computed(() =>
  modelos.map((m) => {
    // Assume 65% of input is fixed reusable context (Voice Guide / examples) when caching is enabled
    const fatorEntrada = usarCaching.value ? 0.35 + 0.65 * (1 - m.cacheDesconto) : 1
    const usd = totalInputM.value * m.inputPor1M * fatorEntrada + totalOutputM.value * m.outputPor1M
    const brl = usd * cambio.value
    const economiaPct = assinaturaMensalUSD > 0 ? Math.round((1 - usd / assinaturaMensalUSD) * 100) : 0
    return {
      ...m,
      usd,
      brl,
      economiaPct
    }
  })
)

const formatBRL = (v: number) =>
  v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 2 })

const formatUSD = (v: number) =>
  `US$ ${v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
</script>

<template>
  <div class="llm-calc">
    <div class="llm-head">
      <strong>Simulador Interativo: Quanto Você Gasta em API vs. Assinatura Mensal (US$ 20)?</strong>
      <p>
        Ajuste seu volume mensal de criação (roteiros, revisões, automações n8n) para comparar a conta real por tokens com 1 assinatura fixa de chat (~{{ formatBRL(assinaturaMensalBRL) }}/mês).
      </p>
    </div>

    <div class="llm-controls">
      <label class="llm-field">
        <span>Tarefas / chamadas por mês: <strong>{{ tarefasMes }}</strong></span>
        <input v-model.number="tarefasMes" type="range" min="5" max="400" step="5" />
        <small>Ex.: 40 tarefas ≈ 4 vídeos longos/mês com pesquisa, roteiro, revisão e repurposing.</small>
      </label>

      <label class="llm-field">
        <span>Entrada média por chamada: <strong>{{ tokensEntradaPorTarefa.toLocaleString('pt-BR') }} tokens</strong> (~{{ Math.round(tokensEntradaPorTarefa * 0.72).toLocaleString('pt-BR') }} palavras)</span>
        <input v-model.number="tokensEntradaPorTarefa" type="range" min="500" max="30000" step="500" />
        <small>Inclui seu Manual de Tom de Voz + pesquisa/transcrição colada.</small>
      </label>

      <label class="llm-field">
        <span>Saída média por chamada: <strong>{{ tokensSaidaPorTarefa.toLocaleString('pt-BR') }} tokens</strong> (~{{ Math.round(tokensSaidaPorTarefa * 0.72).toLocaleString('pt-BR') }} palavras)</span>
        <input v-model.number="tokensSaidaPorTarefa" type="range" min="300" max="8000" step="100" />
        <small>Um roteiro de 10 minutos tem ~1.500 palavras (~2.100 tokens).</small>
      </label>

      <div class="llm-toggles">
        <label class="llm-check">
          <input v-model="usarCaching" type="checkbox" />
          <span>Ativar <strong>Prompt Caching</strong> (reuso de ~65% do contexto fixo com desconto)</span>
        </label>
        <label class="llm-fx">
          <span>Dólar (R$):</span>
          <input v-model.number="cambio" type="number" min="4" max="9" step="0.1" />
        </label>
      </div>
    </div>

    <div class="llm-summary">
      Volume estimado: <strong>{{ totalInputM.toFixed(2) }}M tokens de entrada</strong> + <strong>{{ totalOutputM.toFixed(2) }}M tokens de saída</strong>/mês · Referência: 1 assinatura fixa = <strong>{{ formatBRL(assinaturaMensalBRL) }}/mês</strong>
    </div>

    <div class="llm-table-wrap">
      <table class="llm-table">
        <thead>
          <tr>
            <th>Família / Modelo</th>
            <th>Custo API / mês</th>
            <th>vs. 1 Assinatura (US$ 20)</th>
            <th>Melhor para</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="r in resultados" :key="r.nome">
            <td>
              <strong>{{ r.nome }}</strong>
              <span class="llm-sub">{{ r.provedor }}</span>
            </td>
            <td class="llm-price">
              <strong>{{ formatBRL(r.brl) }}</strong>
              <span class="llm-sub">{{ formatUSD(r.usd) }}</span>
            </td>
            <td>
              <span
                class="llm-badge"
                :class="r.usd <= assinaturaMensalUSD ? 'cheap' : 'expensive'"
              >
                <template v-if="r.usd === 0">100% grátis em API</template>
                <template v-else-if="r.usd <= assinaturaMensalUSD">{{ r.economiaPct }}% mais barato</template>
                <template v-else>Assinatura compensa</template>
              </span>
            </td>
            <td class="llm-desc">{{ r.perfil }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <p class="llm-note">
      Valores estimados com faixas públicas de API de referência em 2026 (não incluem eventuais sobretaxas de contexto extremo ou <em>thinking tokens</em> em raciocínio pesado). Sempre configure um limite mensal rígido de gastos na sua conta de API.
    </p>
  </div>
</template>

<style scoped>
.llm-calc {
  margin: 1.5rem 0;
  padding: 1.25rem;
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
}

.llm-head p {
  margin: 0.35rem 0 1rem;
  font-size: 0.88rem;
  color: var(--vp-c-text-2);
}

.llm-controls {
  display: grid;
  gap: 0.9rem;
  margin-bottom: 1rem;
}

.llm-field {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  font-size: 0.88rem;
}

.llm-field small {
  font-size: 0.78rem;
  color: var(--vp-c-text-2);
}

.llm-toggles {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding-top: 0.35rem;
}

.llm-check {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.85rem;
  cursor: pointer;
}

.llm-fx {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.84rem;
}

.llm-fx input {
  width: 4.5rem;
  padding: 0.25rem 0.45rem;
  border-radius: 6px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
}

.llm-summary {
  padding: 0.65rem 0.85rem;
  margin-bottom: 0.9rem;
  border-radius: 8px;
  background: var(--vp-c-bg);
  border-left: 3px solid var(--vp-c-brand-1);
  font-size: 0.84rem;
}

.llm-table-wrap {
  overflow-x: auto;
}

.llm-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.84rem;
  margin: 0;
}

.llm-table th,
.llm-table td {
  padding: 0.55rem 0.65rem;
  border-bottom: 1px solid var(--vp-c-divider);
  text-align: left;
  vertical-align: top;
}

.llm-sub {
  display: block;
  font-size: 0.75rem;
  color: var(--vp-c-text-2);
}

.llm-price {
  white-space: nowrap;
}

.llm-badge {
  display: inline-block;
  padding: 0.2rem 0.5rem;
  border-radius: 999px;
  font-size: 0.74rem;
  font-weight: 700;
  white-space: nowrap;
}

.llm-badge.cheap {
  background: rgba(16, 185, 129, 0.14);
  color: #059669;
}

.dark .llm-badge.cheap {
  color: #34d399;
}

.llm-badge.expensive {
  background: rgba(245, 158, 11, 0.16);
  color: #b45309;
}

.dark .llm-badge.expensive {
  color: #fbbf24;
}

.llm-desc {
  font-size: 0.8rem;
  color: var(--vp-c-text-2);
}

.llm-note {
  margin: 0.75rem 0 0;
  font-size: 0.77rem;
  color: var(--vp-c-text-2);
}
</style>
