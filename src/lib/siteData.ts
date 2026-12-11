import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'
import {
  avaliarRecomendacaoVideo,
  detectVideoLanguageBadge,
  formatDatePTBR,
  isOfficialOrEducationalChannel,
  resolverTopicoVideo,
  resumirBancoVideos
} from '../../scripts/lib/curadoria-youtube.mjs'
import { ACADEMY_TRACKS } from '../data/academyTracks'
import { GOOGLE_TOOLS } from '../data/toolsAndPricing'

export interface FonteOficialVideo {
  nome: string
  url: string
  data_consulta?: string | null
  data_consulta_ptbr?: string | null
  ponto_conferido?: string | null
}

export interface VideoEntry {
  videoId: string
  url: string
  titulo: string
  canal: string
  canalOficial: boolean
  tema: string
  topico: string
  topicoTitulo: string
  dataPublicacaoIso: string
  dataRevisaoPtBr: string | null
  oQueFoiVerificado: string
  duracaoMin: number
  idiomaBadge: string
  estado: string
  estadoPublico: string
  estadoIcone: string
  tipoConteudo: string
  tipoConteudoRotulo: string
  elegivelTrilhaPrincipal: boolean
  partePublicacao: string
  parteVerificacao: string
  linhaLeitor: string
  ressalvaAntesLink: string | null
  oQueAindaVale: string | null
  oQueMudou: string | null
  servicoContexto: string | null
  limitacaoTeste: string | null
  fonteOficial: FonteOficialVideo | null
  coberturaTranscricao: string | null
  reproducaoPratica: boolean
  notaReproducaoPratica: string | null
}

export interface EtapaVideosCatalog {
  id: string
  titulo: string
  descricao: string
}

export interface ObjetivoVideosCatalog {
  id: string
  etapa: string
  objetivo: string
  ferramenta: string
  titulo: string
  videoIds: string[]
}

export interface VideosCatalog {
  resumo: {
    totalBanco: number
    disponiveisConsulta: number
    auditoriaDetalhada: number
    referenciasAprovadas: number
    emRevisao: number
    antigosForaListagem: number
    reprovados: number
    comTestePratico: number
  }
  etapas: EtapaVideosCatalog[]
  objetivos: ObjetivoVideosCatalog[]
}

export interface GuideDoc {
  slug: string
  folder: string
  moduleTitle: string
  title: string
  description: string
  ultimaRevisao: string
  ultimaRevisaoPtBr: string
  tags: string[]
  isPlaybook: boolean
  isIndex: boolean
  readingMinutes: number
  bodyMarkdown: string
}

export interface PromptItem {
  id: string
  numero: number
  titulo: string
  ferramenta: string
  codigo: string
}

export interface GlossarioItem {
  grupo: string
  termo: string
  definicao: string
}

export interface DownloadItem {
  nome: string
  categoria: 'Criadores & Equipes' | 'AI Studio & Gemini API'
  ondeUsar: string
  descricao: string
  href: string
  ext: string
  rawContent: string
}

export interface NovidadeItem {
  id: string
  data: string
  dataPtBr: string
  categoria: string
  titulo: string
  resumo: string
  link: string
}

export interface SearchItem {
  kind: 'Aula' | 'Ferramenta' | 'Guia' | 'Prompt' | 'Vídeo' | 'Glossário'
  title: string
  subtitle: string
  href: string
  external?: boolean
  keywords: string
}

const MODULE_LABELS: Record<string, string> = {
  '01-ecossistema-e-planos': 'Ecossistema e Planos',
  '02-gemini-e-workspace': 'Gemini e Workspace',
  '03-notebooklm': 'NotebookLM',
  '04-google-flow-e-video': 'Google Flow, Veo e Whisk',
  '05-imagem-voz-e-musica': 'Imagem, Voz e Música',
  '06-vids-e-youtube': 'Google Vids e YouTube IA',
  '07-ai-studio-api-e-gemma': 'AI Studio, API e Gemma',
  '08-labs-e-agentes': 'Google Labs e Agentes',
  '09-biblioteca': 'Biblioteca e Referências'
}

