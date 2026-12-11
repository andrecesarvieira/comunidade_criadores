const RAW_BASE = (import.meta.env.BASE_URL || '/comunidade_criadores').replace(/\/+$/, '')

export function withBase(path: string): string {
  if (!path) return `${RAW_BASE}/`
  if (
    path.startsWith('http://') ||
    path.startsWith('https://') ||
    path.startsWith('mailto:') ||
    path.startsWith('#')
  ) {
    return path
  }
  if (path === '/') return `${RAW_BASE}/`
  if (path.startsWith(`${RAW_BASE}/`) || path === RAW_BASE) return path
  const normalized = path.startsWith('/') ? path : `/${path}`
  return `${RAW_BASE}${normalized}`
}

export function stripBase(pathname: string): string {
  if (pathname.startsWith(RAW_BASE)) {
    const stripped = pathname.slice(RAW_BASE.length)
    return stripped || '/'
  }
  return pathname || '/'
}
