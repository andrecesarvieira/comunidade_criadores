import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import test from 'node:test'
import {
  avaliarJanelaMovel12Meses,
  avaliarRecomendacaoVideo,
  priorizarCandidatosDescoberta
} from './lib/curadoria-youtube.mjs'
import { generateDocsPage } from './pipeline-youtube.mjs'

test('Janela móvel de 12 meses: antes, exatamente no limite e depois do limite', () => {
  const ref = '2026-11-29'

  const antes = avaliarJanelaMovel12Meses('2025-11-30', ref)
  assert.equal(antes.dentro_janela, true)
  assert.equal(antes.status, 'dentro_janela')

  const exato = avaliarJanelaMovel12Meses('2025-11-29', ref)
  assert.equal(exato.dentro_janela, true)
  assert.equal(exato.status, 'no_limite_exato')

  const depois = avaliarJanelaMovel12Meses('2025-11-28', ref)
  assert.equal(depois.dentro_janela, false)
  assert.equal(depois.status, 'fora_janela')
})

test('Janela móvel de 12 meses: virada de ano (janeiro consultando dezembro anterior) e ano bissexto', () => {
  const refJan = '2026-01-15'
  const dezAnterior = avaliarJanelaMovel12Meses('2025-12-20', refJan)
  assert.equal(dezAnterior.dentro_janela, true)
  assert.equal(dezAnterior.status, 'dentro_janela')

  const limiteJan = avaliarJanelaMovel12Meses('2025-01-15', refJan)
  assert.equal(limiteJan.dentro_janela, true)
  assert.equal(limiteJan.status, 'no_limite_exato')

  const foraJan = avaliarJanelaMovel12Meses('2025-01-14', refJan)
  assert.equal(foraJan.dentro_janela, false)
  assert.equal(foraJan.status, 'fora_janela')

  // Ano bissexto: 2024-02-29 tem limite em 2023-02-28
  const bissextoExato = avaliarJanelaMovel12Meses('2023-02-28', '2024-02-29')
  assert.equal(bissextoExato.dentro_janela, true)
  assert.equal(bissextoExato.status, 'no_limite_exato')

  const bissextoFora = avaliarJanelaMovel12Meses('2023-02-27', '2024-02-29')
  assert.equal(bissextoFora.dentro_janela, false)
  assert.equal(bissextoFora.status, 'fora_janela')
})

test('Janela móvel de 12 meses: data ausente, data malformada e data futura inválida', () => {
  const ref = '2026-11-29'

  const ausente = avaliarJanelaMovel12Meses(null, ref)
  assert.equal(ausente.dentro_janela, false)
  assert.equal(ausente.status, 'data_ausente')
  assert.equal(ausente.rotulo, 'Data de publicação não confirmada')

  const vazia = avaliarJanelaMovel12Meses('', ref)
  assert.equal(vazia.dentro_janela, false)
  assert.equal(vazia.status, 'data_ausente')

  const invalida = avaliarJanelaMovel12Meses('2026-02-30', ref)
  assert.equal(invalida.dentro_janela, false)
  assert.equal(invalida.status, 'data_invalida')

  const futura = avaliarJanelaMovel12Meses('2026-12-01', ref)
  assert.equal(futura.dentro_janela, false)
  assert.equal(futura.status, 'data_futura_invalida')
})

