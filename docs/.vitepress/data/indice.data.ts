import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'

export type AreaGoogle = 'criacao' | 'pesquisa' | 'planos_youtube' | 'construtores'

export interface IndexPageItem {
  title: string
  description: string
  tags: string[]
  link: string
  isPlaybook: boolean
  area: AreaGoogle
  sectionTitle: string
}

export interface IndexSection {
  folder: string
  title: string
  link: string
  area: AreaGoogle
  items: IndexPageItem[]
}

export interface IndiceData {
  sections: IndexSection[]
  counts: {
    totalPaginas: number
    criacao: number
    pesquisa: number
    planos_youtube: number
    construtores: number
  }
}

declare const data: IndiceData
export { data }

function classifyFolder(dir: string): AreaGoogle {
  if (dir.startsWith('02-') || dir.startsWith('03-')) return 'pesquisa'
  if (dir.startsWith('04-') || dir.startsWith('05-')) return 'criacao'
  if (dir.startsWith('07-') || dir.startsWith('08-')) return 'construtores'
  return 'planos_youtube'
}

function extractFrontmatter(content: string): { title: string; description: string; tags: string[] } {
  const fm = content.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] || ''
  const title =
    fm.match(/^title:\s*(.+)$/m)?.[1]?.trim().replace(/^["']|["']$/g, '') ||
    content.match(/^#\s+(.+)$/m)?.[1]?.trim() ||
    'Sem título'
  const description =
    fm.match(/^description:\s*(.+)$/m)?.[1]?.trim().replace(/^["']|["']$/g, '') || ''
  const tagsRaw = fm.match(/^tags:\s*\[([^\]]*)\]/m)?.[1] || ''
  const tags = tagsRaw
    .split(',')
    .map((t) => t.trim().replace(/^["']|["']$/g, ''))
    .filter(Boolean)
  return { title, description, tags }
}

export default {
  watch: ['../**/*.md'],
  load(): IndiceData {
    const docsDir = resolve(process.cwd(), 'docs')
    const dirs = readdirSync(docsDir)
      .filter((d) => /^\d{2}-/.test(d) && statSync(join(docsDir, d)).isDirectory())
      .sort((a, b) => a.localeCompare(b))

    const sections: IndexSection[] = []

    for (const dir of dirs) {
      const fullDir = join(docsDir, dir)
      const indexPath = join(fullDir, 'index.md')
      if (!existsSync(indexPath)) continue

      const indexFm = extractFrontmatter(readFileSync(indexPath, 'utf8'))
      const area = classifyFolder(dir)
      const files = readdirSync(fullDir)
        .filter((f) => f.endsWith('.md') && f !== 'index.md')
        .sort((a, b) => {
          const ap = a.startsWith('playbook-') ? 0 : 1
          const bp = b.startsWith('playbook-') ? 0 : 1
          return ap - bp || a.localeCompare(b)
        })

      const sectionItems: IndexPageItem[] = files.map((file) => {
        const link = `/${dir}/${file.replace(/\.md$/, '')}`
        const content = readFileSync(join(fullDir, file), 'utf8')
        const fm = extractFrontmatter(content)
        return {
          title: fm.title,
          description: fm.description,
          tags: fm.tags,
          link,
          isPlaybook: file.startsWith('playbook-'),
          area,
          sectionTitle: indexFm.title
        }
      })

      sections.push({
        folder: dir,
        title: indexFm.title,
        link: `/${dir}/`,
        area,
        items: sectionItems
      })
    }

    const countByArea = (area: AreaGoogle) =>
      sections.filter((s) => s.area === area).reduce((acc, s) => acc + s.items.length + 1, 0)

    const totalPaginas = sections.reduce((acc, s) => acc + s.items.length + 1, 0)

    return {
      sections,
      counts: {
        totalPaginas,
        criacao: countByArea('criacao'),
        pesquisa: countByArea('pesquisa'),
        planos_youtube: countByArea('planos_youtube'),
        construtores: countByArea('construtores')
      }
    }
  }
}
