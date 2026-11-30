import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import {
  avaliarRecomendacaoVideo,
  detectVideoLanguageBadge,
  formatDatePTBR,
  isOfficialOrEducationalChannel,
  resolverTopicoVideo
} from '../../../scripts/lib/curadoria-youtube.mjs'

export interface FonteOficialVideo {
  nome: string
  url: string
  data_consulta?: string | null
  data_consulta_ptbr?: string | null
  ponto_conferido?: string | null
}

export interface VideoCardEntry {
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
  motivoElegibilidade: string
  partePublicacao: string
  parteVerificacao: string
  linhaLeitor: string
  ressalvaAntesLink: string | null
  oQueAindaVale: string | null
  oQueMudou: string | null
  servicoContexto: string | null
  limitacaoTeste: string | null
  justificativaForaJanela: string | null
  fonteOficial: FonteOficialVideo | null
  coberturaTranscricao: string | null
  reproducaoPratica: boolean
  notaReproducaoPratica: string | null
  criteriosNaoAvaliados: string[]
}

declare const data: Record<string, VideoCardEntry>
export { data }

export default {
  watch: ['../../sources/videos-auditados.json', '../../sources/youtube-buscas.json'],
  load(): Record<string, VideoCardEntry> {
    const dbPath = resolve(process.cwd(), 'sources/videos-auditados.json')
    const buscasPath = resolve(process.cwd(), 'sources/youtube-buscas.json')
    const db = JSON.parse(readFileSync(dbPath, 'utf8'))
    const buscasCfg = existsSync(buscasPath) ? JSON.parse(readFileSync(buscasPath, 'utf8')) : { buscas: [] }
    const grupos = buscasCfg.buscas || []
    const tituloPorTopico = new Map<string, string>(
      grupos.map((g: { topico?: string; secao: string; tema: string }) => [g.topico || g.secao, g.tema])
    )
    const refDate = db.meta?.atualizado_em || new Date().toISOString().slice(0, 10)
    const out: Record<string, VideoCardEntry> = {}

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
        motivoElegibilidade: av.motivo_elegibilidade,
        partePublicacao: av.parte_publicacao,
        parteVerificacao: av.parte_verificacao,
        linhaLeitor: av.linha_leitor,
        ressalvaAntesLink: av.ressalva_antes_link,
        oQueAindaVale: av.o_que_ainda_vale,
        oQueMudou: av.o_que_mudou,
        servicoContexto: av.servico_contexto,
        limitacaoTeste: av.limitacao_teste,
        justificativaForaJanela: av.justificativa_fora_janela,
        fonteOficial: fo,
        coberturaTranscricao: rev.cobertura_transcricao || null,
        reproducaoPratica: av.reproducao_pratica,
        notaReproducaoPratica: rev.nota_reproducao_pratica || null,
        criteriosNaoAvaliados: Array.isArray(rev.criterios_nao_avaliados)
          ? rev.criterios_nao_avaliados
          : []
      }
    }

    return out
  }
}
