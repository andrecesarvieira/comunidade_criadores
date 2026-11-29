import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'

export const ESTADOS_CURADORIA = {
  CONTEUDO_AUDITADO: {
    codigo: 'CONTEUDO_AUDITADO',
    rotulo: 'Conteúdo auditado',
    icone: '✅',
    descricao: 'Há evidência registrada sustentando todos os cinco critérios de CURADORIA.md.'
  },
  TRIAGEM_AUTOMATICA_CONCLUIDA: {
    codigo: 'TRIAGEM_AUTOMATICA_CONCLUIDA',
    rotulo: 'Triagem automática concluída',
    icone: '🔎',
    descricao:
      'Passou pelos filtros automatizados sem violação bloqueante, mas ainda falta evidência completa (ex.: reprodução prática) para receber o selo Conteúdo auditado.'
  },
  EM_REVISAO: {
    codigo: 'EM_REVISAO',
    rotulo: 'Em revisão',
    icone: '⚠️',
    descricao: 'Faltam informações (como transcrição legível) ou existe ressalva pendente de decisão editorial.'
  },
  REPROVADO: {
    codigo: 'REPROVADO',
    rotulo: 'Reprovado',
    icone: '❌',
    descricao: 'Reprovado com motivo documentado conforme o protocolo em CURADORIA.md.'
  }
}

export const TIPOS_CONTEUDO_VIDEO = {
  tutorial_operacional: {
    codigo: 'tutorial_operacional',
    rotulo: 'Tutorial operacional',
    exige_reproducao_pratica: true,
    aplica_janela_12_meses: true
  },
  fundamentos_duradouros: {
    codigo: 'fundamentos_duradouros',
    rotulo: 'Fundamentos e técnicas duradouras',
    exige_reproducao_pratica: false,
    aplica_janela_12_meses: false
  },
  politica_preco_plano: {
    codigo: 'politica_preco_plano',
    rotulo: 'Política, preço ou plano de serviço',
    exige_reproducao_pratica: false,
    aplica_janela_12_meses: false
  }
}

export const AI_TRANSCRIPT_CHAR_LIMIT = 24000

export const CHECKOUT_DOMAINS = [
  'hotmart.com',
  'go.hotmart.com',
  'pay.hotmart.com',
  'kiwify.com.br',
  'pay.kiwify.com.br',
  'eduzz.com',
  'sun.eduzz.com',
  'braip.com',
  'kirvano.com',
  'perfectpay.com.br',
  'cakto.com.br',
  'monetizze.com.br',
  'herospark.com',
  'ticto.app',
  'skool.com',
  'whop.com',
  'kajabi.com',
  'teachable.com',
  'stan.store',
  'cursos.dankicode.com'
]

export const AFFILIATE_DOMAINS_OR_PARAMS = [
  /amzn\.to\//i,
  /shope\.ee\//i,
  /s\.click\.aliexpress\.com/i,
  /rstyle\.me\//i,
  /1\.envato\.market\//i,
  /share\.epidemicsound\.com/i,
  /[?&](?:ref|aff|affiliate|tag)=/i
]

export const COURSE_PITCH_PATTERNS = [
  /\bmeu curso\b/i,
  /\bnosso curso\b/i,
  /\bmeu treinamento\b/i,
  /\btreinamento completo\b/i,
  /\bmentoria\b/i,
  /\bcomunidade fechada\b/i,
  /\bárea de membros\b/i,
  /\barea de membros\b/i,
  /\bvire aluno\b/i,
  /\bseja meu aluno\b/i,
  /\bvenha ser meu aluno\b/i,
  /\badquira o curso\b/i,
  /\bgaranta sua vaga\b/i,
  /\bvagas limitadas\b/i,
  /\búltimas vagas\b/i,
  /\bultimas vagas\b/i,
  /\binscrições abertas\b/i,
  /\binscricoes abertas\b/i,
  /\bdesconto exclusivo\b/i,
  /\bcupom de desconto\b/i,
  /\blink na descrição para comprar\b/i,
  /\blink no primeiro comentário fixado\b/i,
  /\bjoin my skool\b/i,
  /\bbuy my course\b/i,
  /\benroll in my course\b/i,
  /\bpaid community\b/i,
  /\bcoaching program\b/i,
  /\blimited spots\b/i
]

