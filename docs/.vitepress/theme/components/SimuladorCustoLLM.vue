<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { withBase } from 'vitepress'

const tarefasMes = ref(40)
const tokensEntradaPorTarefa = ref(4000)
const tokensSaidaPorTarefa = ref(1500)
const usarCaching = ref(true)
const pctContextoFixo = ref(65)
const chamadasPorSessaoCache = ref(4)
const cambio = ref(5.8)

const detalhesAbertos = ref<Record<string, boolean>>({})
const mostrarLocal = ref(false)
const recemAtualizado = ref(false)
let highlightTimer: ReturnType<typeof setTimeout> | null = null

const toggleDetalhe = (id: string) => {
  detalhesAbertos.value[id] = !detalhesAbertos.value[id]
}

interface ModeloAPI {
  id: string
  nome: string
  provedor: string
  modalidade: string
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

const modelosNuvem: ModeloAPI[] = [
  {
    id: 'deepseek-v4-flash',
    nome: 'DeepSeek V4.1 Flash',
    provedor: 'DeepSeek API',
    modalidade: 'Off-Peak (em horário Peak as tarifas dobram)',
    inputPor1M: 0.15,
    cacheWritePor1M: 0.15,
    cacheReadPor1M: 0.003,
    outputPor1M: 0.6,
    minPrefixTokens: 64,
    notaCache: 'Cache automático: gravação 1× (US$ 0,15) · leitura US$ 0,003/1M',
    fonteNome: 'DeepSeek Pricing',
    fonteUrl: 'https://api-docs.deepseek.com/quick_start/pricing',
    dataConsulta: '2026-11-29'
  },
  {
    id: 'deepseek-v4-pro',
    nome: 'DeepSeek V4 Pro',
    provedor: 'DeepSeek API',
    modalidade: 'Off-Peak (em horário Peak as tarifas dobram)',
    inputPor1M: 0.66,
    cacheWritePor1M: 0.66,
    cacheReadPor1M: 0.022,
    outputPor1M: 1.98,
    minPrefixTokens: 64,
    notaCache: 'Cache automático: gravação 1× (US$ 0,66) · leitura US$ 0,022/1M',
    fonteNome: 'DeepSeek Pricing',
    fonteUrl: 'https://api-docs.deepseek.com/quick_start/pricing',
    dataConsulta: '2026-11-29'
  },
  {
    id: 'gemini-3-8-flash',
    nome: 'Gemini 3.8 Flash',
    provedor: 'Google Gemini API',
    modalidade: 'Paid Tier — tarifa introdutória até 31/12/2026',
    inputPor1M: 0.75,
    cacheWritePor1M: 0.75,
    cacheReadPor1M: 0.075,
    outputPor1M: 3.75,
    minPrefixTokens: 1024,
    notaCache:
      'Cache implícito sem taxa extra de gravação (explícito cobra ~US$ 0,50/1M/h); em 01/01/2027 sobe para US$ 1,50 / US$ 0,15 / US$ 7,50',
    fonteNome: 'Gemini API Pricing',
    fonteUrl: 'https://ai.google.dev/gemini-api/docs/pricing',
    dataConsulta: '2026-11-29'
  },
  {
    id: 'gpt-6-2-sol',
    nome: 'GPT-6.2 Sol',
    provedor: 'OpenAI API',
    modalidade: 'Standard (prompts ≤272K tokens; TTL 30 min)',
    inputPor1M: 2.0,
    cacheWritePor1M: 2.5,
    cacheReadPor1M: 0.1,
    outputPor1M: 10.0,
    minPrefixTokens: 1024,
    notaCache:
      'Gravação 1,25× (US$ 2,50 em TTL 30m; US$ 5,00 em TTL 12h) · leitura 0,05× (US$ 0,10/1M)',
    fonteNome: 'OpenAI API Pricing',
    fonteUrl: 'https://developers.openai.com/api/docs/pricing',
    dataConsulta: '2026-11-29'
  },
  {
    id: 'claude-sonnet-5-5',
    nome: 'Claude Sonnet 5.5',
    provedor: 'Anthropic API',
    modalidade: 'Standard (TTL 5 min)',
    inputPor1M: 2.0,
    cacheWritePor1M: 2.5,
    cacheReadPor1M: 0.1,
    outputPor1M: 10.0,
    minPrefixTokens: 1024,
    notaCache:
      'Gravação 1,25× (US$ 2,50 em TTL 5m; US$ 4,00 em TTL 1h) · leitura 0,05× (US$ 0,10/1M)',
    fonteNome: 'Anthropic Pricing',
    fonteUrl: 'https://platform.claude.com/docs/en/about-claude/pricing',
    dataConsulta: '2026-11-29'
  },
  {
    id: 'gemini-4-carbon',
    nome: 'Gemini 4 Carbon',
    provedor: 'Google Gemini API',
    modalidade: 'Paid Tier — promocional até 30/11/2026 (dobra em 01/12/2026)',
    inputPor1M: 2.0,
    cacheWritePor1M: 2.0,
    cacheReadPor1M: 0.1,
    outputPor1M: 10.0,
    minPrefixTokens: 4096,
    notaCache:
      'Cache implícito exige prefixo ≥4.096 tokens (leitura US$ 0,10/1M); em 01/12/2026 sobe para US$ 4,00 / US$ 0,20 / US$ 20,00',
    fonteNome: 'Gemini API Pricing',
    fonteUrl: 'https://ai.google.dev/gemini-api/docs/pricing',
    dataConsulta: '2026-11-29'
  },
  {
    id: 'grok-4-7',
    nome: 'Grok 4.7',
    provedor: 'xAI API',
    modalidade: 'Standard (<200K tokens; acima dobra)',
    inputPor1M: 2.0,
    cacheWritePor1M: 2.0,
    cacheReadPor1M: 0.5,
    outputPor1M: 6.0,
    minPrefixTokens: 1024,
    notaCache: 'Cache nativo: gravação 1× (US$ 2,00) · leitura US$ 0,50/1M',
    fonteNome: 'xAI Docs (tarifa pública)',
    fonteUrl: 'https://console.x.ai',
    dataConsulta: '2026-11-29'
  },
  {
    id: 'claude-opus-5-5',
    nome: 'Claude Opus 5.5',
    provedor: 'Anthropic API',
    modalidade: 'Standard (TTL 5 min)',
    inputPor1M: 4.0,
    cacheWritePor1M: 5.0,
    cacheReadPor1M: 0.2,
    outputPor1M: 20.0,
    minPrefixTokens: 1024,
    notaCache:
      'Gravação 1,25× (US$ 5,00 em TTL 5m; US$ 8,00 em TTL 1h) · leitura 0,05× (US$ 0,20/1M)',
    fonteNome: 'Anthropic Pricing',
    fonteUrl: 'https://platform.claude.com/docs/en/about-claude/pricing',
    dataConsulta: '2026-11-29'
  },
  {
    id: 'claude-fable-5-2',
    nome: 'Claude Fable 5.2',
    provedor: 'Anthropic API',
    modalidade: 'Flagship (TTL 5 min)',
    inputPor1M: 8.0,
    cacheWritePor1M: 10.0,
    cacheReadPor1M: 0.2,
    outputPor1M: 40.0,
    minPrefixTokens: 1024,
    notaCache:
      'Gravação 1,25× (US$ 10,00 em TTL 5m; US$ 16,00 em TTL 1h) · leitura 0,025× (US$ 0,20/1M)',
    fonteNome: 'Anthropic Pricing',
    fonteUrl: 'https://platform.claude.com/docs/en/about-claude/pricing',
    dataConsulta: '2026-11-29'
  }
]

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

const assinaturaMensalUSD = 20
const assinaturaMensalBRL = computed(() => assinaturaMensalUSD * cambio.value)

const resultadosNuvem = computed(() =>
  modelosNuvem.map((m) => {
    const cacheElegivel =
      usarCaching.value &&
      m.inputPor1M > 0 &&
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

    const custoEntradaComumUSD = (entradaComumTokens / 1_000_000) * m.inputPor1M
    const custoGravacaoUSD = (gravacaoTokens / 1_000_000) * m.cacheWritePor1M
    const custoLeituraUSD = (leituraTokens / 1_000_000) * m.cacheReadPor1M
    const custoSaidaUSD = (totalSaidaTokens.value / 1_000_000) * m.outputPor1M

    const usd = custoEntradaComumUSD + custoGravacaoUSD + custoLeituraUSD + custoSaidaUSD
    const brl = usd * cambio.value
    const diferencaPct = Math.round((1 - usd / assinaturaMensalUSD) * 100)

    const motivoSemCache =
      usarCaching.value && !cacheElegivel
        ? prefixoTokensPorChamada.value < m.minPrefixTokens
          ? `Prefixo (${prefixoTokensPorChamada.value.toLocaleString('pt-BR')} tok) abaixo do mínimo (${m.minPrefixTokens.toLocaleString('pt-BR')} tok) — cobrado como entrada comum`
          : 'Sem reuso na sessão (1 chamada/sessão) — cobrado como entrada comum'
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
      diferencaPct
    }
  })
)

