import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'

export const ESTADOS_CURADORIA = {
  CONTEUDO_AUDITADO: {
    codigo: 'CONTEUDO_AUDITADO',
    rotulo: 'Auditoria detalhada',
    icone: '✅',
    descricao: 'Revisão editorial aprofundada registrada (conceitos ou política oficial conferidos).'
  },
  TRIAGEM_AUTOMATICA_CONCLUIDA: {
    codigo: 'TRIAGEM_AUTOMATICA_CONCLUIDA',
    rotulo: 'Referência aprovada',
    icone: '📚',
    descricao:
      'Referência prática aprovada para consulta: ensina o tema sem promessas predatórias ou propaganda enganosa.'
  },
  EM_REVISAO: {
    codigo: 'EM_REVISAO',
    rotulo: 'Em revisão',
    icone: '⚠️',
    descricao: 'Vídeo antigo fora da janela de 12 meses ou com ressalva técnica em aberto.'
  },
  REPROVADO: {
    codigo: 'REPROVADO',
    rotulo: 'Reprovado',
    icone: '❌',
    descricao: 'Descartado por promessa predatória de renda fácil, propaganda enganosa ou isca pura sem entrega.'
  }
}

export function resumirBancoVideos(db, dataReferencia = new Date().toISOString().slice(0, 10)) {
  const all = Object.values(db?.videos || {})
  let auditoriaDetalhada = 0
  let referenciasAprovadas = 0
  let emRevisao = 0
  let reprovados = 0
  let comTestePratico = 0
  let disponiveisConsulta = 0
  let antigosForaListagem = 0

  for (const v of all) {
    const av = avaliarRecomendacaoVideo(v, dataReferencia)
    if (av.estado === 'CONTEUDO_AUDITADO') auditoriaDetalhada++
    else if (av.estado === 'TRIAGEM_AUTOMATICA_CONCLUIDA') referenciasAprovadas++
    else if (av.estado === 'REPROVADO') reprovados++
    else {
      emRevisao++
      if (v.fora_fila_antigo) antigosForaListagem++
    }
    if (av.elegivel_trilha_principal) disponiveisConsulta++
    if (av.reproducao_pratica) comTestePratico++
  }

  return {
    totalBanco: all.length,
    disponiveisConsulta,
    auditoriaDetalhada,
    referenciasAprovadas,
    emRevisao,
    antigosForaListagem,
    reprovados,
    comTestePratico,
    rotulos: {
      auditoriaDetalhada: ESTADOS_CURADORIA.CONTEUDO_AUDITADO.rotulo,
      referenciasAprovadas: ESTADOS_CURADORIA.TRIAGEM_AUTOMATICA_CONCLUIDA.rotulo,
      emRevisao: ESTADOS_CURADORIA.EM_REVISAO.rotulo,
      reprovados: ESTADOS_CURADORIA.REPROVADO.rotulo
    }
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
  /meli\.la\//i,
  /mercadolivre\.com\/sec\//i,
  /\.pxf\.io\//i,
  /artlist\.io\/referral\//i,
  /try\.elevenlabs\.io\//i,
  /partnerlinks\.io\//i,
  /geni\.us\//i,
  /hostg\.xyz\//i,
  /go\.primalvideo\.com\//i,
  /affiliate\./i,
  /[?&](?:ref|aff|affiliate|afilliate|tag|via)=/i
]

export const OFFICIAL_OR_EDUCATIONAL_CHANNELS = [
  'youtube creators',
  'creator insider',
  '3blue1brown',
  'google',
  'google workspace',
  'google for developers',
  'google cloud tech',
  'google deepmind',
  'google labs',
  'anthropic',
  'openai',
  'hugging face',
  'ibm technology',
  'blackmagic design',
  'canva',
  'figma',
  'n8n',
  'audacity',
  'obs project',
  'blender',
  'ted',
  'ted-ed',
  'stanford online',
  'mit opencourseware',
  'freecodecamp.org',
  'curso em vídeo',
  'curso em video',
  'diolinux',
  'filipe deschamps',
  'andrej karpathy',
  'piximperfect',
  'casey faris',
  'kevin stratvert',
  'photopea',
  'kdenlive',
  'comfy org',
  'comfyui',
  'pixaroma',
  'latent vision',
  'vroid',
  'openrouter'
]

const OFFICIAL_CHANNEL_SET = new Set(OFFICIAL_OR_EDUCATIONAL_CHANNELS)

export function isOfficialOrEducationalChannel(canal) {
  const norm = String(canal || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')
  if (!norm) return false
  return OFFICIAL_CHANNEL_SET.has(norm)
}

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
  /\b\d{2}%\s*off\b/i,
  /\bassinatura pro\b/i,
  /\blink na descrição para comprar\b/i,
  /\blink no primeiro comentário fixado\b/i,
  /\bjoin my skool\b/i,
  /\bbuy my course\b/i,
  /\benroll in my course\b/i,
  /\bpaid community\b/i,
  /\bcourse \+ community\b/i,
  /\budemy courses?\b/i,
  /\bexclusive discount\b/i,
  /\bwe use affiliate links\b/i,
  /\bnegócios lucrativos\b/i,
  /\bnegocios lucrativos\b/i,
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
  const isWin = process.platform === 'win32'
  const localYtDlp = resolve(isWin ? '.tools/yt-dlp.exe' : '.tools/yt-dlp')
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
    motivoElegibilidade = 'Vídeo reprovado conforme os critérios de curadoria.'
  } else if (estado === 'EM_REVISAO') {
    elegivelTrilhaPrincipal = false
    motivoElegibilidade = 'Vídeo ainda em revisão técnica ou fora da janela prioritária.'
  } else if (janela.status === 'data_futura_invalida') {
    elegivelTrilhaPrincipal = false
    motivoElegibilidade = 'Data de publicação futura inválida; requer correção dos metadados.'
  } else if (resultadoVerif === 'desatualizado') {
    elegivelTrilhaPrincipal = false
    motivoElegibilidade = 'Caminho principal ou informação central deixou de funcionar; retirado do catálogo ativo.'
  } else if (estado === 'TRIAGEM_AUTOMATICA_CONCLUIDA') {
    elegivelTrilhaPrincipal = true
    if (tipo === 'tutorial_operacional' && janela.status === 'fora_janela') {
      motivoElegibilidade =
        'Referência prática para consulta (publicada há mais de 12 meses — a interface pode ter mudado).'
    } else {
      motivoElegibilidade = 'Referência prática aprovada para consulta.'
    }
  } else if (estado === 'CONTEUDO_AUDITADO') {
    elegivelTrilhaPrincipal = true
    if (tipo === 'fundamentos_duradouros') {
      motivoElegibilidade =
        'Aula de fundamentos duradouros com revisão conceitual registrada (elegível independentemente do ano).'
    } else if (tipo === 'politica_preco_plano') {
      motivoElegibilidade =
        'Apoio complementar conferido contra a documentação oficial vigente (que permanece como referência principal).'
    } else {
      motivoElegibilidade = 'Referência com revisão editorial detalhada registrada.'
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
      parteVerificacao = `Revisado em ${verifFmt}`
    }
  } else if (estado === 'TRIAGEM_AUTOMATICA_CONCLUIDA') {
    if (tipo === 'tutorial_operacional' && janela.status === 'fora_janela') {
      parteVerificacao = ver?.rotulo_pendente || 'Referência para consulta (interface pode ter mudado)'
    } else {
      parteVerificacao = ver?.rotulo_pendente || 'Referência para consulta'
    }
  } else if (estado === 'EM_REVISAO') {
    parteVerificacao = 'Em revisão'
  } else if (tipo === 'politica_preco_plano') {
    parteVerificacao = 'Consulte também a documentação oficial vigente'
  } else {
    parteVerificacao = 'Referência para consulta'
  }

  const resumoLeitor = (ver?.resumo_leitor || '').trim()
  const linhaLeitor = resumoLeitor
    ? `${partePublicacao} · ${parteVerificacao}. ${resumoLeitor}`
    : `${partePublicacao} · ${parteVerificacao}.`

  const ressalvaAntesLink = (ver?.ressalva_antes_link || ver?.divergencia_fonte_oficial || '').trim() || null

  const dataRevisaoRegistrada = dataVerifValida || (parseIsoDateUTC(video?.revisao_editorial?.data) ? video.revisao_editorial.data : null)
  const temTranscricao = (video?.palavras_transcricao || 0) >= 50
  let oQueFoiVerificado = ''
  if (estado === 'CONTEUDO_AUDITADO') {
    if (reproducaoPratica) {
      oQueFoiVerificado = 'Passos reproduzidos na prática + revisão editorial completa.'
    } else if (tipo === 'politica_preco_plano') {
      oQueFoiVerificado = 'Transcrição conferida contra a documentação oficial vigente (sem teste prático de software).'
    } else {
      oQueFoiVerificado = 'Revisão editorial conceitual com leitura da transcrição (fundamentos duradouros).'
    }
  } else if (estado === 'TRIAGEM_AUTOMATICA_CONCLUIDA') {
    if (video?.origem_decisao === 'revisao_editorial' && temTranscricao) {
      oQueFoiVerificado = 'Aprovação editorial com leitura da descrição e transcrição (sem teste prático registrado).'
    } else if (temTranscricao) {
      oQueFoiVerificado = 'Aprovação automática com metadados, descrição e transcrição sem hype predatório (sem teste prático registrado).'
    } else {
      oQueFoiVerificado = 'Aprovação prática por metadados, canal e descrição sem hype predatório (sem teste prático registrado).'
    }
  } else if (estado === 'EM_REVISAO') {
    oQueFoiVerificado = video?.fora_fila_antigo
      ? 'Tutorial operacional com mais de 12 meses mantido fora da listagem principal.'
      : 'Aguardando revisão técnica ou conferência de ressalva.'
  } else {
    oQueFoiVerificado = 'Reprovado na triagem ou revisão editorial.'
  }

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
    data_revisao_registrada: dataRevisaoRegistrada,
    o_que_foi_verificado: oQueFoiVerificado,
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

    const score = (item, tipo, jan) => {
      const bonusOficial = isOfficialOrEducationalChannel(item.canal) ? 0.5 : 0
      if (tipo === 'tutorial_operacional') {
        if (jan.dentro_janela) return 3 + bonusOficial
        if (jan.status === 'data_ausente') return 1 + bonusOficial
        return 0 + bonusOficial
      }
      return 2 + bonusOficial
    }

    const diff = score(b, tipoB, janB) - score(a, tipoA, janA)
    if (diff !== 0) return diff
    return String(b.data_publicacao || '').localeCompare(String(a.data_publicacao || ''))
  })
}

