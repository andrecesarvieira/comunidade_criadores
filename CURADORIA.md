# Protocolo Oficial de Curadoria e Auditoria de Vídeos

Neste projeto, **nenhum vídeo recebe selo de auditoria apenas pelo título, capa, contagem de palavras ou resumo de IA**. Toda referência passa por etapas transparentes com **4 estados públicos distintos** — separados da **verificação de atualidade por tipo de conteúdo** — alimentados pela fonte única de verdade `sources/videos-auditados.json`.

Antes de abrir qualquer vídeo recomendado, o leitor deve conseguir responder imediatamente a três perguntas:
1. **Quando foi publicado?**
2. **O que ainda está válido?**
3. **Alguém conferiu se consigo seguir esses passos hoje?**

---

## Os 5 Critérios Obrigatórios (Selo Editorial)

Um vídeo só recebe o selo **✅ Conteúdo auditado** quando há **evidência registrada** que sustenta **todos** os 5 critérios abaixo:

1. **Entrega completa sem paywall escondido:** o vídeo realmente ensina do início ao fim o que prometeu, sem reter o passo principal dentro de um curso pago ou comunidade fechada.
2. **Zero promessa predatória:** não faz promessas irreais de renda fácil (*"ganhe em dólar dormindo"*, *"R$ 10k/mês"*, *"30 minutos por dia"*, *"fique rico com canal dark"*).
3. **Zero funil agressivo de curso ou afiliado disfarçado:** não usa o vídeo principalmente como isca para checkout de infoproduto (`hotmart`, `kiwify`, `eduzz`, cursos pagos) nem empurra ferramentas caras por comissão omitindo alternativas gratuitas.
4. **Honestidade técnica:** informa limitações reais, custos envolvidos e requisitos de hardware/créditos quando aplicável.
5. **Replicável e atual:** o conteúdo ou passo a passo foi verificado conforme o tipo do vídeo (reprodução prática em tutoriais operacionais, conferência conceitual em fundamentos ou confronto com documentação oficial em políticas e preços).

---

## Os 4 Estados Públicos de Curadoria

| Estado público | Código no banco | Quando é atribuído |
| :--- | :--- | :--- |
| **✅ Conteúdo auditado** | `CONTEUDO_AUDITADO` | **Somente** por decisão editorial registrada com evidência cobrindo todos os 5 critérios acima. Nunca atribuído automaticamente por regex, IA ou data de publicação. |
| **🔎 Triagem automática concluída** | `TRIAGEM_AUTOMATICA_CONCLUIDA` | O vídeo passou pelos filtros automatizados sem violação bloqueante, mas ainda falta evidência completa (por exemplo, reprodução prática no Critério 5) para alcançar o selo de auditoria. |
| **⚠️ Em revisão** | `EM_REVISAO` | Faltam informações (transcrição ausente, parcial ou falha de extração) ou existe ressalva (como links de afiliado/curso na descrição) pendente de decisão editorial. |
| **❌ Reprovado** | `REPROVADO` | Há motivo documentado conforme os 5 critérios do protocolo. |

> **Separação entre selo editorial e atualidade:** a regra de atualidade e a janela móvel de 12 meses orientam a descoberta e definem se um vídeo pode entrar na **trilha principal de recomendações**, mas **nunca aprovam, reprovam ou substituem uma decisão humana** por conta própria.

---

## Regra de Atualidade por Tipo de Conteúdo

A prioridade editorial do site são os **serviços de IA na nuvem** (interfaces web, aplicativos, APIs, preços e planos gratuitos, que mudam com frequência), preservando boas aulas de fundamentos de qualquer ano.

### 1. Tutoriais operacionais (`tutorial_operacional`)
Vídeos que ensinam a usar um serviço, localizar menus, configurar uma API, instalar software ou executar uma tarefa em uma interface.

