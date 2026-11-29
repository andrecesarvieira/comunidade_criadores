import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'

export interface IndexPageItem {
  title: string
  description: string
  link: string
  isPlaybook: boolean
}

export interface IndexSection {
  folder: string
  title: string
  link: string
  items: IndexPageItem[]
}

declare const data: IndexSection[]
export { data }

function extractFrontmatter(content: string): { title: string; description: string } {
  const fm = content.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] || ''
  const title =
    fm.match(/^title:\s*(.+)$/m)?.[1]?.trim().replace(/^["']|["']$/g, '') ||
    content.match(/^#\s+(.+)$/m)?.[1]?.trim() ||
    'Sem título'
  const description =
    fm.match(/^description:\s*(.+)$/m)?.[1]?.trim().replace(/^["']|["']$/g, '') || ''
  return { title, description }
}

export default {
  watch: ['../**/*.md'],
  load(): IndexSection[] {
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
      const files = readdirSync(fullDir)
        .filter((f) => f.endsWith('.md') && f !== 'index.md')
        .sort((a, b) => {
          const ap = a.startsWith('playbook-') ? 0 : 1
          const bp = b.startsWith('playbook-') ? 0 : 1
          return ap - bp || a.localeCompare(b)
        })

      const items: IndexPageItem[] = files.map((file) => {
        const content = readFileSync(join(fullDir, file), 'utf8')
        const fm = extractFrontmatter(content)
        return {
          title: fm.title,
          description: fm.description,
          link: `/${dir}/${file.replace(/\.md$/, '')}`,
          isPlaybook: file.startsWith('playbook-')
        }
      })

      sections.push({
        folder: dir,
        title: indexFm.title,
        link: `/${dir}/`,
        items
      })
    }

    return sections
  }
}
