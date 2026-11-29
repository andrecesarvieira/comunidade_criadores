#!/usr/bin/env node
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import {
  avaliarRecomendacaoVideo,
  ESTADOS_CURADORIA,
  evaluateDeterministic,
  fetchYoutubeMetadataAndTranscript,
  getEstadoMeta,
  getYtDlpBin,
  inferTipoConteudo,
  normalizeEstado,
  priorizarCandidatosDescoberta,
  runOptionalSemanticAudit
} from './lib/curadoria-youtube.mjs'

const args = process.argv.slice(2)
const getArg = (prefix, fallback = '') => {
  const found = args.find((a) => a.startsWith(prefix))
  return found ? found.slice(prefix.length) : fallback
}

const maxPerQuery = Number(getArg('--per-query=', '2'))
const secaoFilter = getArg('--secao=', '')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean)
const forceReaudit = args.includes('--force')
const retryMissing = args.includes('--retry-missing')
const regenOnly = args.includes('--regen')
const useAi = args.includes('--ai')

const ytDlpBin = getYtDlpBin()
const buscasPath = resolve('sources/youtube-buscas.json')
const dbPath = resolve('sources/videos-auditados.json')
const docOutPath = resolve('docs/07-ferramentas/videos-auditados.md')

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
  const recomendadosPrincipais = byEstado.CONTEUDO_AUDITADO
    .filter((v) => avaliados.get(v.videoId)?.elegivel_trilha_principal)
    .sort((a, b) => a.tema.localeCompare(b.tema) || a.titulo.localeCompare(b.titulo))

  const auditadosForaPrincipal = byEstado.CONTEUDO_AUDITADO
    .filter((v) => !avaliados.get(v.videoId)?.elegivel_trilha_principal)
    .sort((a, b) => a.tema.localeCompare(b.tema) || a.titulo.localeCompare(b.titulo))

  const triagemOrdenada = [...byEstado.TRIAGEM_AUTOMATICA_CONCLUIDA].sort(
    (a, b) => a.tema.localeCompare(b.tema) || a.titulo.localeCompare(b.titulo)
  )

  const zeroHistoricoIndeterminado = all.filter(
    (v) => (v.palavras_transcricao || 0) === 0 && v.transcricao_status === 'indeterminada_registro_historico'
  ).length
  const zeroFalhaExtracao = all.filter((v) => v.transcricao_status === 'falha_extracao').length
  const zeroLegendaIndisponivel = all.filter((v) => v.transcricao_status === 'legenda_indisponivel').length

  const revisao32 = all
    .filter((v) => v.revisao_referencia_f8f6339)
    .sort((a, b) => (a.revisao_referencia_f8f6339.ordem || 999) - (b.revisao_referencia_f8f6339.ordem || 999))

  const lines = [
    '---',
    'title: Curadoria de Vídeos do YouTube (Estados, Atualidade e Auditoria)',
    'description: "Catálogo transparente de vídeos do YouTube separados por estado editorial e verificação de atualidade (data de publicação, o que ainda vale e o que foi conferido), gerado a partir de sources/videos-auditados.json."',
    'nivel: todos',
    `ultima_revisao: ${refDate}`,
    'tags: [youtube, brasil, ingles, curadoria, videos-auditados, atualidade, transparencia]',
    '---',
    '',
    '# Curadoria de Vídeos do YouTube (PT-BR e EN)',
    '',
    'Esta página é gerada automaticamente a partir da fonte única `sources/videos-auditados.json` pelo script `scripts/pipeline-youtube.mjs`. Antes de abrir qualquer vídeo, você vê **quando ele foi publicado**, **o que ainda está válido** e **se alguém conferiu os passos hoje**.',
    '',
    '## Como ler os 4 estados públicos e a regra de atualidade',
    '',
    '| Estado público | O que significa na prática |',
    '| :--- | :--- |',
    `| **${ESTADOS_CURADORIA.CONTEUDO_AUDITADO.icone} ${ESTADOS_CURADORIA.CONTEUDO_AUDITADO.rotulo}** | ${ESTADOS_CURADORIA.CONTEUDO_AUDITADO.descricao} |`,
    `| **${ESTADOS_CURADORIA.TRIAGEM_AUTOMATICA_CONCLUIDA.icone} ${ESTADOS_CURADORIA.TRIAGEM_AUTOMATICA_CONCLUIDA.rotulo}** | ${ESTADOS_CURADORIA.TRIAGEM_AUTOMATICA_CONCLUIDA.descricao} |`,
    `| **${ESTADOS_CURADORIA.EM_REVISAO.icone} ${ESTADOS_CURADORIA.EM_REVISAO.rotulo}** | ${ESTADOS_CURADORIA.EM_REVISAO.descricao} |`,
    `| **${ESTADOS_CURADORIA.REPROVADO.icone} ${ESTADOS_CURADORIA.REPROVADO.rotulo}** | ${ESTADOS_CURADORIA.REPROVADO.descricao} |`,
    '',
    '::: info Atualidade separada do selo editorial',
    '- **Tutoriais operacionais (interfaces, APIs, menus e software):** priorizam vídeos dos **últimos 12 meses** (janela móvel) e **só entram na recomendação principal com reprodução prática registrada**. Tutoriais mais antigos só entram com passos conferidos na prática e justificativa documentada.',
    '- **Fundamentos e técnicas duradouras:** avaliados por clareza e utilidade, independentemente do ano — contextualizando exemplos antigos antes do link.',
    '- **Políticas, preços e planos:** a documentação oficial vigente é sempre a referência principal; o vídeo atua como apoio complementar com conferência datada.',
    '- **Coleta não é verificação:** datas de extração de legenda, execução de script ou build do site nunca aparecem como data de conferência.',
    ':::',
    '',
    '## Resumo atual do banco (`sources/videos-auditados.json`)',
    '',
    `- **Total de vídeos registrados:** ${all.length}`,
    `- **✅ Conteúdo auditado (5 critérios sustentados por evidência):** ${byEstado.CONTEUDO_AUDITADO.length} (${recomendadosPrincipais.length} elegível(is) para recomendação principal)`,
    `- **🔎 Triagem automática concluída (aguardando reprodução prática/evidência completa):** ${byEstado.TRIAGEM_AUTOMATICA_CONCLUIDA.length}`,
    `- **⚠️ Em revisão (falta transcrição ou decisão editorial aberta):** ${byEstado.EM_REVISAO.length}`,
    `- **❌ Reprovados (motivo documentado conforme protocolo):** ${byEstado.REPROVADO.length}`,
    `- **Registros sem transcrição obtida:** ${zeroHistoricoIndeterminado} histórico(s) sem causa determinável no registro original · ${zeroFalhaExtracao} falha(s) de extração registrada(s) · ${zeroLegendaIndisponivel} legenda(s) indisponível(is).`,
    '',
    '::: tip Vídeos em inglês com legendas em português',
    'Nos vídeos marcados como `🇺🇸 EN`, clique em **Configurações (⚙️) → Legendas → Traduzir automaticamente → Português** no player do YouTube.',
    ':::',
    ''
  ]

  // Seção 1: Conteúdo auditado na trilha principal
  lines.push(`## ✅ Conteúdo auditado — Recomendações principais (${recomendadosPrincipais.length})`, '')
  if (recomendadosPrincipais.length === 0) {
    lines.push('_Nenhum vídeo elegível para a trilha principal até o momento._', '')
  } else {
    lines.push(
      'Todos os cartões abaixo são alimentados diretamente de `sources/videos-auditados.json` — o mesmo componente usado dentro dos guias.',
      ''
    )
    for (const v of recomendadosPrincipais) {
      lines.push(`<RecomendacaoVideo id="${v.videoId}" :mostrar-detalhes="true" />`, '')
    }
  }

  if (auditadosForaPrincipal.length > 0) {
    lines.push(`### Auditados fora da trilha principal (${auditadosForaPrincipal.length})`, '')
    for (const v of auditadosForaPrincipal) {
      lines.push(`<RecomendacaoVideo id="${v.videoId}" :mostrar-detalhes="true" />`, '')
    }
  }

  // Seção 2: Triagem automática concluída (fora da trilha principal)
  lines.push(`## 🔎 Triagem automática concluída — Pendentes de conferência prática (${triagemOrdenada.length})`, '')
  lines.push(
    'Estes vídeos passaram pelos filtros automatizados e pela leitura editorial em C1–C4 sem violação bloqueante, mas **não estão na trilha principal de recomendações** porque são tutoriais operacionais ainda sem reprodução prática registrada (Critério 5). Quando houver documentação oficial atual para a tarefa, ela aparece destacada no próprio cartão.',
    ''
  )
  if (triagemOrdenada.length === 0) {
    lines.push('_Nenhum vídeo nesta categoria._', '')
  } else {
    for (const v of triagemOrdenada) {
      lines.push(`<RecomendacaoVideo id="${v.videoId}" :mostrar-detalhes="true" />`, '')
    }
  }

  // Seção 3: Auditoria individual dos 32 vídeos do commit de referência f8f6339
  if (revisao32.length > 0) {
    const cAudit = revisao32.filter((v) => getEffectiveEstado(v) === 'CONTEUDO_AUDITADO').length
    const cTriag = revisao32.filter((v) => getEffectiveEstado(v) === 'TRIAGEM_AUTOMATICA_CONCLUIDA').length
    const cRev = revisao32.filter((v) => getEffectiveEstado(v) === 'EM_REVISAO').length
    const cRepr = revisao32.filter((v) => getEffectiveEstado(v) === 'REPROVADO').length

    lines.push(
      `## 📋 Detalhes dos 5 critérios — Registro da revisão dos ${revisao32.length} vídeos do commit \`f8f6339\``,
      '',
      `No commit de referência \`f8f6339\`, estes ${revisao32.length} vídeos estavam marcados como \`APROVADO\` após triagem automatizada. Após revisão individual de descrição, links externos e transcrição em \`2026-11-29\`, o grupo ficou distribuído em: **${cAudit}** em Conteúdo auditado, **${cTriag}** em Triagem automática concluída, **${cRev}** em Em revisão e **${cRepr}** em Reprovado.`,
      '',
      '<details>',
      '<summary>Abrir tabela completa dos 32 registros revisados (evidência por critério C1–C5)</summary>',
      '',
      '| # | ID | Vídeo e Canal | Antes (`f8f6339`) → Atual | Publicação / Atualidade | C1 · C2 · C3 · C4 · C5 | Sem avaliação | Reprod. prática | Motivo resumido |',
      '| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |'
    )

    for (const v of revisao32) {
      const r = v.revisao_editorial
      const ref = v.revisao_referencia_f8f6339
      const estMeta = getEstadoMeta(getEffectiveEstado(v))
      const av = avaliados.get(v.videoId)
      const safeTitle = v.titulo.replace(/\|/g, '-')
      const safeCanal = v.canal.replace(/\|/g, '-')
      const cr = r.criterios || {}
      const cSummary = [
        `C1:${formatCriterioShort(cr.c1_entrega_completa_sem_paywall)}`,
        `C2:${formatCriterioShort(cr.c2_zero_promessa_predatoria)}`,
        `C3:${formatCriterioShort(cr.c3_zero_funil_agressivo_ou_afiliado)}`,
        `C4:${formatCriterioShort(cr.c4_honestidade_tecnica)}`,
        `C5:${formatCriterioShort(cr.c5_replicavel_e_atual)}`
      ].join(' / ')
      const naoAv = (r.criterios_nao_avaliados || []).length > 0 ? r.criterios_nao_avaliados.join(', ') : 'Nenhum'
      const rep = r.reproducao_pratica ? 'Sim' : 'Não'
      const motivoClean = (r.motivo || '').replace(/\|/g, '-')
      const atualidadeCell = `${av.parte_publicacao} · ${av.parte_verificacao}`.replace(/\|/g, '-')
      lines.push(
        `| ${ref.ordem} | \`${v.videoId}\` | [${safeTitle}](${v.url}) — ${safeCanal} | \`${r.decisao_anterior}\` → **${estMeta.icone} ${estMeta.rotulo}** | ${atualidadeCell} | ${cSummary} | ${naoAv} | ${rep} | ${motivoClean} |`
      )
    }
    lines.push('', '</details>', '')
  }

  // Seção 4: Transparência sobre Reprovados e Em Revisão
  lines.push(
    `## ⚠️ Em revisão (${byEstado.EM_REVISAO.length}) e ❌ Reprovados (${byEstado.REPROVADO.length})`,
    '',
    `- **Em revisão (${byEstado.EM_REVISAO.length}):** vídeos que aguardam obtenção de transcrição (incluindo ${zeroHistoricoIndeterminado} registros históricos com 0 palavras sem causa determinável no banco original e ${zeroFalhaExtracao} falhas de extração registradas) ou decisão editorial sobre ressalvas. Nenhum deles recebeu data de verificação retroativa.`,
    `- **Reprovados (${byEstado.REPROVADO.length}):** vídeos descartados com motivo documentado em \`sources/videos-auditados.json\` (checkout/infoproduto, funil de curso, promessa irreal de renda, afiliado disfarçado/patrocinado sem alternativa gratuita ou incoerência ética/técnica).`,
    ''
  )

  const content = lines.join('\n')
  writeFileSync(outPath, content, 'utf8')
  return content
}