test('Tutoriais operacionais: recente sem reprodução prática não entra; antigo verificado com justificativa entra', () => {
  const ref = '2026-11-29'

  // Tutorial recente (< 12 meses) SEM reprodução prática -> bloqueado da trilha principal
  const recenteSemTeste = avaliarRecomendacaoVideo(
    {
      videoId: 'tut_recente_sem_teste',
      estado: 'CONTEUDO_AUDITADO',
      tipo_conteudo: 'tutorial_operacional',
      data_publicacao: '2026-10-15',
      auditado_em: '2026-11-29',
      revisao_editorial: { reproducao_pratica: false },
      verificacao_atualidade: null
    },
    ref
  )
  assert.equal(recenteSemTeste.elegivel_trilha_principal, false)
  assert.equal(recenteSemTeste.data_verificacao, null)
  assert.match(recenteSemTeste.linha_leitor, /Passos ainda não conferidos/)

  // Tutorial recente COM reprodução prática e data de verificação -> elegível
  const recenteVerificado = avaliarRecomendacaoVideo(
    {
      videoId: 'tut_recente_ok',
      estado: 'CONTEUDO_AUDITADO',
      tipo_conteudo: 'tutorial_operacional',
      data_publicacao: '2026-10-15',
      revisao_editorial: { reproducao_pratica: true },
      verificacao_atualidade: {
        data: '2026-11-28',
        resultado: 'valido',
        reproducao_pratica: true,
        resumo_leitor: 'Testamos a exportação de legendas no plano gratuito, pelo navegador.'
      }
    },
    ref
  )
  assert.equal(recenteVerificado.elegivel_trilha_principal, true)
  assert.equal(
    recenteVerificado.linha_leitor,
    'Publicado em 15/10/2026 · Passos conferidos em 28/11/2026. Testamos a exportação de legendas no plano gratuito, pelo navegador.'
  )

  // Tutorial antigo (> 12 meses) verificado SEM justificativa -> bloqueado
  const antigoSemJust = avaliarRecomendacaoVideo(
    {
      videoId: 'tut_antigo_sem_just',
      estado: 'CONTEUDO_AUDITADO',
      tipo_conteudo: 'tutorial_operacional',
      data_publicacao: '2024-05-10',
      revisao_editorial: { reproducao_pratica: true },
      verificacao_atualidade: {
        data: '2026-11-29',
        resultado: 'valido',
        reproducao_pratica: true
      }
    },
    ref
  )
  assert.equal(antigoSemJust.elegivel_trilha_principal, false)

  // Tutorial antigo (> 12 meses) verificado COM justificativa concreta -> elegível
  const antigoComJust = avaliarRecomendacaoVideo(
    {
      videoId: 'tut_antigo_ok',
      estado: 'CONTEUDO_AUDITADO',
      tipo_conteudo: 'tutorial_operacional',
      data_publicacao: '2024-05-10',
      revisao_editorial: { reproducao_pratica: true },
      verificacao_atualidade: {
        data: '2026-11-29',
        resultado: 'valido',
        reproducao_pratica: true,
        justificativa_fora_janela: 'Explica com clareza uma configuração avançada de áudio pouco coberta em vídeos recentes.'
      }
    },
    ref
  )
  assert.equal(antigoComJust.elegivel_trilha_principal, true)

  // Tutorial marcado como desatualizado -> retirado da trilha principal
  const desatualizado = avaliarRecomendacaoVideo(
    {
      videoId: 'tut_quebrado',
      estado: 'CONTEUDO_AUDITADO',
      tipo_conteudo: 'tutorial_operacional',
      data_publicacao: '2026-08-01',
      revisao_editorial: { reproducao_pratica: true },
      verificacao_atualidade: {
        data: '2026-11-29',
        resultado: 'desatualizado',
        reproducao_pratica: true
      }
    },
    ref
  )
  assert.equal(desatualizado.elegivel_trilha_principal, false)
})

