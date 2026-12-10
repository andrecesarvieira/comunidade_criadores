<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { withBase } from 'vitepress'

const projetosPorMes = ref(4)
const chamadasPorProjeto = ref(10)
const tokensEntradaPorTarefa = ref(4000)
const tokensSaidaPorTarefa = ref(1500)
const usarCaching = ref(true)
const usarBatch = ref(false)
const pctContextoFixo = ref(65)
const chamadasPorSessaoCache = ref(5)
const cambio = ref(5.8)

const premissasAbertas = ref(false)
const modeloDestaqueId = ref('gemini-4-hydrogen')
const detalhesAbertos = ref<Record<string, boolean>>({})
const recemAtualizado = ref(false)
let highlightTimer: ReturnType<typeof setTimeout> | null = null

const cenariosRapidos = [
  { projetos: 2, label: '2 projetos/mês' },
  { projetos: 4, label: '4 projetos/mês' },
  { projetos: 12, label: '12 projetos/mês' },
  { projetos: 30, label: '30 projetos/mês' }
]

const toggleDetalhe = (id: string) => {
  detalhesAbertos.value[id] = !detalhesAbertos.value[id]
}

interface ModeloGoogleAPI {
  id: string
  nome: string
  linha: string
  modalidade: string
  freeTier: string
  inputPor1M: number
  cacheWritePor1M: number
  cacheReadPor1M: number
  outputPor1M: number
  minPrefixTokens: number
  notaCache: string
  fonteNome: string
  fonteUrl: string
  dataConsulta: string
}

const planosBrasil = [
  { nome: 'Gratuito', brl: 0, detalhe: 'Gemini padrão · 50 créditos/dia Flow · 50 fontes NotebookLM' },
  { nome: 'Google AI Plus', brl: 24.99, detalhe: '+~200 créditos/mês Flow · 100 fontes NotebookLM' },
  { nome: 'Google AI Pro', brl: 96.99, detalhe: 'Gemini 4 Pro/Neon · ~1.000 créditos/mês Flow · 300 fontes · Workspace' },
  { nome: 'Google AI Ultra', brl: 779.9, detalhe: 'Uso intensivo · 10.000+ créditos Flow (4K) · 500–600 fontes' }
]

const modelosGoogle: ModeloGoogleAPI[] = [
  {
    id: 'gemini-3-6-flash-lite',
    nome: 'Gemini 3.6 Flash-Lite',
    linha: 'Gemini API · Leve e rápido',
    modalidade: 'Standard (Free Tier disponível)',
    freeTier: 'Sim (rate-limited)',
    inputPor1M: 0.3,
    cacheWritePor1M: 0.3,
    cacheReadPor1M: 0.03,
    outputPor1M: 2.5,
    minPrefixTokens: 1024,
    notaCache: 'Ideal para rascunhos em lote, classificação e tarefas rápidas; Batch API reduz em 50%',
    fonteNome: 'Gemini API Pricing',
    fonteUrl: 'https://ai.google.dev/gemini-api/docs/pricing',
    dataConsulta: '2026-12-10'
  },
  {
    id: 'gemini-3-8-flash',
    nome: 'Gemini 3.8 Flash',
    linha: 'Gemini API · Custo-benefício',
    modalidade: 'Tarifa promocional até 31/12/2026 (padrão US$ 1,50 / US$ 7,50 em 2027)',
    freeTier: 'Sim (rate-limited)',
    inputPor1M: 0.75,
    cacheWritePor1M: 0.75,
    cacheReadPor1M: 0.075,
    outputPor1M: 3.75,
    minPrefixTokens: 2048,
    notaCache: 'Cache implícito/explícito com leitura reduzida; em 01/01/2027 migra para US$ 1,50 / US$ 7,50',
    fonteNome: 'Gemini API Pricing',
    fonteUrl: 'https://ai.google.dev/gemini-api/docs/pricing',
    dataConsulta: '2026-12-10'
  },
  {
    id: 'gemini-4-hydrogen',
    nome: 'Gemini 4 Hydrogen',
    linha: 'Família Gemini 4 · Equilíbrio',
    modalidade: 'Standard (Free Tier disponível)',
    freeTier: 'Sim (rate-limited)',
    inputPor1M: 1.5,
    cacheWritePor1M: 1.5,
    cacheReadPor1M: 0.075,
    outputPor1M: 7.5,
    minPrefixTokens: 2048,
    notaCache: 'Leitura de cache a US$ 0,075/1M tokens; ótimo equilíbrio entre qualidade de roteiro e custo',
    fonteNome: 'Gemini API Pricing',
    fonteUrl: 'https://ai.google.dev/gemini-api/docs/pricing',
    dataConsulta: '2026-12-10'
  },
  {
    id: 'gemini-4-neon',
    nome: 'Gemini 4 Neon',
    linha: 'Família Gemini 4 · Raciocínio avançado',
    modalidade: 'Paid Tier (sem Free Tier)',
    freeTier: 'Não (Paid Tier)',
    inputPor1M: 3.0,
    cacheWritePor1M: 3.0,
    cacheReadPor1M: 0.15,
    outputPor1M: 15.0,
    minPrefixTokens: 4096,
    notaCache: 'Raciocínio profundo para pesquisa complexa, código e arquitetura; prefixo mínimo ≥ 4.096 tokens',
    fonteNome: 'Gemini API Pricing',
    fonteUrl: 'https://ai.google.dev/gemini-api/docs/pricing',
    dataConsulta: '2026-12-10'
  },
  {
    id: 'gemini-4-carbon',
    nome: 'Gemini 4 Carbon',
    linha: 'Família Gemini 4 · Flagship multimodal',
    modalidade: 'Paid Tier (tarifa padrão desde 01/12/2026)',
    freeTier: 'Não (Paid Tier)',
    inputPor1M: 4.0,
    cacheWritePor1M: 4.0,
    cacheReadPor1M: 0.2,
    outputPor1M: 20.0,
    minPrefixTokens: 4096,
    notaCache: 'Topo de linha multimodal; leitura de cache a US$ 0,20/1M tokens (prefixo ≥ 4.096 tokens)',
    fonteNome: 'Gemini API Pricing',
    fonteUrl: 'https://ai.google.dev/gemini-api/docs/pricing',
    dataConsulta: '2026-12-10'
  }
]