export function parseIso8601DurationToSeconds(iso) {
  const m = String(iso || '').match(/^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/)
  if (!m) return 0
  return Number(m[1] || 0) * 3600 + Number(m[2] || 0) * 60 + Number(m[3] || 0)
}

export function isBotBlockedError(message) {
  return /sign in to confirm you['’]?re not a bot|use --cookies|cookies-from-browser|http error 403|bot detection/i.test(
    String(message || '')
  )
}

export async function searchYoutubeOfficialApi(query, count, apiKey, options = {}) {
  if (!apiKey) return { ok: false, status: 0, reason: 'missing_api_key', items: [] }
  const params = new URLSearchParams({
    part: 'snippet',
    type: 'video',
    maxResults: String(Math.max(1, Math.min(25, Number(count) || 3))),
    q: query,
    key: apiKey
  })
  if (options.somentePt) {
    params.set('relevanceLanguage', 'pt')
    params.set('regionCode', 'BR')
  }
  if (options.publishedAfterIso) {
    params.set('publishedAfter', options.publishedAfterIso)
  }

  try {
    const res = await fetch(`https://www.googleapis.com/youtube/v3/search?${params.toString()}`, {
      signal: AbortSignal.timeout(15000)
    })
    const json = await res.json().catch(() => ({}))
    if (!res.ok) {
      const apiReason = json?.error?.errors?.[0]?.reason || ''
      const apiMsg = json?.error?.message || `HTTP ${res.status}`
      return {
        ok: false,
        status: res.status,
        reason: apiReason || apiMsg,
        accessNotConfigured: apiReason === 'accessNotConfigured' || /has not been used in project|disabled/i.test(apiMsg),
        items: []
      }
    }

    const ids = (json.items || []).map((i) => i?.id?.videoId).filter(Boolean)
    if (ids.length === 0) return { ok: true, status: 200, items: [] }

    const detParams = new URLSearchParams({
      part: 'snippet,contentDetails',
      id: ids.join(','),
      key: apiKey
    })
    const detRes = await fetch(`https://www.googleapis.com/youtube/v3/videos?${detParams.toString()}`, {
      signal: AbortSignal.timeout(15000)
    })
    const detJson = await detRes.json().catch(() => ({}))
    if (!detRes.ok) {
      return {
        ok: false,
        status: detRes.status,
        reason: detJson?.error?.message || `HTTP ${detRes.status}`,
        items: []
      }
    }

    const items = (detJson.items || []).map((v) => {
      const sn = v.snippet || {}
      const cd = v.contentDetails || {}
      const published = String(sn.publishedAt || '').slice(0, 10)
      return {
        videoId: v.id,
        url: `https://www.youtube.com/watch?v=${v.id}`,
        titulo: sn.title || 'Sem título',
        canal: sn.channelTitle || 'Desconhecido',
        duracao_seg: parseIso8601DurationToSeconds(cd.duration),
        idioma_video: sn.defaultAudioLanguage || sn.defaultLanguage || null,
        data_publicacao: /^\d{4}-\d{2}-\d{2}$/.test(published) ? published : null,
        descricao: sn.description || '',
        has_captions: cd.caption === 'true',
        caption_pick: { available: cd.caption === 'true', track: null },
        fonte_metadados: 'youtube_data_api_v3'
      }
    })
    return { ok: true, status: 200, items }
  } catch (err) {
    return { ok: false, status: 0, reason: err.message, items: [] }
  }
}

