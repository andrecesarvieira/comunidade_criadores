import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'

export interface SiteStats {
  totalPaginas: number
  totalPlaybooks: number
  videosAprovados: number
  videosInspecionados: number
  totalBlueprints: number
  totalPrompts: number
  totalTermosGlossario: number
  totalFontes: number
}

declare const data: SiteStats
export { data }

function walkFiles(dir: string, ignoreDirs: string[] = []): string[] {
  if (!existsSync(dir)) return []
  const out: string[] = []
  for (const entry of readdirSync(dir)) {
    if (entry.startsWith('.') || ignoreDirs.includes(entry)) continue
    const full = join(dir, entry)
    if (statSync(full).isDirectory()) out.push(...walkFiles(full, ignoreDirs))
    else out.push(full)
  }
  return out
}

export default {
  watch: [
    '../**/*.md',
    '../../sources/videos-auditados.json',
    '../../sources/fontes.json'
  ],
  load(): SiteStats {
    const root = process.cwd()
    const docsDir = resolve(root, 'docs')

    // 1. Páginas de conteúdo e playbooks
    const mdFiles = walkFiles(docsDir, ['public', 'cache', 'dist']).filter(
      (f) => f.endsWith('.md') && f !== resolve(docsDir, 'index.md')
    )
    const totalPaginas = mdFiles.length
    const totalPlaybooks = mdFiles.filter((f) => f.includes('playbook-')).length

    // 2. Vídeos auditados pela transcrição integral
    let videosAprovados = 0
    let videosInspecionados = 0
    const videosPath = resolve(root, 'sources/videos-auditados.json')
    if (existsSync(videosPath)) {
      const db = JSON.parse(readFileSync(videosPath, 'utf8'))
      const list = Object.values(db.videos || {}) as Array<{ veredito?: string }>
      videosInspecionados = list.length
      videosAprovados = list.filter((v) => v.veredito === 'APROVADO').length
    }

    // 3. Blueprints baixáveis
    const blueprintsDir = resolve(docsDir, 'public/blueprints')
    const totalBlueprints = walkFiles(blueprintsDir).length

    // 4. Prompts prontos (títulos numerados ## 1. ... em 08-prompts-e-templates)
    const promptsDir = resolve(docsDir, '08-prompts-e-templates')
    const promptFiles = walkFiles(promptsDir).filter(
      (f) => f.endsWith('.md') && !f.endsWith('index.md')
    )
    let totalPrompts = 0
    for (const pf of promptFiles) {
      const txt = readFileSync(pf, 'utf8')
      totalPrompts += (txt.match(/^##\s+\d+\./gm) || []).length
    }

    // 5. Termos no Glossário A-Z
    let totalTermosGlossario = 0
    const glossarioPath = resolve(docsDir, '10-glossario/index.md')
    if (existsSync(glossarioPath)) {
      const txt = readFileSync(glossarioPath, 'utf8')
      totalTermosGlossario = (txt.match(/^- \*\*.+?\*\*/gm) || []).length
    }

    // 6. Fontes ativas no Radar
    let totalFontes = 0
    const fontesPath = resolve(root, 'sources/fontes.json')
    if (existsSync(fontesPath)) {
      const fdb = JSON.parse(readFileSync(fontesPath, 'utf8'))
      totalFontes = (fdb.fontes || []).filter((f: { ativo?: boolean }) => f.ativo).length
    }

    return {
      totalPaginas,
      totalPlaybooks,
      videosAprovados,
      videosInspecionados,
      totalBlueprints,
      totalPrompts,
      totalTermosGlossario,
      totalFontes
    }
  }
}
