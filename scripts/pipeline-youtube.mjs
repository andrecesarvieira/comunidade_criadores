#!/usr/bin/env node
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import {
  avaliarJanelaMovel12Meses,
  avaliarRecomendacaoVideo,
  calcularCoberturaPorTema,
  ESTADOS_CURADORIA,
  evaluateDeterministic,
  evaluateMetadataOnly,
  fetchYoutubeMetadataAndTranscript,
  fetchYoutubeMetadataOnly,
  getEstadoMeta,
  getYtDlpBin,
  inferTipoConteudo,
  isOfficialOrEducationalChannel,
  normalizeEstado,
  priorizarCandidatosDescoberta,
  resolverTopicoVideo,
  runOptionalSemanticAudit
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
const docOutPath = resolve('docs/07-ferramentas/videos-auditados.md')

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

function searchYoutube(query, count) {
  try {
    const out = execFileSync(
      ytDlpBin,
      ['--flat-playlist', '--dump-json', '--no-warnings', `ytsearch${count}:${query}`],
      { encoding: 'utf8', timeout: 30000, maxBuffer: 25 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'] }
    )
    return out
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
          : null
      }))
  } catch (err) {
    console.error(`Erro na busca "${query}": ${err.message}`)
    return []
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
  const referenciasProntas = [...byEstado.CONTEUDO_AUDITADO, ...byEstado.TRIAGEM_AUTOMATICA_CONCLUIDA].filter(
    (v) => avaliados.get(v.videoId)?.elegivel_trilha_principal
  )

  const sortReferencia = (a, b) => {
    const estA = getEffectiveEstado(a) === 'CONTEUDO_AUDITADO' ? 2 : 1
    const estB = getEffectiveEstado(b) === 'CONTEUDO_AUDITADO' ? 2 : 1
    if (estB !== estA) return estB - estA
    const offA = isOfficialOrEducationalChannel(a.canal) ? 1 : 0
    const offB = isOfficialOrEducationalChannel(b.canal) ? 1 : 0
    if (offB !== offA) return offB - offA
    return String(b.data_publicacao || '').localeCompare(String(a.data_publicacao || '')) || a.titulo.localeCompare(b.titulo)
  }

  const foraFilaAntigoCount = byEstado.EM_REVISAO.filter((v) => v.fora_fila_antigo).length
  const cobertura = buscasConfig ? calcularCoberturaPorTema(db, buscasConfig, refDate) : []

  const revisao32 = all
    .filter((v) => v.revisao_referencia_f8f6339)
    .sort((a, b) => (a.revisao_referencia_f8f6339.ordem || 999) - (b.revisao_referencia_f8f6339.ordem || 999))

  const lines = [
    '---',
    'title: Vídeos de Referência no YouTube (Organizados por Ferramenta e Processo)',
    'description: "Catálogo prático de vídeos do YouTube em português e inglês para consulta por ferramenta e etapa de criação, sem promessas predatórias e com data de publicação transparente."',
    'nivel: todos',
    `ultima_revisao: ${refDate}`,
    'tags: [youtube, brasil, ingles, curadoria, videos-auditados, referencias, tutoriais]',
    '---',
    '',
    '# Vídeos de Referência no YouTube (PT-BR e EN)',
    '',
    'Esta página reúne **referências práticas para consulta** geradas a partir de `sources/videos-auditados.json` pelo script `scripts/pipeline-youtube.mjs`. O foco é simples: **vídeos que realmente ensinam uma ferramenta ou etapa do processo**, sem promessas irreais de dinheiro fácil e sempre exibindo a data de publicação.',
    '',
    '## Como ler os selos',
    '',
    '| Estado | O que significa na prática |',
    '| :--- | :--- |',
    `| **${ESTADOS_CURADORIA.CONTEUDO_AUDITADO.icone} ${ESTADOS_CURADORIA.CONTEUDO_AUDITADO.rotulo}** | ${ESTADOS_CURADORIA.CONTEUDO_AUDITADO.descricao} |`,
    `| **${ESTADOS_CURADORIA.TRIAGEM_AUTOMATICA_CONCLUIDA.icone} ${ESTADOS_CURADORIA.TRIAGEM_AUTOMATICA_CONCLUIDA.rotulo}** | ${ESTADOS_CURADORIA.TRIAGEM_AUTOMATICA_CONCLUIDA.descricao} |`,
    `| **${ESTADOS_CURADORIA.EM_REVISAO.icone} ${ESTADOS_CURADORIA.EM_REVISAO.rotulo}** | ${ESTADOS_CURADORIA.EM_REVISAO.descricao} |`,
    `| **${ESTADOS_CURADORIA.REPROVADO.icone} ${ESTADOS_CURADORIA.REPROVADO.rotulo}** | ${ESTADOS_CURADORIA.REPROVADO.descricao} |`,
    '',
    '::: tip Vídeos em inglês com legendas em português',
    'Nos vídeos marcados como `🇺🇸 EN`, clique em **Configurações (⚙️) → Legendas → Traduzir automaticamente → Português** no player do YouTube.',
    ':::',
    '',
    '## Resumo atual do catálogo (`sources/videos-auditados.json`)',
    '',
    `- **Total de vídeos registrados:** ${all.length}`,
    `- **📚 Referências disponíveis para consulta (✅ + 📚):** **${referenciasProntas.length}** (${byEstado.CONTEUDO_AUDITADO.length} com auditoria detalhada + ${byEstado.TRIAGEM_AUTOMATICA_CONCLUIDA.length} referências aprovadas)`,
    `- **⚠️ Em revisão / arquivo histórico (>12 meses ou com ressalva técnica):** ${byEstado.EM_REVISAO.length}${foraFilaAntigoCount > 0 ? ` (${foraFilaAntigoCount} tutoriais antigos fora da listagem principal)` : ''}`,
    `- **❌ Reprovados (promessa predatória, propaganda enganosa ou isca pura de venda):** ${byEstado.REPROVADO.length}`,
    ''
  ]

  // Painel de cobertura por ferramenta/processo (meta: 3 vídeos/tema)
  if (cobertura.length > 0) {
    const temasAtendidos = cobertura.filter((c) => c.faltamParaMeta === 0).length
    lines.push(
      `## Cobertura por ferramenta e processo (${temasAtendidos}/${cobertura.length} temas com 3+ referências)`,
      '',
      '| Tema / Processo | Meta | ✅ Auditados | 📚 Referências aprovadas | Total disponível | Status |',
      '| :--- | :---: | :---: | :---: | :---: | :--- |'
    )
    for (const c of cobertura) {
      const totalDisp = c.auditados + c.triagem
      const status = c.faltamParaMeta === 0 ? '✅ Meta atingida' : `Faltam ${c.faltamParaMeta}`
      lines.push(
        `| ${c.tema} | ${c.meta} | ${c.auditados} | ${c.triagem} | **${totalDisp}** | ${status} |`
      )
    }
    lines.push('')
  }

  // Catálogo principal organizado por ferramenta e processo
  lines.push(`## 📚 Vídeos de referência por ferramenta e processo (${referenciasProntas.length})`, '')
  if (buscasConfig?.buscas?.length > 0) {
    const grupos = buscasConfig.buscas
    const porTopico = new Map(grupos.map((g) => [g.topico || g.secao, []]))
    const semTopico = []

    for (const v of referenciasProntas) {
      const topicoId = resolverTopicoVideo(v, grupos)
      if (topicoId && porTopico.has(topicoId)) {
        porTopico.get(topicoId).push(v)
      } else {
        semTopico.push(v)
      }
    }

    for (const g of grupos) {
      const topicoId = g.topico || g.secao
      const lista = (porTopico.get(topicoId) || []).sort(sortReferencia)
      lines.push(`### ${g.tema} (${lista.length})`, '')
      if (lista.length === 0) {
        lines.push('_Nenhuma referência aprovada neste tema até o momento._', '')
      } else {
        for (const v of lista) {
          lines.push(`<RecomendacaoVideo id="${v.videoId}" :mostrar-detalhes="true" />`, '')
        }
      }
    }

    if (semTopico.length > 0) {
      lines.push(`### Outras referências (${semTopico.length})`, '')
      for (const v of semTopico.sort(sortReferencia)) {
        lines.push(`<RecomendacaoVideo id="${v.videoId}" :mostrar-detalhes="true" />`, '')
      }
    }
  } else {
    for (const v of [...referenciasProntas].sort(sortReferencia)) {
      lines.push(`<RecomendacaoVideo id="${v.videoId}" :mostrar-detalhes="true" />`, '')
    }
  }

  // Seção histórica (revisão de referência f8f6339) recolhida em <details>
  if (revisao32.length > 0) {
    lines.push(
      `## 📋 Histórico de revisão detalhada (${revisao32.length} registros)`,
      '',
      '<details>',
      '<summary>Abrir tabela de auditoria detalhada dos registros históricos</summary>',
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

  // Seção final: Transparência sobre Em Revisão e Reprovados
  lines.push(
    `## ⚠️ Em revisão (${byEstado.EM_REVISAO.length}) e ❌ Reprovados (${byEstado.REPROVADO.length})`,
    '',
    `- **Em revisão (${byEstado.EM_REVISAO.length}):** vídeos mais antigos (>12 meses de interface sem canal oficial) ou com ressalva técnica aberta. Nenhum deles recebe data falsa de conferência.`,
    `- **Reprovados (${byEstado.REPROVADO.length}):** vídeos descartados por promessas irreais de renda fácil, propaganda enganosa ou isca pura de venda sem entrega prática (motivos registrados em \`sources/videos-auditados.json\`).`,
    ''
  )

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
    circuitBreaker429: false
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
  for (const v of filaAtiva) {
    stats.tentativasLegenda++
    try {
      const full = await fetchFullFn(v.videoId)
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
      console.error(`   → Erro em ${v.videoId}: ${err.message}`)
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
    db.meta.atualizado_em = today
    writeFileSync(dbPath, JSON.stringify(db, null, 2) + '\n', 'utf8')
    generateDocsPage(db, { buscasConfig: config })
    console.log('✅ Fila processada:', JSON.stringify(qStats))
    process.exit(0)
  }

  console.log(`Iniciando pipeline YouTube (per-query=${maxPerQuery}, focusGaps=${focusGaps}, yt-dlp=${ytDlpBin})...`)

  const coberturaAtual = calcularCoberturaPorTema(db, config, today)
  const covByTopico = new Map(coberturaAtual.map((c) => [c.topico, c]))
  const ativosPorTopico = new Map(
    coberturaAtual.map((c) => [c.topico, c.auditados + c.triagem + c.emRevisaoPrioritarios])
  )
  const gruposAlvo = config.buscas.filter((grupo) => {
    if (secaoFilter.length > 0 && !secaoFilter.includes(grupo.secao)) return false
    if (focusGaps) {
      const topicoId = grupo.topico || grupo.secao
      const cov = covByTopico.get(topicoId)
      const ativos = ativosPorTopico.get(topicoId) || 0
      return !cov || (cov.faltamParaMeta > 0 && ativos < maxPerTopic)
    }
    return true
  })

  const rawCandidates = []
  const seen = new Set()

  for (const grupo of gruposAlvo) {
    for (const query of grupo.queries) {
      console.log(`🔎 Pesquisando: "${query}"...`)
      const found = searchYoutube(query, maxPerQuery)
      for (const item of found) {
        if (seen.has(item.videoId)) continue
        if (item.duracao_seg && (item.duracao_seg < minDur || item.duracao_seg > maxDur)) continue
        seen.add(item.videoId)
        rawCandidates.push({
          ...item,
          secao: grupo.secao,
          topico: grupo.topico || grupo.secao,
          tema: grupo.tema,
          tipo_conteudo: grupo.tipo_conteudo || inferTipoConteudo({ ...item, tema: grupo.tema, query_origem: query }),
          query
        })
      }
    }
  }

  const candidates = priorizarCandidatosDescoberta(rawCandidates, today)
  console.log(`Total de candidatos únicos priorizados: ${candidates.length}`)

  let consecutive429 = 0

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
      if (focusGaps && !existing && (ativosPorTopico.get(topicoId) || 0) >= maxPerTopic) {
        continue
      }

      // Pré-triagem de metadados e janela de 12 meses ANTES de baixar legenda
      const meta = fetchYoutubeMetadataOnly(cand.videoId)
      const tipo = existing?.tipo_conteudo || cand.tipo_conteudo || inferTipoConteudo(meta)
      const jan = avaliarJanelaMovel12Meses(meta.data_publicacao, today)
      const detMeta = evaluateMetadataOnly(meta)

      if (detMeta.estado === 'REPROVADO') {
        console.log(`⛔ Descartado na pré-triagem de descrição: ${meta.titulo} (${detMeta.motivos[0]})`)
        continue
      }
      if (tipo === 'tutorial_operacional' && !jan.dentro_janela && !isOfficialOrEducationalChannel(meta.canal)) {
        console.log(`⏭️  Tutorial >12m ignorado na descoberta: ${meta.data_publicacao} — ${meta.titulo}`)
        continue
      }

      let full
      if (consecutive429 >= 2 || metadataOnly) {
        full = {
          ...meta,
          idioma_transcricao: meta.caption_pick?.track?.lang || null,
          tipo_legenda: meta.caption_pick?.track?.source || null,
          transcricao_status: meta.has_captions ? 'aguardando_extracao' : 'legenda_indisponivel',
          erro_extracao: metadataOnly
            ? null
            : 'Pausado por circuit-breaker HTTP 429 (aguardando fila incremental)',
          rate_limited_429: false,
          transcript: ''
        }
      } else {
        full = await fetchYoutubeMetadataAndTranscript(cand.videoId)
        if (full.rate_limited_429) {
          consecutive429++
          console.log(`⏳ HTTP 429 em ${cand.videoId} (${consecutive429}/2)`)
        } else {
          consecutive429 = 0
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
        metodo: useAi && aiRes?.executado ? 'triagem_deterministica_e_ia' : 'triagem_deterministica',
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
      if (!existing && estadoFinal !== 'REPROVADO') {
        ativosPorTopico.set(topicoId, (ativosPorTopico.get(topicoId) || 0) + 1)
      }
      console.log(
        `   → ${getEstadoMeta(estadoFinal).rotulo} (${evalRes.palavras_transcricao}w · ${full.transcricao_status}) — ${full.titulo}`
      )
      if (!metadataOnly && consecutive429 < 2 && delayMs > 0) await sleep(delayMs)
    } catch (err) {
      console.error(`   → Erro ao inspecionar ${cand.videoId}: ${err.message}`)
    }
  }

  db.meta.atualizado_em = today
  writeFileSync(dbPath, JSON.stringify(db, null, 2) + '\n', 'utf8')
  generateDocsPage(db, { buscasConfig: config })

  const all = Object.values(db.videos)
  console.log(
    `\n✅ Pipeline concluído! Total: ${all.length} | Conteúdo auditado: ${all.filter((v) => getEffectiveEstado(v) === 'CONTEUDO_AUDITADO').length} | Triagem concluída: ${all.filter((v) => getEffectiveEstado(v) === 'TRIAGEM_AUTOMATICA_CONCLUIDA').length} | Em revisão: ${all.filter((v) => getEffectiveEstado(v) === 'EM_REVISAO').length} | Reprovados: ${all.filter((v) => getEffectiveEstado(v) === 'REPROVADO').length}`
  )
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main()
}