function fmtPtBr(iso: string): string {
  const m = (iso || '').match(/^(\d{4})-(\d{2})-(\d{2})$/)
  if (!m) return iso || ''
  return `${m[3]}/${m[2]}/${m[1]}`
}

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

function parseFrontmatter(raw: string): { fm: Record<string, string>; tags: string[]; body: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/)
  if (!match) return { fm: {}, tags: [], body: raw }
  const block = match[1]
  const body = raw.slice(match[0].length)
  const fm: Record<string, string> = {}
  for (const line of block.split(/\r?\n/)) {
    const kv = line.match(/^([a-zA-Z0-9_-]+):\s*(.+)$/)
    if (kv) fm[kv[1]] = kv[2].trim().replace(/^["']|["']$/g, '')
  }
  const tagsRaw = block.match(/^tags:\s*\[([^\]]*)\]/m)?.[1] || ''
  const tags = tagsRaw
    .split(',')
    .map((t) => t.trim().replace(/^["']|["']$/g, ''))
    .filter(Boolean)
  return { fm, tags, body }
}

let cachedVideosMap: Record<string, VideoEntry> | null = null
let cachedVideosCatalog: VideosCatalog | null = null
let cachedGuides: GuideDoc[] | null = null

export function getVideosMap(): Record<string, VideoEntry> {
  if (cachedVideosMap) return cachedVideosMap
  const root = process.cwd()
  const dbPath = resolve(root, 'sources/videos-auditados.json')
  const buscasPath = resolve(root, 'sources/youtube-buscas.json')
  const db = JSON.parse(readFileSync(dbPath, 'utf8'))
  const buscasCfg = existsSync(buscasPath) ? JSON.parse(readFileSync(buscasPath, 'utf8')) : { buscas: [] }
  const grupos = buscasCfg.buscas || []
  const tituloPorTopico = new Map<string, string>(
    grupos.map((g: { topico?: string; secao: string; tema: string }) => [g.topico || g.secao, g.tema])
  )
  const refDate = db.meta?.atualizado_em || new Date().toISOString().slice(0, 10)
  const out: Record<string, VideoEntry> = {}

  for (const v of Object.values(db.videos || {}) as Array<Record<string, any>>) {
    const av = avaliarRecomendacaoVideo(v, refDate)
    const rev = v.revisao_editorial || {}
    const topicoId = resolverTopicoVideo(v, grupos) || v.secao || 'geral'
    const fo = av.fonte_oficial
      ? {
          nome: av.fonte_oficial.nome,
          url: av.fonte_oficial.url,
          data_consulta: av.fonte_oficial.data_consulta || null,
          data_consulta_ptbr: formatDatePTBR(av.fonte_oficial.data_consulta),
          ponto_conferido: av.fonte_oficial.ponto_conferido || null
        }
      : null

    out[v.videoId] = {
      videoId: v.videoId,
      url: v.url,
      titulo: v.titulo,
      canal: (v.canal || '').trim(),
      canalOficial: isOfficialOrEducationalChannel(v.canal),
      tema: v.tema || '',
      topico: topicoId,
      topicoTitulo: tituloPorTopico.get(topicoId) || v.tema || '',
      dataPublicacaoIso: v.data_publicacao || '',
      dataRevisaoPtBr: formatDatePTBR(av.data_revisao_registrada),
      oQueFoiVerificado: av.o_que_foi_verificado,
      duracaoMin: Math.round((v.duracao_seg || 0) / 60),
      idiomaBadge: detectVideoLanguageBadge(v),
      estado: av.estado,
      estadoPublico: av.estado_publico,
      estadoIcone: av.estado_icone,
      tipoConteudo: av.tipo_conteudo,
      tipoConteudoRotulo: av.tipo_conteudo_rotulo,
      elegivelTrilhaPrincipal: av.elegivel_trilha_principal,
      partePublicacao: av.parte_publicacao,
      parteVerificacao: av.parte_verificacao,
      linhaLeitor: av.linha_leitor,
      ressalvaAntesLink: av.ressalva_antes_link,
      oQueAindaVale: av.o_que_ainda_vale,
      oQueMudou: av.o_que_mudou,
      servicoContexto: av.servico_contexto,
      limitacaoTeste: av.limitacao_teste,
      fonteOficial: fo,
      coberturaTranscricao: rev.cobertura_transcricao || null,
      reproducaoPratica: av.reproducao_pratica,
      notaReproducaoPratica: rev.nota_reproducao_pratica || null
    }
  }

  cachedVideosMap = out
  return out
}

export function getVideosCatalog(): VideosCatalog {
  if (cachedVideosCatalog) return cachedVideosCatalog
  const root = process.cwd()
  const db = JSON.parse(readFileSync(resolve(root, 'sources/videos-auditados.json'), 'utf8'))
  const buscasCfg = JSON.parse(readFileSync(resolve(root, 'sources/youtube-buscas.json'), 'utf8'))
  const grupos = buscasCfg.buscas || []
  const etapas: EtapaVideosCatalog[] = buscasCfg.etapas || []
  const refDate = db.meta?.atualizado_em || new Date().toISOString().slice(0, 10)
  const resumo = resumirBancoVideos(db, refDate)

  const all = Object.values(db.videos || {}) as Array<Record<string, any>>
  const disponiveis = all.filter((v) => avaliarRecomendacaoVideo(v, refDate).elegivel_trilha_principal)

  const sortRef = (a: Record<string, any>, b: Record<string, any>) => {
    const ptA = detectVideoLanguageBadge(a).includes('PT') ? 1 : 0
    const ptB = detectVideoLanguageBadge(b).includes('PT') ? 1 : 0
    if (ptB !== ptA) return ptB - ptA
    const estA = (a.estado || a.veredito) === 'CONTEUDO_AUDITADO' ? 2 : 1
    const estB = (b.estado || b.veredito) === 'CONTEUDO_AUDITADO' ? 2 : 1
    if (estB !== estA) return estB - estA
    const offA = isOfficialOrEducationalChannel(a.canal) ? 1 : 0
    const offB = isOfficialOrEducationalChannel(b.canal) ? 1 : 0
    if (offB !== offA) return offB - offA
    return (
      String(b.data_publicacao || '').localeCompare(String(a.data_publicacao || '')) ||
      String(a.titulo || '').localeCompare(String(b.titulo || ''))
    )
  }

  const porTopico = new Map<string, Array<Record<string, any>>>(
    grupos.map((g: { topico?: string; secao: string }) => [g.topico || g.secao, []])
  )
  for (const v of disponiveis) {
    const tId = resolverTopicoVideo(v, grupos)
    if (tId && porTopico.has(tId)) porTopico.get(tId)!.push(v)
  }

  const objetivos: ObjetivoVideosCatalog[] = grupos.map(
    (g: { topico?: string; secao: string; etapa?: string; objetivo?: string; ferramenta?: string; tema: string }) => {
      const id = g.topico || g.secao
      const list = (porTopico.get(id) || []).sort(sortRef)
      return {
        id,
        etapa: g.etapa || etapas[0]?.id || 'gemini-pesquisa',
        objetivo: g.objetivo || g.tema,
        ferramenta: g.ferramenta || '',
        titulo: g.tema,
        videoIds: list.map((v) => v.videoId)
      }
    }
  )

  cachedVideosCatalog = { resumo, etapas, objetivos }
  return cachedVideosCatalog
}

export function getAllGuides(): GuideDoc[] {
  if (cachedGuides) return cachedGuides
  const docsDir = resolve(process.cwd(), 'docs')
  const files = walkFiles(docsDir, ['public', 'cache', 'dist']).filter(
    (f) => f.endsWith('.md') && f !== resolve(docsDir, 'index.md')
  )

  const guides: GuideDoc[] = []
  for (const file of files) {
    const rel = file.slice(docsDir.length + 1).replace(/\\/g, '/')
    if (rel === 'indice.md' || rel === 'novidades.md' || rel === 'trilhas/index.md') continue
    const isIndex = rel.endsWith('/index.md')
    const slug = isIndex ? rel.slice(0, -'/index.md'.length) : rel.replace(/\.md$/, '')
    const folder = slug.split('/')[0]
    const raw = readFileSync(file, 'utf8')
    const { fm, tags, body } = parseFrontmatter(raw)
    const title = fm.title || body.match(/^#\s+(.+)$/m)?.[1]?.trim() || slug
    const description = fm.description || ''
    const ultimaRevisao = fm.ultima_revisao || ''
    const words = body.split(/\s+/).filter(Boolean).length
    const readingMinutes = Math.max(2, Math.round(words / 210))

    guides.push({
      slug,
      folder,
      moduleTitle: MODULE_LABELS[folder] || folder,
      title,
      description,
      ultimaRevisao,
      ultimaRevisaoPtBr: fmtPtBr(ultimaRevisao),
      tags,
      isPlaybook: slug.includes('playbook-'),
      isIndex,
      readingMinutes,
      bodyMarkdown: body
    })
  }

  guides.sort((a, b) => a.slug.localeCompare(b.slug))
  cachedGuides = guides
  return guides
}

export function getGuideBySlug(slug: string): GuideDoc | undefined {
  const clean = slug.replace(/^\/+|\/+$/g, '')
  return getAllGuides().find((g) => g.slug === clean)
}

export function getPromptsData(): PromptItem[] {
  const file = resolve(process.cwd(), 'docs/09-biblioteca/prompts-e-gems-prontos.md')
  if (!existsSync(file)) return []
  const txt = readFileSync(file, 'utf8')
  const items: PromptItem[] = []
  const re = /^##\s+(\d+)\.\s+(.+?)\r?\n+```text\r?\n([\s\S]*?)\r?\n```/gm
  let m: RegExpExecArray | null
  while ((m = re.exec(txt)) !== null) {
    const numero = Number(m[1])
    const fullTitle = m[2].trim()
    const toolMatch = fullTitle.match(/\(([^)]+)\)\s*$/)
    const ferramenta = toolMatch ? toolMatch[1].replace(/\*/g, '').trim() : 'Ecossistema Google IA'
    items.push({
      id: `prompt-${numero}`,
      numero,
      titulo: fullTitle.replace(/\*/g, ''),
      ferramenta,
      codigo: m[3].trim()
    })
  }
  return items
}

export function getGlossarioData(): GlossarioItem[] {
  const file = resolve(process.cwd(), 'docs/09-biblioteca/glossario-google-ia.md')
  if (!existsSync(file)) return []
  const lines = readFileSync(file, 'utf8').split(/\r?\n/)
  const out: GlossarioItem[] = []
  let grupo = 'A–Z'
  for (const line of lines) {
    const heading = line.match(/^##\s+(.+)$/)
    if (heading) {
      grupo = heading[1].trim()
      continue
    }
    const item = line.match(/^- \*\*(.+?):\*\*\s*(.+)$/)
    if (item) {
      out.push({
        grupo,
        termo: item[1].trim(),
        definicao: item[2].trim().replace(/\*\*/g, '').replace(/\*/g, '').replace(/`/g, '')
      })
    }
  }
  return out
}

export function getDownloadsData(): DownloadItem[] {
  const root = process.cwd()
  const baseItems: Array<Omit<DownloadItem, 'rawContent'>> = [
    {
      nome: 'Manual de Tom de Voz para Gems',
      categoria: 'Criadores & Equipes',
      ondeUsar: 'Gemini App (aba Conhecimento do Gem)',
      descricao: 'Ensina o Gemini a escrever como você, eliminando clichês robóticos.',
      href: '/blueprints/templates/manual-tom-de-voz-gem.md',
      ext: '.md'
    },
    {
      nome: 'Roteiro de Cenas para Google Flow',
      categoria: 'Criadores & Equipes',
      ondeUsar: 'Gemini + Google Flow (Scene Builder)',
      descricao: 'Quebra um vídeo em planos de 4s–8s com câmera, luz e controle de créditos.',
      href: '/blueprints/templates/roteiro-cenas-google-flow.md',
      ext: '.md'
    },
    {
      nome: 'Ficha de Consistência para Whisk',
      categoria: 'Criadores & Equipes',
      ondeUsar: 'Whisk no Google Flow + Nano Banana 3',
      descricao: 'Documenta Sujeito, Cena, Estilo e paleta para manter identidade visual.',
      href: '/blueprints/templates/ficha-whisk-consistencia.md',
      ext: '.md'
    },
    {
      nome: 'Checklist de Caderno no NotebookLM',
      categoria: 'Criadores & Equipes',
      ondeUsar: 'NotebookLM',
      descricao: 'Organiza fontes primárias, checagem e direção de Audio/Video Overviews.',
      href: '/blueprints/templates/checklist-notebooklm.md',
      ext: '.md'
    },
    {
      nome: 'Checklist de Publicação YouTube IA',
      categoria: 'Criadores & Equipes',
      ondeUsar: 'YouTube Create + YouTube Studio',
      descricao: 'Confere capa, legendas, Teste A/B, SynthID e selo de conteúdo sintético (YPP).',
      href: '/blueprints/templates/checklist-publicacao-youtube-ia.md',
      ext: '.md'
    },
    {
      nome: 'Planilha Comparativa de Planos Google',
      categoria: 'Criadores & Equipes',
      ondeUsar: 'Google Planilhas (CSV)',
      descricao: 'Compara seu volume mensal entre Gratuito, Plus, Pro, Ultra e Gemini API.',
      href: '/blueprints/templates/comparativo-planos-google-ia.csv',
      ext: '.csv'
    },
    {
      nome: 'Exemplo Node.js — Gemini API (Texto)',
      categoria: 'AI Studio & Gemini API',
      ondeUsar: 'Node 22+ com GEMINI_API_KEY',
      descricao: 'Chamada mínima oficial para testar Gemini 3.8 Flash / 4 Hydrogen com System Instructions.',
      href: '/blueprints/api/exemplo-gemini-api.mjs',
      ext: '.mjs'
    },
    {
      nome: 'Exemplo Node.js — Gemini TTS (Narração)',
      categoria: 'AI Studio & Gemini API',
      ondeUsar: 'Node 22+ com GEMINI_API_KEY',
      descricao: 'Gera áudio narrado em português via Gemini API com instruções de estilo.',
      href: '/blueprints/api/exemplo-gemini-tts.mjs',
      ext: '.mjs'
    }
  ]

  return baseItems.map((item) => {
    const abs = resolve(root, 'docs/public', item.href.replace(/^\/+/, ''))
    const rawContent = existsSync(abs) ? readFileSync(abs, 'utf8').trim() : ''
    return { ...item, rawContent }
  })
}

export function getNovidadesData() {
  const root = process.cwd()
  const novPath = resolve(root, 'sources/novidades.json')
  const raw = existsSync(novPath)
    ? JSON.parse(readFileSync(novPath, 'utf8'))
    : { meta: { atualizado_em: '' }, atualizacoes: [] }

  const atualizacoes: NovidadeItem[] = (raw.atualizacoes || [])
    .map((item: Record<string, string>) => ({
      id: item.id,
      data: item.data,
      dataPtBr: fmtPtBr(item.data),
      categoria: item.categoria || 'Atualização',
      titulo: item.titulo || '',
      resumo: item.resumo || '',
      link: item.link || '/academia'
    }))
    .sort((a: NovidadeItem, b: NovidadeItem) => b.data.localeCompare(a.data))

  const atualizadoEm = raw.meta?.atualizado_em || atualizacoes[0]?.data || ''
  return {
    atualizadoEm,
    atualizadoEmPtBr: fmtPtBr(atualizadoEm),
    atualizacoes
  }
}

export function getSiteStats() {
  const guides = getAllGuides()
  const videos = getVideosCatalog().resumo
  const prompts = getPromptsData()
  const glossario = getGlossarioData()
  const downloads = getDownloadsData()
  const fontesPath = resolve(process.cwd(), 'sources/fontes.json')
  const fontesDb = existsSync(fontesPath) ? JSON.parse(readFileSync(fontesPath, 'utf8')) : { fontes: [] }
  const fontesAtivas = (fontesDb.fontes || []).filter((f: { ativo?: boolean }) => f.ativo).length

  return {
    totalGuias: guides.filter((g) => !g.isIndex).length,
    totalPlaybooks: guides.filter((g) => g.isPlaybook).length,
    totalTrilhas: ACADEMY_TRACKS.length,
    totalAulas: ACADEMY_TRACKS.reduce((acc, t) => acc + t.lessons.length, 0),
    videosDisponiveis: videos.disponiveisConsulta,
    videosAuditados: videos.auditoriaDetalhada,
    videosAprovados: videos.referenciasAprovadas,
    totalPrompts: prompts.length,
    totalDownloads: downloads.length,
    totalTermosGlossario: glossario.length,
    fontesAtivas
  }
}

export function getSearchItems(): SearchItem[] {
  const items: SearchItem[] = []

  for (const track of ACADEMY_TRACKS) {
    for (const lesson of track.lessons) {
      items.push({
        kind: 'Aula',
        title: lesson.title,
        subtitle: `${track.shortTitle} · Aula ${lesson.number} · ${lesson.duration}`,
        href: `/?trilha=${track.id}&aula=${lesson.id}`,
        keywords: `${lesson.title} ${lesson.tool} ${lesson.summary} ${track.title}`
      })
    }
  }

  for (const tool of GOOGLE_TOOLS) {
    items.push({
      kind: 'Ferramenta',
      title: tool.name,
      subtitle: `${tool.categoryLabel} · ${tool.minPlan}`,
      href: `/ferramentas/#${tool.id}`,
      keywords: `${tool.name} ${tool.categoryLabel} ${tool.bestFor} ${tool.minPlan}`
    })
  }

  for (const guide of getAllGuides()) {
    if (guide.isIndex) continue
    items.push({
      kind: 'Guia',
      title: guide.title,
      subtitle: `${guide.moduleTitle} · ${guide.readingMinutes} min de leitura`,
      href: `/${guide.slug}`,
      keywords: `${guide.title} ${guide.description} ${guide.tags.join(' ')} ${guide.moduleTitle}`
    })
  }

  for (const p of getPromptsData()) {
    items.push({
      kind: 'Prompt',
      title: p.titulo,
      subtitle: `Prompt copiável · ${p.ferramenta}`,
      href: `/biblioteca/?aba=prompts#${p.id}`,
      keywords: `${p.titulo} ${p.ferramenta} prompt gem`
    })
  }

  for (const g of getGlossarioData()) {
    items.push({
      kind: 'Glossário',
      title: g.termo,
      subtitle: g.definicao.slice(0, 95) + (g.definicao.length > 95 ? '…' : ''),
      href: `/biblioteca/?aba=glossario`,
      keywords: `${g.termo} ${g.definicao}`
    })
  }

  return items
}