export async function fetchYoutubeMetadataOfficialApi(videoId, apiKey) {
  if (!apiKey) return null
  const params = new URLSearchParams({
    part: 'snippet,contentDetails',
    id: videoId,
    key: apiKey
  })
  const res = await fetch(`https://www.googleapis.com/youtube/v3/videos?${params.toString()}`, {
    signal: AbortSignal.timeout(15000)
  })
  const json = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw new Error(`YouTube Data API v3 HTTP ${res.status}: ${json?.error?.message || 'erro'}`)
  }
  const v = (json.items || [])[0]
  if (!v) throw new Error(`Vídeo ${videoId} não encontrado na YouTube Data API v3`)
  const sn = v.snippet || {}
  const cd = v.contentDetails || {}
  const published = String(sn.publishedAt || '').slice(0, 10)
  return {
    videoId: v.id,
    url: `https://www.youtube.com/watch?v=${v.id}`,
    titulo: sn.title || 'Sem título',
    canal: sn.channelTitle || 'Desconhecido',
    duracao_seg: parseIso8601DurationToSeconds(cd.duration),
    idioma_video: sn.defaultAudioLanguage || sn.defaultLanguage || null,
    data_publicacao: /^\d{4}-\d{2}-\d{2}$/.test(published) ? published : null,
    descricao: sn.description || '',
    has_captions: cd.caption === 'true',
    caption_pick: { available: cd.caption === 'true', track: null },
    fonte_metadados: 'youtube_data_api_v3'
  }
}