test('Fundamentos duradouros permanecem elegíveis independentemente do ano; data futura bloqueia', () => {
  const ref = '2026-11-29'

  const fundamentosAntigo = avaliarRecomendacaoVideo(
    {
      videoId: 'fund_2021',
      estado: 'CONTEUDO_AUDITADO',
      tipo_conteudo: 'fundamentos_duradouros',
      data_publicacao: '2021-03-10',
      revisao_editorial: { reproducao_pratica: false },
      verificacao_atualidade: {
        data: '2026-11-29',
        resultado: 'valido_com_contexto_historico',
        reproducao_pratica: false,
        resumo_leitor: 'Os princípios de roteiro e retenção continuam válidos.'
      }
    },
    ref
  )
  assert.equal(fundamentosAntigo.elegivel_trilha_principal, true)
  assert.match(fundamentosAntigo.linha_leitor, /^Publicado em 10\/03\/2021 · Conceitos revisados em 29\/11\/2026\./)

  const dataAusente = avaliarRecomendacaoVideo(
    {
      videoId: 'sem_data',
      estado: 'EM_REVISAO',
      tipo_conteudo: 'tutorial_operacional',
      data_publicacao: null,
      auditado_em: '2026-11-29',
      verificacao_atualidade: null
    },
    ref
  )
  assert.equal(dataAusente.linha_leitor, 'Data de publicação não confirmada · Passos ainda não conferidos.')

  const dataFutura = avaliarRecomendacaoVideo(
    {
      videoId: 'futura',
      estado: 'CONTEUDO_AUDITADO',
      tipo_conteudo: 'fundamentos_duradouros',
      data_publicacao: '2027-02-01',
      verificacao_atualidade: { data: '2026-11-29', resultado: 'valido' }
    },
    ref
  )
  assert.equal(dataFutura.elegivel_trilha_principal, false)
})

test('Descoberta prioriza tutoriais operacionais na janela móvel de 12 meses', () => {
  const candidatos = [
    { videoId: 'old_tut', tipo_conteudo: 'tutorial_operacional', data_publicacao: '2024-06-01' },
    { videoId: 'fund_old', tipo_conteudo: 'fundamentos_duradouros', data_publicacao: '2023-05-01' },
    { videoId: 'new_tut', tipo_conteudo: 'tutorial_operacional', data_publicacao: '2025-12-20' }
  ]
  const ordenados = priorizarCandidatosDescoberta(candidatos, '2026-01-15')
  assert.deepEqual(
    ordenados.map((c) => c.videoId),
    ['new_tut', 'fund_old', 'old_tut']
  )
})

test('Acervo real: casos conhecidos (3Blue1Brown, Creator Insider, Teste A/B 2024) e ausência de verificação retroativa', () => {
  const db = JSON.parse(readFileSync(resolve('sources/videos-auditados.json'), 'utf8'))
  const ref = db.meta.atualizado_em

  const llm3b1b = avaliarRecomendacaoVideo(db.videos.LPZh9BOjkQs, ref)
  assert.equal(llm3b1b.estado, 'CONTEUDO_AUDITADO')
  assert.equal(llm3b1b.tipo_conteudo, 'fundamentos_duradouros')
  assert.equal(llm3b1b.elegivel_trilha_principal, true)

  const tf3b1b = avaliarRecomendacaoVideo(db.videos.wjZofJX0v4M, ref)
  assert.equal(tf3b1b.estado, 'CONTEUDO_AUDITADO')
  assert.equal(tf3b1b.elegivel_trilha_principal, true)

  const creatorInsider = avaliarRecomendacaoVideo(db.videos.YPrCfgbX71E, ref)
  assert.equal(creatorInsider.estado, 'CONTEUDO_AUDITADO')
  assert.equal(creatorInsider.tipo_conteudo, 'politica_preco_plano')
  assert.equal(creatorInsider.elegivel_trilha_principal, true)
  assert.equal(creatorInsider.fonte_oficial?.url, 'https://support.google.com/youtube/answer/1311392')

  const abThumb2024 = avaliarRecomendacaoVideo(db.videos._tAvYxg4Kak, ref)
  assert.equal(abThumb2024.estado, 'TRIAGEM_AUTOMATICA_CONCLUIDA')
  assert.equal(abThumb2024.elegivel_trilha_principal, false)
  assert.equal(abThumb2024.data_verificacao, null)
  assert.match(abThumb2024.linha_leitor, /Interface ainda não conferida/)
  assert.equal(abThumb2024.fonte_oficial?.url, 'https://support.google.com/youtube/answer/16391400')

  const recenteOllama = avaliarRecomendacaoVideo(db.videos.fHIrFDwDKhE, ref)
  assert.equal(recenteOllama.janela_12_meses.dentro_janela, true)
  assert.equal(recenteOllama.elegivel_trilha_principal, false)
  assert.equal(recenteOllama.data_verificacao, null)

  // Nenhum registro EM_REVISAO ou REPROVADO recebeu verificação retroativa
  for (const v of Object.values(db.videos)) {
    if (v.estado === 'EM_REVISAO' || v.estado === 'REPROVADO') {
      assert.equal(v.verificacao_atualidade?.data || null, null, `${v.videoId} não deve ter data retroativa`)
    }
  }
})

