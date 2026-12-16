#!/usr/bin/env node
import { execFileSync } from 'node:child_process'
import { appendFileSync, existsSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import {
  avaliarJanelaMovel12Meses,
  avaliarRecomendacaoVideo,
  calcularCoberturaPorTema,
  detectVideoLanguageBadge,
  ESTADOS_CURADORIA,
  evaluateDeterministic,
  evaluateMetadataOnly,
  fetchYoutubeMetadataAndTranscript,
  fetchYoutubeMetadataOfficialApi,
  fetchYoutubeMetadataOnly,
  getEstadoMeta,
  getYtDlpBin,
  inferTipoConteudo,
  isBotBlockedError,
  isOfficialOrEducationalChannel,
  normalizeEstado,
  priorizarCandidatosDescoberta,
  resolverTopicoVideo,
  resumirBancoVideos,
  runOptionalSemanticAudit,
  searchYoutubeOfficialApi,
  selecionarAlvosDescoberta,
  videoCorrespondeAoGrupo
} from './lib/curadoria-youtube.mjs'

const args = process.argv.slice(2)
const getArg = (prefix, fallback = '') => {
  const found = args.find((a) => a.startsWith(prefix))
  return found ? found.slice(prefix.length) : fallback
}

const maxPerQuery = Number(getArg('--per-query=', '3'))
const maxPerTopic = Number(getArg('--max-per-topic=', '5'))
const limitArg = Number(getArg('--limit=', '12'))
const delayMs = Number(getArg('--delay=', '4500'))
const secaoFilter = getArg('--secao=', '')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean)
const topicoFilter = getArg('--topico=', '')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean)
const forceReaudit = args.includes('--force')
const retryMissing = args.includes('--retry-missing')
const processPending = args.includes('--process-pending')
const metadataOnly = args.includes('--metadata-only')
const focusGaps = args.includes('--focus-gaps')
const regenOnly = args.includes('--regen')
const useAi = args.includes('--ai')

const ytDlpBin = getYtDlpBin()
const buscasPath = resolve('sources/youtube-buscas.json')
const dbPath = resolve('sources/videos-auditados.json')
const docOutPath = resolve('docs/09-biblioteca/videos-google.md')

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

function appendStepSummary(lines) {
  const summaryPath = process.env.GITHUB_STEP_SUMMARY
  if (!summaryPath) return
  try {
    appendFileSync(summaryPath, lines.join('\n') + '\n\n', 'utf8')
  } catch {}
}

