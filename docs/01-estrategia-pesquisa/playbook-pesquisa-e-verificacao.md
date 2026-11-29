---
title: Playbook — Pesquisa Profunda, Mineração de Comentários e Verificação de Fatos
description: Método técnico para extrair dores reais de comentários do YouTube com yt-dlp, checar fatos antes de publicar e calcular a viabilidade real de um canal.
nivel: iniciante
ultima_revisao: 2026-11-29
tags: [playbook, pesquisa, fact-checking, comentarios, yt-dlp, estrategia]
---

# Playbook: Pesquisa Profunda, Mineração de Comentários e Verificação de Fatos

- **O que você vai construir:** um processo replicável para descobrir pautas com demanda comprovada (sem "achismo") e eliminar erros factuais/alucinações antes de gravar.
- **Tempo de execução:** 20 minutos por pauta.
- **Custo:** R$ 0.

---

## Artefato pronto para baixar (Tabela de Cenários Ilustrativos)

- 📥 <a href="/comunidade_criadores/blueprints/templates/calculadora-viabilidade-canal.csv" download><strong>Baixar Tabela de Cenários <code>calculadora-viabilidade-canal.csv</code></strong></a> — arquivo CSV com **6 cenários ilustrativos de valores fixos** (YouTube Longo, Shorts e Serviço B2B) mostrando visualizações, premissa de RPM, receita estimada, despesa com ferramentas IA, horas trabalhadas, **saldo após pagar as ferramentas** e **saldo por hora dedicada**.
- 🧮 **Quer simular alterando seus próprios números em tempo real?** Use a [**Calculadora Interativa de Viabilidade**](/11-canais-dark/custos-reais-canal-dark-e-avatar) diretamente no navegador (ou, se abrir o CSV no Excel/LibreOffice/Google Sheets, substitua a coluna `E` por `=(C2/1000)*D2`, a coluna `H` por `=E2-F2` e a coluna `I` por `=H2/G2`).

### Exemplo de entrada e saída esperada na tabela
- **Entrada (linha `Canal_Medio_BR`):** `100.000 views/mês`, premissa `RPM = R$ 12`, `Custo_Ferramentas_IA_BRL = R$ 120`, `Horas_Trabalhadas_Mes = 40h`.
- **Saída esperada:** `Receita_Bruta_Estimada_BRL = R$ 1.200`, `Saldo_Apos_Ferramentas_BRL = R$ 1.080` *(não desconta impostos, equipamento nem energia)* e `Saldo_Por_Hora_Dedicada_BRL = R$ 27,00/h`.

---

## 1. Mineração de comentários reais do YouTube em 1 comando

Em vez de adivinhar o que o público quer saber, extraia os 100 comentários mais relevantes de 2 ou 3 vídeos populares do seu nicho usando `yt-dlp`:

```bash
yt-dlp --skip-download --write-comments \
  --extractor-args "youtube:max_comments=100,all,100;comment_sort=top" \
  -o "pesquisa_%(id)s" \
  "https://www.youtube.com/watch?v=ID_DO_VIDEO"
```

Depois extraia apenas o texto dos comentários (em Linux/Mac/Git Bash com `jq` ou Node.js):

```bash
node -e "
const fs = require('fs');
const data = JSON.parse(fs.readFileSync('pesquisa_ID_DO_VIDEO.info.json','utf8'));
console.log((data.comments||[]).map(c => '- ' + c.text.replace(/\s+/g,' ')).join('\n'));
" > comentarios.txt
```

Cole o conteúdo de `comentarios.txt` no seu LLM com o prompt de mineração de dores de [Nicho, Persona e Pautas](./nicho-persona-e-pautas) — em 30 segundos você tem um mapa das dúvidas reais que o vídeo original **não respondeu**.

---

## 2. Protocolo Anti-Alucinação em 3 Passos (Obrigatório)

Nunca publique estatísticas, datas, leis ou preços gerados de memória por um LLM:

1. **Separe fatos de redação:** peça primeiro para a IA listar todas as afirmações factuais do seu rascunho:
   > *"Liste em bullets TODAS as afirmações numéricas, datas, nomes de ferramentas, preços e regras de plataformas presentes no texto abaixo para que eu possa verificar uma a uma."*
2. **Valide na fonte primária:** confira preços no site oficial da ferramenta, regras na central de ajuda oficial (YouTube Help, Meta, KDP) e estudos no artigo original — nunca em blogs que copiam outros blogs.
3. **Marque data de revisão:** sempre anote o mês/ano em que você verificou um preço ou recurso (em IA, dados sem data perdem credibilidade rapidamente).

---

## Troubleshooting (Erros Reais e Soluções)

| Problema | Causa | Como resolver |
| :--- | :--- | :--- |
| **O LLM inventa links que dão erro 404** | Modelos sem busca web ativa preveem URLs plausíveis | Use busca com citações (Perplexity / Gemini Search) e **clique** no link antes de citá-lo. |
| **Comentários vieram só com elogios ("ótimo vídeo!")** | Vídeo escolhido era superficial ou entretenimento | Minere vídeos de **tutoriais longos, reviews críticos ou comparativos** — é onde surgem dúvidas técnicas reais. |