watch(
  [
    tarefasMes,
    tokensEntradaPorTarefa,
    tokensSaidaPorTarefa,
    usarCaching,
    pctContextoFixo,
    chamadasPorSessaoCache,
    cambio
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

const labelRef20 = (usd: number, diferencaPct: number) => {
  if (usd > assinaturaMensalUSD) return 'Acima de US$ 20/mês'
  if (diferencaPct >= 100 && usd > 0) return '>99% menor que US$ 20'
  return `${diferencaPct}% menor que US$ 20`
}
</script>

<template>
  <div class="llm-calc">
    <div class="llm-head">
      <strong>Simulador de Custo de API na Nuvem (Entrada, Cache e Saída)</strong>
      <p>
        Compare quanto custaria usar modelos na nuvem por API (cobrança por uso) em reais frente à referência de uma assinatura de chat de <strong>US$ 20/mês</strong>. Tarifas oficiais consultadas em <strong>2026-11-29</strong>.
      </p>
    </div>

    <div class="llm-controls">
      <label class="llm-field">
        <span>Chamadas (tarefas) por mês: <strong>{{ tarefasMes }}</strong></span>
        <input v-model.number="tarefasMes" type="range" min="4" max="400" step="4" />
        <small>Ex.: 40 chamadas ≈ 4 vídeos longos por mês com pesquisa, roteiro, revisão e adaptações.</small>
      </label>

      <label class="llm-field">
        <span>Entrada total por chamada: <strong>{{ tokensEntradaPorTarefa.toLocaleString('pt-BR') }} tokens</strong> (~{{ Math.round(tokensEntradaPorTarefa * 0.72).toLocaleString('pt-BR') }} palavras)</span>
        <input v-model.number="tokensEntradaPorTarefa" type="range" min="1000" max="30000" step="500" />
        <small>Inclui seu Manual de Tom de Voz, instruções fixas e o texto/pesquisa variável do dia.</small>
      </label>

      <label class="llm-field">
        <span>Saída média por chamada: <strong>{{ tokensSaidaPorTarefa.toLocaleString('pt-BR') }} tokens</strong> (~{{ Math.round(tokensSaidaPorTarefa * 0.72).toLocaleString('pt-BR') }} palavras)</span>
        <input v-model.number="tokensSaidaPorTarefa" type="range" min="300" max="8000" step="100" />
        <small>Um roteiro de 10 minutos tem ~1.500 palavras (~2.100 tokens). Em modelos com raciocínio ativo, tokens extras de pensamento também entram na saída.</small>
      </label>

      <div class="llm-toggles">
        <label class="llm-check">
          <input v-model="usarCaching" type="checkbox" />
          <span>Simular <strong>reaproveitamento de cache</strong> (prefixo fixo idêntico dentro da janela do provedor)</span>
        </label>
        <label class="llm-fx">
          <span>Câmbio (R$/US$):</span>
          <input v-model.number="cambio" type="number" min="4" max="9" step="0.1" />
        </label>
      </div>

      <div v-if="usarCaching" class="llm-cache-box">
        <label class="llm-field">
          <span>Parcela de contexto fixo reutilizável no início do pedido: <strong>{{ pctContextoFixo }}%</strong> ({{ prefixoTokensPorChamada.toLocaleString('pt-BR') }} tokens fixos + {{ variaveisTokensPorChamada.toLocaleString('pt-BR') }} variáveis)</span>
          <input v-model.number="pctContextoFixo" type="range" min="20" max="85" step="5" />
        </label>
        <label class="llm-field">
          <span>Chamadas seguidas na mesma janela de cache (TTL) por sessão: <strong>{{ chamadasPorSessaoCache }}</strong> (1 gravação + {{ Math.max(0, chamadasPorSessaoCache - 1) }} leituras)</span>
          <input v-model.number="chamadasPorSessaoCache" type="range" min="1" max="20" step="1" />
          <small>Só se aplica quando você faz chamadas seguidas com o mesmo prefixo exato dentro do TTL do provedor (ex.: 5 min na Anthropic, 30 min na OpenAI).</small>
        </label>
      </div>
    </div>

    <div
      class="llm-summary"
      :class="{ updated: recemAtualizado }"
      role="status"
      aria-live="polite"
    >
      <strong>Volume mensal simulado ({{ tarefasMes }} chamadas · câmbio {{ formatBRL(cambio) }}):</strong>
      {{ formatM(totalEntradaTokens) }} tokens de entrada
      <template v-if="usarCaching">
        ({{ formatM(tarefasMes * variaveisTokensPorChamada) }} variáveis +
        {{ formatM(gravacoesCacheMes * prefixoTokensPorChamada) }} gravação em {{ gravacoesCacheMes }} sessões +
        {{ formatM(leiturasCacheMes * prefixoTokensPorChamada) }} leitura em {{ leiturasCacheMes }} chamadas)
      </template>
      + {{ formatM(totalSaidaTokens) }} tokens de saída.
      Referência de 1 assinatura de chat: <strong>{{ formatBRL(assinaturaMensalBRL) }}/mês (US$ 20)</strong>.
    </div>

    <h4 class="llm-subhead">Serviços de API na nuvem (ordenados por faixa de tarifa)</h4>

    <!-- Versão tabela para telas largas -->
    <div class="llm-desktop-only">
      <table class="llm-table">
        <thead>
          <tr>
            <th>Modelo (Provedor e Modalidade)</th>
            <th>Tarifas / 1M (Entr. · Grav. · Leit. · Saída)</th>
            <th>Composição (US$)</th>
            <th>Estimativa / mês</th>
            <th>Ref. US$ 20 (chat)</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="r in resultadosNuvem" :key="`tbl-${r.id}`">
            <td>
              <strong>{{ r.nome }}</strong>
              <span class="llm-sub">{{ r.provedor }} · {{ r.modalidade }}</span>
              <span class="llm-sub">
                Fonte: <a :href="r.fonteUrl" target="_blank" rel="noopener">{{ r.fonteNome }}</a> ({{ r.dataConsulta }})
              </span>
              <span v-if="r.motivoSemCache" class="llm-warn">{{ r.motivoSemCache }}</span>
            </td>
            <td class="llm-rates">
              <span>Entr.: {{ formatUSD(r.inputPor1M, 2) }}</span>
              <span>Grav.: {{ formatUSD(r.cacheWritePor1M, 2) }}</span>
              <span>Leit.: {{ formatUSD(r.cacheReadPor1M, 3) }}</span>
              <span>Saída: {{ formatUSD(r.outputPor1M, 2) }}</span>
            </td>
            <td class="llm-breakdown">
              <span>Entr.: {{ formatUSD(r.custoEntradaComumUSD, 3) }}</span>
              <span>Grav.: {{ formatUSD(r.custoGravacaoUSD, 3) }}</span>
              <span>Leit.: {{ formatUSD(r.custoLeituraUSD, 3) }}</span>
              <span>Saída: {{ formatUSD(r.custoSaidaUSD, 3) }}</span>
            </td>
            <td class="llm-price" :class="{ flash: recemAtualizado }">
              <strong>{{ formatBRL(r.brl) }}</strong>
              <span class="llm-sub">{{ formatUSD(r.usd, 2) }}</span>
            </td>
            <td>
              <span
                class="llm-badge"
                :class="r.usd <= assinaturaMensalUSD ? 'cheap' : 'expensive'"
              >
                {{ labelRef20(r.usd, r.diferencaPct) }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Versão em cartões para celular/tablet (sem rolagem horizontal) -->
    <div class="llm-mobile-only">
      <article
        v-for="r in resultadosNuvem"
        :key="`card-${r.id}`"
        class="llm-card"
        :class="{ flash: recemAtualizado }"
      >
        <div class="llm-card-top">
          <div class="llm-card-id">
            <strong class="llm-card-name">{{ r.nome }}</strong>
            <span class="llm-card-prov">{{ r.provedor }} · {{ r.modalidade }}</span>
          </div>
          <div class="llm-card-cost">
            <strong class="llm-card-brl">{{ formatBRL(r.brl) }}</strong>
            <span class="llm-card-usd">{{ formatUSD(r.usd, 2) }}/mês</span>
          </div>
        </div>

        <div class="llm-card-foot">
          <span
            class="llm-badge"
            :class="r.usd <= assinaturaMensalUSD ? 'cheap' : 'expensive'"
          >
            {{ labelRef20(r.usd, r.diferencaPct) }}
          </span>

          <button
            type="button"
            class="llm-detail-btn"
            :aria-expanded="Boolean(detalhesAbertos[r.id])"
            :aria-controls="`calc-detail-${r.id}`"
            @click="toggleDetalhe(r.id)"
          >
            {{ detalhesAbertos[r.id] ? 'Ocultar cálculo' : 'Ver cálculo' }}
          </button>
        </div>

        <p v-if="r.motivoSemCache" class="llm-warn">{{ r.motivoSemCache }}</p>

        <div
          v-if="detalhesAbertos[r.id]"
          :id="`calc-detail-${r.id}`"
          class="llm-card-details"
        >
          <p class="llm-det-meta">
            <strong>Premissas:</strong> {{ tarefasMes }} chamadas/mês ·
            {{ formatM(totalEntradaTokens) }} entrada ·
            {{ formatM(totalSaidaTokens) }} saída · câmbio {{ formatBRL(cambio) }}/US$.
          </p>

          <dl class="llm-det-list">
            <div>
              <dt>Entrada comum ({{ formatUSD(r.inputPor1M, 2) }}/1M)</dt>
              <dd>{{ formatUSD(r.custoEntradaComumUSD, 3) }}</dd>
            </div>
            <div>
              <dt>Gravação de cache ({{ formatUSD(r.cacheWritePor1M, 2) }}/1M)</dt>
              <dd>{{ formatUSD(r.custoGravacaoUSD, 3) }}</dd>
            </div>
            <div>
              <dt>Leitura de cache ({{ formatUSD(r.cacheReadPor1M, 3) }}/1M)</dt>
              <dd>{{ formatUSD(r.custoLeituraUSD, 3) }}</dd>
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
          <p class="llm-det-note">
            Estimativa sujeita a variação de câmbio, tamanho real dos prompts e tokens extras de raciocínio.
            Fonte: <a :href="r.fonteUrl" target="_blank" rel="noopener">{{ r.fonteNome }}</a> ({{ r.dataConsulta }}).
          </p>
        </div>
      </article>
    </div>

    <!-- Opção local separada e opcional -->
    <div class="llm-local-box">
      <div class="llm-local-head">
        <div>
          <strong>Alternativa opcional: executar modelos localmente no seu computador</strong>
          <p>
            No <strong>Ollama</strong> (ex.: Qwen3 ou Gemma 3), a tarifa de API é <strong>R$ 0</strong>, mas isso <strong>não representa o custo total</strong>: você precisa de computador compatível (RAM ou placa de vídeo), espaço em disco e energia elétrica.
          </p>
        </div>
        <button
          type="button"
          class="llm-local-btn"
          :aria-expanded="mostrarLocal"
          aria-controls="llm-local-panel"
          @click="mostrarLocal = !mostrarLocal"
        >
          {{ mostrarLocal ? 'Ocultar opção local' : 'Ver detalhes da opção local' }}
        </button>
      </div>

      <div v-if="mostrarLocal" id="llm-local-panel" class="llm-local-panel">
        <ul>
          <li><strong>Tarifa por token / API:</strong> R$ 0 (o modelo roda na sua máquina, sem enviar textos pela internet).</li>
          <li><strong>Custos reais que não aparecem na tarifa:</strong> investimento em computador/GPU (se você ainda não tiver), consumo de energia elétrica durante o uso e tempo de configuração.</li>
          <li><strong>Quando considerar:</strong> se você já tem equipamento compatível ou precisa de privacidade offline. Veja requisitos e guias em <a :href="withBase('/ia-local/')">IA local no computador</a>.</li>
        </ul>
      </div>
    </div>

    <div class="llm-callout">
      <strong>Atenção sobre Chat vs. Automação:</strong> a referência de US$ 20/mês vale apenas para comparar uso interativo no chat. Se o seu processo depende de <strong>automação via API</strong> (como fluxos no <strong>n8n</strong>, scripts locais ou bots), uma assinatura de Chat (ChatGPT Plus, Claude Pro ou Gemini Advanced) <strong>não inclui acesso à API</strong> — você continua precisando de chave e cobrança por API separadamente.
    </div>

    <p class="llm-note">
      Tarifas verificadas em 2026-11-29 para o plano padrão sem sobretaxa de contexto longo (&gt;200K–272K tokens), sem armazenamento de cache explícito por hora no Gemini e sem contabilizar <em>thinking tokens</em> extras em modos de raciocínio profundo. Sempre confira a tabela oficial antes de rodar lotes grandes.
    </p>
  </div>
</template>

<style scoped>
.llm-calc {
  margin: 1.5rem 0;
  padding: 1.2rem;
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  max-width: 100%;
  box-sizing: border-box;
  scroll-margin-top: 84px;
}

.llm-head p {
  margin: 0.35rem 0 1rem;
  font-size: 0.88rem;
  line-height: 1.5;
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

.llm-field input[type='range'] {
  width: 100%;
}

.llm-field small {
  font-size: 0.79rem;
  line-height: 1.4;
  color: var(--vp-c-text-2);
}

.llm-cache-box {
  display: grid;
  gap: 0.75rem;
  padding: 0.85rem;
  border-radius: 8px;
  background: var(--vp-c-bg);
  border: 1px dashed var(--vp-c-border);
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
  align-items: flex-start;
  gap: 0.45rem;
  font-size: 0.85rem;
  line-height: 1.4;
  cursor: pointer;
}

.llm-check input {
  margin-top: 0.2rem;
}

.llm-fx {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.84rem;
}

.llm-fx input {
  width: 4.6rem;
  padding: 0.28rem 0.45rem;
  border-radius: 6px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
}

.llm-summary {
  padding: 0.7rem 0.85rem;
  margin-bottom: 1rem;
  border-radius: 8px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-left: 3px solid var(--vp-c-brand-1);
  font-size: 0.84rem;
  line-height: 1.5;
  transition: background-color 0.25s ease, border-color 0.25s ease;
}

.llm-summary.updated {
  background: var(--vp-c-brand-soft);
}

.llm-subhead {
  margin: 0 0 0.75rem !important;
  font-size: 0.94rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

/* Desktop table */
.llm-desktop-only {
  display: block;
  overflow-x: auto;
}

.llm-mobile-only {
  display: none;
}

.llm-table {
  display: table !important;
  width: 100%;
  border-collapse: collapse;
  font-size: 0.82rem;
  margin: 0;
}

.llm-table th,
.llm-table td {
  padding: 0.55rem 0.6rem;
  border-bottom: 1px solid var(--vp-c-divider);
  text-align: left;
  vertical-align: top;
}

.llm-sub {
  display: block;
  font-size: 0.74rem;
  color: var(--vp-c-text-2);
  margin-top: 0.15rem;
}

.llm-warn {
  display: block;
  font-size: 0.76rem;
  line-height: 1.4;
  color: #b45309;
  margin: 0.35rem 0 0;
}

.dark .llm-warn {
  color: #fbbf24;
}

.llm-rates span,
.llm-breakdown span {
  display: block;
  font-size: 0.75rem;
  white-space: nowrap;
}

.llm-price {
  white-space: nowrap;
  transition: background-color 0.25s ease;
}

.llm-price.flash {
  background: var(--vp-c-brand-soft);
}

.llm-badge {
  display: inline-block;
  padding: 0.22rem 0.55rem;
  border-radius: 999px;
  font-size: 0.74rem;
  font-weight: 700;
  line-height: 1.3;
}

.llm-badge.cheap {
  background: rgba(16, 185, 129, 0.14);
  color: #047857;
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

/* Mobile cards */
.llm-card {
  padding: 0.9rem;
  border-radius: 10px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-border);
  margin-bottom: 0.7rem;
  transition: border-color 0.25s ease, background-color 0.25s ease;
}

.llm-card.flash {
  border-color: var(--vp-c-brand-1);
}

.llm-card-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 0.65rem;
}

.llm-card-id {
  min-width: 0;
  flex: 1;
}

.llm-card-name {
  display: block;
  font-size: 0.96rem;
  line-height: 1.3;
  color: var(--vp-c-text-1);
  overflow-wrap: anywhere;
}

.llm-card-prov {
  display: block;
  font-size: 0.78rem;
  line-height: 1.35;
  color: var(--vp-c-text-2);
  margin-top: 0.15rem;
}

.llm-card-cost {
  text-align: right;
  flex-shrink: 0;
}

.llm-card-brl {
  display: block;
  font-size: 1.08rem;
  font-weight: 800;
  color: var(--vp-c-brand-1);
  line-height: 1.2;
}

.llm-card-usd {
  display: block;
  font-size: 0.76rem;
  color: var(--vp-c-text-2);
  margin-top: 0.1rem;
}

.llm-card-foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-top: 0.65rem;
  padding-top: 0.6rem;
  border-top: 1px solid var(--vp-c-divider);
}

.llm-detail-btn {
  padding: 0.34rem 0.7rem;
  border-radius: 8px;
  border: 1px solid var(--vp-c-brand-1);
  background: transparent;
  color: var(--vp-c-brand-1);
  font-size: 0.8rem;
  font-weight: 700;
  cursor: pointer;
}

.llm-detail-btn:hover {
  background: var(--vp-c-brand-soft);
}

.llm-card-details {
  margin-top: 0.75rem;
  padding-top: 0.7rem;
  border-top: 1px dashed var(--vp-c-border);
  font-size: 0.82rem;
  line-height: 1.45;
}

.llm-det-meta {
  margin: 0 0 0.55rem !important;
  color: var(--vp-c-text-2);
}

.llm-det-list {
  margin: 0 0 0.55rem;
  padding: 0;
}

.llm-det-list > div {
  display: flex;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0.25rem 0;
  border-bottom: 1px solid var(--vp-c-divider);
}

.llm-det-list dt {
  margin: 0;
  color: var(--vp-c-text-2);
  font-weight: 500;
}

.llm-det-list dd {
  margin: 0;
  font-weight: 600;
  color: var(--vp-c-text-1);
  white-space: nowrap;
}

.llm-det-total {
  font-weight: 700;
}

.llm-det-total dt,
.llm-det-total dd {
  color: var(--vp-c-text-1);
  font-weight: 700;
}

.llm-det-note {
  margin: 0.35rem 0 0 !important;
  font-size: 0.77rem;
  color: var(--vp-c-text-2);
}

/* Local optional block */
.llm-local-box {
  margin-top: 1rem;
  padding: 0.9rem;
  border-radius: 10px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-border);
}

.llm-local-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
}

.llm-local-head > div {
  flex: 1 1 240px;
}

.llm-local-head p {
  margin: 0.25rem 0 0 !important;
  font-size: 0.84rem;
  line-height: 1.45;
  color: var(--vp-c-text-2);
}

.llm-local-btn {
  padding: 0.38rem 0.75rem;
  border-radius: 8px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
}

.llm-local-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.llm-local-panel {
  margin-top: 0.7rem;
  padding-top: 0.7rem;
  border-top: 1px solid var(--vp-c-divider);
  font-size: 0.84rem;
  line-height: 1.5;
}

.llm-local-panel ul {
  margin: 0 !important;
  padding-left: 1.1rem;
}

.llm-callout {
  margin-top: 0.9rem;
  padding: 0.75rem 0.9rem;
  border-radius: 8px;
  background: var(--vp-c-bg);
  border-left: 3px solid #f59e0b;
  font-size: 0.83rem;
  line-height: 1.5;
}

.llm-note {
  margin: 0.75rem 0 0;
  font-size: 0.77rem;
  line-height: 1.45;
  color: var(--vp-c-text-2);
}

@media (max-width: 860px) {
  .llm-calc {
    padding: 0.9rem;
  }

  .llm-desktop-only {
    display: none;
  }

  .llm-mobile-only {
    display: block;
  }
}

@media (max-width: 420px) {
  .llm-card-top {
    flex-direction: column;
  }

  .llm-card-cost {
    text-align: left;
  }
}
</style>