test('Idempotência do catálogo: gerar 2 vezes preserva decisões, datas de verificação, histórico e totais exatos', () => {
  const dbPath = resolve('sources/videos-auditados.json')
  const dbBefore = readFileSync(dbPath, 'utf8')
  const db = JSON.parse(dbBefore)

  const tmpDir = mkdtempSync(join(tmpdir(), 'curadoria-regen-'))
  try {
    const out1 = join(tmpDir, 'cat1.md')
    const out2 = join(tmpDir, 'cat2.md')
    const md1 = generateDocsPage(db, { outPath: out1 })
    const md2 = generateDocsPage(db, { outPath: out2 })
    assert.equal(md1, md2, 'Duas gerações seguidas devem produzir catálogo idêntico')

    // Executa também via CLI --regen duas vezes
    execFileSync(process.execPath, ['scripts/pipeline-youtube.mjs', '--regen'], { stdio: 'ignore' })
    const catAfter1 = readFileSync(resolve('docs/07-ferramentas/videos-auditados.md'), 'utf8')
    execFileSync(process.execPath, ['scripts/pipeline-youtube.mjs', '--regen'], { stdio: 'ignore' })
    const catAfter2 = readFileSync(resolve('docs/07-ferramentas/videos-auditados.md'), 'utf8')
    assert.equal(catAfter1, catAfter2, 'CLI --regen duas vezes deve ser idempotente')

    // Banco intacto (decisões humanas, datas de verificação e histórico preservados)
    const dbAfter = readFileSync(dbPath, 'utf8')
    assert.equal(dbAfter, dbBefore, 'Regenerar o catálogo não pode alterar sources/videos-auditados.json')

    // Totais no catálogo correspondem exatamente ao banco
    const all = Object.values(db.videos)
    const total = all.length
    const auditados = all.filter((v) => v.estado === 'CONTEUDO_AUDITADO').length
    const triagem = all.filter((v) => v.estado === 'TRIAGEM_AUTOMATICA_CONCLUIDA').length
    const revisao = all.filter((v) => v.estado === 'EM_REVISAO').length
    const reprovados = all.filter((v) => v.estado === 'REPROVADO').length

    assert.match(catAfter2, new RegExp(`Total de vídeos registrados:\\*\\* ${total}`))
    assert.match(catAfter2, new RegExp(`Conteúdo auditado \\(5 critérios sustentados por evidência\\):\\*\\* ${auditados}`))
    assert.match(catAfter2, new RegExp(`Triagem automática concluída \\(aguardando reprodução prática/evidência completa\\):\\*\\* ${triagem}`))
    assert.match(catAfter2, new RegExp(`Em revisão \\(falta transcrição ou decisão editorial aberta\\):\\*\\* ${revisao}`))
    assert.match(catAfter2, new RegExp(`Reprovados \\(motivo documentado conforme protocolo\\):\\*\\* ${reprovados}`))
  } finally {
    rmSync(tmpDir, { recursive: true, force: true })
  }
})
