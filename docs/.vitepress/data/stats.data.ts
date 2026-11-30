import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { resumirBancoVideos } from '../../../scripts/lib/curadoria-youtube.mjs'

export interface SiteStats {
  totalPaginas: number
  totalPlaybooks: number
  totalTrilhas: number
  videosDisponiveis: number
  videosAuditados: number
  videosReferenciasAprovadas: number
  videosEmRevisao: number
  videosReprovados: number
  videosComTestePratico: number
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

    const mdFiles = walkFiles(docsDir, ['public', 'cache', 'dist']).filter(
      (f) => f.endsWith('.md') && f !== resolve(docsDir, 'index.md')
    )
    const totalPaginas = mdFiles.length
    const totalPlaybooks = mdFiles.filter((f) => f.includes('playbook-')).length

    let totalTrilhas = 0
    const trilhasPath = resolve(docsDir, 'trilhas/index.md')
    if (existsSync(trilhasPath)) {
      const txt = readFileSync(trilhasPath, 'utf8')
      totalTrilhas = (txt.match(/^##\s+\d+\./gm) || []).length
    }

    // Mesma função única usada pela página de curadoria (sem divergência de rótulos ou números)
    let resumoVideos = {
      totalBanco: 0,
      disponiveisConsulta: 0,
      auditoriaDetalhada: 0,
      referenciasAprovadas: 0,
      emRevisao: 0,
      reprovados: 0,
      comTestePratico: 0
    }
    const videosPath = resolve(root, 'sources/videos-auditados.json')
    if (existsSync(videosPath)) {
      const db = JSON.parse(readFileSync(videosPath, 'utf8'))
      resumoVideos = resumirBancoVideos(db, db.meta?.atualizado_em || new Date().toISOString().slice(0, 10))
    }

    const blueprintsDir = resolve(docsDir, 'public/blueprints')
    const totalBlueprints = walkFiles(blueprintsDir).length

    const promptsDir = resolve(docsDir, '08-prompts-e-templates')
    const promptFiles = walkFiles(promptsDir).filter(
      (f) => f.endsWith('.md') && !f.endsWith('index.md')
    )
    let totalPrompts = 0
    for (const pf of promptFiles) {
      const txt = readFileSync(pf, 'utf8')
      totalPrompts += (txt.match(/^##\s+\d+\./gm) || []).length
    }

    let totalTermosGlossario = 0
    const glossarioPath = resolve(docsDir, '10-glossario/index.md')
    if (existsSync(glossarioPath)) {
      const txt = readFileSync(glossarioPath, 'utf8')
      totalTermosGlossario = (txt.match(/^- \*\*.+?\*\*/gm) || []).length
    }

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
      videosDisponiveis: resumoVideos.disponiveisConsulta,
      videosAuditados: resumoVideos.auditoriaDetalhada,
      videosReferenciasAprovadas: resumoVideos.referenciasAprovadas,
      videosEmRevisao: resumoVideos.emRevisao,
      videosReprovados: resumoVideos.reprovados,
      videosComTestePratico: resumoVideos.comTestePratico,
      videosInspecionados: resumoVideos.totalBanco,
      totalBlueprints,
      totalPrompts,
      totalTermosGlossario,
      fontesAtivas,
      fontesComFeed,
      feedsColetaSemanal
    }
  }
}