const tarefasMes = computed(() => Math.max(1, projetosPorMes.value * chamadasPorProjeto.value))
const fatorBatch = computed(() => (usarBatch.value ? 0.5 : 1))

const prefixoTokensPorChamada = computed(() =>
  Math.round(tokensEntradaPorTarefa.value * (pctContextoFixo.value / 100))
)
const variaveisTokensPorChamada = computed(
  () => tokensEntradaPorTarefa.value - prefixoTokensPorChamada.value
)
const totalEntradaTokens = computed(() => tarefasMes.value * tokensEntradaPorTarefa.value)
const totalSaidaTokens = computed(() => tarefasMes.value * tokensSaidaPorTarefa.value)
const gravacoesCacheMes = computed(() =>
  usarCaching.value ? Math.ceil(tarefasMes.value / Math.max(1, chamadasPorSessaoCache.value)) : 0
)
const leiturasCacheMes = computed(() =>
  usarCaching.value ? Math.max(0, tarefasMes.value - gravacoesCacheMes.value) : 0
)

const planoProBRL = 96.99

const resultados = computed(() =>
  modelosGoogle.map((m) => {
    const cacheElegivel =
      usarCaching.value &&
      prefixoTokensPorChamada.value >= m.minPrefixTokens &&
      leiturasCacheMes.value > 0

    let entradaComumTokens = totalEntradaTokens.value
    let gravacaoTokens = 0
    let leituraTokens = 0

    if (cacheElegivel) {
      entradaComumTokens = tarefasMes.value * variaveisTokensPorChamada.value
      gravacaoTokens = gravacoesCacheMes.value * prefixoTokensPorChamada.value
      leituraTokens = leiturasCacheMes.value * prefixoTokensPorChamada.value
    }

    const custoEntradaComumUSD = (entradaComumTokens / 1_000_000) * m.inputPor1M * fatorBatch.value
    const custoGravacaoUSD = (gravacaoTokens / 1_000_000) * m.cacheWritePor1M * fatorBatch.value
    const custoLeituraUSD = (leituraTokens / 1_000_000) * m.cacheReadPor1M * fatorBatch.value
    const custoSaidaUSD = (totalSaidaTokens.value / 1_000_000) * m.outputPor1M * fatorBatch.value

    const usd = custoEntradaComumUSD + custoGravacaoUSD + custoLeituraUSD + custoSaidaUSD
    const brl = usd * cambio.value
    const diferencaProPct = Math.round((1 - brl / planoProBRL) * 100)

    const motivoSemCache =
      usarCaching.value && !cacheElegivel
        ? prefixoTokensPorChamada.value < m.minPrefixTokens
          ? `Prefixo (${prefixoTokensPorChamada.value.toLocaleString('pt-BR')} tok) abaixo do mínimo (${m.minPrefixTokens.toLocaleString('pt-BR')} tok)`
          : 'Sem reuso na sessão (1 chamada/sessão)'
        : ''

    return {
      ...m,
      cacheElegivel,
      motivoSemCache,
      custoEntradaComumUSD,
      custoGravacaoUSD,
      custoLeituraUSD,
      custoSaidaUSD,
      usd,
      brl,
      diferencaProPct
    }
  })
)

