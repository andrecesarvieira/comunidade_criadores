#!/usr/bin/env node
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'

function walkMarkdown(dir) {
  const out = []
  if (!existsSync(dir)) return out
  for (const entry of readdirSync(dir)) {
    if (entry.startsWith('.') || entry === 'public' || entry === 'dist' || entry === 'cache') continue
    const full = join(dir, entry)
    if (statSync(full).isDirectory()) out.push(...walkMarkdown(full))
    else if (entry.endsWith('.md')) out.push(full)
  }
  return out
}

const files = [
  ...walkMarkdown(resolve('docs')),
  resolve('README.md'),
  resolve('CONTRIBUTING.md')
].filter((f) => existsSync(f))

const urlMap = new Map()
const URL_RE = /https?:\/\/[^\s)>"'`\]]+/g

for (const file of files) {
  const txt = readFileSync(file, 'utf8')
  let m
  while ((m = URL_RE.exec(txt))) {
    const clean = m[0].replace(/[.,;:]+$/, '')
    if (/exemplo\.com|localhost|127\.0\.0\.1/.test(clean)) continue
    if (!urlMap.has(clean)) urlMap.set(clean, new Set())
    urlMap.get(clean).add(file)
  }
}

// Accept HTTP 2xx, 3xx, and common anti-bot status codes (403/429) on valid official hosts
const ACCEPTED_STATUS = new Set([200, 201, 202, 204, 206, 301, 302, 303, 307, 308, 403, 429])

async function checkUrl(url) {
  for (const method of ['HEAD', 'GET']) {
    try {
      const res = await fetch(url, {
        method,
        redirect: 'follow',
        signal: AbortSignal.timeout(12000),
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; ComunidadeIAGoogle-LinkCheck/1.0)' }
      })
      if (ACCEPTED_STATUS.has(res.status)) return { url, ok: true, status: res.status }
      if (method === 'HEAD' && (res.status === 405 || res.status === 400 || res.status === 404)) continue
      return { url, ok: false, status: res.status }
    } catch (err) {
      if (method === 'HEAD') continue
      return { url, ok: false, status: err.message }
    }
  }
  return { url, ok: false, status: 'unknown' }
}

const entries = [...urlMap.entries()]
const results = await Promise.all(entries.map(([url]) => checkUrl(url)))
const broken = results.filter((r) => !r.ok)

console.log(`✅ Links externos HTTP/HTTPS auditados em ${files.length} arquivos Markdown: ${results.length} URLs únicas | ${broken.length} quebrada(s)`)
if (broken.length > 0) {
  for (const b of broken) {
    const origins = [...(urlMap.get(b.url) || [])].join(', ')
    console.error(`❌ [${b.status}] ${b.url} <- ${origins}`)
  }
  process.exit(1)
}