async function main() {
  const config = JSON.parse(readFileSync(buscasPath, 'utf8'))
  const minDur = config.meta?.min_duracao_seg ?? 240
  const maxDur = config.meta?.max_duracao_seg ?? 7200

  const db = existsSync(dbPath)
    ? JSON.parse(readFileSync(dbPath, 'utf8'))
    : { meta: { atualizado_em: '' }, videos: {} }

  if (regenOnly) {
    generateDocsPage(db)
    console.log(`Página regenerada preservando decisões, datas de verificação e histórico: ${dbPath} -> ${docOutPath}`)
    process.exit(0)
  }

  console.log(`Iniciando pipeline YouTube (per-query=${maxPerQuery}, yt-dlp=${ytDlpBin})...`)

  const today = new Date().toISOString().slice(0, 10)
  const rawCandidates = []
  const seen = new Set()

  for (const grupo of config.buscas) {
    if (secaoFilter.length > 0 && !secaoFilter.includes(grupo.secao)) continue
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
          tema: grupo.tema,
          tipo_conteudo: grupo.tipo_conteudo || inferTipoConteudo({ ...item, tema: grupo.tema, query_origem: query }),
          query
        })
      }
    }
  }

  // Prioriza tutoriais operacionais publicados na janela móvel de 12 meses sem penalizar fundamentos
  const candidates = priorizarCandidatosDescoberta(rawCandidates, today)
  console.log(`Total de candidatos únicos priorizados pela janela de 12 meses: ${candidates.length}`)

  for (const cand of candidates) {
    const existing = db.videos[cand.videoId]

    // Preserva SEMPRE decisões editoriais humanas, verificações de atualidade e histórico!
    if (existing?.origem_decisao === 'revisao_editorial') {
      existing.tema = cand.tema
      existing.secao = cand.secao
      if (!existing.tipo_conteudo && cand.tipo_conteudo) existing.tipo_conteudo = cand.tipo_conteudo
      console.log(`🔒 Decisão editorial humana preservada: ${cand.titulo} (${existing.estado})`)
      continue
    }

    const shouldSkip =
      existing && !forceReaudit && !(retryMissing && (existing.palavras_transcricao || 0) === 0)
    if (shouldSkip) {
      existing.tema = cand.tema
      existing.secao = cand.secao
      if (!existing.tipo_conteudo && cand.tipo_conteudo) existing.tipo_conteudo = cand.tipo_conteudo
      console.log(`⏭️  Já triado: ${cand.titulo} (${getEffectiveEstado(existing)})`)
      continue
    }

    console.log(`🎧 Inspecionando: ${cand.titulo} (${cand.canal})...`)
    try {
      const full = await fetchYoutubeMetadataAndTranscript(cand.videoId)
      const evalRes = evaluateDeterministic(full)
      const aiRes = useAi ? await runOptionalSemanticAudit(full) : null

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

      // ATENÇÃO: auditado_em é data de coleta/triagem; nunca gravamos verificacao_atualidade.data automaticamente!
      db.videos[cand.videoId] = {
        ...(existing || {}),
        videoId: full.videoId,
        url: full.url,
        titulo: full.titulo,
        canal: full.canal,
        secao: cand.secao,
        tema: cand.tema,
        tipo_conteudo: existing?.tipo_conteudo || cand.tipo_conteudo || inferTipoConteudo(full),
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
        verificacao_atualidade: existing?.verificacao_atualidade || null,
        historico_decisoes: [...prevHist, newHistEntry]
      }
      console.log(
        `   → ${getEstadoMeta(estadoFinal).rotulo} (${evalRes.palavras_transcricao} palavras · ${full.transcricao_status})`
      )
    } catch (err) {
      console.error(`   → Erro ao inspecionar ${cand.videoId}: ${err.message}`)
    }
  }

  db.meta.atualizado_em = today
  writeFileSync(dbPath, JSON.stringify(db, null, 2), 'utf8')
  generateDocsPage(db)

  const all = Object.values(db.videos)
  console.log(
    `\n✅ Pipeline concluído! Total: ${all.length} | Conteúdo auditado: ${all.filter((v) => getEffectiveEstado(v) === 'CONTEUDO_AUDITADO').length} | Triagem concluída: ${all.filter((v) => getEffectiveEstado(v) === 'TRIAGEM_AUTOMATICA_CONCLUIDA').length} | Em revisão: ${all.filter((v) => getEffectiveEstado(v) === 'EM_REVISAO').length} | Reprovados: ${all.filter((v) => getEffectiveEstado(v) === 'REPROVADO').length}`
  )
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main()
}