const modeloDestaque = computed(
  () => resultados.value.find((r) => r.id === modeloDestaqueId.value) || resultados.value[2]
)

const menorCusto = computed(() =>
  resultados.value.reduce((min, r) => (r.brl < min.brl ? r : min), resultados.value[0])
)

const maiorCusto = computed(() =>
  resultados.value.reduce((max, r) => (r.brl > max.brl ? r : max), resultados.value[0])
)

watch(
  [
    projetosPorMes,
    chamadasPorProjeto,
    tokensEntradaPorTarefa,
    tokensSaidaPorTarefa,
    usarCaching,
    usarBatch,
    pctContextoFixo,
    chamadasPorSessaoCache,
    cambio,
    modeloDestaqueId
  ],
  () => {
    recemAtualizado.value = true
    if (highlightTimer) clearTimeout(highlightTimer)
    highlightTimer = setTimeout(() => {
      recemAtualizado.value = false
    }, 900)
  }
)

onBeforeUnmount(() => {
  if (highlightTimer) clearTimeout(highlightTimer)
})

const formatBRL = (v: number) =>
  v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 2 })

const formatUSD = (v: number, digits = 2) =>
  `US$ ${v.toLocaleString('pt-BR', { minimumFractionDigits: digits, maximumFractionDigits: digits })}`

const formatM = (tokens: number) =>
  `${(tokens / 1_000_000).toLocaleString('pt-BR', { minimumFractionDigits: 3, maximumFractionDigits: 3 })}M`

const labelRefPro = (brl: number, diferencaPct: number) => {
  if (brl > planoProBRL) return 'Acima do AI Pro (R$ 96,99)'
  if (diferencaPct >= 100 && brl > 0) return '>99% menor que o AI Pro'
  return `${diferencaPct}% menor que o AI Pro`
}
</script>

