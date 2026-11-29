# Protocolo Oficial de Curadoria e Auditoria de Vídeos

Neste projeto, **nenhum vídeo é aprovado apenas pelo título, capa ou fama do canal**. Toda referência de vídeo recomendada na base de conhecimento precisa passar pela **auditoria do conteúdo completo** (transcrição integral + descrição + links externos).

---

## Os 5 Critérios Obrigatórios

Um vídeo só recebe o selo **✅ Conteúdo Auditado** se atender a todos os pontos abaixo:

1. **Entrega completa sem paywall escondido:** o vídeo realmente ensina do início ao fim o que prometeu, sem reter o passo principal dentro de um curso pago ou comunidade fechada.
2. **Zero promessa predatória:** não faz promessas irreais de renda fácil (*"ganhe em dólar dormindo"*, *"30 minutos por dia"*, *"fique rico com canal dark"*).
3. **Zero funil agressivo de curso ou afiliado disfarçado:** não usa o vídeo principalmente como isca para checkout de infoproduto (`hotmart`, `kiwify`, `eduzz`, etc.) nem empurra ferramentas caras por comissão omitindo alternativas gratuitas.
4. **Honestidade técnica:** informa limitações reais, custos envolvidos e requisitos de hardware/créditos quando aplicável.
5. **Replicável e atual:** o passo a passo pode ser reproduzido hoje por quem assiste.

---

## Como funciona a auditoria automatizada (2 estágios)

### Estágio 1 — Triagem Determinística (Descrição + Links + Transcrição Integral)
O script [`scripts/audit-youtube.mjs`](scripts/audit-youtube.mjs) extrai automaticamente:
- Metadados, descrição completa e **todos os links externos** (detectando domínios de checkout/infoproduto e redirecionadores suspeitos).
- A **transcrição completa** das legendas do vídeo (priorizando `pt-BR` / `pt`, com fallback para `en`).
- Contagem e **trechos literais** de gatilhos de venda de curso, urgência artificial e promessas irreais de ganho financeiro.

### Estágio 2 — Auditoria Semântica com IA (Opcional com `--ai`)
Com uma chave de API (`GEMINI_API_KEY`, `OPENAI_API_KEY`) ou modelo local (`OLLAMA_URL`), o auditor envia a **transcrição completa + descrição** para avaliação contra os 5 critérios acima, gerando:
- Resumo objetivo do que o vídeo **realmente ensina**;
- Lista de ressalvas (se houver);
- Veredito estruturado: `APROVADO`, `REVISAO_HUMANA` ou `REPROVADO`.

---

## Como usar localmente

```bash
# Auditar 1 vídeo pela URL (Estágio 1 — sem precisar de API key)
npm run audit:video -- "https://www.youtube.com/watch?v=ID_DO_VIDEO"

# Auditar com análise semântica por IA (Estágio 1 + 2)
GEMINI_API_KEY=... npm run audit:video -- "https://www.youtube.com/watch?v=ID_DO_VIDEO" --ai

# Auditar toda a fila de vídeos candidatos em lote
npm run audit:video -- --file=sources/videos-fila.json
```
