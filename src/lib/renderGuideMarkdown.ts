import { marked } from 'marked'
import { getVideosMap, type VideoEntry } from './siteData'
import { withBase } from './urls'

function escapeHtml(str: string): string {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
}

export function highlightPlaceholdersHtml(raw: string, tone: 'dark' | 'light' = 'dark'): string {
  const escaped = escapeHtml(raw)
  const cls = tone === 'dark' ? 'placeholder-chip' : 'placeholder-chip-light'
  return escaped.replace(/(\[[^\]\n]{2,60}\])/g, `<mark class="${cls}">$1</mark>`)
}

export function renderVideoCardHtml(v: VideoEntry, showDetails = false): string {
  const isAud = v.estado === 'CONTEUDO_AUDITADO'
  const statusClasses = isAud
    ? 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800'
    : 'bg-blue-50 text-blue-800 border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800'

  const simpleStatus = isAud ? '✓ Conferido' : '★ Selecionado'
  const thumbUrl = `https://i.ytimg.com/vi/${encodeURIComponent(v.videoId)}/mqdefault.jpg`
  const isEn = !v.idiomaBadge.includes('PT')

  const caveatHtml = v.ressalvaAntesLink
    ? `<p class="mt-2 rounded-lg bg-amber-50/90 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/70 px-3 py-2 text-xs text-amber-950 dark:text-amber-200"><strong>Antes de assistir:</strong> ${escapeHtml(v.ressalvaAntesLink)}</p>`
    : ''

  const officialHtml = v.fonteOficial
    ? `<div class="sm:col-span-2"><dt class="font-semibold text-slate-500 dark:text-slate-400">Fonte oficial conferida</dt><dd><a href="${escapeHtml(v.fonteOficial.url)}" target="_blank" rel="noopener" class="text-blue-600 dark:text-blue-400 hover:underline">${escapeHtml(v.fonteOficial.nome)}</a>${v.fonteOficial.data_consulta_ptbr ? ` (${escapeHtml(v.fonteOficial.data_consulta_ptbr)})` : ''}</dd></div>`
    : ''

  return `<article class="not-prose my-4 overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs hover:border-blue-400 dark:hover:border-blue-500 transition">
    <div class="flex flex-col sm:flex-row">
      <a href="${escapeHtml(v.url)}" target="_blank" rel="noopener" class="relative block sm:w-52 shrink-0 bg-slate-900 aspect-video sm:aspect-auto overflow-hidden group !no-underline" aria-label="Assistir ${escapeHtml(v.titulo)} no YouTube">
        <img src="${thumbUrl}" alt="" loading="lazy" decoding="async" class="h-full w-full object-cover group-hover:scale-105 transition duration-300 opacity-95" />
        <span class="absolute inset-0 flex items-center justify-center bg-slate-950/25 group-hover:bg-slate-950/10 transition">
          <span class="inline-flex h-11 w-11 items-center justify-center rounded-full bg-red-600 text-white shadow-md group-hover:scale-110 transition">
            <svg class="h-5 w-5 ml-0.5" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
          </span>
        </span>
        <span class="absolute bottom-2 right-2 rounded-md bg-slate-950/85 px-1.5 py-0.5 text-[11px] font-bold text-white">~${v.duracaoMin} min</span>
      </a>

      <div class="flex-1 p-4 flex flex-col justify-between gap-2">
        <div>
          <div class="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold">
            <span class="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 ${statusClasses}">${simpleStatus}</span>
            <span class="inline-flex items-center rounded-full bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-slate-700 dark:text-slate-300">${escapeHtml(v.idiomaBadge)}</span>
            ${isEn ? `<span class="inline-flex items-center rounded-full bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-slate-500 dark:text-slate-400">Legenda PT no YouTube</span>` : ''}
          </div>
          <a href="${escapeHtml(v.url)}" target="_blank" rel="noopener" class="mt-2 block text-sm sm:text-[15px] font-bold text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 leading-snug !no-underline">
            ${escapeHtml(v.titulo)} ↗
          </a>
          <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">
            <strong class="text-slate-700 dark:text-slate-300">${escapeHtml(v.canal)}</strong> · ${escapeHtml(v.partePublicacao)}
          </p>
          ${caveatHtml}
        </div>

        <details ${showDetails ? 'open' : ''} class="pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
          <summary class="cursor-pointer font-semibold text-blue-600 dark:text-blue-400 select-none">Por que indicamos este vídeo / detalhes da revisão ▾</summary>
          <div class="mt-2 space-y-2 text-slate-600 dark:text-slate-300 leading-relaxed">
            <p>${escapeHtml(v.oQueFoiVerificado)}${v.oQueAindaVale ? ` ${escapeHtml(v.oQueAindaVale)}` : ''}</p>
            <dl class="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-[11px]">
              <div><dt class="font-semibold text-slate-500 dark:text-slate-400">Status</dt><dd>${escapeHtml(v.estadoPublico)}${v.dataRevisaoPtBr ? ` (${escapeHtml(v.dataRevisaoPtBr)})` : ''}</dd></div>
              <div><dt class="font-semibold text-slate-500 dark:text-slate-400">Teste prático</dt><dd>${v.reproducaoPratica ? 'Passos reproduzidos na prática' : 'Baseado em análise editorial'}</dd></div>
              ${v.oQueMudou ? `<div class="sm:col-span-2"><dt class="font-semibold text-slate-500 dark:text-slate-400">O que mudou desde a gravação</dt><dd>${escapeHtml(v.oQueMudou)}</dd></div>` : ''}
              ${officialHtml}
            </dl>
            <p class="pt-1"><a href="${withBase('/biblioteca/?aba=videos')}" class="font-semibold text-blue-600 dark:text-blue-400 hover:underline !no-underline">Ver todos os vídeos curados na Biblioteca →</a></p>
          </div>
        </details>
      </div>
    </div>
  </article>`
}

