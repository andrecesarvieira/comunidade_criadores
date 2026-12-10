#!/usr/bin/env node
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import {
  avaliarRecomendacaoVideo,
  evaluateDeterministic,
  extractVideoId,
  fetchYoutubeMetadataAndTranscript,
  getEstadoMeta,
  inferTipoConteudo,
  runOptionalSemanticAudit
} from './lib/curadoria-youtube.mjs'

const args = process.argv.slice(2)
const getArg = (prefix, fallback = '') => {
  const found = args.find((a) => a.startsWith(prefix))
  return found ? found.slice(prefix.length) : fallback
}

const fileArg = getArg('--file=')
const transcriptFile = getArg('--transcript=')
const outFile = getArg('--out=')
const tipoArg = getArg('--tipo=')
const refDateArg = getArg('--ref-date=', new Date().toISOString().slice(0, 10))
const useAi = args.includes('--ai')
const asJson = args.includes('--json')
const directUrl = args.find((a) => !a.startsWith('--'))

async function auditEntry(entry) {
  let data
  if (transcriptFile) {
    const raw = readFileSync(resolve(transcriptFile), 'utf8')
    data = {
      videoId: entry.videoId || extractVideoId(entry.url || '') || 'local',
      url: entry.url || 'arquivo-local',
      titulo: entry.titulo || transcriptFile,
      canal: entry.canal || 'Local',
      duracao_seg: 0,
      data_publicacao: entry.data_publicacao || null,
      descricao: entry.descricao || '',
      idioma_transcricao: 'local',
      tipo_legenda: 'arquivo_local',
      transcricao_status: 'obtida',
      erro_extracao: null,
      transcript: raw
        .replace(/\d+\r?\n\d{2}:\d{2}:\d{2},\d{3} --> .*?\r?\n/g, '')
        .replace(/\s+/g, ' ')
        .trim()
    }
  } else {
    const videoId = extractVideoId(entry.url)
    if (!videoId) throw new Error(`URL/ID do YouTube inválido: ${entry.url}`)
    data = await fetchYoutubeMetadataAndTranscript(videoId)
  }

  const det = evaluateDeterministic(data)
  const ai = useAi ? await runOptionalSemanticAudit(data) : null

  // Automação nunca promove sozinha para CONTEUDO_AUDITADO
  let estadoSugerido = det.estado
  if (ai?.executado && ai.resultado?.sugestao_estado) {
    const sug = ai.resultado.sugestao_estado
    if (sug === 'REPROVADO') estadoSugerido = 'REPROVADO'
    else if (sug === 'EM_REVISAO' && estadoSugerido === 'TRIAGEM_AUTOMATICA_CONCLUIDA') {
      estadoSugerido = 'EM_REVISAO'
    }
  }

  const metaEstado = getEstadoMeta(estadoSugerido)
  const tipoConteudo = tipoArg || entry.tipo_conteudo || inferTipoConteudo(data)
  const atualidade = avaliarRecomendacaoVideo(
    {
      ...data,
      tipo_conteudo: tipoConteudo,
      estado: metaEstado.codigo,
      verificacao_atualidade: null
    },
    refDateArg
  )

  return {
    videoId: data.videoId,
    url: data.url,
    titulo: data.titulo,
    canal: data.canal,
    data_publicacao: data.data_publicacao,
    tipo_conteudo: tipoConteudo,
    duracao_min: Math.round((data.duracao_seg || 0) / 60),
    idioma_transcricao: data.idioma_transcricao,
    tipo_legenda: data.tipo_legenda,
    transcricao_status: data.transcricao_status,
    erro_extracao: data.erro_extracao,
    estado_sugerido: metaEstado.codigo,
    estado_publico: metaEstado.rotulo,
    atualidade,
    nota_protocolo:
      'A triagem automática (com ou sem IA) nunca atribui o selo "Auditoria detalhada" nem conta como teste prático ou verificação manual de atualidade; referências aprovadas entram para consulta com data real de publicação e rótulo transparente.',
    triagem_deterministica: det,
    analise_semantica_ia: ai
  }
}