export const HYPE_PROMISE_PATTERNS = [
  /\bganhar em dólar\b/i,
  /\bganhar em dolar\b/i,
  /\bfaturar em dólar\b/i,
  /\bfature em dólar\b/i,
  /\bdinheiro dormindo\b/i,
  /\brenda passiva automática\b/i,
  /\brenda extra garantida\b/i,
  /\bfique rico\b/i,
  /\b30 minutos por dia\b/i,
  /\bsem trabalhar\b/i,
  /\bno piloto automático\b/i,
  /\bsegredo que ninguém conta\b/i,
  /\bmétodo secreto\b/i,
  /\bmetodo secreto\b/i,
  /\bganhar r\$\s*10k/i,
  /\bganhar no mínimo 10\.?000\b/i,
  /\bpagam r\$\s*10k/i,
  /\bmake \$10,?000\b/i,
  /\bpassive income on autopilot\b/i,
  /\bget rich\b/i,
  /\bmoney while you sleep\b/i,
  /\bfaceless youtube automation rich\b/i
]

export function getYtDlpBin() {
  const localYtDlp = resolve('.tools/yt-dlp')
  return existsSync(localYtDlp) ? localYtDlp : 'yt-dlp'
}

export function normalizeEstado(raw) {
  if (!raw) return 'EM_REVISAO'
  if (raw === 'CONTEUDO_AUDITADO') return 'CONTEUDO_AUDITADO'
  if (raw === 'TRIAGEM_AUTOMATICA_CONCLUIDA' || raw === 'APROVADO_PRE_TRIAGEM') {
    return 'TRIAGEM_AUTOMATICA_CONCLUIDA'
  }
  if (raw === 'REPROVADO') return 'REPROVADO'
  if (raw === 'EM_REVISAO' || raw === 'REVISAO_HUMANA') return 'EM_REVISAO'
  // Legado "APROVADO" automático nunca vira CONTEUDO_AUDITADO sem revisão editorial registrada
  if (raw === 'APROVADO') return 'TRIAGEM_AUTOMATICA_CONCLUIDA'
  return 'EM_REVISAO'
}

export function getEstadoMeta(codigo) {
  const norm = normalizeEstado(codigo)
  return ESTADOS_CURADORIA[norm] || ESTADOS_CURADORIA.EM_REVISAO
}

export function parseIsoDateUTC(iso) {
  if (typeof iso !== 'string') return null
  const trimmed = iso.trim()
  const match = trimmed.match(/^(\d{4})-(\d{2})-(\d{2})$/)
  if (!match) return null
  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  if (month < 1 || month > 12 || day < 1 || day > 31) return null
  const utcMs = Date.UTC(year, month - 1, day)
  const check = new Date(utcMs)
  if (
    check.getUTCFullYear() !== year ||
    check.getUTCMonth() !== month - 1 ||
    check.getUTCDate() !== day
  ) {
    return null
  }
  return { year, month, day, utcMs, iso: trimmed }
}

export function formatDatePTBR(iso) {
  const parsed = parseIsoDateUTC(iso)
  if (!parsed) return null
  const dd = String(parsed.day).padStart(2, '0')
  const mm = String(parsed.month).padStart(2, '0')
  return `${dd}/${mm}/${parsed.year}`
}

function daysInMonthUTC(year, month1Based) {
  return new Date(Date.UTC(year, month1Based, 0)).getUTCDate()
}

/**
 * Avalia se `dataPublicacao` (YYYY-MM-DD) está dentro da janela móvel de 12 meses
 * a partir de `dataReferencia` (YYYY-MM-DD).
 * - Inclusivo no limite exato (ex.: ref 2026-11-29 -> limite 2025-11-29 entra; 2025-11-28 fica fora).
 * - Trata corretamente virada de ano (ex.: em 2026-01-15, 2025-12-20 é recente).
 * - Rejeita datas ausentes, malformadas e datas futuras.
 */
