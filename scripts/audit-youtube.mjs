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

const fileArg = getArg('--file=')
const transcriptFile = getArg('--transcript=')
const outFile = getArg('--out=')
const useAi = args.includes('--ai')
const asJson = args.includes('--json')
const directUrl = args.find((a) => !a.startsWith('--'))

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
  'ticto.app'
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
  /\bcupom de desconto\b/i,
  /\blink na descrição para comprar\b/i,
  /\blink no primeiro comentário fixado\b/i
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
  /\bsem trabalhar\b/i,
  /\bno piloto automático\b/i,
  /\bsegredo que ninguém conta\b/i,
  /\bmetodo secreto\b/i,
  /\bmétodo secreto\b/i
]

const decodeEntities = (str = '') =>
  str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/\\n/g, '\n')

function extractVideoId(input) {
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

function extractBalancedJson(source, marker) {
  const idx = source.indexOf(marker)
  if (idx === -1) return null
  const start = source.indexOf('{', idx + marker.length)
  if (start === -1) return null
  let depth = 0
  let inStr = false
  let escape = false
  for (let i = start; i < source.length; i++) {
    const ch = source[i]
    if (inStr) {
      if (escape) escape = false
      else if (ch === '\\') escape = true
      else if (ch === '"') inStr = false
    } else {
      if (ch === '"') inStr = true
      else if (ch === '{') depth++
      else if (ch === '}') {
        depth--
        if (depth === 0) return source.slice(start, i + 1)
      }
    }
  }
  return null
}

async function fetchYoutubeData(url) {
  const videoId = extractVideoId(url)
  if (!videoId) throw new Error(`URL/ID do YouTube inválido: ${url}`)

  const watchUrl = `https://www.youtube.com/watch?v=${videoId}&hl=pt`
  const res = await fetch(watchUrl, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
      'Accept-Language': 'pt-BR,pt;q=0.9,en;q=0.8'
    }
  })
  if (!res.ok) throw new Error(`Falha ao acessar YouTube: HTTP ${res.status}`)
  const html = await res.text()

  const playerJsonRaw = extractBalancedJson(html, 'var ytInitialPlayerResponse =')
  if (!playerJsonRaw) throw new Error('Não foi possível extrair ytInitialPlayerResponse da página.')

  const player = JSON.parse(playerJsonRaw)
  const details = player.videoDetails || {}
  const tracks = player.captions?.playerCaptionsTracklistRenderer?.captionTracks || []

  const preferredTrack =
    tracks.find((t) => t.languageCode === 'pt' && t.kind !== 'asr') ||
    tracks.find((t) => t.languageCode === 'pt-BR' && t.kind !== 'asr') ||
    tracks.find((t) => t.languageCode?.startsWith('pt')) ||
    tracks.find((t) => t.languageCode === 'en' && t.kind !== 'asr') ||
    tracks.find((t) => t.languageCode?.startsWith('en')) ||
    tracks[0]

  let transcript = ''
  let transcriptLang = null
  let transcriptNote = null

  if (preferredTrack?.baseUrl) {
    transcriptLang = preferredTrack.languageCode || 'desconhecido'
    const capRes = await fetch(`${preferredTrack.baseUrl}&fmt=json3`)
    if (capRes.ok) {
      const body = await capRes.text()
      if (body.trim().startsWith('{')) {
        const parsed = JSON.parse(body)
        transcript = (parsed.events || [])
          .flatMap((e) => (e.segs || []).map((s) => s.utf8 || ''))
          .join(' ')
          .replace(/\s+/g, ' ')
          .trim()
      } else {
        const matches = [...body.matchAll(/<text[^>]*>([\s\S]*?)<\/text>/g)]
        transcript = matches
          .map((m) => decodeEntities(m[1]).replace(/\s+/g, ' ').trim())
          .filter(Boolean)
          .join(' ')
      }
    }
  }

  // Fallback automático via yt-dlp (local em .tools/yt-dlp ou no PATH)
  if (!transcript) {
    const localYtDlp = resolve('.tools/yt-dlp')
    const ytDlpBin = existsSync(localYtDlp) ? localYtDlp : 'yt-dlp'
    const tmp = mkdtempSync(join(tmpdir(), 'yt-audit-'))
    try {
      execFileSync(
        ytDlpBin,
        [
          '--skip-download',
          '--write-subs',
          '--write-auto-subs',
          '--sub-langs',
          'pt,pt-BR,en',
          '--sub-format',
          'vtt',
          '-o',
          join(tmp, 'sub'),
          `https://www.youtube.com/watch?v=${videoId}`
        ],
        { stdio: 'ignore', timeout: 30000 }
      )
      const vttFile = readdirSync(tmp).find((f) => f.endsWith('.vtt'))
      if (vttFile) {
        const vtt = readFileSync(join(tmp, vttFile), 'utf8')
        transcript = vtt
          .replace(/^WEBVTT[\s\S]*?\n\n/, '')
          .replace(/\d{2}:\d{2}:\d{2}\.\d{3} --> .*?\n/g, '')
          .replace(/<[^>]+>/g, '')
          .replace(/\s+/g, ' ')
          .trim()
        transcriptLang = vttFile.split('.').slice(-2, -1)[0] || transcriptLang
      }
    } catch {
      // yt-dlp não disponível ou legenda indisponível
    } finally {
      rmSync(tmp, { recursive: true, force: true })
    }
  }

  if (!transcript) {
    transcriptNote =
      'Não foi possível obter a transcrição automaticamente (instale yt-dlp ou passe --transcript=arquivo.srt gerado via Whisper).'
  }

  return {
    videoId,
    url: `https://www.youtube.com/watch?v=${videoId}`,
    titulo: details.title || 'Sem título',
    canal: details.author || 'Desconhecido',
    duracao_segundos: Number(details.lengthSeconds || 0),
    descricao: details.shortDescription || '',
    transcriptLang,
    transcript,
    transcriptNote
  }
}

