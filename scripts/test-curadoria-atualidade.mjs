import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import test from 'node:test'
import {
  avaliarJanelaMovel12Meses,
  avaliarRecomendacaoVideo,
  calcularCoberturaPorTema,
  evaluateMetadataOnly,
  isBotBlockedError,
  isOfficialOrEducationalChannel,
  isPortugueseQuery,
  parseIso8601DurationToSeconds,
  priorizarCandidatosDescoberta,
  resolverTopicoVideo,
  resumirBancoVideos,
  selecionarAlvosDescoberta,
  videoCorrespondeAoGrupo
} from './lib/curadoria-youtube.mjs'
import { generateDocsPage, runPendingQueue } from './pipeline-youtube.mjs'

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

test('Referências práticas: aprovadas entram no catálogo sem exigir reprodução manual; desatualizados e reprovados ficam fora', () => {
  const ref = '2026-11-29'

  // Referência aprovada recente sem conferência manual -> entra com rótulo honesto "Referência para consulta"
  const referenciaRecente = avaliarRecomendacaoVideo(
    {
      videoId: 'tut_recente_ref',
      estado: 'TRIAGEM_AUTOMATICA_CONCLUIDA',
      tipo_conteudo: 'tutorial_operacional',
      data_publicacao: '2026-10-15',
      auditado_em: '2026-11-29',
      verificacao_atualidade: null
    },
    ref
  )
  assert.equal(referenciaRecente.elegivel_trilha_principal, true)
  assert.equal(referenciaRecente.data_verificacao, null)
  assert.equal(referenciaRecente.linha_leitor, 'Publicado em 15/10/2026 · Referência para consulta.')

  // Tutorial recente COM reprodução prática e data de verificação -> exibe data real da conferência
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

  // Referência de tutorial > 12 meses ainda disponível mostra aviso transparente de interface
  const referenciaAntiga = avaliarRecomendacaoVideo(
    {
      videoId: 'tut_antigo_ref',
      estado: 'TRIAGEM_AUTOMATICA_CONCLUIDA',
      tipo_conteudo: 'tutorial_operacional',
      data_publicacao: '2024-05-10',
      verificacao_atualidade: null
    },
    ref
  )
  assert.equal(referenciaAntiga.elegivel_trilha_principal, true)
  assert.match(referenciaAntiga.linha_leitor, /interface pode ter mudado/)

  // Tutorial marcado como desatualizado -> retirado da listagem ativa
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
  assert.equal(dataAusente.linha_leitor, 'Data de publicação não confirmada · Em revisão.')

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

test('Acervo real: casos conhecidos (3Blue1Brown, Creator Insider, referências aprovadas) e ausência de verificação retroativa', () => {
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
  assert.equal(abThumb2024.elegivel_trilha_principal, true)
  assert.equal(abThumb2024.data_verificacao, null)
  assert.match(abThumb2024.linha_leitor, /Interface ainda não conferida/)
  assert.equal(abThumb2024.fonte_oficial?.url, 'https://support.google.com/youtube/answer/16391400')

  const recenteTtsGoogle = avaliarRecomendacaoVideo(db.videos.shpOEg__ICo, ref)
  assert.equal(recenteTtsGoogle.janela_12_meses.dentro_janela, true)
  assert.equal(recenteTtsGoogle.elegivel_trilha_principal, true)
  assert.equal(recenteTtsGoogle.data_verificacao, null)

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
    const catAfter1 = readFileSync(resolve('docs/09-biblioteca/videos-google.md'), 'utf8')
    execFileSync(process.execPath, ['scripts/pipeline-youtube.mjs', '--regen'], { stdio: 'ignore' })
    const catAfter2 = readFileSync(resolve('docs/09-biblioteca/videos-google.md'), 'utf8')
    assert.equal(catAfter1, catAfter2, 'CLI --regen duas vezes deve ser idempotente')

    // Banco intacto (decisões humanas, datas de verificação e histórico preservados)
    const dbAfter = readFileSync(dbPath, 'utf8')
    assert.equal(dbAfter, dbBefore, 'Regenerar o catálogo não pode alterar sources/videos-auditados.json')

    // Totais no catálogo correspondem exatamente à função única resumirBancoVideos
    const resumo = resumirBancoVideos(db, db.meta.atualizado_em)

    assert.match(catAfter2, /<CatalogoVideos \/>/)
    assert.match(catAfter2, /## Como fazemos a curadoria/)
    assert.match(catAfter2, new RegExp(`Total de vídeos no banco:\\*\\* ${resumo.totalBanco}`))
    assert.match(catAfter2, new RegExp(`Disponíveis para consulta:\\*\\* \\*\\*${resumo.disponiveisConsulta}\\*\\* \\(${resumo.auditoriaDetalhada} com \\*\\*Auditoria detalhada\\*\\* \\+ ${resumo.referenciasAprovadas} como \\*\\*Referência aprovada\\*\\*`))
    assert.match(catAfter2, new RegExp(`Em revisão:\\*\\* ${resumo.emRevisao}`))
    assert.match(catAfter2, new RegExp(`Reprovados:\\*\\* ${resumo.reprovados}`))
    assert.equal(
      resumo.auditoriaDetalhada + resumo.referenciasAprovadas + resumo.emRevisao + resumo.reprovados,
      resumo.totalBanco
    )
  } finally {
    rmSync(tmpDir, { recursive: true, force: true })
  }
})

test('Canais oficiais/educacionais usam correspondência exata sem falso positivo por substring', () => {
  assert.equal(isOfficialOrEducationalChannel('YouTube Creators'), true)
  assert.equal(isOfficialOrEducationalChannel('n8n'), true)
  assert.equal(isOfficialOrEducationalChannel('TED'), true)
  assert.equal(isOfficialOrEducationalChannel('TED-Ed'), true)
  assert.equal(isOfficialOrEducationalChannel('Google for Developers'), true)

  // Falsos positivos que NÃO podem receber bônus de canal oficial
  assert.equal(isOfficialOrEducationalChannel('United Top Tech'), false)
  assert.equal(isOfficialOrEducationalChannel('Canva Course Masters'), false)
  assert.equal(isOfficialOrEducationalChannel('n8n Mastery Pro'), false)
  assert.equal(isOfficialOrEducationalChannel(''), false)
})

test('Triagem prática de metadados bloqueia promessa predatória e funil pesado, mas aceita criadores com links comuns', () => {
  const hype = evaluateMetadataOnly({
    titulo: 'Como ficar rico com canal dark',
    descricao: 'Aprenda a ganhar em dólar dormindo no piloto automático!'
  })
  assert.equal(hype.estado, 'REPROVADO')
  assert.ok(hype.sinais_promessa_irreal.length > 0)

  const funilPesado = evaluateMetadataOnly({
    titulo: 'Oferta exclusiva',
    descricao: 'Garanta sua vaga com últimas vagas no meu curso em https://pay.hotmart.com/abc e https://pay.kiwify.com.br/xyz'
  })
  assert.equal(funilPesado.estado, 'REPROVADO')

  // Criador que ensina bem e deixa link do próprio curso ou equipamentos na descrição é aceito como referência
  const criadorComLinks = evaluateMetadataOnly({
    titulo: 'Tutorial completo de DaVinci Resolve',
    descricao: 'Meu microfone: https://amzn.to/abc | Meu curso opcional: https://meusite.com/curso'
  })
  assert.equal(criadorComLinks.estado, 'TRIAGEM_AUTOMATICA_CONCLUIDA')

  const limpo = evaluateMetadataOnly({
    titulo: 'Intro to LLMs',
    descricao: 'Documentação oficial: https://ai.google.dev/gemini-api'
  })
  assert.equal(limpo.estado, 'TRIAGEM_AUTOMATICA_CONCLUIDA')
})

test('Fila automática (--process-pending): reprova hype, aprova referências úteis, preserva revisão humana e aciona circuit-breaker 429', async () => {
  const db = {
    meta: { atualizado_em: '2026-11-29' },
    videos: {
      humano_protegido: {
        videoId: 'humano_protegido',
        titulo: 'Decisão humana',
        canal: 'Canal X',
        estado: 'EM_REVISAO',
        origem_decisao: 'revisao_editorial',
        palavras_transcricao: 0,
        verificacao_atualidade: null
      },
      hype_meta: {
        videoId: 'hype_meta',
        titulo: 'Ganhe dinheiro dormindo com IA',
        canal: 'Guru',
        estado: 'EM_REVISAO',
        origem_decisao: 'triagem_automatica',
        palavras_transcricao: 0,
        verificacao_atualidade: null
      },
      antigo_nao_oficial: {
        videoId: 'antigo_nao_oficial',
        titulo: 'Tutorial antigo 2022',
        canal: 'Canal Comum',
        tipo_conteudo: 'tutorial_operacional',
        data_publicacao: '2022-05-01',
        estado: 'EM_REVISAO',
        origem_decisao: 'triagem_automatica',
        palavras_transcricao: 0,
        verificacao_atualidade: null
      },
      sem_legenda: {
        videoId: 'sem_legenda',
        titulo: 'Tutorial prático 2026 sem legenda',
        canal: 'Canal Comum',
        tipo_conteudo: 'tutorial_operacional',
        data_publicacao: '2026-08-01',
        estado: 'EM_REVISAO',
        origem_decisao: 'triagem_automatica',
        palavras_transcricao: 0,
        verificacao_atualidade: null
      },
      recente_ok: {
        videoId: 'recente_ok',
        titulo: 'Tutorial 2026 limpo',
        canal: 'n8n',
        tipo_conteudo: 'tutorial_operacional',
        data_publicacao: '2026-10-01',
        estado: 'EM_REVISAO',
        origem_decisao: 'triagem_automatica',
        palavras_transcricao: 0,
        verificacao_atualidade: null
      },
      rate_a: {
        videoId: 'rate_a',
        titulo: 'Rate limit 1',
        canal: 'Canal Comum',
        tipo_conteudo: 'tutorial_operacional',
        data_publicacao: '2026-09-10',
        estado: 'EM_REVISAO',
        origem_decisao: 'triagem_automatica',
        palavras_transcricao: 0,
        verificacao_atualidade: null
      },
      rate_b: {
        videoId: 'rate_b',
        titulo: 'Rate limit 2',
        canal: 'Canal Comum',
        tipo_conteudo: 'tutorial_operacional',
        data_publicacao: '2026-09-05',
        estado: 'EM_REVISAO',
        origem_decisao: 'triagem_automatica',
        palavras_transcricao: 0,
        verificacao_atualidade: null
      },
      rate_c: {
        videoId: 'rate_c',
        titulo: 'Não deve ser chamado após circuit-breaker',
        canal: 'Canal Comum',
        tipo_conteudo: 'tutorial_operacional',
        data_publicacao: '2026-09-01',
        estado: 'EM_REVISAO',
        origem_decisao: 'triagem_automatica',
        palavras_transcricao: 0,
        verificacao_atualidade: null
      }
    }
  }

  const metaMap = {
    hype_meta: {
      videoId: 'hype_meta',
      titulo: 'Ganhe dinheiro dormindo com IA',
      canal: 'Guru',
      data_publicacao: '2026-10-01',
      descricao: 'Renda passiva automática em 30 minutos por dia!',
      has_captions: true
    },
    antigo_nao_oficial: {
      videoId: 'antigo_nao_oficial',
      titulo: 'Tutorial antigo 2022',
      canal: 'Canal Comum',
      data_publicacao: '2022-05-01',
      descricao: 'Descrição limpa',
      has_captions: true
    },
    sem_legenda: {
      videoId: 'sem_legenda',
      titulo: 'Tutorial prático 2026 sem legenda',
      canal: 'Canal Comum',
      data_publicacao: '2026-08-01',
      descricao: 'Descrição limpa',
      has_captions: false
    },
    recente_ok: {
      videoId: 'recente_ok',
      titulo: 'Tutorial 2026 limpo',
      canal: 'n8n',
      data_publicacao: '2026-10-01',
      descricao: 'Docs oficiais https://docs.n8n.io/',
      has_captions: true
    },
    rate_a: {
      videoId: 'rate_a',
      titulo: 'Rate limit 1',
      canal: 'Canal Comum',
      data_publicacao: '2026-09-10',
      descricao: 'Limpo',
      has_captions: true
    },
    rate_b: {
      videoId: 'rate_b',
      titulo: 'Rate limit 2',
      canal: 'Canal Comum',
      data_publicacao: '2026-09-05',
      descricao: 'Limpo',
      has_captions: true
    },
    rate_c: {
      videoId: 'rate_c',
      titulo: 'Rate limit 3',
      canal: 'Canal Comum',
      data_publicacao: '2026-09-01',
      descricao: 'Limpo',
      has_captions: true
    }
  }

  const fullCalls = []
  const stats = await runPendingQueue(db, {
    today: '2026-11-30',
    limit: 10,
    delayMs: 0,
    fetchMetaFn: (id) => metaMap[id],
    fetchFullFn: async (id) => {
      fullCalls.push(id)
      if (id === 'recente_ok') {
        return {
          ...metaMap[id],
          idioma_transcricao: 'en',
          tipo_legenda: 'manual',
          transcricao_status: 'obtida',
          erro_extracao: null,
          rate_limited_429: false,
          transcript: Array(80).fill('workflow').join(' ')
        }
      }
      return {
        ...metaMap[id],
        idioma_transcricao: 'en',
        tipo_legenda: 'auto',
        transcricao_status: 'falha_extracao',
        erro_extracao: 'HTTP 429 ao baixar legenda json3 (en)',
        rate_limited_429: true,
        transcript: ''
      }
    }
  })

  assert.equal(db.videos.humano_protegido.estado, 'EM_REVISAO')
  assert.equal(db.videos.humano_protegido.origem_decisao, 'revisao_editorial')
  assert.equal(db.videos.hype_meta.estado, 'REPROVADO')
  assert.equal(db.videos.antigo_nao_oficial.fora_fila_antigo, true)
  assert.equal(db.videos.sem_legenda.estado, 'TRIAGEM_AUTOMATICA_CONCLUIDA')
  assert.equal(db.videos.sem_legenda.transcricao_status, 'legenda_indisponivel')
  assert.equal(db.videos.recente_ok.estado, 'TRIAGEM_AUTOMATICA_CONCLUIDA')
  assert.equal(db.videos.recente_ok.palavras_transcricao, 80)
  assert.equal(db.videos.recente_ok.verificacao_atualidade, null, 'Fila automática nunca cria data de verificação')
  assert.equal(stats.circuitBreaker429, true)
  assert.deepEqual(fullCalls, ['recente_ok', 'rate_a', 'rate_b'])
  assert.equal(stats.reprovadosPorMeta, 1)
  assert.equal(stats.arquivadosAntigos, 1)
  assert.equal(stats.semLegendaConfirmada, 1)
})

test('Cobertura por objetivo Google: todos os 13 objetivos atingem a meta de >= 3 referências aprovadas', () => {
  const db = JSON.parse(readFileSync(resolve('sources/videos-auditados.json'), 'utf8'))
  const cfg = JSON.parse(readFileSync(resolve('sources/youtube-buscas.json'), 'utf8'))
  const all = Object.values(db.videos)

  const unmapped = all.filter((v) => !resolverTopicoVideo(v, cfg.buscas))
  assert.equal(unmapped.length, 0, 'Todos os vídeos do banco devem mapear para um tema')

  const cobertura = calcularCoberturaPorTema(db, cfg, db.meta.atualizado_em)
  assert.equal(cobertura.length, cfg.buscas.length)

  for (const row of cobertura) {
    const prontos = row.auditados + row.triagem
    assert.ok(
      prontos >= row.meta && row.faltamParaMeta === 0,
      `Tema "${row.topico}" tem apenas ${prontos} referência(s) aprovada(s) para meta ${row.meta}`
    )
  }

  // Todo objetivo configurado deve ter ao menos 1 query em português para preenchimento automático de lacunas PT-BR
  for (const g of cfg.buscas) {
    const ptQueries = (g.queries || []).filter(isPortugueseQuery)
    assert.ok(
      ptQueries.length >= 1,
      `Objetivo "${g.topico}" precisa de ao menos 1 query em português em sources/youtube-buscas.json`
    )
  }
})

test('Descoberta com focusGaps seleciona lacunas de Português (meta >= 2 PT) sem inflar com mais vídeos EN', () => {
  const cfg = {
    meta: { meta_minima_por_tema: 3, meta_minima_pt_por_tema: 2 },
    buscas: [
      {
        secao: 's1',
        topico: 'completo',
        tema: 'Completo',
        queries: ['Google Tool EN tutorial', 'como usar Google Tool portugues 2026']
      },
      {
        secao: 's2',
        topico: 'so_en',
        tema: 'Só Inglês',
        queries: ['Google Lyria EN tutorial', 'como criar musica Google Lyria portugues 2026']
      },
      {
        secao: 's3',
        topico: 'abaixo_meta_total',
        tema: 'Abaixo da meta total',
        queries: ['Google Vids EN tutorial', 'como usar Google Vids portugues 2026']
      }
    ]
  }
  const db = {
    videos: {
      c1: { videoId: 'c1', topico: 'completo', secao: 's1', estado: 'TRIAGEM_AUTOMATICA_CONCLUIDA', idioma_video: 'pt', data_publicacao: '2026-10-01' },
      c2: { videoId: 'c2', topico: 'completo', secao: 's1', estado: 'TRIAGEM_AUTOMATICA_CONCLUIDA', idioma_video: 'pt-BR', data_publicacao: '2026-10-02' },
      c3: { videoId: 'c3', topico: 'completo', secao: 's1', estado: 'TRIAGEM_AUTOMATICA_CONCLUIDA', idioma_video: 'en', data_publicacao: '2026-10-03' },
      e1: { videoId: 'e1', topico: 'so_en', secao: 's2', estado: 'TRIAGEM_AUTOMATICA_CONCLUIDA', idioma_video: 'en', data_publicacao: '2026-10-01' },
      e2: { videoId: 'e2', topico: 'so_en', secao: 's2', estado: 'TRIAGEM_AUTOMATICA_CONCLUIDA', idioma_video: 'en', data_publicacao: '2026-10-02' },
      e3: { videoId: 'e3', topico: 'so_en', secao: 's2', estado: 'TRIAGEM_AUTOMATICA_CONCLUIDA', idioma_video: 'en', data_publicacao: '2026-10-03' },
      a1: { videoId: 'a1', topico: 'abaixo_meta_total', secao: 's3', estado: 'TRIAGEM_AUTOMATICA_CONCLUIDA', idioma_video: 'en', data_publicacao: '2026-10-01' }
    }
  }

  const cov = calcularCoberturaPorTema(db, cfg, '2026-12-11')
  const byId = Object.fromEntries(cov.map((c) => [c.topico, c]))
  assert.equal(byId.completo.prontosPt, 2)
  assert.equal(byId.completo.faltamParaMetaPt, 0)
  assert.equal(byId.so_en.prontosPt, 0)
  assert.equal(byId.so_en.faltamParaMeta, 0)
  assert.equal(byId.so_en.faltamParaMetaPt, 2)

  const alvos = selecionarAlvosDescoberta(cfg.buscas, cov, { focusGaps: true, maxPerTopic: 5 })
  assert.deepEqual(
    alvos.map((a) => ({ topico: a.grupo.topico, somentePt: a.somentePt, queries: a.queries.length })),
    [
      { topico: 'so_en', somentePt: true, queries: 1 },
      { topico: 'abaixo_meta_total', somentePt: false, queries: 2 }
    ]
  )
})

test('YouTube Data API v3: parse de duração ISO-8601, detecção anti-bot e circuit-breaker na fila', async () => {
  assert.equal(parseIso8601DurationToSeconds('PT1H2M5S'), 3725)
  assert.equal(parseIso8601DurationToSeconds('PT15M'), 900)
  assert.equal(parseIso8601DurationToSeconds('PT45S'), 45)
  assert.equal(parseIso8601DurationToSeconds('invalid'), 0)

  assert.equal(isBotBlockedError("ERROR: [youtube] abc: Sign in to confirm you're not a bot. Use --cookies"), true)
  assert.equal(isBotBlockedError('HTTP Error 403: Forbidden'), true)
  assert.equal(isBotBlockedError('Video unavailable'), false)

  const db = {
    meta: { atualizado_em: '2026-12-16' },
    videos: {
      b1: { videoId: 'b1', titulo: 'Video 1', canal: 'Canal', tipo_conteudo: 'tutorial_operacional', data_publicacao: '2026-11-01', estado: 'TRIAGEM_AUTOMATICA_CONCLUIDA', origem_decisao: 'triagem_automatica', palavras_transcricao: 0 },
      b2: { videoId: 'b2', titulo: 'Video 2', canal: 'Canal', tipo_conteudo: 'tutorial_operacional', data_publicacao: '2026-11-02', estado: 'TRIAGEM_AUTOMATICA_CONCLUIDA', origem_decisao: 'triagem_automatica', palavras_transcricao: 0 },
      b3: { videoId: 'b3', titulo: 'Video 3', canal: 'Canal', tipo_conteudo: 'tutorial_operacional', data_publicacao: '2026-11-03', estado: 'TRIAGEM_AUTOMATICA_CONCLUIDA', origem_decisao: 'triagem_automatica', palavras_transcricao: 0 }
    }
  }
  const called = []
  const stats = await runPendingQueue(db, {
    today: '2026-12-16',
    limit: 10,
    delayMs: 0,
    fetchFullFn: async (id) => {
      called.push(id)
      throw new Error("ERROR: [youtube] Sign in to confirm you're not a bot")
    }
  })

  assert.equal(stats.circuitBreakerBot, true)
  assert.equal(stats.bloqueiosBot, 2)
  assert.equal(called.length, 2, 'Deve interromper após 2 bloqueios anti-bot sem tentar o 3º vídeo')

  assert.equal(
    videoCorrespondeAoGrupo(
      { titulo: 'Google Antigravity: guia completo em português', descricao: 'IDE com agentes Google' },
      { keywords: ['google vids', 'vids workspace'] }
    ),
    false,
    'Vídeo de Google Antigravity não deve entrar em google-vids-workspace'
  )
  assert.equal(
    videoCorrespondeAoGrupo(
      { titulo: 'Como usar Google Vids no Workspace', descricao: 'Tutorial completo' },
      { keywords: ['google vids', 'vids workspace'] }
    ),
    true
  )
})