let targets = []
if (transcriptFile) {
  targets = [{ url: directUrl || 'local' }]
} else if (fileArg) {
  const queue = JSON.parse(readFileSync(resolve(fileArg), 'utf8'))
  targets = queue.videos || []
} else if (directUrl) {
  targets = [{ url: directUrl }]
} else {
  console.error('Uso: node scripts/audit-youtube.mjs <URL_YOUTUBE> [--tipo=tutorial_operacional|fundamentos_duradouros|politica_preco_plano] [--ai] [--json] [--out=relatorio.md]')
  console.error('  ou: node scripts/audit-youtube.mjs --file=sources/videos-fila.json [--ai]')
  console.error('  ou: node scripts/audit-youtube.mjs --transcript=legenda.srt')
  process.exit(1)
}

const reports = []
for (const target of targets) {
  try {
    reports.push(await auditEntry(target))
  } catch (err) {
    reports.push({ url: target.url, erro: err.message })
  }
}

if (asJson) {
  const out = JSON.stringify(reports, null, 2)
  if (outFile) writeFileSync(resolve(outFile), out, 'utf8')
  else console.log(out)
  process.exit(0)
}

const lines = [`# Relatório de Triagem de Vídeo — ${refDateArg}`, '']
for (const r of reports) {
  if (r.erro) {
    lines.push(`## ❌ Erro ao inspecionar ${r.url}`, '', `\`${r.erro}\``, '')
    continue
  }
  const d = r.triagem_deterministica
  const meta = getEstadoMeta(r.estado_sugerido)
  lines.push(
    `## ${meta.icone} ${r.titulo}`,
    '',
    `- **Canal:** ${r.canal} | **Tipo:** ${r.atualidade.tipo_conteudo_rotulo}`,
    `- **URL:** ${r.url}`,
    `- **Publicação / Atualidade:** ${r.atualidade.linha_leitor} (${r.atualidade.janela_12_meses.rotulo})`,
    `- **Elegível na trilha principal:** ${r.atualidade.elegivel_trilha_principal ? 'Sim' : 'Não'} — ${r.atualidade.motivo_elegibilidade}`,
    `- **Duração:** ~${r.duracao_min} min | **Transcrição:** ${d.palavras_transcricao} palavras (${r.idioma_transcricao || 'indisponível'} · status: \`${r.transcricao_status}\`)`,
    `- **Estado após triagem:** **${meta.rotulo}** (\`${meta.codigo}\`)`,
    ''
  )
  if (r.erro_extracao) lines.push(`> ⚠️ Falha de extração registrada: ${r.erro_extracao}`, '')
  if (d.motivos.length > 0) {
    lines.push('**Motivos detectados na triagem:**', ...d.motivos.map((m) => `- ${m}`), '')
  }
  if (d.links_checkout.length > 0) {
    lines.push('**Links de checkout/curso na descrição:**', ...d.links_checkout.map((l) => `- ${l}`), '')
  }
  if (d.links_afiliado.length > 0) {
    lines.push('**Links de afiliado detectados na descrição:**', ...d.links_afiliado.map((l) => `- ${l}`), '')
  }
  if (d.sinais_venda_curso.length > 0) {
    lines.push(
      '**Trechos com sinais de venda de curso:**',
      ...d.sinais_venda_curso.map((s) => `- \`${s.termo}\`: "...${s.trecho}..."`),
      ''
    )
  }
  if (d.sinais_promessa_irreal.length > 0) {
    lines.push(
      '**Trechos com sinais de promessa irreal:**',
      ...d.sinais_promessa_irreal.map((s) => `- \`${s.termo}\`: "...${s.trecho}..."`),
      ''
    )
  }
  if (r.analise_semantica_ia) {
    if (r.analise_semantica_ia.aviso_cobertura) {
      lines.push(`> ℹ️ ${r.analise_semantica_ia.aviso_cobertura}`, '')
    }
    lines.push('**Análise Semântica com IA (apoio à triagem):**', '```json', JSON.stringify(r.analise_semantica_ia, null, 2), '```', '')
  }
}

const md = lines.join('\n')
if (outFile) {
  writeFileSync(resolve(outFile), md, 'utf8')
  console.log(`Relatório salvo em ${outFile} (${reports.length} vídeo(s) analisado(s)).`)
} else {
  console.log(md)
}