<template>
  <div id="simulador-de-custo" class="llm-calc">
    <div class="llm-head">
      <strong>Simulador de custos Google IA (Gemini API vs. Planos no Brasil)</strong>
      <p>
        <strong>Gemini API</strong> cobra só pelos tokens usados (sem mensalidade fixa), diferente dos planos pessoais <strong>Google AI Plus (R$ 24,99)</strong>, <strong>Pro (R$ 96,99)</strong> e <strong>Ultra (R$ 779,90)</strong> que incluem app Gemini, NotebookLM e créditos do Google Flow.
      </p>
    </div>

    <div class="llm-hero-grid">
      <div class="llm-question-box">
        <span class="llm-step-label">1. Qual é o seu ritmo mensal?</span>

        <div class="llm-presets" role="group" aria-label="Cenários rápidos de produção mensal">
          <button
            v-for="c in cenariosRapidos"
            :key="c.projetos"
            type="button"
            class="llm-preset-btn"
            :class="{ active: projetosPorMes === c.projetos }"
            :aria-pressed="projetosPorMes === c.projetos"
            @click="projetosPorMes = c.projetos"
          >
            <span v-if="projetosPorMes === c.projetos" aria-hidden="true">✓ </span>{{ c.label }}
          </button>
        </div>

        <label class="llm-field" for="sim-videos-range">
          <span>
            Produzo <strong>{{ projetosPorMes }} {{ projetosPorMes === 1 ? 'projeto' : 'projetos' }} por mês</strong>
            ({{ tarefasMes }} chamadas de API/mês)
          </span>
          <input
            id="sim-videos-range"
            v-model.number="projetosPorMes"
            type="range"
            min="1"
            max="40"
            step="1"
          />
          <small>
            <strong>Hipótese:</strong> {{ chamadasPorProjeto }} chamadas/projeto (pesquisa, roteiro, revisão, títulos, descrição e prompts de Flow/Nano Banana) = <strong>{{ tarefasMes }} chamadas/mês</strong>.
          </small>
        </label>
      </div>

      <!-- Resposta imediata em R$ junto aos controles -->
      <div
        class="llm-live-box"
        :class="{ updated: recemAtualizado }"
        role="status"
        aria-live="polite"
      >
        <div class="llm-live-head">
          <span class="llm-step-label">2. Estimativa mensal via API</span>
          <label class="llm-model-pick">
            <span class="sr-only">Modelo Google exibido no destaque</span>
            <select v-model="modeloDestaqueId" aria-label="Escolher modelo Gemini exibido no destaque">
              <option v-for="m in modelosGoogle" :key="m.id" :value="m.id">
                {{ m.nome }}
              </option>
            </select>
          </label>
        </div>

        <div class="llm-live-value">
          <strong class="llm-live-brl">{{ formatBRL(modeloDestaque.brl) }}<small>/mês</small></strong>
          <span class="llm-live-usd">{{ formatUSD(modeloDestaque.usd, 2) }}/mês · {{ modeloDestaque.nome }}</span>
        </div>

        <p class="llm-live-context">
          Cenário: <strong>{{ projetosPorMes }} {{ projetosPorMes === 1 ? 'projeto' : 'projetos' }}/mês</strong> ({{ tarefasMes }} chamadas · câmbio {{ formatBRL(cambio) }}).
          <span
            class="llm-badge"
            :class="modeloDestaque.brl <= planoProBRL ? 'cheap' : 'expensive'"
          >
            {{ labelRefPro(modeloDestaque.brl, modeloDestaque.diferencaProPct) }}
          </span>
        </p>

        <p class="llm-live-range">
          Faixa entre os 5 modelos Gemini abaixo: de <strong>{{ formatBRL(menorCusto.brl) }}</strong> ({{ menorCusto.nome }}) até <strong>{{ formatBRL(maiorCusto.brl) }}</strong> ({{ maiorCusto.nome }}).
        </p>
      </div>
    </div>

    <button
      type="button"
      class="llm-premissas-btn"
      :aria-expanded="premissasAbertas"
      aria-controls="llm-premissas-panel"
      @click="premissasAbertas = !premissasAbertas"
    >
      <span>{{ premissasAbertas ? 'Ocultar premissas' : 'Ajustar premissas (chamadas, tokens, cache, Batch 50% e câmbio)' }}</span>
      <span aria-hidden="true">{{ premissasAbertas ? '▴' : '▾' }}</span>
    </button>

    <div v-if="premissasAbertas" id="llm-premissas-panel" class="llm-premissas-panel">
      <p class="llm-glossary-inline">
        <strong>Em linguagem simples:</strong> <strong>token</strong> é um pedaço de palavra (1.000 tokens ≈ 720 palavras em português); <strong>cache</strong> reaproveita instruções fixas pagando uma fração; <strong>Batch API</strong> processa em lote assíncrono com <strong>50% de desconto</strong>.
      </p>

      <div class="llm-controls">
        <label class="llm-field">
          <span>Chamadas de API por projeto: <strong>{{ chamadasPorProjeto }}</strong> (total: {{ tarefasMes }}/mês)</span>
          <input v-model.number="chamadasPorProjeto" type="range" min="1" max="30" step="1" />
        </label>

        <label class="llm-field">
          <span>Entrada média por chamada: <strong>{{ tokensEntradaPorTarefa.toLocaleString('pt-BR') }} tokens</strong> (~{{ Math.round(tokensEntradaPorTarefa * 0.72).toLocaleString('pt-BR') }} palavras)</span>
          <input v-model.number="tokensEntradaPorTarefa" type="range" min="1000" max="30000" step="500" />
        </label>

        <label class="llm-field">
          <span>Saída média por chamada: <strong>{{ tokensSaidaPorTarefa.toLocaleString('pt-BR') }} tokens</strong> (~{{ Math.round(tokensSaidaPorTarefa * 0.72).toLocaleString('pt-BR') }} palavras)</span>
          <input v-model.number="tokensSaidaPorTarefa" type="range" min="300" max="8000" step="100" />
        </label>

        <div class="llm-toggles">
          <label class="llm-check">
            <input v-model="usarCaching" type="checkbox" />
            <span>Simular <strong>Context Caching</strong> (reaproveitamento de prefixo fixo)</span>
          </label>
          <label class="llm-check">
            <input v-model="usarBatch" type="checkbox" />
            <span>Simular <strong>Batch API</strong> (50% de desconto em processamento assíncrono)</span>
          </label>
          <label class="llm-fx">
            <span>Câmbio (R$/US$):</span>
            <input v-model.number="cambio" type="number" min="4" max="9" step="0.1" />
          </label>
        </div>

        <div v-if="usarCaching" class="llm-cache-box">
          <label class="llm-field">
            <span>Contexto fixo reutilizável: <strong>{{ pctContextoFixo }}%</strong> ({{ prefixoTokensPorChamada.toLocaleString('pt-BR') }} fixos + {{ variaveisTokensPorChamada.toLocaleString('pt-BR') }} variáveis)</span>
            <input v-model.number="pctContextoFixo" type="range" min="20" max="85" step="5" />
          </label>
          <label class="llm-field">
            <span>Chamadas seguidas por sessão de cache: <strong>{{ chamadasPorSessaoCache }}</strong> (1 gravação + {{ Math.max(0, chamadasPorSessaoCache - 1) }} leituras)</span>
            <input v-model.number="chamadasPorSessaoCache" type="range" min="1" max="20" step="1" />
          </label>
        </div>
      </div>

      <div class="llm-summary">
        <strong>Volume simulado ({{ tarefasMes }} chamadas · câmbio {{ formatBRL(cambio) }}):</strong>
        {{ formatM(totalEntradaTokens) }} entrada + {{ formatM(totalSaidaTokens) }} saída
        <span v-if="usarBatch"> · <strong>Batch API (-50%) ativo</strong></span>.
      </div>
    </div>

    <!-- Comparativo rápido dos planos pessoais Google no Brasil -->
    <div class="llm-plans-strip" role="region" aria-label="Referência de planos pessoais Google AI no Brasil">
      <div v-for="p in planosBrasil" :key="p.nome" class="llm-plan-chip">
        <strong>{{ p.nome }} · {{ formatBRL(p.brl) }}/mês</strong>
        <span>{{ p.detalhe }}</span>
      </div>
    </div>

    <h4 class="llm-subhead">Comparação por modelo na Gemini API (tarifas consultadas em 2026-12-10)</h4>

    <div class="llm-desktop-only">
      <table class="llm-table">
        <thead>
          <tr>
            <th>Modelo Google</th>
            <th>Tarifas / 1M (Entr. · Leitura Cache · Saída)</th>
            <th>Composição (US$)</th>
            <th>Estimativa / mês</th>
            <th>Ref. AI Pro (R$ 96,99)</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="r in resultados"
            :key="`tbl-${r.id}`"
            :class="{ 'is-featured': r.id === modeloDestaqueId }"
          >
            <td>
              <strong>{{ r.nome }}</strong>
              <span class="llm-sub">{{ r.linha }} · {{ r.modalidade }}</span>
              <span class="llm-sub">
                Free Tier: {{ r.freeTier }} · Fonte: <a :href="r.fonteUrl" target="_blank" rel="noopener">{{ r.fonteNome }}</a>
              </span>
              <span v-if="r.motivoSemCache" class="llm-warn">{{ r.motivoSemCache }}</span>
            </td>
            <td class="llm-rates">
              <span>Entr.: {{ formatUSD(r.inputPor1M, 2) }}</span>
              <span>Cache leit.: {{ formatUSD(r.cacheReadPor1M, 3) }}</span>
              <span>Saída: {{ formatUSD(r.outputPor1M, 2) }}</span>
            </td>
            <td class="llm-breakdown">
              <span>Entr.: {{ formatUSD(r.custoEntradaComumUSD, 3) }}</span>
              <span>Cache: {{ formatUSD(r.custoGravacaoUSD + r.custoLeituraUSD, 3) }}</span>
              <span>Saída: {{ formatUSD(r.custoSaidaUSD, 3) }}</span>
            </td>
            <td class="llm-price" :class="{ flash: recemAtualizado }">
              <strong>{{ formatBRL(r.brl) }}</strong>
              <span class="llm-sub">{{ formatUSD(r.usd, 2) }}</span>
            </td>
            <td>
              <span class="llm-badge" :class="r.brl <= planoProBRL ? 'cheap' : 'expensive'">
                {{ labelRefPro(r.brl, r.diferencaProPct) }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="llm-mobile-only">
      <article
        v-for="r in resultados"
        :key="`card-${r.id}`"
        class="llm-card"
        :class="{ 'is-featured': r.id === modeloDestaqueId }"
      >
        <div class="llm-card-top">
          <div class="llm-card-title">
            <strong>{{ r.nome }}</strong>
            <span class="llm-sub">{{ r.linha }} · Free Tier: {{ r.freeTier }}</span>
          </div>
          <div class="llm-card-cost" :class="{ flash: recemAtualizado }">
            <strong>{{ formatBRL(r.brl) }}</strong>
            <span>{{ formatUSD(r.usd, 2) }}/mês</span>
          </div>
        </div>

        <div class="llm-card-foot">
          <span class="llm-badge" :class="r.brl <= planoProBRL ? 'cheap' : 'expensive'">
            {{ labelRefPro(r.brl, r.diferencaProPct) }}
          </span>
          <button
            type="button"
            class="llm-det-btn"
            :aria-expanded="Boolean(detalhesAbertos[r.id])"
            :aria-controls="`det-${r.id}`"
            @click="toggleDetalhe(r.id)"
          >
            {{ detalhesAbertos[r.id] ? 'Ocultar cálculo' : 'Ver cálculo' }}
          </button>
        </div>

        <p v-if="r.motivoSemCache" class="llm-warn">{{ r.motivoSemCache }}</p>

        <div v-if="detalhesAbertos[r.id]" :id="`det-${r.id}`" class="llm-det-panel">
          <dl class="llm-det-list">
            <div>
              <dt>Entrada comum ({{ formatUSD(r.inputPor1M, 2) }}/1M)</dt>
              <dd>{{ formatUSD(r.custoEntradaComumUSD, 3) }}</dd>
            </div>
            <div>
              <dt>Cache (gravação + leitura)</dt>
              <dd>{{ formatUSD(r.custoGravacaoUSD + r.custoLeituraUSD, 3) }}</dd>
            </div>
            <div>
              <dt>Saída ({{ formatUSD(r.outputPor1M, 2) }}/1M)</dt>
              <dd>{{ formatUSD(r.custoSaidaUSD, 3) }}</dd>
            </div>
            <div class="llm-det-total">
              <dt>Estimativa mensal</dt>
              <dd>{{ formatUSD(r.usd, 2) }} ({{ formatBRL(r.brl) }})</dd>
            </div>
          </dl>
          <p class="llm-det-note">{{ r.notaCache }}.</p>
        </div>
      </article>
    </div>

    <div class="llm-media-ref">
      <strong>Referência para mídia multimodal na API Google (além de texto):</strong>
      <ul>
        <li><strong>Narração (Gemini Flash/Pro TTS):</strong> ~US$ 0,01 a US$ 0,027 por minuto de áudio gerado (ou R$ 0 para testar no Free Tier do Google AI Studio).</li>
        <li><strong>Imagens (Nano Banana / Gemini Image):</strong> ~US$ 0,034 a US$ 0,15 por imagem (0,5K a 4K).</li>
        <li><strong>Vídeo + áudio nativo (Gemini Omni Flash / Genie 4):</strong> US$ 17,50/1M tokens de saída (~US$ 0,07–0,10 por segundo em 720p). Para criação visual manual, os <strong>créditos do Google Flow</strong> (50/dia grátis ou planos Plus/Pro/Ultra) costumam ser mais previsíveis.</li>
      </ul>
    </div>

    <div class="llm-callout">
      <strong>Atenção — Planos Google AI (Plus/Pro/Ultra) vs. Gemini API:</strong> a assinatura pessoal (Google AI Pro por R$ 96,99/mês) cobre o app <strong>Gemini</strong>, <strong>NotebookLM</strong>, <strong>Workspace pessoal</strong> e créditos do <strong>Google Flow</strong>, mas <strong>não substitui o faturamento da Gemini API</strong> para automações e apps externos. Já o <strong>Free Tier do AI Studio</strong> é gratuito, porém seus envios podem ser usados para aprimorar produtos do Google (prefira Paid Tier para dados sensíveis). Veja detalhes em <a :href="withBase('/01-ecossistema-e-planos/privacidade-synthid-e-etica')">Privacidade, SynthID e ética</a>.
    </div>
  </div>
</template>

<style scoped>
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.llm-calc {
  margin: 1.25rem 0 1.5rem;
  padding: 1.15rem;
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  border: 1.5px solid var(--vp-c-border);
  max-width: 100%;
  box-sizing: border-box;
}

.llm-head strong {
  font-size: 1.06rem;
  color: var(--vp-c-text-1);
}

.llm-head p {
  margin: 0.3rem 0 0.9rem;
  font-size: 0.88rem;
  line-height: 1.5;
  color: var(--vp-c-text-2);
}

.llm-hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  gap: 0.9rem;
  margin-bottom: 0.85rem;
  align-items: stretch;
}

