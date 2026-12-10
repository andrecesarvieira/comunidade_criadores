#!/usr/bin/env node
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const args = process.argv.slice(2)
const getArg = (prefix, fallback) => {
  const found = args.find((a) => a.startsWith(prefix))
  return found ? found.slice(prefix.length) : fallback
}

const days = Number(getArg('--days=', '7'))
const limitPerSource = Number(getArg('--limit=', '5'))
const outFile = getArg('--out=', '')
const asJson = args.includes('--json')
const includeAll = args.includes('--all')

const sourcesData = JSON.parse(readFileSync(resolve('sources/fontes.json'), 'utf8'))
const fontesAtivas = sourcesData.fontes.filter((f) => f.ativo)
const fontesComFeed = fontesAtivas.filter((f) => Boolean(f.feed_url))
const activeFeeds = fontesComFeed.filter((f) => includeAll || f.coletar_no_ci !== false)

const cutoff = Date.now() - days * 24 * 60 * 60 * 1000

const decodeEntities = (str = '') =>
  str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim()

const extractTag = (block, tag) => {
  const match = block.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, 'i'))
  return match ? decodeEntities(match[1]) : ''
}

const extractLink = (block) => {
  const atomHref = block.match(/<link[^>]*href=["']([^"']+)["'][^>]*\/?>/i)
  if (atomHref) return atomHref[1].trim()
  return extractTag(block, 'link')
}

const parseFeed = (xml) => {
  const isAtom = /<entry[\s>]/i.test(xml)
  const blocks = xml.match(isAtom ? /<entry[\s\S]*?<\/entry>/gi : /<item[\s\S]*?<\/item>/gi) || []

  return blocks.map((block) => {
    const title = extractTag(block, 'title')
    const link = extractLink(block)
    const rawDate =
      extractTag(block, 'pubDate') ||
      extractTag(block, 'published') ||
      extractTag(block, 'updated') ||
      extractTag(block, 'dc:date')
    const timestamp = rawDate ? Date.parse(rawDate) : NaN
    return { title, link, rawDate, timestamp }
  })
}

async function fetchOne(fonte) {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 12000)
  try {
    const res = await fetch(fonte.feed_url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'Comunidade-IA-Google-Radar/2.0 (+https://github.com/andrecesarvieira/comunidade_criadores)'
      }
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const xml = await res.text()
    const items = parseFeed(xml)
      .filter((item) => item.title && item.link)
      .filter((item) => Number.isNaN(item.timestamp) || item.timestamp >= cutoff)
      .slice(0, limitPerSource)

    return { fonte, items, error: null }
  } catch (err) {
    return { fonte, items: [], error: err.message }
  } finally {
    clearTimeout(timeout)
  }
}

const results = await Promise.all(activeFeeds.map(fetchOne))

if (asJson) {
  const payload = JSON.stringify(
    {
      gerado_em: new Date().toISOString(),
      janela_dias: days,
      resultados: results.map((r) => ({
        id: r.fonte.id,
        nome: r.fonte.nome,
        categoria: r.fonte.categoria,
        itens: r.items,
        erro: r.error
      }))
    },
    null,
    2
  )
  if (outFile) writeFileSync(resolve(outFile), payload, 'utf8')
  else console.log(payload)
  process.exit(0)
}

const byCategory = new Map()
const errors = []
let totalItems = 0

for (const r of results) {
  if (r.error) {
    errors.push(`- **${r.fonte.nome}** (${r.fonte.feed_url}): \`${r.error}\``)
    continue
  }
  if (r.items.length === 0) continue
  totalItems += r.items.length
  if (!byCategory.has(r.fonte.categoria)) byCategory.set(r.fonte.categoria, [])
  byCategory.get(r.fonte.categoria).push(r)
}

const sucessos = results.filter((r) => !r.error).length
const today = new Date().toISOString().slice(0, 10)
const lines = [
  `# Radar de Novidades — ${today}`,
  '',
  `Coleta dos últimos **${days} dias** a partir de \`sources/fontes.json\`: **${fontesAtivas.length}** fontes ativas cadastradas · **${fontesComFeed.length}** com feed RSS/Atom · **${activeFeeds.length}** selecionadas para esta execução (**${sucessos}** respondidas sem erro, **${errors.length}** com erro, **${totalItems}** itens encontrados).`,
  ''
]

if (totalItems === 0) {
  lines.push('_Nenhum item novo encontrado na janela selecionada._', '')
} else {
  for (const [categoria, entries] of byCategory.entries()) {
    lines.push(`## ${categoria}`, '')
    for (const { fonte, items } of entries) {
      lines.push(`### ${fonte.nome}`, '')
      for (const item of items) {
        const dateStr = Number.isNaN(item.timestamp)
          ? ''
          : ` _(${new Date(item.timestamp).toISOString().slice(0, 10)})_`
        lines.push(`- [ ] [${item.title}](${item.link})${dateStr}`)
      }
      lines.push('')
    }
  }
}

if (errors.length > 0) {
  lines.push('## Feeds com erro nesta execução', '', ...errors, '')
}

const markdown = lines.join('\n')
if (outFile) {
  writeFileSync(resolve(outFile), markdown, 'utf8')
  console.log(`Digest salvo em ${outFile} (${totalItems} itens, ${errors.length} erros).`)
} else {
  console.log(markdown)
}
