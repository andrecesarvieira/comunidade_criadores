import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'

export interface AtualizacaoEditorial {
  id: string
  data: string
  dataPtBr: string
  categoria: string
  titulo: string
  resumo: string
  link: string
}

export interface PaginaRevisada {
  title: string
  link: string
  ultimaRevisao: string
  ultimaRevisaoPtBr: string
}

export interface NovidadesData {
  atualizadoEm: string
  atualizadoEmPtBr: string
  atualizacoes: AtualizacaoEditorial[]
  paginasRevisadasRecentes: PaginaRevisada[]
  totalPaginasComData: number
}

declare const data: NovidadesData
export { data }

function formatPtBr(iso: string): string {
  const m = (iso || '').match(/^(\d{4})-(\d{2})-(\d{2})$/)
  if (!m) return iso || ''
  return `${m[3]}/${m[2]}/${m[1]}`
}

function walkMd(dir: string): string[] {
  if (!existsSync(dir)) return []
  const out: string[] = []
  for (const entry of readdirSync(dir)) {
    if (entry.startsWith('.') || entry === 'public' || entry === 'dist' || entry === 'cache') continue
    const full = join(dir, entry)
    if (statSync(full).isDirectory()) out.push(...walkMd(full))
    else if (entry.endsWith('.md')) out.push(full)
  }
  return out
}

export default {
  watch: ['../../sources/novidades.json', '../**/*.md'],
  load(): NovidadesData {
    const root = process.cwd()
    const novPath = resolve(root, 'sources/novidades.json')
    const raw = existsSync(novPath)
      ? JSON.parse(readFileSync(novPath, 'utf8'))
      : { meta: { atualizado_em: '' }, atualizacoes: [] }

    const atualizacoes: AtualizacaoEditorial[] = (raw.atualizacoes || [])
      .map((item: Record<string, string>) => ({
        id: item.id,
        data: item.data,
        dataPtBr: formatPtBr(item.data),
        categoria: item.categoria || 'Atualização',
        titulo: item.titulo || '',
        resumo: item.resumo || '',
        link: item.link || '/indice'
      }))
      .sort((a: AtualizacaoEditorial, b: AtualizacaoEditorial) => b.data.localeCompare(a.data))

    const docsDir = resolve(root, 'docs')
    const mdFiles = walkMd(docsDir).filter(
      (f) => f !== resolve(docsDir, 'index.md') && f !== resolve(docsDir, 'novidades.md')
    )

    const revisadas: PaginaRevisada[] = []
    for (const file of mdFiles) {
      const content = readFileSync(file, 'utf8')
      const fm = content.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] || ''
      const rev = fm.match(/^ultima_revisao:\s*(\d{4}-\d{2}-\d{2})/m)?.[1]
      if (!rev) continue
      const title =
        fm.match(/^title:\s*(.+)$/m)?.[1]?.trim().replace(/^["']|["']$/g, '') ||
        content.match(/^#\s+(.+)$/m)?.[1]?.trim() ||
        'Guia'
      const rel =
        '/' +
        file
          .slice(docsDir.length + 1)
          .replace(/\\/g, '/')
          .replace(/index\.md$/, '')
          .replace(/\.md$/, '')
      revisadas.push({
        title,
        link: rel,
        ultimaRevisao: rev,
        ultimaRevisaoPtBr: formatPtBr(rev)
      })
    }

    revisadas.sort(
      (a, b) => b.ultimaRevisao.localeCompare(a.ultimaRevisao) || a.title.localeCompare(b.title)
    )

    const atualizadoEm = raw.meta?.atualizado_em || atualizacoes[0]?.data || ''
    return {
      atualizadoEm,
      atualizadoEmPtBr: formatPtBr(atualizadoEm),
      atualizacoes,
      paginasRevisadasRecentes: revisadas.slice(0, 15),
      totalPaginasComData: revisadas.length
    }
  }
}
