#!/usr/bin/env node
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'

const distDir = resolve('dist')
const basePrefix = '/comunidade_criadores'

if (!existsSync(distDir)) {
  console.error('Diretório dist/ não encontrado. Execute "npm run build" antes.')
  process.exit(1)
}

function walk(dir) {
  const out = []
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry)
    if (statSync(full).isDirectory()) out.push(...walk(full))
    else if (entry.endsWith('.html')) out.push(full)
  }
  return out
}

const htmlFiles = walk(distDir)
let checked = 0
const broken = []

for (const file of htmlFiles) {
  const txt = readFileSync(file, 'utf8')
  const re = /href="([^"]+)"/g
  let m
  while ((m = re.exec(txt))) {
    const href = m[1]
    if (!href.startsWith(`${basePrefix}/`)) continue
    checked++
    const clean = href.slice(basePrefix.length).split('#')[0].split('?')[0]
    const rel = clean.replace(/^\/+/, '')
    const candidates = [
      join(distDir, rel),
      join(distDir, rel, 'index.html'),
      join(distDir, `${rel}.html`)
    ]
    if (!candidates.some((c) => existsSync(c) && statSync(c).isFile())) {
      broken.push({ from: relative(distDir, file), href })
    }
  }
}

console.log(`✅ Links internos auditados em dist/: ${htmlFiles.length} páginas | ${checked} links | ${broken.length} quebrado(s)`)
if (broken.length > 0) {
  for (const b of broken.slice(0, 30)) {
    console.error(`❌ ${b.from} -> ${b.href}`)
  }
  process.exit(1)
}