export function avaliarJanelaMovel12Meses(dataPublicacao, dataReferencia) {
  const ref = parseIsoDateUTC(dataReferencia || new Date().toISOString().slice(0, 10))
  if (!ref) {
    throw new Error(`Data de referência inválida: ${dataReferencia}`)
  }

  if (dataPublicacao === null || dataPublicacao === undefined || String(dataPublicacao).trim() === '') {
    return {
      status: 'data_ausente',
      dentro_janela: false,
      valida: false,
      limite_inicio: null,
      dias_decorridos: null,
      rotulo: 'Data de publicação não confirmada'
    }
  }

  const pub = parseIsoDateUTC(dataPublicacao)
  if (!pub) {
    return {
      status: 'data_invalida',
      dentro_janela: false,
      valida: false,
      limite_inicio: null,
      dias_decorridos: null,
      rotulo: 'Data de publicação não confirmada'
    }
  }

  const cutoffYear = ref.year - 1
  const cutoffDay = Math.min(ref.day, daysInMonthUTC(cutoffYear, ref.month))
  const cutoffMs = Date.UTC(cutoffYear, ref.month - 1, cutoffDay)
  const cutoffIso = `${cutoffYear}-${String(ref.month).padStart(2, '0')}-${String(cutoffDay).padStart(2, '0')}`

  if (pub.utcMs > ref.utcMs) {
    return {
      status: 'data_futura_invalida',
      dentro_janela: false,
      valida: false,
      limite_inicio: cutoffIso,
      dias_decorridos: Math.round((ref.utcMs - pub.utcMs) / 86400000),
      rotulo: 'Data de publicação futura inválida'
    }
  }

  const dias = Math.round((ref.utcMs - pub.utcMs) / 86400000)

  if (pub.utcMs === cutoffMs) {
    return {
      status: 'no_limite_exato',
      dentro_janela: true,
      valida: true,
      limite_inicio: cutoffIso,
      dias_decorridos: dias,
      rotulo: 'No limite de 12 meses'
    }
  }

  if (pub.utcMs > cutoffMs) {
    return {
      status: 'dentro_janela',
      dentro_janela: true,
      valida: true,
      limite_inicio: cutoffIso,
      dias_decorridos: dias,
      rotulo: 'Publicado nos últimos 12 meses'
    }
  }

  return {
    status: 'fora_janela',
    dentro_janela: false,
    valida: true,
    limite_inicio: cutoffIso,
    dias_decorridos: dias,
    rotulo: 'Publicado há mais de 12 meses'
  }
}

export function inferTipoConteudo(video) {
  if (video?.tipo_conteudo && TIPOS_CONTEUDO_VIDEO[video.tipo_conteudo]) {
    return video.tipo_conteudo
  }
  const texto = `${video?.titulo || ''} ${video?.query_origem || ''} ${video?.tema || ''}`.toLowerCase()
  if (
    /\b(policy|política|politica|monetiz|reused content|conteúdo reutilizado|conteudo reutilizado|pricing|preço|preco|plano gratuito|free tier|contestação|contestacao|appeal|direitos autorais)\b/.test(
      texto
    )
  ) {
    return 'politica_preco_plano'
  }
  if (
    /\b(explained briefly|tech behind|deep learning|storytelling|roteiro|script writing|iluminação|iluminacao|loudness|mixing|fundamentos)\b/.test(
      texto
    )
  ) {
    return 'fundamentos_duradouros'
  }
  return 'tutorial_operacional'
}

/**
 * Avalia elegibilidade para a trilha principal de recomendações e monta o texto
 * curto para o leitor usando SOMENTE evidências registradas no registro do vídeo.
 * Nunca altera o selo editorial nem usa data de coleta/build como verificação.
 */
