# Critérios de Curadoria de Vídeos de Referência — Comunidade IA Google

Os vídeos listados neste portal funcionam como **referências práticas para consulta** dedicadas ao ecossistema de IA do Google (**Gemini, Google Flow, Veo, Whisk, Nano Banana, NotebookLM, Lyria, Google Vids, YouTube IA, Google AI Studio, Gemma e Google Labs**). O foco da curadoria é simples e objetivo: **o vídeo precisa ensinar algo útil de verdade**, sem promessas predatórias de dinheiro fácil e sem enganação.

Mantemos o processo leve para que cada objetivo Google tenha **pelo menos 3 referências úteis** disponíveis para o leitor, sempre com **transparência sobre data de publicação** e sobre se houve ou não conferência detalhada.

---

## O que entra e o que é barrado

### Entra como referência (`📚 Referência aprovada` ou `✅ Conteúdo auditado`)
- Vídeos práticos (canais oficiais, educadores ou criadores independentes em PT-BR e EN) que explicam claramente uma ferramenta, conceito ou processo de criação.
- Ter links de afiliado, equipamentos ou link do próprio curso/newsletter na descrição **não desqualifica** um criador que realmente ensina o assunto no vídeo.
- Aulas de **fundamentos duradouros** (LLMs, roteiro, storytelling, áudio, composição) valem independentemente do ano de publicação.
- **Tutoriais de ferramentas** priorizam vídeos publicados nos **últimos 12 meses** (janela móvel); quando um tutorial mais antigo continua útil (especialmente de canal oficial), ele pode aparecer com aviso simples de que a interface pode ter mudado.

### É barrado (`❌ Reprovado`)
- **Promessas predatórias / hype de dinheiro fácil** (*"ganhe em dólar dormindo"*, *"fique rico com canal dark"*, *"R$ 10k/mês no piloto automático"*, *"30 minutos por dia"*).
- **Isca pura de venda sem entrega real** (vídeo focado em empurrar checkout com urgência artificial sem ensinar o que prometeu).
- **Propaganda enganosa** (ex.: promete método "100% grátis" e ensina apenas ferramenta paga).

---

## Estados no banco (`sources/videos-auditados.json`)

| Estado público | Código no banco | Significado prático |
| :--- | :--- | :--- |
| **✅ Auditoria detalhada** | `CONTEUDO_AUDITADO` | Referência com revisão editorial detalhada registrada (ex.: fundamentos conferidos ou política checada na documentação oficial). |
| **📚 Referência aprovada** | `TRIAGEM_AUTOMATICA_CONCLUIDA` | Referência pronta para consulta no catálogo e nos guias: passou pela triagem prática (ensina o assunto, sem promessa predatória nem isca enganosa). |
| **⚠️ Em revisão** | `EM_REVISAO` | Vídeo antigo fora da janela de 12 meses, indisponível ou com ressalva técnica aberta. |
| **❌ Reprovado** | `REPROVADO` | Descartado por promessa predatória, propaganda enganosa ou isca pura de venda sem entrega real. |

---

## Transparência de datas (sem verificação falsa)

- Todo cartão exibe a **data real de publicação** no YouTube (`Publicado em DD/MM/AAAA`).
- **Coleta não é conferência:** a data de execução de script (`auditado_em`) ou de build do site nunca aparece como data de conferência prática.
- Quando não há conferência manual registrada, o cartão mostra honestamente **`Referência para consulta`** (e avisa caso seja um tutorial de interface publicado há mais de 12 meses).
- Decisões editoriais registradas manualmente (`origem_decisao: "revisao_editorial"`) e o `historico_decisoes` são sempre preservados pelo pipeline.

---

## Comandos do pipeline

```bash
# Triar 1 vídeo pela URL
npm run audit:video -- "https://www.youtube.com/watch?v=ID_DO_VIDEO"

# Processar fila de vídeos em revisão / enriquecer com legendas (com proteção contra HTTP 429)
node scripts/pipeline-youtube.mjs --process-pending --limit=12 --delay=5000

# Buscar novos vídeos focando temas com menos de 3 referências
node scripts/pipeline-youtube.mjs --focus-gaps --per-query=3

# Regenerar docs/09-biblioteca/videos-google.md a partir do banco
node scripts/pipeline-youtube.mjs --regen

# Executar os testes automatizados da curadoria
npm run test:curadoria
```
