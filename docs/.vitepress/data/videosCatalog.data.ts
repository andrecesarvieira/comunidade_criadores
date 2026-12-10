import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import {
  avaliarRecomendacaoVideo,
  isOfficialOrEducationalChannel,
  resolverTopicoVideo,
  resumirBancoVideos
} from '../../../scripts/lib/curadoria-youtube.mjs'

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
  etapas: EtapaVideosCatalog[]
  objetivos: ObjetivoVideosCatalog[]
}

declare const data: VideosCatalogData
export { data }

const DEFAULT_ETAPAS: EtapaVideosCatalog[] = [
  {
    id: 'gemini-pesquisa',
    titulo: 'Gemini e NotebookLM',
    descricao: 'Gems, Canvas, Deep Research, Gemini Live, Google Workspace e pesquisa com NotebookLM.'
  },
  {
    id: 'flow-imagem-audio',
    titulo: 'Flow, Imagem e Voz',
    descricao: 'Vídeos no Google Flow/Veo, consistência com Whisk, imagens no Nano Banana, narração no AI Studio e música no Lyria.'
  },
  {
    id: 'vids-youtube',
    titulo: 'Vids e YouTube IA',
    descricao: 'Google Vids, YouTube Create no celular, Ask Studio, Teste A/B e políticas oficiais de monetização.'
  },
  {
    id: 'studio-labs-agentes',
    titulo: 'AI Studio, Labs e Agentes',
    descricao: 'Google AI Studio, Gemini API, Gemma aberto, Opal, Pomelli, Stitch, Firebase Studio, Jules e Antigravity.'
  }
]

export default {
  watch: ['../../sources/videos-auditados.json', '../../sources/youtube-buscas.json'],
  load(): VideosCatalogData {
    const dbPath = resolve(process.cwd(), 'sources/videos-auditados.json')
    const buscasPath = resolve(process.cwd(), 'sources/youtube-buscas.json')
    const db = JSON.parse(readFileSync(dbPath, 'utf8'))
    const buscasCfg = existsSync(buscasPath) ? JSON.parse(readFileSync(buscasPath, 'utf8')) : { buscas: [] }
    const grupos = buscasCfg.buscas || []
    const etapas: EtapaVideosCatalog[] =
      Array.isArray(buscasCfg.etapas) && buscasCfg.etapas.length > 0 ? buscasCfg.etapas : DEFAULT_ETAPAS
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
          etapa: g.etapa || etapas[0].id,
          objetivo: g.objetivo || g.tema,
          ferramenta: g.ferramenta || '',
          titulo: g.tema,
          videoIds: list.map((v) => v.videoId)
        }
      }
    )

    return { resumo, etapas, objetivos }
  }
}
