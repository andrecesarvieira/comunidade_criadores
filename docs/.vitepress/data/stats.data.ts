import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'

export interface SiteStats {
  totalPaginas: number
  totalPlaybooks: number
  totalTrilhas: number
  videosAuditados: number
  videosTriagemConcluida: number
  videosEmRevisao: number
  videosReprovados: number
  videosInspecionados: number
  totalBlueprints: number
  totalPrompts: number
  totalTermosGlossario: number
  fontesAtivas: number
  fontesComFeed: number
  feedsColetaSemanal: number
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

    // 2. Trilhas de aprendizado (calculado diretamente de docs/trilhas/index.md)
    let totalTrilhas = 0
    const trilhasPath = resolve(docsDir, 'trilhas/index.md')
    if (existsSync(trilhasPath)) {
      const txt = readFileSync(trilhasPath, 'utf8')
      totalTrilhas = (txt.match(/^##\s+\d+\./gm) || []).length
    }

    // 3. Curadoria de vídeos (mesma fonte única sources/videos-auditados.json)
    let videosAuditados = 0
    let videosTriagemConcluida = 0
    let videosEmRevisao = 0
    let videosReprovados = 0
    let videosInspecionados = 0
    const videosPath = resolve(root, 'sources/videos-auditados.json')
    if (existsSync(videosPath)) {
      const db = JSON.parse(readFileSync(videosPath, 'utf8'))
      const list = Object.values(db.videos || {}) as Array<{ estado?: string; veredito?: string }>
      videosInspecionados = list.length
      for (const v of list) {
        const est = v.estado || v.veredito
        if (est === 'CONTEUDO_AUDITADO') videosAuditados++
        else if (est === 'TRIAGEM_AUTOMATICA_CONCLUIDA') videosTriagemConcluida++
        else if (est === 'REPROVADO') videosReprovados++
        else videosEmRevisao++
      }
    }

    // 4. Blueprints baixáveis (mesma pasta docs/public/blueprints)
    const blueprintsDir = resolve(docsDir, 'public/blueprints')
    const totalBlueprints = walkFiles(blueprintsDir).length

    // 5. Prompts prontos (títulos numerados ## N. em 08-prompts-e-templates)
    const promptsDir = resolve(docsDir, '08-prompts-e-templates')
    const promptFiles = walkFiles(promptsDir).filter(
      (f) => f.endsWith('.md') && !f.endsWith('index.md')
    )
    let totalPrompts = 0
    for (const pf of promptFiles) {
      const txt = readFileSync(pf, 'utf8')
      totalPrompts += (txt.match(/^##\s+\d+\./gm) || []).length
    }

    // 6. Termos no Glossário A-Z
    let totalTermosGlossario = 0
    const glossarioPath = resolve(docsDir, '10-glossario/index.md')
    if (existsSync(glossarioPath)) {
      const txt = readFileSync(glossarioPath, 'utf8')
      totalTermosGlossario = (txt.match(/^- \*\*.+?\*\*/gm) || []).length
    }

    // 7. Radar de Fontes (usando exatamente a regra real de scripts/fetch-radar.mjs)
    let fontesAtivas = 0
    let fontesComFeed = 0
    let feedsColetaSemanal = 0
    const fontesPath = resolve(root, 'sources/fontes.json')
    if (existsSync(fontesPath)) {
      const fdb = JSON.parse(readFileSync(fontesPath, 'utf8'))
      const ativas = (fdb.fontes || []).filter((f: { ativo?: boolean }) => f.ativo)
      fontesAtivas = ativas.length
      fontesComFeed = ativas.filter((f: { feed_url?: string | null }) => Boolean(f.feed_url)).length
      feedsColetaSemanal = ativas.filter(
        (f: { feed_url?: string | null; coletar_no_ci?: boolean }) =>
          Boolean(f.feed_url) && f.coletar_no_ci !== false
      ).length
    }

    return {
      totalPaginas,
      totalPlaybooks,
      totalTrilhas,
      videosAuditados,
      videosTriagemConcluida,
      videosEmRevisao,
      videosReprovados,
      videosInspecionados,
      totalBlueprints,
      totalPrompts,
      totalTermosGlossario,
      fontesAtivas,
      fontesComFeed,
      feedsColetaSemanal
    }
  }
}
