import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import {
  avaliarRecomendacaoVideo,
  isOfficialOrEducationalChannel,
  resolverTopicoVideo,
  resumirBancoVideos
} from '../../../scripts/lib/curadoria-youtube.mjs'

export interface TopicoVideosCatalog {
  id: string
  titulo: string
  tituloCurto: string
  videoIds: string[]
}

export interface VideosCatalogData {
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
  topicos: TopicoVideosCatalog[]
}

declare const data: VideosCatalogData
export { data }

function shortenTema(tema: string): string {
  const clean = tema
    .replace(/^\d+\.\s*/, '')
    .replace(/^Fundamentos:\s*Como LLMs funcionam e Engenharia de Prompt$/i, 'Fundamentos: LLMs e Prompts')
    .replace(/^Ferramenta\s*\([^)]+\):\s*/i, '')
    .replace(/^Ferramentas?:\s*/i, '')
    .replace(/^Ferramenta & Processo:\s*/i, '')
    .replace(/^Processo\s*\([^)]+\):\s*/i, '')
    .replace(/^Processo & APIs:\s*/i, '')
    .replace(/^Processo:\s*/i, '')
    .replace(/^Políticas Oficiais:\s*/i, '')
    .replace(/^IA Local\s*\([^)]+\):\s*/i, 'IA Local: ')
    .trim()
  return clean.length > 42 ? `${clean.slice(0, 41).trim()}…` : clean
}

export default {
  watch: ['../../sources/videos-auditados.json', '../../sources/youtube-buscas.json'],
  load(): VideosCatalogData {
    const dbPath = resolve(process.cwd(), 'sources/videos-auditados.json')
    const buscasPath = resolve(process.cwd(), 'sources/youtube-buscas.json')
    const db = JSON.parse(readFileSync(dbPath, 'utf8'))
    const buscasCfg = existsSync(buscasPath) ? JSON.parse(readFileSync(buscasPath, 'utf8')) : { buscas: [] }
    const grupos = buscasCfg.buscas || []
    const refDate = db.meta?.atualizado_em || new Date().toISOString().slice(0, 10)

    const resumo = resumirBancoVideos(db, refDate)
    const all = Object.values(db.videos || {}) as Array<Record<string, any>>
    const disponiveis = all.filter((v) => avaliarRecomendacaoVideo(v, refDate).elegivel_trilha_principal)

    const sortRef = (a: Record<string, any>, b: Record<string, any>) => {
      const estA = (a.estado || a.veredito) === 'CONTEUDO_AUDITADO' ? 2 : 1
      const estB = (b.estado || b.veredito) === 'CONTEUDO_AUDITADO' ? 2 : 1
      if (estB !== estA) return estB - estA
      const offA = isOfficialOrEducationalChannel(a.canal) ? 1 : 0
      const offB = isOfficialOrEducationalChannel(b.canal) ? 1 : 0
      if (offB !== offA) return offB - offA
      return String(b.data_publicacao || '').localeCompare(String(a.data_publicacao || '')) || String(a.titulo || '').localeCompare(String(b.titulo || ''))
    }

    const porTopico = new Map<string, Array<Record<string, any>>>(
      grupos.map((g: { topico?: string; secao: string }) => [g.topico || g.secao, []])
    )
    for (const v of disponiveis) {
      const tId = resolverTopicoVideo(v, grupos)
      if (tId && porTopico.has(tId)) porTopico.get(tId)!.push(v)
    }

    const topicos: TopicoVideosCatalog[] = grupos.map((g: { topico?: string; secao: string; tema: string }) => {
      const id = g.topico || g.secao
      const list = (porTopico.get(id) || []).sort(sortRef)
      return {
        id,
        titulo: g.tema,
        tituloCurto: shortenTema(g.tema),
        videoIds: list.map((v) => v.videoId)
      }
    })

    return { resumo, topicos }
  }
}