function renderFluxoEtapasHtml(rawTag: string): string {
  const titleMatch = rawTag.match(/titulo="([^"]+)"/)
  const etapasMatch = rawTag.match(/:etapas="(\[[\s\S]*?\])"/)
  let items: Array<{ numero?: string | number; titulo: string; tempo?: string; detalhe?: string; href?: string; link?: string }> = []
  if (etapasMatch) {
    try {
      items = Function(`"use strict"; return (${etapasMatch[1]})`)()
    } catch {
      items = []
    }
  }
  if (items.length === 0) return ''

  const cards = items
    .map((e, i) => {
      const href = e.href || e.link || ''
      const tag = href ? 'a' : 'div'
      const hrefAttr = href ? ` href="${escapeHtml(withBase(href))}"` : ''
      return `<${tag}${hrefAttr} class="group flex flex-col gap-1.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 transition shadow-xs ${href ? 'hover:border-blue-500 dark:hover:border-blue-400 hover:-translate-y-0.5 !no-underline' : ''}">
        <div class="flex items-center justify-between gap-2">
          <span class="inline-flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-white text-xs font-bold shadow-xs">${escapeHtml(String(e.numero || i + 1))}</span>
          ${e.tempo ? `<span class="rounded-full bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[11px] font-semibold text-slate-600 dark:text-slate-300">${escapeHtml(e.tempo)}</span>` : ''}
        </div>
        <strong class="text-sm font-bold text-slate-900 dark:text-slate-100 mt-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition">${escapeHtml(e.titulo)}</strong>
        ${e.detalhe ? `<span class="text-xs text-slate-600 dark:text-slate-400">${escapeHtml(e.detalhe)}</span>` : ''}
        ${href ? `<span class="mt-auto pt-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400">Ir para etapa ↓</span>` : ''}
      </${tag}>`
    })
    .join('')

  return `<div class="not-prose my-6">
    ${titleMatch ? `<p class="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">${escapeHtml(titleMatch[1])}</p>` : ''}
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">${cards}</div>
  </div>`
}

