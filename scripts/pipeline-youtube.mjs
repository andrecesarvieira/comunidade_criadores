#!/usr/bin/env node
import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'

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

const localYtDlp = resolve('.tools/yt-dlp')
const ytDlpBin = existsSync(localYtDlp) ? localYtDlp : 'yt-dlp'

const buscasPath = resolve('sources/youtube-buscas.json')
const dbPath = resolve('sources/videos-auditados.json')
const docOutPath = resolve('docs/07-ferramentas/videos-auditados.md')

const CHECKOUT_DOMAINS = [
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
  'stan.store'
]

const COURSE_PITCH_PATTERNS = [
  /\bmeu curso\b/i,
  /\bnosso curso\b/i,
  /\btreinamento completo\b/i,
  /\bmentoria\b/i,
  /\bcomunidade fechada\b/i,
  /\bárea de membros\b/i,
  /\barea de membros\b/i,
  /\bgaranta sua vaga\b/i,
  /\bvagas limitadas\b/i,
  /\búltimas vagas\b/i,
  /\bultimas vagas\b/i,
  /\binscrições abertas\b/i,
  /\binscricoes abertas\b/i,
  /\bdesconto exclusivo\b/i,
  /\blink na descrição para comprar\b/i,
  /\bjoin my skool\b/i,
  /\bbuy my course\b/i,
  /\benroll in my course\b/i,
  /\bpaid community\b/i,
  /\bcoaching program\b/i,
  /\blimited spots\b/i
]

const HYPE_PROMISE_PATTERNS = [
  /\bganhar em dólar\b/i,
  /\bganhar em dolar\b/i,
  /\bfaturar em dólar\b/i,
  /\bfature em dólar\b/i,
  /\bdinheiro dormindo\b/i,
  /\brenda passiva automática\b/i,
  /\brenda extra garantida\b/i,
  /\bfique rico\b/i,
  /\b30 minutos por dia\b/i,
  /\bno piloto automático\b/i,
  /\bmétodo secreto\b/i,
  /\bmetodo secreto\b/i,
  /\bmake \$10,?000\b/i,
  /\bpassive income on autopilot\b/i,
  /\bget rich\b/i,
  /\bmoney while you sleep\b/i,
  /\bfaceless youtube automation rich\b/i
]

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
        duracao_seg: Number(item.duration || 0)
      }))
  } catch (err) {
    console.error(`Erro na busca "${query}": ${err.message}`)
    return []
  }
}