function findSnippets(text, patterns) {
  const hits = []
  for (const regex of patterns) {
    const m = text.match(regex)
    if (m && m.index !== undefined) {
      const start = Math.max(0, m.index - 60)
      const end = Math.min(text.length, m.index + m[0].length + 80)
      hits.push({
        termo: m[0],
        trecho: text.slice(start, end).replace(/\s+/g, ' ').trim()
      })
    }
  }
  return hits
}

function deterministicAudit(data) {
  const urls = [...new Set((data.descricao.match(/https?:\/\/[^\s)>"']+/g) || []))]
  const checkoutLinks = urls.filter((u) =>
    CHECKOUT_DOMAINS.some((domain) => u.toLowerCase().includes(domain))
  )

  const combinedText = `${data.descricao}\n\n${data.transcript}`
  const coursePitches = findSnippets(combinedText, COURSE_PITCH_PATTERNS)
  const hypePromises = findSnippets(combinedText, HYPE_PROMISE_PATTERNS)
  const wordCount = data.transcript ? data.transcript.split(/\s+/).filter(Boolean).length : 0

  let veredito = 'APROVADO_PRE_TRIAGEM'
  const motivos = []

  if (!data.transcript || wordCount < 50) {
    veredito = 'REVISAO_HUMANA'
    motivos.push('Transcrição ausente ou curta demais para auditar o conteúdo completo automaticamente.')
  }
  if (checkoutLinks.length > 0) {
    veredito = 'REPROVADO'
    motivos.push(`Descrição contém ${checkoutLinks.length} link(s) de plataforma de checkout/infoproduto.`)
  }
  if (hypePromises.length > 0) {
    veredito = 'REPROVADO'
    motivos.push(`Detectados ${hypePromises.length} gatilho(s) de promessa irreal/hype.`)
  }
  if (coursePitches.length >= 2) {
    veredito = 'REPROVADO'
    motivos.push(`Detectados múltiplos sinais de venda de curso/mentoria (${coursePitches.length}).`)
  } else if (coursePitches.length === 1 && veredito !== 'REPROVADO') {
    veredito = 'REVISAO_HUMANA'
    motivos.push('Detectada 1 menção a curso/mentoria — verificar se o vídeo entrega o conteúdo completo sem paywall.')
  }

  return {
    veredito,
    motivos,
    palavras_transcricao: wordCount,
    total_links_descricao: urls.length,
    links_checkout: checkoutLinks,
    sinais_venda_curso: coursePitches,
    sinais_promessa_irreal: hypePromises
  }
}

async function runAiAudit(data, det) {
  const geminiKey = process.env.GEMINI_API_KEY
  const openaiKey = process.env.OPENAI_API_KEY
  if (!geminiKey && !openaiKey) {
    return {
      executado: false,
      nota: 'Defina GEMINI_API_KEY ou OPENAI_API_KEY para habilitar a auditoria semântica completa com IA.'
    }
  }

  const prompt = `Você é o auditor editorial de uma base de conhecimento 100% gratuita e anti-hype sobre IA na criação de conteúdo.
Avalie o vídeo abaixo usando a DESCRIÇÃO e a TRANSCRIÇÃO COMPLETA (não apenas o título).

Critérios obrigatórios:
1. O vídeo realmente ensina do início ao fim o que promete, sem esconder o passo principal atrás de curso pago?
2. Evita promessas predatórias ("dinheiro dormindo", "fique rico com canal dark")?
3. Evita funil agressivo de venda de curso/mentoria/afiliado disfarçado?
4. É tecnicamente honesto sobre limites e custos?

Responda em JSON puro com as chaves:
{
  "veredito_ia": "APROVADO" | "REVISAO_HUMANA" | "REPROVADO",
  "resumo_conteudo_real": "2 frases sobre o que o vídeo realmente ensina",
  "entrega_completa_sem_paywall": true | false,
  "ressalvas": ["lista de pontos de atenção, se houver"]
}

Título: ${data.titulo}
Canal: ${data.canal}
Descrição:
${data.descricao.slice(0, 3000)}

Transcrição (trecho até 24.000 caracteres):
${data.transcript.slice(0, 24000)}
`

  if (geminiKey) {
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
    if (!res.ok) return { executado: false, nota: `Erro Gemini API: HTTP ${res.status}` }
    const json = await res.json()
    const text = json.candidates?.[0]?.content?.parts?.[0]?.text || '{}'
    return { executado: true, provedor: 'gemini', resultado: JSON.parse(text) }
  }

  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${openaiKey}`
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      response_format: { type: 'json_object' },
      messages: [{ role: 'user', content: prompt }]
    })
  })
  if (!res.ok) return { executado: false, nota: `Erro OpenAI API: HTTP ${res.status}` }
  const json = await res.json()
  return {
    executado: true,
    provedor: 'openai',
    resultado: JSON.parse(json.choices?.[0]?.message?.content || '{}')
  }
}

async function auditEntry(entry) {
  let data
  if (transcriptFile) {
    const raw = readFileSync(resolve(transcriptFile), 'utf8')
    data = {
      videoId: 'local',
      url: entry.url || 'arquivo-local',
      titulo: entry.titulo || transcriptFile,
      canal: entry.canal || 'Local',
      duracao_segundos: 0,
      descricao: entry.descricao || '',
      transcriptLang: 'local',
      transcript: raw.replace(/\d+\r?\n\d{2}:\d{2}:\d{2},\d{3} --> .*?\r?\n/g, '').replace(/\s+/g, ' ').trim(),
      transcriptNote: null
    }
  } else {
    data = await fetchYoutubeData(entry.url)
  }

  const det = deterministicAudit(data)
  const ai = useAi ? await runAiAudit(data, det) : null

  return {
    url: data.url,
    titulo: data.titulo,
    canal: data.canal,
    duracao_min: Math.round(data.duracao_segundos / 60),
    idioma_transcricao: data.transcriptLang,
    nota_transcricao: data.transcriptNote,
    triagem_deterministica: det,
    auditoria_ia: ai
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
  console.error('Uso: node scripts/audit-youtube.mjs <URL_YOUTUBE> [--ai] [--json] [--out=relatorio.md]')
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

const lines = [`# Relatório de Auditoria de Conteúdo Completo — ${new Date().toISOString().slice(0, 10)}`, '']
for (const r of reports) {
  if (r.erro) {
    lines.push(`## ❌ Erro ao auditar ${r.url}`, '', `\`${r.erro}\``, '')
    continue
  }
  const d = r.triagem_deterministica
  const icon = d.veredito === 'APROVADO_PRE_TRIAGEM' ? '✅' : d.veredito === 'REVISAO_HUMANA' ? '⚠️' : '❌'
  lines.push(
    `## ${icon} ${r.titulo}`,
    '',
    `- **Canal:** ${r.canal}`,
    `- **URL:** ${r.url}`,
    `- **Duração:** ~${r.duracao_min} min | **Transcrição:** ${d.palavras_transcricao} palavras (${r.idioma_transcricao || 'indisponível'})`,
    `- **Veredito Pré-Triagem:** \`${d.veredito}\``,
    ''
  )
  if (r.nota_transcricao) lines.push(`> ⚠️ ${r.nota_transcricao}`, '')
  if (d.motivos.length > 0) {
    lines.push('**Motivos detectados:**', ...d.motivos.map((m) => `- ${m}`), '')
  }
  if (d.links_checkout.length > 0) {
    lines.push('**Links de checkout/infoproduto na descrição:**', ...d.links_checkout.map((l) => `- ${l}`), '')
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
  if (r.auditoria_ia) {
    lines.push('**Auditoria Semântica com IA:**', '```json', JSON.stringify(r.auditoria_ia, null, 2), '```', '')
  }
}

const md = lines.join('\n')
if (outFile) {
  writeFileSync(resolve(outFile), md, 'utf8')
  console.log(`Relatório salvo em ${outFile} (${reports.length} vídeo(s) analisado(s)).`)
} else {
  console.log(md)
}