export function fetchYoutubeMetadataOnly(videoId) {
  const ytDlpBin = getYtDlpBin()
  const url = `https://www.youtube.com/watch?v=${videoId}`
  let metaRaw
  try {
    metaRaw = execFileSync(ytDlpBin, ['--skip-download', '--dump-json', '--no-warnings', url], {
      encoding: 'utf8',
      timeout: 30000,
      maxBuffer: 25 * 1024 * 1024,
      stdio: ['ignore', 'pipe', 'pipe']
    })
  } catch (err) {
    const stderrText = String(err?.stderr || '').trim().split('\n').slice(-2).join(' | ')
    throw new Error(stderrText || err.message)
  }
  const meta = JSON.parse(metaRaw.trim().split('\n')[0])
  const captionPick = pickBestCaptionTrack(meta)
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
    has_captions: captionPick.available,
    caption_pick: captionPick,
    fonte_metadados: 'yt-dlp'
  }
}

export function evaluateMetadataOnly(data) {
  const descricao = data.descricao || ''
  const urls = [...new Set(descricao.match(/https?:\/\/[^\s)>"']+/g) || [])]
  const checkoutLinks = urls.filter((u) =>
    CHECKOUT_DOMAINS.some((domain) => u.toLowerCase().includes(domain))
  )
  const affiliateLinks = urls.filter((u) => AFFILIATE_DOMAINS_OR_PARAMS.some((re) => re.test(u)))
  const coursePitches = findSnippets(`${data.titulo || ''}\n${descricao}`, COURSE_PITCH_PATTERNS)
  const hypePromises = findSnippets(`${data.titulo || ''}\n${descricao}`, HYPE_PROMISE_PATTERNS)

  let estado = 'TRIAGEM_AUTOMATICA_CONCLUIDA'
  const motivos = []
  if (hypePromises.length > 0) {
    estado = 'REPROVADO'
    motivos.push(`Detectados ${hypePromises.length} gatilho(s) de promessa irreal/hype na descrição/título.`)
  }
  const iscaPesadaVenda =
    (checkoutLinks.length >= 2 && coursePitches.length >= 2) ||
    (checkoutLinks.length >= 1 && coursePitches.length >= 3)
  if (iscaPesadaVenda) {
    estado = 'REPROVADO'
    motivos.push(
      `Descrição caracterizada como funil pesado de venda (${checkoutLinks.length} link(s) de checkout e ${coursePitches.length} gatilhos comerciais).`
    )
  }
  if (estado === 'TRIAGEM_AUTOMATICA_CONCLUIDA') {
    motivos.push('Referência prática aprovada para consulta (sem promessa predatória nem isca pura de venda).')
  }

  return {
    estado,
    motivos,
    total_links_descricao: urls.length,
    links_checkout: checkoutLinks,
    links_afiliado: affiliateLinks,
    sinais_venda_curso: coursePitches,
    sinais_promessa_irreal: hypePromises
  }
}

export function resolverTopicoVideo(video, grupos = []) {
  if (!video || grupos.length === 0) return null
  if (video.topico) {
    const exact = grupos.find((g) => (g.topico || g.secao) === video.topico)
    if (exact) return exact.topico || exact.secao
  }

  const texto = `${video.titulo || ''} ${video.query_origem || ''}`.toLowerCase()
  let best = null
  let bestScore = -1

  for (const g of grupos) {
    const secoesAceitas = Array.isArray(g.secoes_aceitas) ? g.secoes_aceitas : [g.secao]
    if (!secoesAceitas.includes(video.secao)) continue

    const keywords = Array.isArray(g.keywords) ? g.keywords : []
    let hits = 0
    for (const kw of keywords) {
      if (texto.includes(String(kw).toLowerCase())) hits++
    }
    const exactSecBonus = g.secao === video.secao ? 0.5 : 0
    const score = hits > 0 ? hits * 10 + exactSecBonus : exactSecBonus

    if (score > bestScore) {
      bestScore = score
      best = g
    }
  }

  return best ? best.topico || best.secao : null
}

export function calcularCoberturaPorTema(db, buscasConfig, dataReferencia = new Date().toISOString().slice(0, 10)) {
  const metaMinima = buscasConfig?.meta?.meta_minima_por_tema ?? 3
  const grupos = buscasConfig?.buscas || []
  const all = Object.values(db?.videos || {})

  const porTopico = new Map()
  for (const g of grupos) {
    porTopico.set(g.topico || g.secao, [])
  }
  for (const v of all) {
    const topicoId = resolverTopicoVideo(v, grupos)
    if (topicoId && porTopico.has(topicoId)) {
      porTopico.get(topicoId).push(v)
    }
  }

  return grupos.map((g) => {
    const topicoId = g.topico || g.secao
    const doGrupo = porTopico.get(topicoId) || []

    let auditados = 0
    let triagem = 0
    let prontosPt = 0
    let emRevisaoPrioritarios = 0
    let emRevisaoOutros = 0
    let reprovados = 0

    for (const v of doGrupo) {
      const av = avaliarRecomendacaoVideo(v, dataReferencia)
      const isPt = detectVideoLanguageBadge(v).includes('PT')
      if (av.estado === 'CONTEUDO_AUDITADO' && av.elegivel_trilha_principal) {
        auditados++
        if (isPt) prontosPt++
      } else if (av.estado === 'TRIAGEM_AUTOMATICA_CONCLUIDA') {
        triagem++
        if (isPt) prontosPt++
      } else if (av.estado === 'REPROVADO') reprovados++
      else if (av.estado === 'EM_REVISAO') {
        const isOldNonOfficialTut =
          av.tipo_conteudo === 'tutorial_operacional' &&
          !av.janela_12_meses.dentro_janela &&
          !isOfficialOrEducationalChannel(v.canal)
        if (!v.fora_fila_antigo && !isOldNonOfficialTut) emRevisaoPrioritarios++
        else emRevisaoOutros++
      }
    }

    const metaMinimaPt = g.meta_minima_pt ?? (buscasConfig?.meta?.meta_minima_pt_por_tema ?? 2)
    const prontosOuTriados = auditados + triagem
    return {
      secao: g.secao,
      topico: topicoId,
      tema: g.tema,
      meta: g.meta_minima ?? metaMinima,
      metaPt: metaMinimaPt,
      auditados,
      triagem,
      prontosPt,
      emRevisaoPrioritarios,
      emRevisaoOutros,
      reprovados,
      faltamParaMeta: Math.max(0, (g.meta_minima ?? metaMinima) - prontosOuTriados),
      faltamParaMetaPt: Math.max(0, metaMinimaPt - prontosPt)
    }
  })
}

const PT_QUERY_RE = /\b(portugues|português|como usar|como criar|como fazer|gratis|grátis|celular|narracao|narração|editar|legendar|completo|brasil|pt-br)\b/i

export function isPortugueseQuery(query) {
  return PT_QUERY_RE.test(String(query || ''))
}

/**
 * Verifica se o vídeo (título/descrição) realmente menciona ao menos uma palavra-chave
 * do tópico alvo — evita que ruído da busca do YouTube (ex.: vídeo de Antigravity numa busca de Google Vids)
 * seja salvo no tópico errado.
 */
export function videoCorrespondeAoGrupo(video, grupo) {
  const keywords = Array.isArray(grupo?.keywords) ? grupo.keywords : []
  if (keywords.length === 0) return true
  const hay = `${video?.titulo || ''} ${(video?.descricao || '').slice(0, 600)}`
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
  return keywords.some((kw) => {
    const clean = String(kw || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim()
    return clean.length >= 2 && hay.includes(clean)
  })
}

/**
 * Seleciona quais grupos e queries devem rodar na descoberta.
 * Em modo focusGaps:
 * - Se o tópico tem < meta total (3): roda todas as queries (PT + EN).
 * - Se o tópico já atingiu a meta total, mas tem < meta PT (2): roda SOMENTE queries em português
 *   com flag `somentePt: true` para preencher lacunas em PT-BR sem inflar com mais vídeos em inglês.
 */
export function selecionarAlvosDescoberta(grupos, cobertura, options = {}) {
  const {
    focusGaps = false,
    maxPerTopic = 5,
    secaoFilter = [],
    topicoFilter = []
  } = options

  const covByTopico = new Map(cobertura.map((c) => [c.topico, c]))
  const out = []

  for (const grupo of grupos || []) {
    const topicoId = grupo.topico || grupo.secao
    if (secaoFilter.length > 0 && !secaoFilter.includes(grupo.secao)) continue
    if (topicoFilter.length > 0 && !topicoFilter.includes(topicoId)) continue

    const cov = covByTopico.get(topicoId)
    if (!focusGaps) {
      out.push({ grupo, queries: grupo.queries || [], somentePt: false })
      continue
    }

    const ativos = cov ? cov.auditados + cov.triagem + cov.emRevisaoPrioritarios : 0
    if (!cov || (cov.faltamParaMeta > 0 && ativos < maxPerTopic)) {
      out.push({ grupo, queries: grupo.queries || [], somentePt: false })
    } else if (cov.faltamParaMetaPt > 0) {
      const ptQueries = (grupo.queries || []).filter(isPortugueseQuery)
      if (ptQueries.length > 0) {
        out.push({ grupo, queries: ptQueries, somentePt: true })
      }
    }
  }

  return out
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
  const base = fetchYoutubeMetadataOnly(videoId)
  const url = base.url
  const captionPick = base.caption_pick

  let transcript = ''
  let idiomaTranscricao = null
  let tipoLegenda = null
  let transcricaoStatus = 'legenda_indisponivel'
  let erroExtracao = null
  let rateLimited429 = false

  if (!captionPick.available) {
    transcricaoStatus = 'legenda_indisponivel'
  } else {
    const { lang, source, list } = captionPick.track
    idiomaTranscricao = lang
    tipoLegenda = source

    // 1 única requisição direta (preferindo json3; se receber HTTP 429, para imediatamente sem insistir)
    const json3 = (list || []).find((t) => t.ext === 'json3')
    const vttTrack = (list || []).find((t) => t.ext === 'vtt')
    const preferred = json3?.url ? { kind: 'json3', url: json3.url } : vttTrack?.url ? { kind: 'vtt', url: vttTrack.url } : null

    if (preferred) {
      try {
        const res = await fetch(preferred.url)
        if (res.ok) {
          if (preferred.kind === 'json3') {
            const parsed = await res.json()
            transcript = (parsed.events || [])
              .flatMap((e) => (e.segs || []).map((s) => s.utf8 || ''))
              .join(' ')
              .replace(/\s+/g, ' ')
              .trim()
          } else {
            transcript = cleanVtt(await res.text())
          }
        } else {
          if (res.status === 429) rateLimited429 = true
          erroExtracao = `HTTP ${res.status} ao baixar legenda ${preferred.kind} (${lang})`
        }
      } catch (err) {
        erroExtracao = `Erro de rede ao baixar ${preferred.kind} (${lang}): ${err.message}`
      }
    }

    // Fallback via yt-dlp SOMENTE quando não houve HTTP 429
    if (!transcript && !rateLimited429) {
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
    videoId: base.videoId,
    url: base.url,
    titulo: base.titulo,
    canal: base.canal,
    duracao_seg: base.duracao_seg,
    idioma_video: base.idioma_video,
    data_publicacao: base.data_publicacao,
    descricao: base.descricao,
    idioma_transcricao: idiomaTranscricao,
    tipo_legenda: tipoLegenda,
    transcricao_status: transcricaoStatus,
    erro_extracao: erroExtracao,
    rate_limited_429: rateLimited429,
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

  // Triagem determinística aprova referências úteis para consulta e barra promessas predatórias/iscas puras
  let estado = 'TRIAGEM_AUTOMATICA_CONCLUIDA'
  const motivos = []

  if (hypePromises.length > 0) {
    estado = 'REPROVADO'
    motivos.push(`Detectados ${hypePromises.length} gatilho(s) de promessa irreal/hype.`)
  }
  const iscaPesadaVenda =
    (checkoutLinks.length >= 2 && coursePitches.length >= 2) ||
    (checkoutLinks.length >= 1 && coursePitches.length >= 3)
  if (iscaPesadaVenda) {
    estado = 'REPROVADO'
    motivos.push(
      `Detectado funil pesado de venda (${checkoutLinks.length} link(s) de checkout e ${coursePitches.length} gatilhos comerciais).`
    )
  }

  if (estado === 'TRIAGEM_AUTOMATICA_CONCLUIDA') {
    if (palavras >= 50) {
      motivos.push('Referência prática aprovada para consulta (metadados e transcrição verificados sem hype predatório).')
    } else {
      motivos.push('Referência prática aprovada para consulta com base nos metadados e descrição do vídeo.')
    }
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