function fetchMetadataAndTranscript(videoId) {
  const url = `https://www.youtube.com/watch?v=${videoId}`
  const tmp = mkdtempSync(join(tmpdir(), 'yt-pipe-'))
  try {
    const metaRaw = execFileSync(
      ytDlpBin,
      ['--skip-download', '--dump-json', '--no-warnings', url],
      { encoding: 'utf8', timeout: 30000, maxBuffer: 25 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'] }
    )
    const meta = JSON.parse(metaRaw.trim().split('\n')[0])

    try {
      execFileSync(
        ytDlpBin,
        [
          '--skip-download',
          '--write-subs',
          '--write-auto-subs',
          '--sub-langs',
          'pt.*,en.*',
          '--sleep-subtitles',
          '2',
          '--sub-format',
          'vtt',
          '--no-warnings',
          '-o',
          join(tmp, 'sub'),
          url
        ],
        { stdio: 'ignore', timeout: 35000 }
      )
    } catch {
      // Sem legendas disponíveis
    }

    const vttFiles = readdirSync(tmp).filter((f) => f.endsWith('.vtt'))
    const chosenVtt =
      vttFiles.find((f) => /\.pt(-BR|-orig)?\.vtt$/i.test(f)) || vttFiles[0]

    let transcript = ''
    let idioma = null
    if (chosenVtt) {
      idioma = chosenVtt.split('.').slice(-2, -1)[0] || 'desconhecido'
      const vtt = readFileSync(join(tmp, chosenVtt), 'utf8')
      const rawLines = vtt
        .replace(/^WEBVTT[\s\S]*?\n\n/, '')
        .replace(/\d{2}:\d{2}:\d{2}\.\d{3} --> .*?\n/g, '')
        .replace(/<[^>]+>/g, '')
        .split('\n')
        .map((l) => l.trim())
        .filter((l) => l && !/^(align:|position:|NOTE)/.test(l))

      // Remove linhas duplicadas consecutivas típicas de legendas automáticas (rolling captions)
      const deduped = []
      for (const line of rawLines) {
        if (deduped[deduped.length - 1] !== line) deduped.push(line)
      }
      transcript = deduped.join(' ').replace(/\s+/g, ' ').trim()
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
      idioma_transcricao: idioma,
      transcript
    }
  } finally {
    rmSync(tmp, { recursive: true, force: true })
  }
}

function findSnippets(text, patterns) {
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

function evaluateContent(data) {
  const urls = [...new Set((data.descricao.match(/https?:\/\/[^\s)>"']+/g) || []))]
  const checkoutLinks = urls.filter((u) =>
    CHECKOUT_DOMAINS.some((domain) => u.toLowerCase().includes(domain))
  )

  const combined = `${data.descricao}\n\n${data.transcript}`
  const coursePitches = findSnippets(combined, COURSE_PITCH_PATTERNS)
  const hypePromises = findSnippets(combined, HYPE_PROMISE_PATTERNS)
  const palavras = data.transcript ? data.transcript.split(/\s+/).filter(Boolean).length : 0

  let veredito = 'APROVADO'
  const motivos = []

  if (palavras < 100) {
    veredito = 'REVISAO_HUMANA'
    motivos.push('Transcrição ausente ou curta demais para auditoria completa.')
  }
  if (checkoutLinks.length > 0) {
    veredito = 'REPROVADO'
    motivos.push(`Descrição contém ${checkoutLinks.length} link(s) de checkout/infoproduto.`)
  }
  if (hypePromises.length > 0) {
    veredito = 'REPROVADO'
    motivos.push(`Detectados ${hypePromises.length} sinal(is) de promessa irreal/hype.`)
  }
  if (coursePitches.length >= 2) {
    veredito = 'REPROVADO'
    motivos.push(`Detectados múltiplos sinais de venda de curso/mentoria (${coursePitches.length}).`)
  } else if (coursePitches.length === 1 && veredito === 'APROVADO') {
    veredito = 'REVISAO_HUMANA'
    motivos.push('1 menção a curso/mentoria detectada; requer conferência humana.')
  }

  return {
    veredito,
    motivos,
    palavras_transcricao: palavras,
    links_checkout: checkoutLinks,
    sinais_venda_curso: coursePitches,
    sinais_promessa_irreal: hypePromises
  }
}

async function optionalAiAudit(data) {
  const geminiKey = process.env.GEMINI_API_KEY
  if (!useAi || !geminiKey || !data.transcript) return null

  const prompt = `Avalie o vídeo abaixo pela DESCRIÇÃO e TRANSCRIÇÃO COMPLETA contra as diretrizes de uma base 100% gratuita e anti-hype:
1. Entrega completa do tutorial sem esconder passo principal atrás de curso pago?
2. Zero promessa predatória de renda fácil?
3. Zero funil agressivo de curso/checkout/afiliado?
Responda em JSON: {"veredito_ia":"APROVADO"|"REVISAO_HUMANA"|"REPROVADO","resumo":"1 frase objetiva do que ensina"}

Título: ${data.titulo}
Canal: ${data.canal}
Descrição: ${data.descricao.slice(0, 2500)}
Transcrição: ${data.transcript.slice(0, 20000)}`

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${geminiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: 'application/json' }
        })
      }
    )
    if (!res.ok) return null
    const json = await res.json()
    return JSON.parse(json.candidates?.[0]?.content?.parts?.[0]?.text || 'null')
  } catch {
    return null
  }
}

function detectVideoLanguage(v) {
  if (v.idioma_video) {
    return v.idioma_video.toLowerCase().startsWith('pt') ? '🇧🇷 PT' : '🇺🇸 EN'
  }
  const title = (v.titulo || '').toLowerCase()
  const ptScore = (title.match(/[ãõçáéíóúâêô]|\b(como|para|você|voce|seu|sua|passo|iniciantes|português|grátis|gratis|áudio|vídeo|roteiro|conteúdo)\b/g) || []).length
  const enScore = (title.match(/\b(how to|explained|beginners|tutorial for|step by step|policy|loudness|mixing|briefly|tech behind|for film|agents|free)\b/g) || []).length
  if (ptScore > enScore) return '🇧🇷 PT'
  if (enScore > ptScore) return '🇺🇸 EN'
  return (v.idioma_transcricao || '').toLowerCase().startsWith('pt') ? '🇧🇷 PT' : '🇺🇸 EN'
}

function generateDocsPage(db) {
  const all = Object.values(db.videos)
  const aprovados = all.filter((v) => v.veredito === 'APROVADO')
  const reprovados = all.filter((v) => v.veredito === 'REPROVADO')
  const revisao = all.filter((v) => v.veredito === 'REVISAO_HUMANA')

  const byTema = new Map()
  for (const v of aprovados) {
    if (!byTema.has(v.tema)) byTema.set(v.tema, [])
    byTema.get(v.tema).push(v)
  }

  const today = new Date().toISOString().slice(0, 10)
  const lines = [
    '---',
    'title: Vídeos Auditados pela Transcrição Integral (PT-BR e EN)',
    'description: Lista gerada automaticamente de vídeos do YouTube em português e inglês que passaram pela auditoria completa de transcrição, descrição e links.',
    'nivel: todos',
    `ultima_revisao: ${today}`,
    'tags: [youtube, brasil, ingles, videos-auditados, automacao, curadoria]',
    '---',
    '',
    '# Vídeos Auditados pela Transcrição Integral (PT-BR e EN)',
    '',
    'Esta página é gerada automaticamente pelo pipeline `npm run youtube:pipeline` (`scripts/pipeline-youtube.mjs`), que **pesquisa no YouTube em português e inglês**, baixa a **descrição completa, todos os links e a transcrição integral** de cada vídeo e aprova **apenas** os que passam pelas diretrizes de `CURADORIA.md`.',
    '',
    '::: tip Vídeos em inglês com legendas em português',
    'Nos vídeos marcados como `EN`, clique em **Configurações (⚙️) → Legendas → Traduzir automaticamente → Português** no player do YouTube.',
    ':::',
    '',
    '## Resumo da última auditoria',
    '',
    `- **Total de vídeos inspecionados:** ${all.length}`,
    `- **✅ Aprovados (conteúdo completo livre de funil/checkout/hype):** ${aprovados.length}`,
    `- **⚠️ Em revisão humana:** ${revisao.length}`,
    `- **❌ Reprovados automaticamente (venda de curso, checkout ou hype):** ${reprovados.length}`,
    ''
  ]

  if (aprovados.length === 0) {
    lines.push('_Nenhum vídeo aprovado ainda. Execute `npm run youtube:pipeline` para popular._', '')
  } else {
    const sortedTemas = [...byTema.entries()].sort((a, b) => a[0].localeCompare(b[0]))
    for (const [tema, lista] of sortedTemas) {
      lines.push(`## ${tema}`, '')
      lines.push('| Vídeo | Canal | Idioma | Duração | Transcrição Auditada | Publicado em |')
      lines.push('| :--- | :--- | :--- | :--- | :--- | :--- |')
      for (const v of lista) {
        const min = Math.round((v.duracao_seg || 0) / 60)
        const safeTitle = v.titulo.replace(/\|/g, '-')
        const safeCanal = v.canal.replace(/\|/g, '-')
        const lang = detectVideoLanguage(v)
        lines.push(
          `| [${safeTitle}](${v.url}) | ${safeCanal} | ${lang} | ~${min} min | ✅ ${v.palavras_transcricao} palavras | ${v.data_publicacao || '-'} |`
        )
      }
      lines.push('')
    }
  }

  writeFileSync(docOutPath, lines.join('\n'), 'utf8')
}

// --- Execução principal ---
const config = JSON.parse(readFileSync(buscasPath, 'utf8'))
const minDur = config.meta?.min_duracao_seg ?? 240
const maxDur = config.meta?.max_duracao_seg ?? 7200

const db = existsSync(dbPath)
  ? JSON.parse(readFileSync(dbPath, 'utf8'))
  : { meta: { atualizado_em: '' }, videos: {} }

if (regenOnly) {
  generateDocsPage(db)
  console.log(`Página regenerada a partir de ${dbPath} -> ${docOutPath}`)
  process.exit(0)
}

console.log(`Iniciando pipeline YouTube (per-query=${maxPerQuery}, yt-dlp=${ytDlpBin})...`)

const candidates = []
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
      candidates.push({ ...item, secao: grupo.secao, tema: grupo.tema, query })
    }
  }
}