function searchYoutubeViaYtDlp(query, count) {
  try {
    const out = execFileSync(
      ytDlpBin,
      ['--flat-playlist', '--dump-json', '--no-warnings', `ytsearch${count}:${query}`],
      { encoding: 'utf8', timeout: 30000, maxBuffer: 25 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'] }
    )
    const items = out
      .trim()
      .split('\n')
      .filter(Boolean)
      .map((line) => JSON.parse(line))
      .map((item) => ({
        videoId: item.id,
        url: `https://www.youtube.com/watch?v=${item.id}`,
        titulo: item.title || 'Sem título',
        canal: item.channel || item.uploader || 'Desconhecido',
        duracao_seg: Number(item.duration || 0),
        data_publicacao: item.upload_date
          ? `${item.upload_date.slice(0, 4)}-${item.upload_date.slice(4, 6)}-${item.upload_date.slice(6, 8)}`
          : null,
        fonte_metadados: 'yt-dlp-flat'
      }))
    return { ok: true, source: 'yt-dlp', items }
  } catch (err) {
    const stderrText = String(err?.stderr || '').trim().split('\n').slice(-2).join(' | ')
    const reason = stderrText || err.message
    console.error(`Erro na busca yt-dlp "${query}": ${reason}`)
    return { ok: false, source: 'yt-dlp', reason, botBlocked: isBotBlockedError(reason), items: [] }
  }
}

function getEffectiveEstado(v) {
  return normalizeEstado(v.estado || v.veredito)
}

function formatCriterioShort(c) {
  if (!c) return 'Não avaliado'
  const map = {
    atendido: '✅ Atendido',
    atendido_com_ressalva: '⚠️ Com ressalva',
    nao_atendido: '❌ Não atendido',
    nao_avaliado: '⏳ Não avaliado'
  }
  return map[c.status] || c.status
}

export function generateDocsPage(db, options = {}) {
  const outPath = options.outPath || docOutPath
  const refDate = options.dataReferencia || db.meta?.atualizado_em || new Date().toISOString().slice(0, 10)
  const buscasConfig =
    options.buscasConfig || (existsSync(buscasPath) ? JSON.parse(readFileSync(buscasPath, 'utf8')) : null)
  const all = Object.values(db.videos || {})
  const byEstado = {
    CONTEUDO_AUDITADO: [],
    TRIAGEM_AUTOMATICA_CONCLUIDA: [],
    EM_REVISAO: [],
    REPROVADO: []
  }

  for (const v of all) {
    const est = getEffectiveEstado(v)
    byEstado[est].push(v)
  }

  const avaliados = new Map(all.map((v) => [v.videoId, avaliarRecomendacaoVideo(v, refDate)]))
  const resumo = resumirBancoVideos(db, refDate)
  const cobertura = buscasConfig ? calcularCoberturaPorTema(db, buscasConfig, refDate) : []

  const revisao32 = all
    .filter((v) => v.revisao_referencia_f8f6339)
    .sort((a, b) => (a.revisao_referencia_f8f6339.ordem || 999) - (b.revisao_referencia_f8f6339.ordem || 999))

  const lines = [
    '---',
    'title: Curadoria de Vídeos Google IA no YouTube (Objetivo → Ferramenta)',
    'description: "Escolha a etapa e o objetivo (ex.: criar vídeo no Google Flow, narração por IA no AI Studio, NotebookLM, Nano Banana 3) para ver vídeos gratuitos do universo Google IA com data de publicação e o que foi conferido."',
    'nivel: todos',
    `ultima_revisao: ${refDate}`,
    'tags: [youtube, google-ia, gemini, flow, veo, whisk, notebooklm, nano-banana, ai-studio, videos]',
    '---',
    '',
    '# Vídeos de Referência — Universo IA Google',
    '',
    'Escolha a etapa e o objetivo abaixo para ver **qual ferramenta Google usar** e os vídeos com **idioma**, **duração**, **publicação**, **revisão** e **o que foi conferido**.',
    '',
    '<CatalogoVideos />',
    '',
    '---',
    '',
    '## Como fazemos a curadoria',
    '',
    'Os vídeos são mantidos na fonte única `sources/videos-auditados.json` pelo script `scripts/pipeline-youtube.mjs`. Os totais e rótulos abaixo são os mesmos exibidos na página inicial:',
    '',
    `- **Total de vídeos no banco:** ${resumo.totalBanco}`,
    `- **📚 Disponíveis para consulta:** **${resumo.disponiveisConsulta}** (${resumo.auditoriaDetalhada} com **${ESTADOS_CURADORIA.CONTEUDO_AUDITADO.rotulo}** + ${resumo.referenciasAprovadas} como **${ESTADOS_CURADORIA.TRIAGEM_AUTOMATICA_CONCLUIDA.rotulo}** · ${resumo.comTestePratico} com teste prático registrado)`,
    `- **⚠️ ${ESTADOS_CURADORIA.EM_REVISAO.rotulo}:** ${resumo.emRevisao}${resumo.antigosForaListagem > 0 ? ` (${resumo.antigosForaListagem} tutoriais antigos >12 meses fora da listagem principal)` : ''}`,
    `- **❌ ${ESTADOS_CURADORIA.REPROVADO.rotulo}s:** ${resumo.reprovados} (descartados por promessa predatória de renda fácil, propaganda enganosa ou funil pesado sem entrega).`,
    '',
    '### Diferença entre aprovação prática, auditoria detalhada e teste prático',
    '',
    `- **${ESTADOS_CURADORIA.TRIAGEM_AUTOMATICA_CONCLUIDA.icone} ${ESTADOS_CURADORIA.TRIAGEM_AUTOMATICA_CONCLUIDA.rotulo}:** passou na curadoria prática (ensina o tema sem promessas irreais nem propaganda enganosa), pronta para consulta — sem exigir teste manual de cada clique.`,
    `- **${ESTADOS_CURADORIA.CONTEUDO_AUDITADO.icone} ${ESTADOS_CURADORIA.CONTEUDO_AUDITADO.rotulo}:** recebeu revisão editorial aprofundada com conferência registrada (ex.: leitura da transcrição para fundamentos ou confronto com a documentação oficial vigente).`,
    '- **Teste prático registrado:** selo exibido apenas quando alguém reproduziu na prática os passos do tutorial na ferramenta atual e registrou a data. Nunca usamos a data de coleta ou build como data de revisão.',
    '- **Atualidade (janela móvel de 12 meses):** tutoriais de interfaces e ferramentas priorizam vídeos publicados nos últimos 12 meses; aulas de **fundamentos duradouros** permanecem disponíveis independentemente do ano quando sua validade está documentada.',
    ''
  ]

  // Metas de cobertura recolhidas dentro de "Como fazemos a curadoria"
  if (cobertura.length > 0) {
    const temasAtendidos = cobertura.filter((c) => c.faltamParaMeta === 0).length
    const temasPtAtendidos = cobertura.filter((c) => c.faltamParaMetaPt === 0).length
    lines.push(
      '<details>',
      `<summary>Ver metas de cobertura por objetivo e ferramenta (${temasAtendidos}/${cobertura.length} com 3+ vídeos · ${temasPtAtendidos}/${cobertura.length} com 2+ em PT)</summary>`,
      '',
      '| Objetivo → Ferramenta | Meta | ✅ Auditoria detalhada | 📚 Referências aprovadas | 🇧🇷 Em Português | Total disponível | Status |',
      '| :--- | :---: | :---: | :---: | :---: | :---: | :--- |'
    )
    for (const c of cobertura) {
      const totalDisp = c.auditados + c.triagem
      const status =
        c.faltamParaMeta > 0
          ? `Faltam ${c.faltamParaMeta}`
          : c.faltamParaMetaPt > 0
            ? `✅ Meta total (falta ${c.faltamParaMetaPt} PT)`
            : '✅ Meta atingida'
      lines.push(
        `| ${c.tema} | ${c.meta} (${c.metaPt} PT) | ${c.auditados} | ${c.triagem} | ${c.prontosPt} | **${totalDisp}** | ${status} |`
      )
    }
    lines.push('', '</details>', '')
  }

  // Histórico detalhado recolhido
  if (revisao32.length > 0) {
    lines.push(
      '<details>',
      `<summary>Ver histórico de revisão detalhada (${revisao32.length} registros históricos)</summary>`,
      '',
      '| # | ID | Vídeo e Canal | Estado atual | Publicação / Nota | Motivo resumido |',
      '| :--- | :--- | :--- | :--- | :--- | :--- |'
    )

    for (const v of revisao32) {
      const r = v.revisao_editorial || {}
      const ref = v.revisao_referencia_f8f6339
      const estMeta = getEstadoMeta(getEffectiveEstado(v))
      const av = avaliados.get(v.videoId)
      const safeTitle = v.titulo.replace(/\|/g, '-')
      const safeCanal = v.canal.replace(/\|/g, '-')
      const motivoClean = (r.motivo || (v.motivos || [])[0] || '').replace(/\|/g, '-')
      const atualidadeCell = `${av.parte_publicacao} · ${av.parte_verificacao}`.replace(/\|/g, '-')
      lines.push(
        `| ${ref.ordem} | \`${v.videoId}\` | [${safeTitle}](${v.url}) — ${safeCanal} | **${estMeta.icone} ${estMeta.rotulo}** | ${atualidadeCell} | ${motivoClean} |`
      )
    }
    lines.push('', '</details>', '')
  }

  const content = lines.join('\n')
  writeFileSync(outPath, content, 'utf8')
  return content
}

export async function runPendingQueue(db, options = {}) {
  const today = options.today || new Date().toISOString().slice(0, 10)
  const limit = options.limit ?? 12
  const pauseMs = options.delayMs ?? 4500
  const onlyMeta = Boolean(options.metadataOnly)
  const aiEnabled = Boolean(options.useAi)
  const fetchMetaFn = options.fetchMetaFn || fetchYoutubeMetadataOnly
  const fetchFullFn = options.fetchFullFn || fetchYoutubeMetadataAndTranscript

  const pendingAuto = Object.values(db.videos || {}).filter(
    (v) =>
      getEffectiveEstado(v) === 'EM_REVISAO' &&
      v.origem_decisao !== 'revisao_editorial' &&
      !v.fora_fila_antigo
  )

  const stats = {
    avaliadosMeta: 0,
    reprovadosPorMeta: 0,
    arquivadosAntigos: 0,
    semLegendaConfirmada: 0,
    tentativasLegenda: 0,
    promovidosTriagem: 0,
    reprovadosPorTranscricao: 0,
    errosExtracao: 0,
    bloqueiosBot: 0,
    circuitBreaker429: false,
    circuitBreakerBot: false
  }

  // Passo 1: triagem de metadados e descrição em registros pendentes (sem risco de HTTP 429)
  const paraChecarMeta = pendingAuto.filter(
    (v) => v.transcricao_status !== 'legenda_indisponivel' && (options.forceMeta || !v.meta_triada_em)
  )

  for (const v of paraChecarMeta) {
    try {
      const meta = fetchMetaFn(v.videoId)
      stats.avaliadosMeta++
      const tipo = v.tipo_conteudo || inferTipoConteudo({ ...v, ...meta })
      const jan = avaliarJanelaMovel12Meses(meta.data_publicacao || v.data_publicacao, today)
      const detMeta = evaluateMetadataOnly(meta)

      v.titulo = meta.titulo || v.titulo
      v.canal = meta.canal || v.canal
      v.duracao_seg = meta.duracao_seg || v.duracao_seg
      v.idioma_video = meta.idioma_video || v.idioma_video
      v.data_publicacao = meta.data_publicacao || v.data_publicacao
      v.tipo_conteudo = tipo
      v.meta_triada_em = today

      if (detMeta.estado === 'REPROVADO') {
        v.estado = 'REPROVADO'
        v.estado_publico = getEstadoMeta('REPROVADO').rotulo
        v.veredito = 'REPROVADO'
        v.motivos = detMeta.motivos
        v.links_checkout = detMeta.links_checkout
        v.links_afiliado = detMeta.links_afiliado
        v.sinais_venda_curso = detMeta.sinais_venda_curso.map((s) => s.termo)
        v.sinais_promessa_irreal = detMeta.sinais_promessa_irreal.map((s) => s.termo)
        v.auditado_em = today
        v.historico_decisoes = Array.isArray(v.historico_decisoes) ? v.historico_decisoes : []
        v.historico_decisoes.push({
          data: today,
          estado: 'REPROVADO',
          metodo: 'triagem_metadados_descricao',
          palavras_transcricao: v.palavras_transcricao || 0,
          transcricao_status: v.transcricao_status || 'indeterminada_registro_historico',
          motivos: detMeta.motivos
        })
        stats.reprovadosPorMeta++
        console.log(`❌ Reprovado (descrição/hype): ${v.videoId} — ${v.titulo} (${detMeta.motivos.join(' | ')})`)
        continue
      }

      if (tipo === 'tutorial_operacional' && !jan.dentro_janela && !isOfficialOrEducationalChannel(v.canal)) {
        v.fora_fila_antigo = true
        v.motivos = [
          'Tutorial operacional publicado há mais de 12 meses fora de canal oficial; mantido fora da listagem principal.'
        ]
        stats.arquivadosAntigos++
        console.log(`📦 Despriorizado (>12m): ${v.videoId} (${v.data_publicacao}) — ${v.titulo}`)
        continue
      }

      if (!meta.has_captions && (v.palavras_transcricao || 0) < 50) {
        v.transcricao_status = 'legenda_indisponivel'
        stats.semLegendaConfirmada++
      }

      // Aprova diretamente como referência prática para consulta (sem travar por falta de legenda)
      v.estado = 'TRIAGEM_AUTOMATICA_CONCLUIDA'
      v.estado_publico = getEstadoMeta('TRIAGEM_AUTOMATICA_CONCLUIDA').rotulo
      v.veredito = 'TRIAGEM_AUTOMATICA_CONCLUIDA'
      v.motivos = detMeta.motivos
      v.links_checkout = detMeta.links_checkout
      v.links_afiliado = detMeta.links_afiliado
      v.sinais_venda_curso = detMeta.sinais_venda_curso.map((s) => s.termo)
      v.sinais_promessa_irreal = detMeta.sinais_promessa_irreal.map((s) => s.termo)
      v.auditado_em = today
      v.verificacao_atualidade = v.verificacao_atualidade || null
      v.historico_decisoes = Array.isArray(v.historico_decisoes) ? v.historico_decisoes : []
      v.historico_decisoes.push({
        data: today,
        estado: 'TRIAGEM_AUTOMATICA_CONCLUIDA',
        metodo: 'triagem_pratica_metadados',
        palavras_transcricao: v.palavras_transcricao || 0,
        transcricao_status: v.transcricao_status || 'aguardando_extracao',
        motivos: detMeta.motivos
      })
      stats.promovidosTriagem++
      console.log(`📚 Referência aprovada: ${v.videoId} — ${v.titulo}`)
    } catch (err) {
      console.error(`⚠️ Erro de metadados em ${v.videoId}: ${err.message}`)
    }
  }

  if (onlyMeta) return stats

  // Passo 2: enriquecimento opcional de legendas (com circuit-breaker de HTTP 429)
  const filaAtiva = priorizarCandidatosDescoberta(
    Object.values(db.videos || {}).filter(
      (v) =>
        ['EM_REVISAO', 'TRIAGEM_AUTOMATICA_CONCLUIDA'].includes(getEffectiveEstado(v)) &&
        v.origem_decisao !== 'revisao_editorial' &&
        !v.fora_fila_antigo &&
        v.transcricao_status !== 'legenda_indisponivel' &&
        (v.palavras_transcricao || 0) < 50
    ),
    today
  ).slice(0, limit)

  let consecutive429 = 0
  let consecutiveBot = 0
  for (const v of filaAtiva) {
    stats.tentativasLegenda++
    try {
      const full = await fetchFullFn(v.videoId)
      consecutiveBot = 0
      if (full.rate_limited_429) {
        consecutive429++
        v.transcricao_status = 'falha_extracao'
        v.erro_extracao = full.erro_extracao
        v.auditado_em = today
        console.log(`⏳ HTTP 429 em ${v.videoId} (${consecutive429}/2)`)
        if (consecutive429 >= 2) {
          stats.circuitBreaker429 = true
          console.log('🛑 Circuit-breaker ativado após 2 respostas HTTP 429 consecutivas. Salvando progresso.')
          break
        }
        if (pauseMs > 0) await sleep(pauseMs)
        continue
      }

      consecutive429 = 0
      const evalRes = evaluateDeterministic(full)
      const aiRes = aiEnabled ? await runOptionalSemanticAudit(full) : null

      let estadoFinal = evalRes.estado
      if (aiRes?.executado && aiRes.resultado?.sugestao_estado) {
        if (aiRes.resultado.sugestao_estado === 'REPROVADO') estadoFinal = 'REPROVADO'
        else if (aiRes.resultado.sugestao_estado === 'EM_REVISAO' && estadoFinal === 'TRIAGEM_AUTOMATICA_CONCLUIDA') {
          estadoFinal = 'EM_REVISAO'
        }
      }

      v.idioma_transcricao = full.idioma_transcricao
      v.tipo_legenda = full.tipo_legenda
      v.transcricao_status = full.transcricao_status
      v.erro_extracao = full.erro_extracao
      v.palavras_transcricao = evalRes.palavras_transcricao
      v.estado = estadoFinal
      v.estado_publico = getEstadoMeta(estadoFinal).rotulo
      v.veredito = estadoFinal
      v.motivos = evalRes.motivos
      v.links_checkout = evalRes.links_checkout
      v.links_afiliado = evalRes.links_afiliado
      v.sinais_venda_curso = evalRes.sinais_venda_curso.map((s) => s.termo)
      v.sinais_promessa_irreal = evalRes.sinais_promessa_irreal.map((s) => s.termo)
      v.analise_semantica_ia = aiRes
      v.resumo_ia = aiRes?.resultado?.resumo_conteudo_real || null
      v.auditado_em = today
      v.verificacao_atualidade = v.verificacao_atualidade || null
      v.historico_decisoes = Array.isArray(v.historico_decisoes) ? v.historico_decisoes : []
      v.historico_decisoes.push({
        data: today,
        estado: estadoFinal,
        metodo: aiEnabled && aiRes?.executado ? 'fila_pendente_deterministica_e_ia' : 'fila_pendente_deterministica',
        palavras_transcricao: evalRes.palavras_transcricao,
        transcricao_status: full.transcricao_status,
        motivos: evalRes.motivos
      })

      if (estadoFinal === 'TRIAGEM_AUTOMATICA_CONCLUIDA') stats.promovidosTriagem++
      if (estadoFinal === 'REPROVADO') stats.reprovadosPorTranscricao++
      console.log(`   → ${v.videoId}: ${getEstadoMeta(estadoFinal).rotulo} (${evalRes.palavras_transcricao}w)`)
    } catch (err) {
      stats.errosExtracao++
      console.error(`   → Erro em ${v.videoId}: ${err.message}`)
      if (isBotBlockedError(err.message)) {
        consecutiveBot++
        stats.bloqueiosBot++
        if (consecutiveBot >= 2) {
          stats.circuitBreakerBot = true
          console.log('🛑 Circuit-breaker anti-bot ativado após 2 bloqueios consecutivos do YouTube em yt-dlp.')
          break
        }
      }
    }
    if (pauseMs > 0) await sleep(pauseMs)
  }

  return stats
}

async function main() {
  const config = JSON.parse(readFileSync(buscasPath, 'utf8'))
  const minDur = config.meta?.min_duracao_seg ?? 240
  const maxDur = config.meta?.max_duracao_seg ?? 7200

  const db = existsSync(dbPath)
    ? JSON.parse(readFileSync(dbPath, 'utf8'))
    : { meta: { atualizado_em: '' }, videos: {} }

  if (regenOnly) {
    generateDocsPage(db, { buscasConfig: config })
    console.log(`Página regenerada preservando decisões, datas de verificação e histórico: ${dbPath} -> ${docOutPath}`)
    process.exit(0)
  }

  const today = new Date().toISOString().slice(0, 10)
  const videosSnapshotBefore = JSON.stringify(db.videos || {})
  const dedicatedYtKey = (process.env.YOUTUBE_API_KEY || '').trim()
  const fallbackGeminiKey = (process.env.GEMINI_API_KEY || '').trim()
  let activeYtApiKey = dedicatedYtKey || fallbackGeminiKey
  let ytApiKeySource = dedicatedYtKey ? 'YOUTUBE_API_KEY' : fallbackGeminiKey ? 'GEMINI_API_KEY (fallback)' : 'nenhuma'

  if (processPending) {
    console.log(`Processando fila de vídeos EM_REVISAO (limit=${limitArg}, delay=${delayMs}ms, metadataOnly=${metadataOnly})...`)
    const qStats = await runPendingQueue(db, {
      today,
      limit: limitArg,
      delayMs,
      metadataOnly,
      forceMeta: forceReaudit,
      useAi
    })
    const videosChanged = JSON.stringify(db.videos || {}) !== videosSnapshotBefore
    if (videosChanged || forceReaudit) {
      db.meta.atualizado_em = today
      writeFileSync(dbPath, JSON.stringify(db, null, 2) + '\n', 'utf8')
      generateDocsPage(db, { buscasConfig: config })
      console.log('✅ Fila processada e banco atualizado:', JSON.stringify(qStats))
    } else {
      console.log('ℹ️ Fila vazia ou sem alterações reais nos vídeos; arquivos preservados sem commit vazio:', JSON.stringify(qStats))
    }
    if (qStats.circuitBreakerBot) {
      console.log('::warning::YouTube bloqueou yt-dlp neste IP do GitHub Actions durante o enriquecimento de legendas (circuit-breaker ativado). Vídeos já aprovados continuam intactos.')
    }
    appendStepSummary([
      '### 📋 Curadoria YouTube — Fila Incremental (`--process-pending`)',
      `- **Banco alterado:** ${videosChanged ? 'Sim' : 'Não (sem commit vazio)'}`,
      `- **Metadados avaliados:** ${qStats.avaliadosMeta} · **Tentativas de legenda:** ${qStats.tentativasLegenda}`,
      `- **Promovidos:** ${qStats.promovidosTriagem} · **Reprovados:** ${qStats.reprovadosPorMeta + qStats.reprovadosPorTranscricao} · **Erros de extração:** ${qStats.errosExtracao} (bloqueios anti-bot: ${qStats.bloqueiosBot})`
    ])
    process.exit(0)
  }

  console.log(`Iniciando pipeline YouTube (per-query=${maxPerQuery}, focusGaps=${focusGaps}, ytApi=${ytApiKeySource}, yt-dlp=${ytDlpBin})...`)

  const coberturaAtual = calcularCoberturaPorTema(db, config, today)
  const covByTopico = new Map(coberturaAtual.map((c) => [c.topico, c]))
  const ativosPorTopico = new Map(
    coberturaAtual.map((c) => [c.topico, c.auditados + c.triagem + c.emRevisaoPrioritarios])
  )
  const ptPorTopico = new Map(coberturaAtual.map((c) => [c.topico, c.prontosPt]))
  const alvos = selecionarAlvosDescoberta(config.buscas, coberturaAtual, {
    focusGaps,
    maxPerTopic,
    secaoFilter,
    topicoFilter
  })

  if (alvos.length === 0) {
    console.log('ℹ️ Todos os objetivos já atingiram as metas de cobertura (total e PT-BR). Nenhuma busca necessária.')
    appendStepSummary([
      '### 🔎 Curadoria YouTube — Descoberta (`--focus-gaps`)',
      '- Todos os 13 objetivos já cumprem a meta mínima (`>= 3` vídeos totais e `>= 2` em Português).'
    ])
    process.exit(0)
  }

  const runStats = {
    fonteBusca: activeYtApiKey ? `YouTube Data API v3 (${ytApiKeySource})` : 'yt-dlp',
    apiDesabilitadaMotivo: null,
    buscasExecutadas: 0,
    buscasComErro: 0,
    candidatosUnicos: 0,
    novosAdicionados: 0,
    atualizados: 0,
    errosMetadados: 0,
    bloqueiosBot: 0,
    descartadosIdioma: 0,
    descartadosHype: 0,
    descartadosAntigos: 0
  }

  const rawCandidates = []
  const seen = new Set()

  for (const { grupo, queries, somentePt } of alvos) {
    for (const query of queries) {
      runStats.buscasExecutadas++
      console.log(`🔎 Pesquisando${somentePt ? ' [lacuna PT]' : ''}: "${query}"...`)
      let found = []
      let apiWorked = false

      if (activeYtApiKey) {
        const apiRes = await searchYoutubeOfficialApi(query, maxPerQuery, activeYtApiKey, { somentePt })
        if (apiRes.ok) {
          found = apiRes.items
          apiWorked = true
        } else {
          console.warn(`⚠️ YouTube Data API v3 indisponível (${apiRes.status}: ${apiRes.reason}). Usando fallback yt-dlp.`)
          if (apiRes.accessNotConfigured || apiRes.status === 403 || apiRes.status === 400) {
            runStats.apiDesabilitadaMotivo = `${apiRes.status}: ${apiRes.reason}`
            runStats.fonteBusca = 'yt-dlp (fallback — YouTube Data API v3 não habilitada nesta chave)'
            activeYtApiKey = ''
          }
        }
      }

      if (!apiWorked) {
        const yRes = searchYoutubeViaYtDlp(query, maxPerQuery)
        if (yRes.ok) {
          found = yRes.items
        } else {
          runStats.buscasComErro++
          if (yRes.botBlocked) runStats.bloqueiosBot++
        }
      }

      for (const item of found) {
        if (seen.has(item.videoId)) continue
        if (item.duracao_seg && (item.duracao_seg < minDur || item.duracao_seg > maxDur)) continue
        seen.add(item.videoId)
        rawCandidates.push({
          ...item,
          secao: grupo.secao,
          topico: grupo.topico || grupo.secao,
          tema: grupo.tema,
          grupoKeywords: grupo.keywords || [],
          somentePt,
          tipo_conteudo: grupo.tipo_conteudo || inferTipoConteudo({ ...item, tema: grupo.tema, query_origem: query }),
          query
        })
      }
    }
  }

  const candidates = priorizarCandidatosDescoberta(rawCandidates, today)
  runStats.candidatosUnicos = candidates.length
  console.log(`Total de candidatos únicos priorizados: ${candidates.length}`)

  let consecutive429 = 0
  let consecutiveBotYtdlp = 0

  for (const cand of candidates) {
    const existing = db.videos[cand.videoId]

    if (existing?.origem_decisao === 'revisao_editorial') {
      existing.tema = cand.tema
      existing.secao = cand.secao
      if (cand.topico && !existing.topico) existing.topico = cand.topico
      if (!existing.tipo_conteudo && cand.tipo_conteudo) existing.tipo_conteudo = cand.tipo_conteudo
      console.log(`🔒 Decisão editorial humana preservada: ${cand.titulo} (${existing.estado})`)
      continue
    }

    const shouldSkip =
      existing && !forceReaudit && !(retryMissing && (existing.palavras_transcricao || 0) === 0)
    if (shouldSkip) {
      existing.tema = cand.tema
      existing.secao = cand.secao
      if (cand.topico && !existing.topico) existing.topico = cand.topico
      if (!existing.tipo_conteudo && cand.tipo_conteudo) existing.tipo_conteudo = cand.tipo_conteudo
      continue
    }

    try {
      const topicoId = cand.topico || cand.secao
      const covTopic = covByTopico.get(topicoId)
      const metaPtTopic = covTopic?.metaPt ?? (config.meta?.meta_minima_pt_por_tema ?? 2)
      if (focusGaps && !existing) {
        if (cand.somentePt) {
          if ((ptPorTopico.get(topicoId) || 0) >= metaPtTopic) continue
        } else if ((ativosPorTopico.get(topicoId) || 0) >= maxPerTopic) {
          continue
        }
      }

      // Metadados: usa YouTube Data API v3 quando já veio na busca ou pela chave oficial; fallback yt-dlp com circuit-breaker
      let meta
      if (cand.fonte_metadados === 'youtube_data_api_v3') {
        meta = cand
      } else if (activeYtApiKey) {
        meta = await fetchYoutubeMetadataOfficialApi(cand.videoId, activeYtApiKey)
      } else {
        if (consecutiveBotYtdlp >= 2) {
          continue
        }
        meta = fetchYoutubeMetadataOnly(cand.videoId)
        consecutiveBotYtdlp = 0
      }

      const langNorm = String(meta.idioma_video || '').toLowerCase()
      if (langNorm && !langNorm.startsWith('pt') && !langNorm.startsWith('en')) {
        runStats.descartadosIdioma++
        console.log(`⏭️  Idioma fora do escopo (${meta.idioma_video}): ${meta.titulo}`)
        continue
      }
      const isPtVideo = detectVideoLanguageBadge({ ...meta, query_origem: cand.query }).includes('PT')
      if (cand.somentePt && !isPtVideo) {
        runStats.descartadosIdioma++
        console.log(`⏭️  Ignorado (buscando lacuna PT-BR): ${meta.titulo}`)
        continue
      }
      if (!videoCorrespondeAoGrupo(meta, { keywords: cand.grupoKeywords })) {
        console.log(`⏭️  Fora do tema "${cand.topico}" (nenhuma keyword encontrada): ${meta.titulo}`)
        continue
      }
      const tipo = existing?.tipo_conteudo || cand.tipo_conteudo || inferTipoConteudo(meta)
      const jan = avaliarJanelaMovel12Meses(meta.data_publicacao, today)
      const detMeta = evaluateMetadataOnly(meta)

      if (detMeta.estado === 'REPROVADO') {
        runStats.descartadosHype++
        console.log(`⛔ Descartado na pré-triagem de descrição: ${meta.titulo} (${detMeta.motivos[0]})`)
        continue
      }
      if (tipo === 'tutorial_operacional' && !jan.dentro_janela && !isOfficialOrEducationalChannel(meta.canal)) {
        runStats.descartadosAntigos++
        console.log(`⏭️  Tutorial >12m ignorado na descoberta: ${meta.data_publicacao} — ${meta.titulo}`)
        continue
      }

      let full
      if (consecutive429 >= 2 || consecutiveBotYtdlp >= 2 || metadataOnly) {
        full = {
          ...meta,
          idioma_transcricao: meta.caption_pick?.track?.lang || null,
          tipo_legenda: meta.caption_pick?.track?.source || null,
          transcricao_status: meta.has_captions ? 'aguardando_extracao' : 'legenda_indisponivel',
          erro_extracao: metadataOnly
            ? null
            : consecutiveBotYtdlp >= 2
              ? 'Legenda ignorada por bloqueio anti-bot em yt-dlp (aprovado via metadados oficiais YouTube API v3)'
              : 'Pausado por circuit-breaker HTTP 429 (aguardando fila incremental)',
          rate_limited_429: false,
          transcript: ''
        }
      } else {
        try {
          full = await fetchYoutubeMetadataAndTranscript(cand.videoId)
          if (full.rate_limited_429) {
            consecutive429++
            console.log(`⏳ HTTP 429 em ${cand.videoId} (${consecutive429}/2)`)
          } else {
            consecutive429 = 0
          }
          consecutiveBotYtdlp = 0
        } catch (ytErr) {
          // Se já temos metadados oficiais da YouTube Data API v3, NÃO descartamos o vídeo só porque o yt-dlp sofreu bloqueio anti-bot!
          if (isBotBlockedError(ytErr.message)) {
            consecutiveBotYtdlp++
            runStats.bloqueiosBot++
            console.warn(`⚠️ yt-dlp bloqueado ao extrair legenda de ${cand.videoId} (${consecutiveBotYtdlp}/2): usando metadados oficiais da API.`)
          }
          if (meta.fonte_metadados === 'youtube_data_api_v3') {
            full = {
              ...meta,
              idioma_transcricao: null,
              tipo_legenda: null,
              transcricao_status: meta.has_captions ? 'aguardando_extracao' : 'legenda_indisponivel',
              erro_extracao: `Legenda indisponível no runner (${ytErr.message.slice(0, 120)}); aprovado via YouTube Data API v3`,
              rate_limited_429: false,
              transcript: ''
            }
          } else {
            throw ytErr
          }
        }
      }

      const evalRes = evaluateDeterministic(full)
      const aiRes = useAi && full.transcript ? await runOptionalSemanticAudit(full) : null

      let estadoFinal = evalRes.estado
      if (aiRes?.executado && aiRes.resultado?.sugestao_estado) {
        if (aiRes.resultado.sugestao_estado === 'REPROVADO') estadoFinal = 'REPROVADO'
        else if (aiRes.resultado.sugestao_estado === 'EM_REVISAO' && estadoFinal === 'TRIAGEM_AUTOMATICA_CONCLUIDA') {
          estadoFinal = 'EM_REVISAO'
        }
      }

      const prevHist = Array.isArray(existing?.historico_decisoes) ? existing.historico_decisoes : []
      const newHistEntry = {
        data: today,
        estado: estadoFinal,
        metodo:
          full.fonte_metadados === 'youtube_data_api_v3' && !full.transcript
            ? 'triagem_pratica_youtube_api_v3'
            : useAi && aiRes?.executado
              ? 'triagem_deterministica_e_ia'
              : 'triagem_deterministica',
        palavras_transcricao: evalRes.palavras_transcricao,
        transcricao_status: full.transcricao_status,
        motivos: evalRes.motivos
      }

      db.videos[cand.videoId] = {
        ...(existing || {}),
        videoId: full.videoId,
        url: full.url,
        titulo: full.titulo,
        canal: full.canal,
        secao: cand.secao,
        topico: cand.topico || cand.secao,
        tema: cand.tema,
        tipo_conteudo: tipo,
        query_origem: cand.query,
        duracao_seg: full.duracao_seg,
        idioma_video: full.idioma_video,
        data_publicacao: full.data_publicacao,
        idioma_transcricao: full.idioma_transcricao,
        tipo_legenda: full.tipo_legenda,
        transcricao_status: full.transcricao_status,
        erro_extracao: full.erro_extracao,
        palavras_transcricao: evalRes.palavras_transcricao,
        estado: estadoFinal,
        estado_publico: getEstadoMeta(estadoFinal).rotulo,
        veredito: estadoFinal,
        origem_decisao: 'triagem_automatica',
        motivos: evalRes.motivos,
        links_checkout: evalRes.links_checkout,
        links_afiliado: evalRes.links_afiliado,
        sinais_venda_curso: evalRes.sinais_venda_curso.map((s) => s.termo),
        sinais_promessa_irreal: evalRes.sinais_promessa_irreal.map((s) => s.termo),
        analise_semantica_ia: aiRes,
        resumo_ia: aiRes?.resultado?.resumo_conteudo_real || null,
        auditado_em: today,
        meta_triada_em: today,
        verificacao_atualidade: existing?.verificacao_atualidade || null,
        historico_decisoes: [...prevHist, newHistEntry]
      }
      if (!existing) {
        runStats.novosAdicionados++
        if (estadoFinal !== 'REPROVADO') {
          ativosPorTopico.set(topicoId, (ativosPorTopico.get(topicoId) || 0) + 1)
          if (isPtVideo) {
            ptPorTopico.set(topicoId, (ptPorTopico.get(topicoId) || 0) + 1)
          }
        }
      } else {
        runStats.atualizados++
      }
      console.log(
        `   → ${getEstadoMeta(estadoFinal).rotulo} (${evalRes.palavras_transcricao}w · ${full.transcricao_status}) — ${full.titulo}`
      )
      if (!metadataOnly && consecutive429 < 2 && consecutiveBotYtdlp < 2 && delayMs > 0) await sleep(delayMs)
    } catch (err) {
      runStats.errosMetadados++
      console.error(`   → Erro ao inspecionar ${cand.videoId}: ${err.message}`)
      if (isBotBlockedError(err.message)) {
        consecutiveBotYtdlp++
        runStats.bloqueiosBot++
        if (consecutiveBotYtdlp >= 2) {
          console.log('🛑 Circuit-breaker anti-bot ativado após 2 bloqueios consecutivos no yt-dlp.')
        }
      }
    }
  }

  const videosChanged = JSON.stringify(db.videos || {}) !== videosSnapshotBefore
  if (videosChanged || forceReaudit) {
    db.meta.atualizado_em = today
    writeFileSync(dbPath, JSON.stringify(db, null, 2) + '\n', 'utf8')
    generateDocsPage(db, { buscasConfig: config })
  } else {
    console.log('\nℹ️ Nenhuma alteração real no banco de vídeos; arquivos preservados sem commit vazio.')
  }

  if (runStats.bloqueiosBot > 0 && runStats.novosAdicionados === 0) {
    console.log(
      '::warning::Descoberta bloqueada pelo anti-bot do YouTube no yt-dlp. Configure o secret YOUTUBE_API_KEY (YouTube Data API v3 gratuita) ou habilite a YouTube Data API v3 no projeto da GEMINI_API_KEY para buscar e aprovar vídeos PT-BR sem bloqueio.'
    )
  }

  const cobFinal = calcularCoberturaPorTema(db, config, today)
  const ptOk = cobFinal.filter((c) => c.faltamParaMetaPt === 0).length
  appendStepSummary([
    '### 🔎 Curadoria YouTube — Descoberta (`--focus-gaps`)',
    `- **Fonte de busca/metadados:** ${runStats.fonteBusca}`,
    ...(runStats.apiDesabilitadaMotivo ? [`- **Aviso API v3:** ${runStats.apiDesabilitadaMotivo}`] : []),
    `- **Buscas executadas:** ${runStats.buscasExecutadas} (erros: ${runStats.buscasComErro}) · **Candidatos únicos:** ${runStats.candidatosUnicos}`,
    `- **Novos adicionados:** ${runStats.novosAdicionados} · **Descartados (idioma/hype/antigos):** ${runStats.descartadosIdioma}/${runStats.descartadosHype}/${runStats.descartadosAntigos}`,
    `- **Erros de metadados:** ${runStats.errosMetadados} (bloqueios anti-bot yt-dlp: ${runStats.bloqueiosBot})`,
    `- **Cobertura PT-BR (meta >= 2):** ${ptOk}/${cobFinal.length} objetivos atingidos`,
    `- **Banco alterado:** ${videosChanged ? 'Sim (commit será enviado)' : 'Não (sem commit vazio)'}`
  ])

  const all = Object.values(db.videos)
  console.log(
    `\n✅ Pipeline concluído! Total: ${all.length} | Conteúdo auditado: ${all.filter((v) => getEffectiveEstado(v) === 'CONTEUDO_AUDITADO').length} | Triagem concluída: ${all.filter((v) => getEffectiveEstado(v) === 'TRIAGEM_AUTOMATICA_CONCLUIDA').length} | Em revisão: ${all.filter((v) => getEffectiveEstado(v) === 'EM_REVISAO').length} | Reprovados: ${all.filter((v) => getEffectiveEstado(v) === 'REPROVADO').length}`
  )
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  main()
}