export function avaliarRecomendacaoVideo(video, dataReferencia = new Date().toISOString().slice(0, 10)) {
  const estado = normalizeEstado(video?.estado || video?.veredito)
  const estadoMeta = getEstadoMeta(estado)
  const tipo = inferTipoConteudo(video)
  const tipoMeta = TIPOS_CONTEUDO_VIDEO[tipo]
  const janela = avaliarJanelaMovel12Meses(video?.data_publicacao, dataReferencia)

  const ver = video?.verificacao_atualidade || null
  const dataVerifValida = parseIsoDateUTC(ver?.data) ? ver.data : null
  const resultadoVerif = ver?.resultado || 'nao_verificado'
  const reproducaoPratica = Boolean(
    ver?.reproducao_pratica ?? video?.revisao_editorial?.reproducao_pratica ?? false
  )
  const justificativaForaJanela = (ver?.justificativa_fora_janela || '').trim()
  const fonteOficial = ver?.fonte_oficial || null
  const revisaoPrioritaria = Boolean(ver?.revisao_prioritaria)

  let elegivelTrilhaPrincipal = false
  let motivoElegibilidade = ''

  if (estado === 'REPROVADO') {
    elegivelTrilhaPrincipal = false
    motivoElegibilidade = 'Vídeo reprovado conforme o protocolo editorial.'
  } else if (estado !== 'CONTEUDO_AUDITADO') {
    elegivelTrilhaPrincipal = false
    if (tipo === 'tutorial_operacional' && !reproducaoPratica) {
      motivoElegibilidade =
        'Tutorial operacional sem reprodução prática registrada não entra na trilha principal.'
    } else {
      motivoElegibilidade = `Estado atual "${estadoMeta.rotulo}" ainda não possui todos os 5 critérios auditados.`
    }
  } else if (janela.status === 'data_futura_invalida') {
    elegivelTrilhaPrincipal = false
    motivoElegibilidade = 'Data de publicação futura inválida; requer correção dos metadados.'
  } else if (resultadoVerif === 'desatualizado') {
    elegivelTrilhaPrincipal = false
    motivoElegibilidade = 'Caminho principal ou informação central deixou de funcionar; retirado da trilha principal.'
  } else if (tipo === 'tutorial_operacional') {
    if (!reproducaoPratica) {
      elegivelTrilhaPrincipal = false
      motivoElegibilidade =
        'Tutorial operacional exige reprodução prática registrada da tarefa para entrar na trilha principal.'
    } else if (!dataVerifValida) {
      elegivelTrilhaPrincipal = false
      motivoElegibilidade = 'Falta registrar a data efetiva da verificação de atualidade.'
    } else if (!['valido', 'parcialmente_valido'].includes(resultadoVerif)) {
      elegivelTrilhaPrincipal = false
      motivoElegibilidade = 'Resultado da verificação operacional não confirma funcionamento atual.'
    } else if (janela.dentro_janela) {
      elegivelTrilhaPrincipal = true
      motivoElegibilidade =
        'Tutorial operacional dentro da janela de 12 meses com reprodução prática registrada.'
    } else if (janela.status === 'fora_janela' && justificativaForaJanela) {
      elegivelTrilhaPrincipal = true
      motivoElegibilidade = `Tutorial fora da janela de 12 meses mantido com reprodução prática e justificativa registrada: ${justificativaForaJanela}`
    } else {
      elegivelTrilhaPrincipal = false
      motivoElegibilidade =
        'Tutorial publicado há mais de 12 meses exige passos verificados na prática e justificativa concreta registrada.'
    }
  } else if (tipo === 'fundamentos_duradouros') {
    if (!dataVerifValida) {
      elegivelTrilhaPrincipal = false
      motivoElegibilidade = 'Aula de fundamentos aguarda registro explícito de revisão conceitual.'
    } else if (['valido', 'valido_com_contexto_historico', 'parcialmente_valido'].includes(resultadoVerif)) {
      elegivelTrilhaPrincipal = true
      motivoElegibilidade =
        'Aula de fundamentos duradouros com revisão conceitual registrada (elegível independentemente do ano).'
    } else {
      elegivelTrilhaPrincipal = false
      motivoElegibilidade = 'Conceitos centrais não confirmados na verificação de atualidade.'
    }
  } else if (tipo === 'politica_preco_plano') {
    if (!dataVerifValida || !fonteOficial?.url) {
      elegivelTrilhaPrincipal = false
      motivoElegibilidade =
        'Conteúdo sobre política, preço ou plano exige conferência registrada contra documentação oficial vigente.'
    } else if (['valido', 'valido_com_ressalva', 'parcialmente_valido'].includes(resultadoVerif)) {
      elegivelTrilhaPrincipal = true
      motivoElegibilidade =
        'Apoio complementar conferido contra a documentação oficial vigente (que permanece como referência principal).'
    } else {
      elegivelTrilhaPrincipal = false
      motivoElegibilidade = 'Divergência crítica ou desatualização frente à documentação oficial.'
    }
  }

  // Monta rótulos e resumo curto para o leitor usando SOMENTE dados reais do registro
  const pubFmt = formatDatePTBR(video?.data_publicacao)
  let partePublicacao = 'Data de publicação não confirmada'
  if (janela.status === 'data_futura_invalida') {
    partePublicacao = 'Data de publicação futura inválida'
  } else if (pubFmt) {
    partePublicacao = `Publicado em ${pubFmt}`
  }

  const verifFmt = formatDatePTBR(dataVerifValida)
  let parteVerificacao = ''
  if (verifFmt) {
    if (tipo === 'fundamentos_duradouros') {
      parteVerificacao = `Conceitos revisados em ${verifFmt}`
    } else if (tipo === 'politica_preco_plano') {
      parteVerificacao = `Política conferida em ${verifFmt}`
    } else if (reproducaoPratica) {
      parteVerificacao = `Passos conferidos em ${verifFmt}`
    } else {
      parteVerificacao = `Revisado em ${verifFmt} (sem reprodução prática)`
    }
  } else if (tipo === 'tutorial_operacional') {
    parteVerificacao = ver?.rotulo_pendente || 'Passos ainda não conferidos'
  } else if (tipo === 'politica_preco_plano') {
    parteVerificacao = 'Política ainda não conferida na fonte oficial'
  } else {
    parteVerificacao = 'Conceitos ainda não revisados'
  }

  const resumoLeitor = (ver?.resumo_leitor || '').trim()
  const linhaLeitor = resumoLeitor
    ? `${partePublicacao} · ${parteVerificacao}. ${resumoLeitor}`
    : `${partePublicacao} · ${parteVerificacao}.`

  const ressalvaAntesLink = (ver?.ressalva_antes_link || ver?.divergencia_fonte_oficial || '').trim() || null

  return {
    videoId: video?.videoId || null,
    estado,
    estado_publico: estadoMeta.rotulo,
    estado_icone: estadoMeta.icone,
    tipo_conteudo: tipo,
    tipo_conteudo_rotulo: tipoMeta.rotulo,
    janela_12_meses: janela,
    reproducao_pratica: reproducaoPratica,
    data_verificacao: dataVerifValida,
    resultado_verificacao: resultadoVerif,
    elegivel_trilha_principal: elegivelTrilhaPrincipal,
    motivo_elegibilidade: motivoElegibilidade,
    precisa_revisao_prioritaria: revisaoPrioritaria,
    parte_publicacao: partePublicacao,
    parte_verificacao: parteVerificacao,
    resumo_leitor: resumoLeitor,
    linha_leitor: linhaLeitor,
    ressalva_antes_link: ressalvaAntesLink,
    o_que_ainda_vale: (ver?.o_que_ainda_vale || '').trim() || null,
    o_que_mudou: (ver?.o_que_mudou || '').trim() || null,
    servico_contexto: (ver?.servico_contexto || '').trim() || null,
    justificativa_fora_janela: justificativaForaJanela || null,
    limitacao_teste: (ver?.limitacao_teste || '').trim() || null,
    fonte_oficial: fonteOficial
  }
}

