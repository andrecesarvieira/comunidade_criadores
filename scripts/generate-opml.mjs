#!/usr/bin/env node
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const sourcesPath = resolve('sources/fontes.json')
const opmlPath = resolve('sources/fontes.opml')

const data = JSON.parse(readFileSync(sourcesPath, 'utf8'))

const escapeXml = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')

const byCategory = new Map()
for (const fonte of data.fontes) {
  if (!fonte.ativo || !fonte.feed_url) continue
  if (!byCategory.has(fonte.categoria)) byCategory.set(fonte.categoria, [])
  byCategory.get(fonte.categoria).push(fonte)
}

const outlines = []
for (const [categoria, fontes] of byCategory.entries()) {
  const children = fontes
    .map(
      (f) =>
        `      <outline type="rss" text="${escapeXml(f.nome)}" title="${escapeXml(f.nome)}" xmlUrl="${escapeXml(f.feed_url)}" htmlUrl="${escapeXml(f.url)}" />`
    )
    .join('\n')
  outlines.push(`    <outline text="${escapeXml(categoria)}" title="${escapeXml(categoria)}">\n${children}\n    </outline>`)
}

const opml = `<?xml version="1.0" encoding="UTF-8"?>
<opml version="2.0">
  <head>
    <title>${escapeXml(data.meta?.nome || 'Radar de Fontes')}</title>
    <dateModified>${new Date().toUTCString()}</dateModified>
  </head>
  <body>
${outlines.join('\n')}
  </body>
</opml>
`

writeFileSync(opmlPath, opml, 'utf8')
console.log(`OPML gerado com sucesso em ${opmlPath} (${[...byCategory.values()].flat().length} feeds).`)
