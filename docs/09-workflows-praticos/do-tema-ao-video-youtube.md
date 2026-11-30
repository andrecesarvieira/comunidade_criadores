---
title: Do Tema ao Vídeo Publicado no YouTube
description: "Passo a passo em 6 etapas para escolher o assunto, montar capa, roteirizar, gravar, editar, legendar e publicar um vídeo longo no YouTube usando serviços na nuvem e editores gratuitos."
nivel: iniciante
ultima_revisao: 2026-11-30
pageClass: guia-com-etapas
tags: [workflow, youtube, producao, gratuito, nuvem, video-longo]
---

# Do Tema ao Vídeo Publicado no YouTube

Produza um **vídeo longo completo** usando **serviços de IA no navegador** (como ChatGPT, Claude ou Google Gemini, em conta gratuita) e **editores comuns** (no computador ou no celular) — **sem instalar modelos de IA** e sem precisar de placa de vídeo.

<div class="guia-abertura">
  <div class="guia-abertura-grid">
    <div class="guia-abertura-item">
      <strong>O que você vai produzir</strong>
      <span>1 vídeo longo publicado + capa legível, título, descrição com capítulos e legendas revisadas.</span>
    </div>
    <div class="guia-abertura-item">
      <strong>Do que precisa (R$ 0)</strong>
      <span>Navegador com conta grátis em um chat de IA + microfone/câmera do PC ou celular + editor gratuito (DaVinci, Kdenlive ou VN).</span>
    </div>
    <div class="guia-abertura-item">
      <strong>Tempo de trabalho</strong>
      <span>2h30 a 3h nas primeiras vezes (cai para cerca de 2h com prática).</span>
    </div>
  </div>
  <div class="guia-abertura-acao">
    <span><strong>Primeira ação agora:</strong> anote 1 dúvida real do seu público e liste 5 pontos práticos que você vai mostrar na tela.</span>
    <a href="#etapa-1" class="guia-abertura-btn">Começar pela etapa 1 ↓</a>
  </div>
</div>

<FluxoEtapas
  titulo="As 6 etapas do processo (clique em uma etapa para ir direto ao passo)"
  :colunas="3"
  :colapsavel-no-celular="true"
  rotulo-celular="Ver as seis etapas"
  href-primeiro-passo="#etapa-1"
  rotulo-primeiro-passo="Ir para a 1ª etapa"
  :etapas="[
    { numero: '1', titulo: 'Escolher o assunto do vídeo', tempo: '15 min', detalhe: 'Definir uma dúvida real e listar 5 pontos práticos para mostrar.', href: '#etapa-1', ambiente: 'nuvem' },
    { numero: '2', titulo: 'Preparar a capa e o título', tempo: '15 min', detalhe: 'Criar título curto e rascunho da capa antes de gravar.', href: '#etapa-2', ambiente: 'nuvem' },
    { numero: '3', titulo: 'Escrever o roteiro', tempo: '30 min', detalhe: 'Gerar o rascunho em 2 colunas e ajustar na leitura em voz alta.', href: '#etapa-3', ambiente: 'nuvem' },
    { numero: '4', titulo: 'Gravar voz e tela/câmera', tempo: '30 min', detalhe: 'Captar o material e nivelar o som para -14 LUFS.', href: '#etapa-4', ambiente: 'aparelho', ambienteLabel: 'Editor no aparelho' },
    { numero: '5', titulo: 'Editar e revisar', tempo: '45 min', detalhe: 'Cortar silêncios, incluir apoios visuais e finalizar a capa.', href: '#etapa-5', ambiente: 'aparelho', ambienteLabel: 'Editor no aparelho' },
    { numero: '6', titulo: 'Publicar e legendar', tempo: '15 min', detalhe: 'Revisar legendas na nuvem e criar capítulos com horários.', href: '#etapa-6', ambiente: 'nuvem' }
  ]"
/>

---

## Etapa 1 — Escolher o assunto do vídeo (15 min) {#etapa-1}

1. Escolha **uma dúvida concreta** que pessoas da sua área realmente pesquisam ou perguntam nos comentários (veja [Nicho, Persona e Pautas](/01-estrategia-pesquisa/nicho-persona-e-pautas)).
2. Anote em **5 tópicos curtos** o que você vai mostrar na prática (um teste, um exemplo real, uma comparação ou um erro comum). Isso impede que a IA escreva um roteiro genérico.
3. **Conferência rápida:** você consegue resumir em uma frase simples o que quem assistir vai saber fazer ao final do vídeo? Se sim, avance.

## Etapa 2 — Preparar a capa e o título (15 min) {#etapa-2}

Fazer o título e a capa antes do roteiro evita gravar um vídeo inteiro sobre um ângulo que ninguém tem interesse em clicar.