function renderArvoreDecisaoHtml(rawBlock: string): string {
  const perguntaMatch = rawBlock.match(/pergunta="([^"]+)"/)
  const subtituloMatch = rawBlock.match(/subtitulo="([^"]+)"/)
  const opcoesMatch = rawBlock.match(/:opcoes="(\[[\s\S]*?\])"/)
  let opcoes: Array<{
    id: string
    badge: string
    titulo: string
    resumoCurto?: string
    recomendacao: string
    passos?: string[]
    proximoPassoLabel?: string
    proximoPassoHref?: string
  }> = []
  if (opcoesMatch) {
    try {
      opcoes = Function(`"use strict"; return (${opcoesMatch[1]})`)()
    } catch {
      opcoes = []
    }
  }
  const innerSlot = rawBlock
    .replace(/^<ArvoreDecisao[\s\S]*?>/, '')
    .replace(/<\/ArvoreDecisao>$/, '')
    .trim()

  const itemsHtml = opcoes
    .map(
      (op, idx) => `<details ${idx === 0 ? 'open' : ''} class="group rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
        <summary class="flex cursor-pointer items-start justify-between gap-3 p-4 list-none select-none hover:bg-slate-50 dark:hover:bg-slate-800/60">
          <div class="space-y-1">
            <span class="inline-block rounded-full bg-blue-50 dark:bg-blue-950/70 px-2.5 py-0.5 text-xs font-semibold text-blue-700 dark:text-blue-300">${escapeHtml(op.badge)}</span>
            <div class="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100">${escapeHtml(op.titulo)}</div>
            ${op.resumoCurto ? `<p class="text-xs text-slate-600 dark:text-slate-400">${escapeHtml(op.resumoCurto)}</p>` : ''}
          </div>
          <span class="text-slate-400 transition group-open:rotate-180 mt-1">▾</span>
        </summary>
        <div class="border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 p-4 space-y-3 text-sm">
          <p class="text-slate-800 dark:text-slate-200"><strong>Recomendação:</strong> ${escapeHtml(op.recomendacao)}</p>
          ${
            op.passos && op.passos.length > 0
              ? `<ul class="space-y-1.5 pl-4 list-disc text-xs sm:text-sm text-slate-700 dark:text-slate-300">${op.passos.map((p) => `<li>${escapeHtml(p)}</li>`).join('')}</ul>`
              : ''
          }
          ${
            op.proximoPassoHref && op.proximoPassoLabel
              ? `<a href="${escapeHtml(withBase(op.proximoPassoHref))}" class="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 px-4 py-2 text-xs font-semibold !text-white !no-underline transition shadow-xs">${escapeHtml(op.proximoPassoLabel)} →</a>`
              : ''
          }
        </div>
      </details>`
    )
    .join('')

  return `<section class="not-prose my-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 p-4 sm:p-5 space-y-3">
    ${perguntaMatch ? `<h2 class="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">${escapeHtml(perguntaMatch[1])}</h2>` : ''}
    ${subtituloMatch ? `<p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400">${escapeHtml(subtituloMatch[1])}</p>` : ''}
    <div class="space-y-2.5">${itemsHtml}</div>
    ${innerSlot ? `<div class="pt-2">${innerSlot}</div>` : ''}
  </section>`
}

function renderDiagramaAmpliavelHtml(rawBlock: string): string {
  const titulo = rawBlock.match(/titulo="([^"]+)"/)?.[1] || 'Diagrama visual'
  const resumo = rawBlock.match(/resumo="([^"]+)"/)?.[1] || ''
  const mermaidCode = rawBlock.match(/```mermaid\r?\n([\s\S]*?)\r?\n```/)?.[1]?.trim() || ''
  const textAlt = rawBlock.match(/<template\s+#texto>([\s\S]*?)<\/template>/)?.[1]?.trim() || ''

  return `<figure class="not-prose my-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 p-4 space-y-3" data-diagram-box>
    <div class="flex flex-wrap items-start justify-between gap-3">
      <div>
        <figcaption class="text-sm font-bold text-slate-900 dark:text-slate-100">${escapeHtml(titulo)}</figcaption>
        ${resumo ? `<p class="mt-0.5 text-xs text-slate-600 dark:text-slate-400">${escapeHtml(resumo)}</p>` : ''}
      </div>
      <button type="button" data-diagram-zoom class="inline-flex items-center gap-1.5 rounded-xl border border-blue-600/30 bg-white dark:bg-slate-800 px-3 py-1.5 text-xs font-semibold text-blue-700 dark:text-blue-400 hover:bg-blue-600 hover:text-white transition cursor-pointer">
        Ampliar diagrama
      </button>
    </div>
    <div class="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-4" data-diagram-preview>
      <pre class="mermaid text-center text-xs">${escapeHtml(mermaidCode)}</pre>
    </div>
    ${
      textAlt
        ? `<details class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-3.5 py-2.5 text-xs">
            <summary class="cursor-pointer font-semibold text-blue-600 dark:text-blue-400 select-none">Ler versão em texto deste diagrama</summary>
            <div class="mt-2.5 space-y-1.5 text-slate-700 dark:text-slate-300 [&_ul]:list-disc [&_ul]:pl-4 [&_li]:my-1">${textAlt}</div>
          </details>`
        : ''
    }
  </figure>`
}

export function renderGuideMarkdown(markdown: string): string {
  const videosMap = getVideosMap()
  const placeholders: string[] = []
  const stash = (html: string) => {
    const idx = placeholders.length
    placeholders.push(html)
    return `\n\n@@ASTRO_BLOCK_${idx}@@\n\n`
  }

  let src = markdown
  // Remove Vue <script setup> blocks from legacy VitePress pages
  src = src.replace(/<script\s+setup[\s\S]*?<\/script>/g, '')
  // Fix legacy :href="withBase('...')" download anchors
  src = src.replace(/:href="withBase\('([^']+)'\)"/g, (_, p) => `href="${withBase(p)}"`)
  // Strip top H1 since layout renders page title cleanly
  src = src.replace(/^\s*#\s+.+\r?\n+/, '')

  // Stash DiagramaAmpliavel first (can be nested inside ArvoreDecisao)
  src = src.replace(/<DiagramaAmpliavel[\s\S]*?<\/DiagramaAmpliavel>/g, (m) =>
    stash(renderDiagramaAmpliavelHtml(m))
  )

  // Stash ArvoreDecisao
  src = src.replace(/<ArvoreDecisao[\s\S]*?(?:\/>|<\/ArvoreDecisao>)/g, (m) =>
    stash(renderArvoreDecisaoHtml(m))
  )

  // Stash FluxoEtapas
  src = src.replace(/<FluxoEtapas[\s\S]*?\/>/g, (m) => stash(renderFluxoEtapasHtml(m)))

  // Stash RecomendacaoVideo
  src = src.replace(/<RecomendacaoVideo\b([^>]*)\/>/g, (_, attrs: string) => {
    const id = attrs.match(/\bid="([^"]+)"/)?.[1]
    const showDet = /:mostrar-detalhes="true"|mostrar-detalhes/.test(attrs)
    if (!id || !videosMap[id]) return ''
    return stash(renderVideoCardHtml(videosMap[id], showDet))
  })

  // Stash interactive widget placeholders on legacy pages with clean callouts linking to dedicated hubs
  src = src.replace(/<SimuladorCustoLLM\s*\/>/g, () =>
    stash(
      `<div class="not-prose my-6 rounded-2xl border border-blue-200 dark:border-blue-800 bg-blue-50/70 dark:bg-blue-950/40 p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div class="text-xs font-bold uppercase tracking-wide text-blue-700 dark:text-blue-400">Simulador Interativo</div>
          <p class="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">Compare em reais Gratuito, Plus, Pro, Ultra e Gemini API (Caching + Batch -50%).</p>
        </div>
        <a href="${withBase('/ferramentas/#simulador')}" class="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 px-4 py-2.5 text-sm font-semibold !text-white !no-underline">Abrir Simulador Interativo →</a>
      </div>`
    )
  )
  src = src.replace(/<CatalogoFerramentas\s*\/>/g, () =>
    stash(
      `<div class="not-prose my-6 rounded-2xl border border-blue-200 dark:border-blue-800 bg-blue-50/70 dark:bg-blue-950/40 p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div class="text-xs font-bold uppercase tracking-wide text-blue-700 dark:text-blue-400">Catálogo Interativo</div>
          <p class="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">Explore todas as ferramentas Google IA filtradas por objetivo e custo no Brasil.</p>
        </div>
        <a href="${withBase('/ferramentas/')}" class="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 px-4 py-2.5 text-sm font-semibold !text-white !no-underline">Abrir Ferramentas &amp; Custos →</a>
      </div>`
    )
  )
  src = src.replace(/<CatalogoVideos\s*\/>/g, () =>
    stash(
      `<div class="not-prose my-6 rounded-2xl border border-blue-200 dark:border-blue-800 bg-blue-50/70 dark:bg-blue-950/40 p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div class="text-xs font-bold uppercase tracking-wide text-blue-700 dark:text-blue-400">Catálogo de Vídeos Curados</div>
          <p class="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">Filtre todos os 73 vídeos Google IA por etapa, objetivo e idioma (PT/EN).</p>
        </div>
        <a href="${withBase('/biblioteca/?aba=videos')}" class="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 px-4 py-2.5 text-sm font-semibold !text-white !no-underline">Abrir Catálogo de Vídeos →</a>
      </div>`
    )
  )

  // Convert explicit VitePress heading IDs like `## Etapa 1 ... {#etapa-1}`
  const renderer = new marked.Renderer()
  renderer.heading = function ({ tokens, depth }) {
    const rawText = this.parser.parseInline(tokens)
    const customIdMatch = rawText.match(/\s*\{#([a-zA-Z0-9_-]+)\}\s*$/)
    const cleanText = customIdMatch ? rawText.replace(/\s*\{#([a-zA-Z0-9_-]+)\}\s*$/, '') : rawText
    const plainText = cleanText.replace(/<[^>]+>/g, '')
    const id = customIdMatch ? customIdMatch[1] : slugifyHeading(plainText)
    return `<h${depth} id="${escapeHtml(id)}">${cleanText}</h${depth}>\n`
  }

  renderer.link = function ({ href, title, tokens }) {
    const text = this.parser.parseInline(tokens)
    const resolved = withBase(href || '')
    const isExt = /^https?:\/\//.test(resolved)
    const titleAttr = title ? ` title="${escapeHtml(title)}"` : ''
    const extAttrs = isExt ? ' target="_blank" rel="noopener"' : ''
    return `<a href="${escapeHtml(resolved)}"${titleAttr}${extAttrs}>${text}</a>`
  }

  renderer.table = function (token) {
    const headerCells = token.header
      .map((cell) => `<th>${this.parser.parseInline(cell.tokens)}</th>`)
      .join('')
    const rows = token.rows
      .map(
        (row) =>
          `<tr>${row.map((cell) => `<td>${this.parser.parseInline(cell.tokens)}</td>`).join('')}</tr>`
      )
      .join('')
    return `<div class="table-wrap"><table><thead><tr>${headerCells}</tr></thead><tbody>${rows}</tbody></table></div>\n`
  }

  renderer.code = function ({ text, lang }) {
    if (lang === 'mermaid') {
      return `<div class="not-prose my-5 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-4" data-diagram-preview><pre class="mermaid text-center text-xs">${escapeHtml(text)}</pre></div>`
    }
    const isPromptBlock = !lang || lang === 'text' || lang === 'txt' || lang === 'prompt'
    const hasPlaceholders = isPromptBlock && /\[[^\]\n]{2,60}\]/.test(text)
    const renderedCode = hasPlaceholders ? highlightPlaceholdersHtml(text, 'dark') : escapeHtml(text)
    const langText = isPromptBlock ? 'Prompt pronto para copiar' : lang
    return `<div class="not-prose my-4 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-900 text-slate-100 shadow-xs">
      <div class="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 border-b border-slate-800 bg-slate-950/60">
        <div class="flex flex-wrap items-center gap-2">
          <span class="text-[11px] font-semibold uppercase tracking-wide text-blue-300">${escapeHtml(langText)}</span>
          ${hasPlaceholders ? `<span class="text-[11px] text-slate-400">· Troque apenas o que está destacado em azul</span>` : ''}
        </div>
        <button type="button" data-copy-code class="rounded-lg bg-blue-600 hover:bg-blue-500 px-3 py-1 text-xs font-semibold text-white transition cursor-pointer">Copiar</button>
      </div>
      <pre class="overflow-x-auto whitespace-pre-wrap p-4 text-xs sm:text-sm leading-relaxed font-mono m-0"><code>${renderedCode}</code></pre>
    </div>`
  }

  let html = marked.parse(src, { renderer, gfm: true, breaks: false }) as string

  // Restore stashed placeholders (run twice to unpack nested DiagramaAmpliavel inside ArvoreDecisao)
  for (let pass = 0; pass < 2; pass++) {
    html = html.replace(/(?:<p>)?@@ASTRO_BLOCK_(\d+)@@(?:<\/p>)?/g, (_, idxStr) => {
      return placeholders[Number(idxStr)] || ''
    })
  }

  return html
}