console.log(`Total de candidatos únicos filtrados por duração: ${candidates.length}`)

for (const cand of candidates) {
  const existing = db.videos[cand.videoId]
  const shouldSkip =
    existing && !forceReaudit && !(retryMissing && existing.palavras_transcricao === 0)
  if (shouldSkip) {
    existing.tema = cand.tema
    existing.secao = cand.secao
    console.log(`⏭️  Já auditado: ${cand.titulo}`)
    continue
  }
  console.log(`🎧 Auditando transcrição completa: ${cand.titulo} (${cand.canal})...`)
  try {
    const full = fetchMetadataAndTranscript(cand.videoId)
    const evalRes = evaluateContent(full)
    const aiRes = await optionalAiAudit(full)

    const finalVerdict =
      aiRes?.veredito_ia && evalRes.veredito === 'APROVADO' ? aiRes.veredito_ia : evalRes.veredito

    db.videos[cand.videoId] = {
      videoId: full.videoId,
      url: full.url,
      titulo: full.titulo,
      canal: full.canal,
      secao: cand.secao,
      tema: cand.tema,
      query_origem: cand.query,
      duracao_seg: full.duracao_seg,
      idioma_video: full.idioma_video,
      data_publicacao: full.data_publicacao,
      idioma_transcricao: full.idioma_transcricao,
      palavras_transcricao: evalRes.palavras_transcricao,
      veredito: finalVerdict,
      motivos: evalRes.motivos,
      links_checkout: evalRes.links_checkout,
      sinais_venda_curso: evalRes.sinais_venda_curso.map((s) => s.termo),
      sinais_promessa_irreal: evalRes.sinais_promessa_irreal.map((s) => s.termo),
      resumo_ia: aiRes?.resumo || null,
      auditado_em: new Date().toISOString().slice(0, 10)
    }
    console.log(
      `   → ${finalVerdict} (${evalRes.palavras_transcricao} palavras${evalRes.motivos.length ? ' | ' + evalRes.motivos.join('; ') : ''})`
    )
  } catch (err) {
    console.error(`   → Erro ao auditar ${cand.videoId}: ${err.message}`)
  }
}

db.meta.atualizado_em = new Date().toISOString().slice(0, 10)
writeFileSync(dbPath, JSON.stringify(db, null, 2), 'utf8')
generateDocsPage(db)

const all = Object.values(db.videos)
console.log(
  `\n✅ Pipeline concluído! Total: ${all.length} | Aprovados: ${all.filter((v) => v.veredito === 'APROVADO').length} | Revisão: ${all.filter((v) => v.veredito === 'REVISAO_HUMANA').length} | Reprovados: ${all.filter((v) => v.veredito === 'REPROVADO').length}`
)
console.log(`Página gerada: ${docOutPath}`)