1. Abra um chat de IA no navegador (**ChatGPT**, **Claude** ou **Gemini**) e use o prompt **Laboratório de Títulos e Thumbnails** da [Biblioteca de Prompts](/08-prompts-e-templates/biblioteca-de-prompts).
2. Escolha **1 título claro** (até 60 caracteres, para não cortar no celular) e monte um esboço rápido da capa no navegador com **Photopea** ou **Canva** (ambos gratuitos; o Photopea nem exige conta).
3. **Conferência rápida:** diminua o zoom da capa para ~15% da tela — ainda dá para entender a ideia principal e ler o texto curto em 1 segundo?

## Etapa 3 — Escrever o roteiro (30 min) {#etapa-3}

1. No mesmo chat no navegador, use o prompt **Roteiro de Vídeo Longo em 2 Colunas** colando os seus 5 tópicos reais da Etapa 1. As duas colunas separam o que você vai **falar** do que vai **mostrar na tela**.
2. Em seguida, passe o texto no prompt **Editor Crítico** para remover introduções longas e frases com cara de robô.
3. **Conferência rápida:** leia o roteiro inteiro em voz alta antes de ligar a câmera. Se tropeçar em alguma frase ou sentir que não fala daquele jeito no dia a dia, reescreva com suas próprias palavras.

## Etapa 4 — Gravar voz e tela/câmera (30 min) {#etapa-4}

Esta etapa acontece no seu celular ou computador, usando apenas o gravador ou editor comum (sem modelos de IA locais).

1. Grave sua voz e câmera (ou sua tela com narração) perto do microfone e de frente para uma janela ou luz uniforme.
   - Gravando pelo computador: siga [OBS Studio e Microfone](/04-video-e-animacao/playbook-obs-microfone-e-gravacao).
   - Gravando pelo celular: siga [Gravação, Luz e Áudio no Celular](/13-criacao-pelo-celular/playbook-gravacao-e-audio-celular).
2. Limpe ruídos leves e nivele o volume da fala para cerca de **`-14 LUFS`** (padrão do YouTube, para o áudio não ficar baixo demais) no navegador com **Adobe Podcast Enhance** (cota gratuita diária; o arquivo é enviado ao servidor da Adobe) ou em um editor instalado no computador (**Audacity** ou **DaVinci Resolve** — veja [Limpeza de Áudio](/05-audio-e-voz/audio-limpeza-tts-e-podcasts)).
3. **Conferência rápida:** ouça 20 segundos da gravação com fone de ouvido e depois no alto-falante em volume médio; a voz precisa soar limpa, sem eco forte e sem chiado incomodando.

## Etapa 5 — Editar e revisar (45 min) {#etapa-5}

1. Importe a gravação em um editor comum gratuito (**DaVinci Resolve** ou **Kdenlive** no computador; **VN Video Editor** ou **Edits** no celular) e corte pausas longas e erros de fala.
2. Insira imagens de apoio (*B-roll*), capturas de tela e palavras-chave nos trechos marcados na coluna visual do roteiro para manter a atenção.
3. Finalize a capa no **Photopea** ou **Canva** seguindo [Como Fazer Capa (Thumbnail) para YouTube no Photopea](/03-imagem-e-design/playbook-thumbnail-photopea) e revise o vídeo exportado do começo ao fim antes de subir.

## Etapa 6 — Publicar e legendar (15 min) {#etapa-6}

1. Envie o vídeo como **Não listado** no **YouTube Studio** e aguarde a legenda automática gerada na nuvem (ou use um serviço online de transcrição listado em [Escolher Ferramentas](/07-ferramentas/catalogo-gratuito-e-freemium#gerar-legendas)). Revise nomes próprios e pontuação antes de publicar.
2. Copie o texto da legenda revisada e cole no chat de IA no navegador pedindo:
   - **Capítulos com horários** (`00:00`, `01:25`...) para facilitar a navegação;
   - **Descrição direta** resumindo o que o vídeo resolve nos dois primeiros parágrafos;
   - **Comentário fixado** com uma pergunta específica para abrir conversa com quem assistiu.
3. Confira a capa, o título e os capítulos na prévia do YouTube Studio e mude a visibilidade para **Público**.

::: info Alternativa opcional: IA local no computador
Nenhuma etapa acima exige instalar modelos de IA. Se você quiser cortar silêncios ou gerar arquivos `.srt` sem enviar o áudio para a internet, existe a opção local com **Whisper** e **`auto-editor`** em [Whisper, Legendas e Cortes Locais](/04-video-e-animacao/playbook-whisper-legendas-e-cortes) (parte da área [IA local no computador](/ia-local/)).
:::

## Onde a sua decisão humana faz diferença
- Escolher um assunto que realmente ajude seu público e conferir qualquer dado citado.
- Ler o roteiro em voz alta para manter o seu jeito natural de falar.
- Testar a capa em tamanho reduzido antes de publicar.