/**
 * Ordena candidatos descobertos na busca priorizando tutoriais operacionais
 * publicados dentro da janela móvel de 12 meses (sem descartar fundamentos).
 */
export function priorizarCandidatosDescoberta(candidatos, dataReferencia = new Date().toISOString().slice(0, 10)) {
  return [...candidatos].sort((a, b) => {
    const tipoA = inferTipoConteudo(a)
    const tipoB = inferTipoConteudo(b)
    const janA = avaliarJanelaMovel12Meses(a.data_publicacao, dataReferencia)
    const janB = avaliarJanelaMovel12Meses(b.data_publicacao, dataReferencia)

    const score = (tipo, jan) => {
      if (tipo === 'tutorial_operacional') {
        if (jan.dentro_janela) return 3
        if (jan.status === 'data_ausente') return 1
        return 0
      }
      return 2
    }

    const diff = score(tipoB, janB) - score(tipoA, janA)
    if (diff !== 0) return diff
    return String(b.data_publicacao || '').localeCompare(String(a.data_publicacao || ''))
  })
}

export function extractVideoId(input) {
  try {
    const u = new URL(input)
    if (u.hostname.includes('youtu.be')) return u.pathname.slice(1).split('/')[0]
    if (u.searchParams.get('v')) return u.searchParams.get('v')
    const match = u.pathname.match(/\/(shorts|embed|live)\/([^/?]+)/)
    if (match) return match[2]
  } catch {
    if (/^[a-zA-Z0-9_-]{11}$/.test(input)) return input
  }
  return null
}

export function cleanVtt(vtt) {
  const rawLines = vtt
    .replace(/^WEBVTT[\s\S]*?\n\n/, '')
    .replace(/\d{2}:\d{2}:\d{2}\.\d{3}\s*-->\s*.*\n/g, '')
    .replace(/<[^>]+>/g, '')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l && !/^(Kind:|Language:|align:|position:|NOTE)/i.test(l))
  const deduped = []
  for (const line of rawLines) {
    if (deduped[deduped.length - 1] !== line) deduped.push(line)
  }
  return deduped.join(' ').replace(/\s+/g, ' ').trim()
}