.llm-question-box,
.llm-live-box {
  padding: 0.95rem 1rem;
  border-radius: 10px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-border);
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.llm-live-box {
  border-left: 4px solid var(--vp-c-brand-1);
  transition: background-color 0.25s ease;
}

.llm-live-box.updated {
  background: var(--vp-c-brand-soft);
}

.llm-step-label {
  display: block;
  font-size: 0.76rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--vp-c-brand-1);
}

.llm-presets {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.llm-preset-btn {
  min-height: 40px;
  padding: 0.3rem 0.72rem;
  border-radius: 999px;
  border: 1.5px solid var(--vp-c-border);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
}

.llm-preset-btn:hover {
  border-color: var(--vp-c-brand-1);
}

.llm-preset-btn.active {
  background: var(--ipc-solid-bg);
  border-color: var(--ipc-solid-border);
  color: var(--ipc-solid-text);
  font-weight: 700;
}

.llm-live-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.45rem;
}

.llm-model-pick select {
  min-height: 36px;
  padding: 0.25rem 0.55rem;
  border-radius: 6px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 0.82rem;
  font-weight: 600;
  max-width: 100%;
}

.llm-live-value {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.llm-live-brl {
  font-size: clamp(1.65rem, 3.8vw, 2.05rem);
  font-weight: 800;
  line-height: 1.1;
  color: var(--vp-c-text-1);
}

.llm-live-brl small {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--vp-c-text-2);
}

