---
title: Playbook — Automação n8n de Repurposing (1 → 5) com Blueprint Importável
description: "Como subir o n8n localmente de graça, importar o workflow JSON que gera 5 formatos estruturados com status de revisão pendente e conectar sua etapa real de aprovação humana."
nivel: intermediario
ultima_revisao: 2026-11-29
tags: [playbook, n8n, json, blueprint, automacao, repurposing]
---

# Playbook: Transformar 1 vídeo em 5 formatos no n8n (com Blueprint Pronto)

- **Onde cada etapa roda (`Usa os dois` — fluxo misto):** o **n8n** roda instalado no seu computador (ou servidor próprio) para orquestrar os passos, mas a geração dos textos acontece **na nuvem**, enviando sua transcrição para a **Gemini API** (Google). Isso importa porque exige uma chave de API, segue os limites e regras de privacidade do provedor e não funciona sem internet. *(Quer rodar 100% offline sem enviar texto para fora? Troque o nó de IA pelo Ollama local seguindo [Como conectar o Ollama no n8n](/00-fundamentos/playbook-ollama-ia-local#_4-como-conectar-o-ollama-no-n8n-custo-zero-de-api).)*
- **O que este blueprint realmente executa após a configuração:** recebe a transcrição do seu vídeo/artigo + seu **Tom de Voz**, chama a Gemini API pedindo **5 formatos em JSON** (`linkedin`, `thread`, `carrossel`, `shorts`, `newsletter`), estrutura a saída com `status_revisao: "AGUARDANDO_APROVACAO_HUMANA"` e **termina em um nó marcador (`noOp`)** — sem publicar nada automaticamente.
- **O que você precisa conectar para solicitar e registrar aprovação humana:** substitua o nó marcador final (`noOp`) por uma integração de revisão/decisão (descrita no Passo 4 abaixo).
- **Custo:** R$ 0 rodando o n8n localmente + camada gratuita da API do Google AI Studio *(não envie dados sigilosos no plano gratuito)* ou centavos sob demanda na API paga.

::: info Status de verificação deste blueprint
A estrutura JSON do fluxo foi conferida por inspeção estática e o script JavaScript do nó `Estruturar Saída JSON` foi validado em teste unitário local (Node.js) com resposta simulada da Gemini API. **Não** foi executado ponta a ponta em uma instância ativa do n8n conectada a uma chave real da Gemini API — confira o nome do modelo ativo em `ai.google.dev` antes de rodar.
:::

---

## Artefato pronto para importar no n8n

- 📥 <a href="/comunidade_criadores/blueprints/n8n/repurposing-1-para-5.json" download><strong>Baixar Blueprint <code>repurposing-1-para-5.json</code></strong></a>

---

## Arquitetura do fluxo (o que já vem pronto vs. o que você conecta)

<FluxoEtapas
  titulo="Fluxo misto: o n8n roda no seu computador e a IA roda na nuvem (Gemini API)"
  :colunas="3"
  :etapas="[
    { numero: '1', titulo: 'Gatilho manual', detalhe: 'Já pronto no JSON para iniciar o teste quando quiser.', ambiente: 'local', ambienteLabel: 'n8n local' },
    { numero: '2', titulo: 'Entrada e Tom de Voz', detalhe: 'Você cola a transcrição e suas regras de estilo.', ambiente: 'local', ambienteLabel: 'n8n local' },
    { numero: '3', titulo: 'Chamada à Gemini API', detalhe: 'Envia o texto pela internet para gerar 5 formatos em JSON.', ambiente: 'nuvem', ambienteLabel: 'Nuvem (API)' },
    { numero: '4', titulo: 'Organizar 5 formatos', detalhe: 'Marca status_revisao como AGUARDANDO_APROVACAO_HUMANA.', ambiente: 'local', ambienteLabel: 'n8n local' },
    { numero: '5', titulo: 'Nó marcador (noOp)', detalhe: 'Mostra o resultado e para sem publicar nada sozinho.', ambiente: 'local', ambienteLabel: 'n8n local' },
    { numero: '6', titulo: 'Sua aprovação real', detalhe: 'Você conecta Telegram/Slack (Send & Wait) ou salva rascunho no Notion/Sheets.', ambiente: 'misto', ambienteLabel: 'Você conecta' }
  ]"
/>

---

## Passo a passo exato

### 1. Suba o n8n gratuitamente no seu computador
Com Node.js instalado, rode no terminal:

```bash
npx n8n
```

*(Ou via Docker: `docker run -it --rm --name n8n -p 5678:5678 -v n8n_data:/home/node/.n8n docker.n8n.io/n8nio/n8n`)*

Acesse **`http://localhost:5678`** no navegador.

### 2. Importe o Blueprint
1. Crie um novo workflow no n8n.
2. Clique no menu **`...`** (canto superior direito) → **Import from File**.
3. Selecione o arquivo **`repurposing-1-para-5.json`**.

### 3. Configure sua chave de API, modelo e texto
1. Gere uma chave em [aistudio.google.com/apikey](https://aistudio.google.com/apikey).
2. Abra o nó **`Entrada e Tom de Voz`** e preencha:
   - `titulo_original`: título do seu vídeo ou artigo.
   - `tom_de_voz`: suas regras de escrita (ex.: *"direto, prático, sem clichês de IA"*).
   - `transcricao`: cole a transcrição `.srt` ou texto base.
   - `gemini_api_key`: cole sua chave da API.
   - `modelo_gemini`: padrão `gemini-3.8-flash` (ajuste caso o Google altere o identificador ativo).

### 4. Conecte uma etapa real para solicitar e registrar a decisão humana
Por padrão, o 5º nó (`Marcador de Aprovação`) é apenas um **`No Operation (noOp)`** — ele apenas exibe o JSON pronto na tela e encerra o fluxo. Para realmente **solicitar e registrar aprovação ou recusa**, escolha uma das 2 opções abaixo:

- **Opção A — Solicitar e registrar decisão dentro do próprio n8n (Telegram / Slack / E-mail):**
  1. Apague o nó `noOp` e adicione o nó **Telegram** (ou **Slack** / **Gmail**) no modo **Send and Wait for Response (Approval)** enviando o resumo dos 5 formatos com botões **Aprovar** e **Recusar**.
  2. Conecte um nó **IF** verificando o retorno da aprovação:
     - **Ramo `true` (Aprovado):** adicione um nó **Set** mudando `status_revisao` para `"APROVADO"` e salve no **Notion** ou **Google Sheets** (ou envie para sua fila de agendamento).
     - **Ramo `false` (Recusado):** adicione um nó **Set** mudando `status_revisao` para `"RECUSADO"` com data/motivo e registre no histórico sem publicar nada.
- **Opção B — Fila de rascunhos com aprovação manual fora do n8n (mais simples para iniciantes):**
  - Substitua o nó `noOp` por um nó **Notion (Create Page)** ou **Google Sheets (Append Row)** gravando a coluna `Status = AGUARDANDO_APROVACAO_HUMANA`. Você revisa o texto com calma no Notion/Sheets e muda manualmente o status para `Aprovado` ou `Descartado`.

---

## Entrada de exemplo e saída esperada

### Entrada de exemplo (nó `Entrada e Tom de Voz`)
```json
{
  "titulo_original": "Como gravar áudio limpo no celular sem comprar microfone",
  "tom_de_voz": "Direto, prático, PT-BR acessível para iniciantes, sem clichês.",
  "transcricao": "Para melhorar o áudio no celular sem gastar nada, fique a 30 a 50 cm do aparelho e grave perto de cortinas, cama ou guarda-roupa aberto para reduzir eco."
}
```

### Saída esperada (nó `Estruturar Saída JSON`)
```json
{
  "status_revisao": "AGUARDANDO_APROVACAO_HUMANA",
  "gerado_em": "2026-11-29T15:00:00.000Z",
  "linkedin": "Você não precisa comprar microfone caro para eliminar eco no celular...",
  "thread": [
    "1/5 O eco do quarto estraga mais vídeos do que o microfone do celular.",
    "2/5 Mantenha o aparelho a 30–50 cm do rosto...",
    "3/5 Grave perto de cortinas, cama ou guarda-roupa aberto...",
    "4/5 Ligue o Modo Avião antes de apertar REC...",
    "5/5 Teste 10 segundos com fone de ouvido antes de gravar tudo."
  ],
  "carrossel": [
    { "slide": 1, "titulo": "Áudio limpo no celular (R$ 0)", "texto": "3 ajustes físicos antes de gastar em equipamento." }
  ],
  "shorts": [
    "Gancho (0–3s): Seu áudio tem eco? Antes de comprar microfone, abra o guarda-roupa..."
  ],
  "newsletter": "Texto de ~400 palavras estruturado a partir da transcrição original..."
}
```

---

## Troubleshooting (Erros Reais e Soluções)

| Erro no n8n | Causa | Como resolver |
| :--- | :--- | :--- |
| **`HTTP 404` no nó Gemini API** | Nome do modelo alterado ou descontinuado | Atualize o campo `modelo_gemini` no nó 2 com um modelo ativo listado em `ai.google.dev`. |
| **`HTTP 429 Too Many Requests`** | Limite de requisições por minuto da cota gratuita | Aguarde 60 segundos ou adicione um nó **Wait (15s)** em execuções em lote. |
| **`SyntaxError: Unexpected token` no nó Code** | O modelo devolveu texto fora do JSON | Confirme que `"responseMimeType": "application/json"` está ativo em `generationConfig`. |
| **Textos gerados ainda parecem genéricos** | `tom_de_voz` curto demais | Inclua 1 parágrafo real escrito por você dentro do campo `tom_de_voz` como exemplo (*few-shot*). |

---

## Apoio visual (Curadoria de Vídeos)

- Os dois vídeos de n8n anteriormente listados aqui (`iFDukMTw4Go` e `PfdnYe2690E`) foram **reprovados** na revisão individual de `2026-11-29` (promessa financeira de R$ 10k/mês + funil de infoproduto/cupom no primeiro; pitch falado de link de afiliado no segundo). Acompanhe a curadoria atualizada em [Curadoria de Vídeos do YouTube](/07-ferramentas/videos-auditados).