function pickBestCaptionTrack(meta) {
  const manual = meta.subtitles || {}
  const auto = meta.automatic_captions || {}
  const manualKeys = Object.keys(manual)
  const autoKeys = Object.keys(auto)
  if (manualKeys.length === 0 && autoKeys.length === 0) {
    return { available: false, track: null }
  }
  const videoLang = (meta.language || '').toLowerCase()
  const preferEn = videoLang.startsWith('en')
  const order = preferEn
    ? ['en-orig', 'en', 'en-US', 'pt-orig', 'pt', 'pt-BR']
    : ['pt-orig', 'pt', 'pt-BR', 'en-orig', 'en', 'en-US']

  for (const lang of order) {
    if (manual[lang]) return { available: true, track: { lang, source: 'manual', list: manual[lang] } }
  }
  for (const lang of order) {
    if (auto[lang]) return { available: true, track: { lang, source: 'auto', list: auto[lang] } }
  }
  const firstManual = manualKeys[0]
  if (firstManual) {
    return { available: true, track: { lang: firstManual, source: 'manual', list: manual[firstManual] } }
  }
  const firstAuto = autoKeys[0]
  return { available: true, track: { lang: firstAuto, source: 'auto', list: auto[firstAuto] } }
}

export async function fetchYoutubeMetadataAndTranscript(videoId) {
  const ytDlpBin = getYtDlpBin()
  const url = `https://www.youtube.com/watch?v=${videoId}`
  const metaRaw = execFileSync(ytDlpBin, ['--skip-download', '--dump-json', '--no-warnings', url], {
    encoding: 'utf8',
    timeout: 30000,
    maxBuffer: 25 * 1024 * 1024,
    stdio: ['ignore', 'pipe', 'ignore']
  })
  const meta = JSON.parse(metaRaw.trim().split('\n')[0])
  const captionPick = pickBestCaptionTrack(meta)

  let transcript = ''
  let idiomaTranscricao = null
  let tipoLegenda = null
  let transcricaoStatus = 'legenda_indisponivel'
  let erroExtracao = null

  if (!captionPick.available) {
    transcricaoStatus = 'legenda_indisponivel'
  } else {
    const { lang, source, list } = captionPick.track
    idiomaTranscricao = lang
    tipoLegenda = source

    // 1. Tentativa direta via JSON3 ou VTT (1 única requisição)
    const json3 = (list || []).find((t) => t.ext === 'json3')
    const vttTrack = (list || []).find((t) => t.ext === 'vtt')
    if (json3?.url) {
      try {
        const res = await fetch(json3.url)
        if (res.ok) {
          const parsed = await res.json()
          transcript = (parsed.events || [])
            .flatMap((e) => (e.segs || []).map((s) => s.utf8 || ''))
            .join(' ')
            .replace(/\s+/g, ' ')
            .trim()
        } else {
          erroExtracao = `HTTP ${res.status} ao baixar legenda json3 (${lang})`
        }
      } catch (err) {
        erroExtracao = `Erro de rede ao baixar json3 (${lang}): ${err.message}`
      }
    }

    if (!transcript && vttTrack?.url) {
      try {
        const res = await fetch(vttTrack.url)
        if (res.ok) {
          transcript = cleanVtt(await res.text())
        } else {
          erroExtracao = `HTTP ${res.status} ao baixar legenda vtt (${lang})`
        }
      } catch (err) {
        erroExtracao = `Erro de rede ao baixar vtt (${lang}): ${err.message}`
      }
    }

    // 2. Fallback via yt-dlp apenas para o idioma escolhido
    if (!transcript) {
      const tmp = mkdtempSync(join(tmpdir(), 'yt-cur-'))
      try {
        execFileSync(
          ytDlpBin,
          [
            '--skip-download',
            '--write-subs',
            '--write-auto-subs',
            '--sub-langs',
            lang,
            '--sub-format',
            'vtt',
            '--sleep-subtitles',
            '2',
            '--no-warnings',
            '-o',
            join(tmp, 'sub'),
            url
          ],
          { stdio: 'ignore', timeout: 30000 }
        )
        const vttFile = readdirSync(tmp).find((f) => f.endsWith('.vtt'))
        if (vttFile) {
          transcript = cleanVtt(readFileSync(join(tmp, vttFile), 'utf8'))
        }
      } catch (err) {
        erroExtracao = erroExtracao || `Falha yt-dlp ao extrair legenda (${lang}): ${err.message}`
      } finally {
        rmSync(tmp, { recursive: true, force: true })
      }
    }

    transcricaoStatus = transcript ? 'obtida' : 'falha_extracao'
  }

  return {
    videoId,
    url,
    titulo: meta.title || 'Sem título',
    canal: meta.channel || meta.uploader || 'Desconhecido',
    duracao_seg: Number(meta.duration || 0),
    idioma_video: meta.language || null,
    data_publicacao: meta.upload_date
      ? `${meta.upload_date.slice(0, 4)}-${meta.upload_date.slice(4, 6)}-${meta.upload_date.slice(6, 8)}`
      : null,
    descricao: meta.description || '',
    idioma_transcricao: idiomaTranscricao,
    tipo_legenda: tipoLegenda,
    transcricao_status: transcricaoStatus,
    erro_extracao: erroExtracao,
    transcript
  }
}