.llm-live-usd {
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--vp-c-text-2);
}

.llm-live-context,
.llm-live-range {
  margin: 0 !important;
  font-size: 0.83rem;
  line-height: 1.45;
  color: var(--vp-c-text-2);
}

.llm-premissas-btn {
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  min-height: 44px;
  padding: 0.5rem 0.9rem;
  margin-bottom: 0.95rem;
  border-radius: 8px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  color: var(--vp-c-brand-1);
  font-size: 0.84rem;
  font-weight: 700;
  cursor: pointer;
  text-align: left;
}

.llm-premissas-btn:hover {
  border-color: var(--vp-c-brand-1);
}

.llm-premissas-panel {
  padding: 0.95rem 1rem;
  margin-bottom: 1rem;
  border-radius: 10px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-border);
}

.llm-glossary-inline {
  margin: 0 0 0.85rem !important;
  padding: 0.55rem 0.75rem;
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
  font-size: 0.82rem;
  line-height: 1.45;
  color: var(--vp-c-text-2);
}

.llm-controls {
  display: grid;
  gap: 0.8rem;
  margin-bottom: 0.8rem;
}

.llm-field {
  display: flex;
  flex-direction: column;
  gap: 0.28rem;
  font-size: 0.88rem;
}

.llm-field input[type='range'] {
  width: 100%;
  min-height: 32px;
}

