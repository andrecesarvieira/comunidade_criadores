#!/usr/bin/env node
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'

const args = process.argv.slice(2)
const getArg = (prefix, fallback) => {
  const found = args.find((a) => a.startsWith(prefix))
  return found ? found.slice(prefix.length) : fallback
}

const maxAgeDays = Number(getArg('--days=', '180'))
const outFile = getArg('--out=', '')
const docsRoot = resolve('docs')
const now = Date.now()
const maxAgeMs = maxAgeDays * 24 * 60 * 60 * 1000

const walk = (dir) => {
  const files = []
  for (const entry of readdirSync(dir)) {
    if (entry.startsWith('.') || entry === 'public') continue
    const full = join(dir, entry)
    if (statSync(full).isDirectory()) files.push(...walk(full))
    else if (entry.endsWith('.md')) files.push(full)
  }
  return files
}

const stale = []
const missingDate = []

for (const file of walk(docsRoot)) {
  const rel = relative(process.cwd(), file).replace(/\\/g, '/')
  if (rel === 'docs/index.md') continue

  const content = readFileSync(file, 'utf8')
  const fmMatch = content.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  const revMatch = fmMatch?.[1].match(/^ultima_revisao:\s*(\d{4}-\d{2}-\d{2})/m)

  if (!revMatch) {
    missingDate.push(rel)
    continue
  }

  const revDate = Date.parse(revMatch[1])
  const ageDays = Math.floor((now - revDate) / (24 * 60 * 60 * 1000))
  if (now - revDate > maxAgeMs) {
    stale.push({ rel, ultima_revisao: revMatch[1], ageDays })
  }
}

const lines = [
  `# Relatório de Revisão de Conteúdo — ${new Date().toISOString().slice(0, 10)}`,
  '',
  `Critério: páginas com \`ultima_revisao\` anterior a **${maxAgeDays} dias**.`,
  ''
]

if (stale.length === 0 && missingDate.length === 0) {
  lines.push('✅ Todas as páginas em `docs/` estão dentro do prazo de revisão!')
} else {
  if (stale.length > 0) {
    lines.push('## Páginas precisando de revisão', '')
    for (const item of stale) {
      lines.push(`- [ ] \`${item.rel}\` — última revisão em **${item.ultima_revisao}** (${item.ageDays} dias atrás)`)
    }
    lines.push('')
  }
  if (missingDate.length > 0) {
    lines.push('## Páginas sem campo `ultima_revisao`', '')
    for (const rel of missingDate) {
      lines.push(`- [ ] \`${rel}\``)
    }
    lines.push('')
  }
}

const report = lines.join('\n')
if (outFile) {
  writeFileSync(resolve(outFile), report, 'utf8')
  console.log(`Relatório salvo em ${outFile} (${stale.length} desatualizadas, ${missingDate.length} sem data).`)
} else {
  console.log(report)
}