export function findSnippets(text, patterns) {
  const hits = []
  for (const regex of patterns) {
    const m = text.match(regex)
    if (m && m.index !== undefined) {
      const start = Math.max(0, m.index - 50)
      const end = Math.min(text.length, m.index + m[0].length + 70)
      hits.push({
        termo: m[0],
        trecho: text.slice(start, end).replace(/\s+/g, ' ').trim()
      })
    }
  }
  return hits
}

export function evaluateDeterministic(data) {
  const urls = [...new Set(data.descricao.match(/https?:\/\/[^\s)>"']+/g) || [])]
  const checkoutLinks = urls.filter((u) =>
    CHECKOUT_DOMAINS.some((domain) => u.toLowerCase().includes(domain))
  )
  const affiliateLinks = urls.filter((u) => AFFILIATE_DOMAINS_OR_PARAMS.some((re) => re.test(u)))
  const combined = `${data.descricao}\n\n${data.transcript || ''}`
  const coursePitches = findSnippets(combined, COURSE_PITCH_PATTERNS)
  const hypePromises = findSnippets(combined, HYPE_PROMISE_PATTERNS)
  const palavras = data.transcript ? data.transcript.split(/\s+/).filter(Boolean).length : 0

  // Triagem determinística NUNCA atribui CONTEUDO_AUDITADO sozinha
  let estado = 'TRIAGEM_AUTOMATICA_CONCLUIDA'
  const motivos = []

  if (!data.transcript || palavras < 50) {
    estado = 'EM_REVISAO'
    if (data.transcricao_status === 'legenda_indisponivel') {
      motivos.push('Legenda indisponível no YouTube; requer transcrição manual (ex.: Whisper) e revisão editorial.')
    } else if (data.transcricao_status === 'falha_extracao') {
      motivos.push(`Falha ao extrair a legenda (${data.erro_extracao || 'erro de rede/bloqueio temporário'}).`)
    } else {
      motivos.push('Transcrição ausente ou curta demais (<50 palavras) para triagem automatizada.')
    }
  }
  if (checkoutLinks.length > 0) {
    estado = 'REPROVADO'
    motivos.push(`Descrição contém ${checkoutLinks.length} link(s) de plataforma de checkout/curso pago.`)
  }
  if (hypePromises.length > 0) {
    estado = 'REPROVADO'
    motivos.push(`Detectados ${hypePromises.length} gatilho(s) de promessa irreal/hype.`)
  }
  if (coursePitches.length >= 2) {
    estado = 'REPROVADO'
    motivos.push(`Detectados múltiplos sinais de venda de curso/mentoria (${coursePitches.length}).`)
  } else if (coursePitches.length === 1 && estado !== 'REPROVADO') {
    estado = 'EM_REVISAO'
    motivos.push('Detectada 1 menção a curso/mentoria; requer revisão editorial.')
  }
  if (affiliateLinks.length >= 3 && estado === 'TRIAGEM_AUTOMATICA_CONCLUIDA') {
    estado = 'EM_REVISAO'
    motivos.push(`Descrição contém ${affiliateLinks.length} link(s) de afiliado; requer revisão editorial do Critério 3.`)
  }

  return {
    estado,
    motivos,
    palavras_transcricao: palavras,
    total_links_descricao: urls.length,
    links_checkout: checkoutLinks,
    links_afiliado: affiliateLinks,
    sinais_venda_curso: coursePitches,
    sinais_promessa_irreal: hypePromises
  }
}

export async function runOptionalSemanticAudit(data) {
  const geminiKey = process.env.GEMINI_API_KEY
  const openaiKey = process.env.OPENAI_API_KEY
  if (!geminiKey && !openaiKey) {
    return {
      executado: false,
      nota: 'Defina GEMINI_API_KEY ou OPENAI_API_KEY para habilitar a análise semântica com IA.'
    }
  }
  if (!data.transcript) {
    return {
      executado: false,
      nota: 'Sem transcrição disponível para enviar à análise semântica.'
    }
  }

  const totalChars = data.transcript.length
  const sentChars = Math.min(totalChars, AI_TRANSCRIPT_CHAR_LIMIT)
  const parcial = totalChars > AI_TRANSCRIPT_CHAR_LIMIT
  const coberturaPct = totalChars > 0 ? Math.round((sentChars / totalChars) * 100) : 0
  const transcriptSlice = data.transcript.slice(0, AI_TRANSCRIPT_CHAR_LIMIT)

  const prompt = `Você é o auditor editorial de uma base gratuita e anti-hype sobre IA na criação de conteúdo.
Avalie o vídeo usando a DESCRIÇÃO e a TRANSCRIÇÃO enviada${parcial ? ` (ATENÇÃO: apenas ${sentChars} de ${totalChars} caracteres — ${coberturaPct}% — foram enviados)` : ' (100% da transcrição)'}.

Critérios:
1. Entrega completa sem paywall escondido?
2. Zero promessa predatória de renda fácil?
3. Zero funil agressivo de curso ou afiliado disfarçado?
4. Honestidade técnica sobre custos e limitações?
5. Replicável e atual? (Nota: você NÃO consegue executar a reprodução prática em software; sinalize quando for tutorial de ferramenta.)

Responda APENAS em JSON:
{
  "sugestao_estado": "TRIAGEM_AUTOMATICA_CONCLUIDA" | "EM_REVISAO" | "REPROVADO",
  "resumo_conteudo_real": "2 frases objetivas sobre o que o vídeo realmente ensina",
  "ressalvas": ["lista de ressalvas, se houver"]
}

Título: ${data.titulo}
Canal: ${data.canal}
Descrição:
${data.descricao.slice(0, 3000)}

Transcrição:
${transcriptSlice}`

  try {
    if (geminiKey) {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent?key=${geminiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { responseMimeType: 'application/json' }
          })
        }
      )
      if (!res.ok) return { executado: false, nota: `Erro Gemini API: HTTP ${res.status}` }
      const json = await res.json()
      const text = json.candidates?.[0]?.content?.parts?.[0]?.text || '{}'
      return {
        executado: true,
        provedor: 'gemini',
        modelo: 'gemini-3.8-flash',
        transcricao_parcial_na_ia: parcial,
        transcricao_enviada_ia_chars: sentChars,
        transcricao_total_chars: totalChars,
        transcricao_cobertura_ia_pct: coberturaPct,
        aviso_cobertura: parcial
          ? `Análise semântica recebeu apenas parte da transcrição (${sentChars} de ${totalChars} caracteres — ${coberturaPct}%).`
          : 'Análise semântica recebeu 100% da transcrição.',
        resultado: JSON.parse(text)
      }
    }

    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${openaiKey}`
      },
      body: JSON.stringify({
        model: 'gpt-6.2-sol',
        response_format: { type: 'json_object' },
        messages: [{ role: 'user', content: prompt }]
      })
    })
    if (!res.ok) return { executado: false, nota: `Erro OpenAI API: HTTP ${res.status}` }
    const json = await res.json()
    return {
      executado: true,
      provedor: 'openai',
      modelo: 'gpt-6.2-sol',
      transcricao_parcial_na_ia: parcial,
      transcricao_enviada_ia_chars: sentChars,
      transcricao_total_chars: totalChars,
      transcricao_cobertura_ia_pct: coberturaPct,
      aviso_cobertura: parcial
        ? `Análise semântica recebeu apenas parte da transcrição (${sentChars} de ${totalChars} caracteres — ${coberturaPct}%).`
        : 'Análise semântica recebeu 100% da transcrição.',
      resultado: JSON.parse(json.choices?.[0]?.message?.content || '{}')
    }
  } catch (err) {
    return { executado: false, nota: `Falha na análise semântica: ${err.message}` }
  }
}

export function detectVideoLanguageBadge(v) {
  if (v.idioma_video) {
    return v.idioma_video.toLowerCase().startsWith('pt') ? '🇧🇷 PT' : '🇺🇸 EN'
  }
  const title = (v.titulo || '').toLowerCase()
  const ptScore = (
    title.match(
      /[ãõçáéíóúâêô]|\b(como|para|você|voce|seu|sua|passo|iniciantes|português|grátis|gratis|áudio|vídeo|roteiro|conteúdo)\b/g
    ) || []
  ).length
  const enScore = (
    title.match(
      /\b(how to|explained|beginners|tutorial for|step by step|policy|loudness|mixing|briefly|tech behind|for film|agents|free)\b/g
    ) || []
  ).length
  if (ptScore > enScore) return '🇧🇷 PT'
  if (enScore > ptScore) return '🇺🇸 EN'
  return (v.idioma_transcricao || '').toLowerCase().startsWith('pt') ? '🇧🇷 PT' : '🇺🇸 EN'
}