.llm-field small {
  font-size: 0.79rem;
  line-height: 1.42;
  color: var(--vp-c-text-2);
}

.llm-cache-box {
  display: grid;
  gap: 0.75rem;
  padding: 0.85rem;
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
  border: 1px dashed var(--vp-c-border);
}

.llm-toggles {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem 1.1rem;
  padding-top: 0.25rem;
}

.llm-check {
  display: flex;
  align-items: flex-start;
  gap: 0.45rem;
  font-size: 0.85rem;
  line-height: 1.4;
  cursor: pointer;
}

.llm-fx {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.84rem;
}

.llm-fx input {
  width: 72px;
  min-height: 36px;
  padding: 0.2rem 0.45rem;
  border-radius: 6px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
}

.llm-summary {
  padding: 0.6rem 0.8rem;
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
  font-size: 0.82rem;
  color: var(--vp-c-text-2);
}

.llm-plans-strip {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.55rem;
  margin-bottom: 1rem;
}

.llm-plan-chip {
  padding: 0.65rem 0.75rem;
  border-radius: 8px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-border);
  display: flex;
  flex-direction: column;
  gap: 0.18rem;
}

.llm-plan-chip strong {
  font-size: 0.82rem;
  color: var(--vp-c-text-1);
}

.llm-plan-chip span {
  font-size: 0.75rem;
  line-height: 1.38;
  color: var(--vp-c-text-2);
}