- **Janela móvel de 12 meses na busca e seleção:** priorizamos candidatos publicados nos últimos **12 meses** a partir da data de referência (janela móvel real — em janeiro, vídeos de dezembro do ano anterior continuam recentes; datas futuras são tratadas como inválidas).
- **Reprodução prática obrigatória na trilha principal:** nenhum tutorial operacional — nem mesmo recém-publicado — entra na recomendação principal sem **reprodução prática registrada** (`reproducao_pratica: true`) da tarefa prometida, além dos critérios editoriais C1–C4.
- **Exceção documentada para tutoriais > 12 meses:** um tutorial mais antigo pode ser recomendado apenas quando os passos ainda funcionam, a reprodução prática e a verificação estiverem registradas com data e houver **justificativa concreta** (`justificativa_fora_janela`) explicando por que preferi-lo.
- **Validade parcial ou caminho quebrado:** se apenas parte do tutorial continua válida, registramos exatamente o que aproveitar e o que mudou. Se o caminho principal deixou de funcionar (`resultado: "desatualizado"`), retiramos o vídeo das recomendações principais, preservamos o histórico e indicamos a fonte oficial atual.
- **Sem preenchimento artificial:** se nenhum vídeo atender aos critérios, indicamos a documentação oficial vigente ou deixamos a recomendação em aberto.

### 2. Fundamentos e técnicas duradouras (`fundamentos_duradouros`)
Aulas sobre conceitos de IA, arquitetura de modelos, roteiro, narrativa, áudio, iluminação e técnicas criativas cujo princípio continua aplicável.

- **Idade não exclui nem rebaixa:** avaliamos clareza, precisão e utilidade; uma boa aula de 2024 ou anterior continua elegível para a trilha principal.
- **Contexto histórico registrado:** registramos quais conceitos foram conferidos e, quando necessário, quais exemplos, modelos ou equipamentos pertencem à época da gravação.
- **Vídeos mistos:** quando a parte conceitual continua válida mas a demonstração de interface envelheceu, diferenciamos as partes e exibimos a ressalva **antes** do link.

### 3. Políticas, monetização, preços e limites de serviços (`politica_preco_plano`)
- **Documentação oficial como referência principal:** decisões que afetam gastos, planos gratuitos, elegibilidade ou publicação devem apontar primeiro para a página oficial vigente; o vídeo entra como apoio complementar.
- **Registro de conferência:** registramos URL oficial consultada, data da consulta e ponto conferido. Se o vídeo divergir da norma atual, descrevemos a diferença em linguagem simples.
- **Revisão prioritária por mudança:** mudanças conhecidas em políticas, preços, planos ou recursos disparam prioridade de nova revisão (`revisao_prioritaria: true`), mesmo que o vídeo tenha poucas semanas.

---

## Regras de Data e Honestidade no Banco (`sources/videos-auditados.json`)

- **Nunca confundir coleta com verificação:** a data de extração da transcrição, migração do banco, execução de script (`auditado_em`) ou build do site **não conta** como data de verificação de atualidade (`verificacao_atualidade.data`).
- **Sem verificação retroativa:** registros antigos ou ainda não conferidos permanecem sem `verificacao_atualidade.data` e exibem explicitamente **"Passos ainda não conferidos"** (ou **"Atualidade ainda não conferida"**). Se `data_publicacao` faltar, exibimos **"Data de publicação não confirmada"**.
- **Preservação de decisões humanas e histórico:** novas buscas podem acrescentar candidatos e enriquecer metadados ausentes, mas nunca sobrescrevem `origem_decisao: "revisao_editorial"`, `verificacao_atualidade` registrada ou `historico_decisoes`.

---

## Como funciona o pipeline automatizado e os testes

Os scripts [`scripts/audit-youtube.mjs`](scripts/audit-youtube.mjs) e [`scripts/pipeline-youtube.mjs`](scripts/pipeline-youtube.mjs) compartilham o motor [`scripts/lib/curadoria-youtube.mjs`](scripts/lib/curadoria-youtube.mjs) — a mesma lógica que alimenta o catálogo [`docs/07-ferramentas/videos-auditados.md`](docs/07-ferramentas/videos-auditados.md) e o componente `<RecomendacaoVideo />` nos guias.

```bash
# Triar 1 vídeo pela URL (Estágio 1 — sem API key)
npm run audit:video -- "https://www.youtube.com/watch?v=ID_DO_VIDEO"

# Regenerar docs/07-ferramentas/videos-auditados.md preservando decisões humanas e histórico
node scripts/pipeline-youtube.mjs --regen

# Executar a suíte de testes da regra de atualidade, janela móvel e idempotência
node --test scripts/test-curadoria-atualidade.mjs
```
