import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'

export type CategoriaExecucao = 'nuvem' | 'aparelho' | 'geral' | 'misto' | 'local'

export interface IndexPageItem {
  title: string
  description: string
  tags: string[]
  link: string
  isPlaybook: boolean
  categoria: CategoriaExecucao
  sectionTitle: string
}

export interface IndexSection {
  folder: string
  title: string
  link: string
  grupo: 'nuvem_geral' | 'local'
  items: IndexPageItem[]
}

export interface IndiceData {
  nuvemGeralSections: IndexSection[]
  localSection: IndexSection
  counts: {
    totalPaginas: number
    nuvemGeral: number
    local: number
    misto: number
  }
}

declare const data: IndiceData
export { data }

const LOCAL_LINKS = new Set([
  '/ia-local/',
  '/00-fundamentos/ia-local-e-hardware',
  '/00-fundamentos/playbook-ollama-ia-local',
  '/03-imagem-e-design/playbook-comfyui-flux-local',
  '/04-video-e-animacao/playbook-whisper-legendas-e-cortes',
  '/05-audio-e-voz/playbook-tts-local-gratis',
  '/12-avatares-digitais/playbook-treinamento-lora-personagem',
  '/12-avatares-digitais/playbook-lipsync-e-animacao-facial'
])

const APARELHO_LINKS = new Set([
  '/04-video-e-animacao/playbook-davinci-resolve-criadores',
  '/04-video-e-animacao/playbook-obs-microfone-e-gravacao',
  '/05-audio-e-voz/playbook-audio-estudio-gratis',
  '/13-criacao-pelo-celular/playbook-gravacao-e-audio-celular'
])

const MISTO_LINKS = new Set([
  '/06-automacao-e-agentes/playbook-n8n-repurposing',
  '/06-automacao-e-agentes/playbook-n8n-radar-pautas',
  '/06-automacao-e-agentes/playbook-mcp-para-criadores',
  '/06-automacao-e-agentes/repurposing-e-fluxos-n8n',
  '/12-avatares-digitais/playbook-avatar-digital-na-pratica',
  '/13-criacao-pelo-celular/piloto-video-45s-celular',
  '/13-criacao-pelo-celular/playbook-edicao-legendas-e-thumbnails-celular',
  '/14-provedores-e-modelos-de-ia/agregadores-apis-e-chat-vs-api',
  '/14-provedores-e-modelos-de-ia/modelos-abertos-qwen-deepseek-llama-gemma-mistral',
  '/14-provedores-e-modelos-de-ia/privacidade-termos-de-uso-e-custos-ocultos-ias'
])

const NUVEM_LINKS = new Set([
  '/00-fundamentos/modelos-capacidades-e-custos',
  '/02-texto-e-roteiros/roteiros-youtube-e-videos-curtos',
  '/03-imagem-e-design/playbook-thumbnail-photopea',
  '/03-imagem-e-design/playbook-fotografia-produto-ecommerce',
  '/07-ferramentas/catalogo-gratuito-e-freemium',
  '/09-workflows-praticos/do-tema-ao-video-youtube',
  '/14-provedores-e-modelos-de-ia/modelos-proprietarios-openai-anthropic-google',
  '/14-provedores-e-modelos-de-ia/provedores-multimodais-imagem-video-audio',
  '/14-provedores-e-modelos-de-ia/raciocinio-agentes-ferramentas-e-limites-dos-llms',
  '/14-provedores-e-modelos-de-ia/matriz-qual-modelo-usar-por-tarefa'
])

function classify(link: string): CategoriaExecucao {
  if (LOCAL_LINKS.has(link)) return 'local'
  if (APARELHO_LINKS.has(link)) return 'aparelho'
  if (MISTO_LINKS.has(link)) return 'misto'
  if (NUVEM_LINKS.has(link)) return 'nuvem'
  return 'geral'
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

    const nuvemGeralSections: IndexSection[] = []
    const localItems: IndexPageItem[] = []

    const localHubPath = join(docsDir, 'ia-local/index.md')
    const localHubFm = existsSync(localHubPath)
      ? extractFrontmatter(readFileSync(localHubPath, 'utf8'))
      : { title: 'IA local no computador', description: '', tags: [] }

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

      const sectionItems: IndexPageItem[] = []

      for (const file of files) {
        const link = `/${dir}/${file.replace(/\.md$/, '')}`
        const content = readFileSync(join(fullDir, file), 'utf8')
        const fm = extractFrontmatter(content)
        const categoria = classify(link)
        const item: IndexPageItem = {
          title: fm.title,
          description: fm.description,
          tags: fm.tags,
          link,
          isPlaybook: file.startsWith('playbook-'),
          categoria,
          sectionTitle: indexFm.title
        }

        if (categoria === 'local') {
          localItems.push(item)
        } else {
          sectionItems.push(item)
        }
      }

      nuvemGeralSections.push({
        folder: dir,
        title: indexFm.title,
        link: `/${dir}/`,
        grupo: 'nuvem_geral',
        items: sectionItems
      })
    }

    const localSection: IndexSection = {
      folder: 'ia-local',
      title: localHubFm.title,
      link: '/ia-local/',
      grupo: 'local',
      items: localItems
    }

    const nuvemGeralCount = nuvemGeralSections.reduce((acc, s) => acc + s.items.length + 1, 0)
    const localCount = localSection.items.length + 1
    const mistoCount = nuvemGeralSections.reduce(
      (acc, s) => acc + s.items.filter((i) => i.categoria === 'misto').length,
      0
    )

    return {
      nuvemGeralSections,
      localSection,
      counts: {
        totalPaginas: nuvemGeralCount + localCount,
        nuvemGeral: nuvemGeralCount,
        local: localCount,
        misto: mistoCount
      }
    }
  }
}