.llm-subhead {
  margin: 0.4rem 0 0.65rem !important;
  font-size: 0.94rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.llm-desktop-only {
  display: block;
}

.llm-mobile-only {
  display: none;
}

.llm-table {
  display: table !important;
  width: 100%;
  border-collapse: collapse;
  font-size: 0.84rem;
  background: var(--vp-c-bg);
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid var(--vp-c-border);
  margin: 0 !important;
}

.llm-table th,
.llm-table td {
  padding: 0.65rem 0.7rem;
  border-bottom: 1px solid var(--vp-c-divider);
  text-align: left;
  vertical-align: top;
}

.llm-table th {
  font-size: 0.74rem;
  text-transform: uppercase;
  color: var(--vp-c-text-2);
  background: var(--vp-c-bg-soft);
}

.llm-table tr.is-featured {
  background: var(--vp-c-brand-soft);
}

.llm-sub {
  display: block;
  font-size: 0.76rem;
  color: var(--vp-c-text-2);
  margin-top: 0.15rem;
}

.llm-rates span,
.llm-breakdown span {
  display: block;
  font-size: 0.78rem;
  white-space: nowrap;
}

.llm-price strong {
  display: block;
  font-size: 0.98rem;
  color: var(--vp-c-text-1);
}

.llm-warn {
  display: block;
  margin-top: 0.25rem;
  font-size: 0.76rem;
  color: #b45309;
}

.dark .llm-warn {
  color: #fcd34d;
}

.llm-badge {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.16rem 0.55rem;
  border-radius: 999px;
}

.llm-badge.cheap {
  background: rgba(16, 185, 129, 0.15);
  color: #047857;
}

.dark .llm-badge.cheap {
  color: #6ee7b7;
}

.llm-badge.expensive {
  background: rgba(239, 68, 68, 0.14);
  color: #b91c1c;
}

.dark .llm-badge.expensive {
  color: #fca5a5;
}

.llm-card {
  padding: 0.85rem 0.9rem;
  border-radius: 10px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-border);
  margin-bottom: 0.6rem;
}

.llm-card.is-featured {
  border-color: var(--vp-c-brand-1);
}

.llm-card-top {
  display: flex;
  justify-content: space-between;
  gap: 0.6rem;
  align-items: flex-start;
}

.llm-card-cost {
  text-align: right;
  flex-shrink: 0;
}

.llm-card-cost strong {
  display: block;
  font-size: 1.05rem;
}

.llm-card-cost span {
  font-size: 0.76rem;
  color: var(--vp-c-text-2);
}

.llm-card-foot {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
  margin-top: 0.6rem;
}

.llm-det-btn {
  min-height: 36px;
  padding: 0.25rem 0.7rem;
  border-radius: 6px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
}

.llm-det-panel {
  margin-top: 0.65rem;
  padding-top: 0.65rem;
  border-top: 1px solid var(--vp-c-divider);
}

.llm-det-list {
  margin: 0;
  display: grid;
  gap: 0.35rem;
  font-size: 0.82rem;
}

.llm-det-list > div {
  display: flex;
  justify-content: space-between;
  gap: 0.5rem;
}

.llm-det-list dt {
  margin: 0;
  color: var(--vp-c-text-2);
}

.llm-det-list dd {
  margin: 0;
  font-weight: 600;
}

.llm-det-total dt,
.llm-det-total dd {
  color: var(--vp-c-text-1);
  font-weight: 700;
}

.llm-det-note {
  margin: 0.4rem 0 0 !important;
  font-size: 0.77rem;
  color: var(--vp-c-text-2);
}

.llm-media-ref {
  margin-top: 1rem;
  padding: 0.85rem 0.95rem;
  border-radius: 10px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-border);
  font-size: 0.83rem;
  line-height: 1.5;
}

.llm-media-ref ul {
  margin: 0.45rem 0 0 !important;
  padding-left: 1.15rem;
}

.llm-callout {
  margin-top: 0.85rem;
  padding: 0.75rem 0.9rem;
  border-radius: 8px;
  background: var(--vp-c-bg);
  border-left: 3px solid #f59e0b;
  font-size: 0.83rem;
  line-height: 1.5;
}

@media (max-width: 860px) {
  .llm-calc {
    padding: 0.8rem;
  }

  .llm-head p {
    margin: 0.25rem 0 0.65rem;
    font-size: 0.84rem;
    line-height: 1.42;
  }

  .llm-hero-grid {
    grid-template-columns: 1fr;
    gap: 0.6rem;
    margin-bottom: 0.7rem;
  }

  .llm-question-box,
  .llm-live-box {
    padding: 0.78rem 0.85rem;
    gap: 0.5rem;
  }

  .llm-preset-btn {
    min-height: 36px;
    padding: 0.25rem 0.62rem;
    font-size: 0.8rem;
  }

  .llm-plans-strip {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .llm-desktop-only {
    display: none;
  }

  .llm-mobile-only {
    display: block;
  }
}

@media (max-width: 480px) {
  .llm-plans-strip {
    grid-template-columns: 1fr;
  }
}
</style>
