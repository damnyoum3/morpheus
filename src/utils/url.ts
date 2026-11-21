const rawBase = import.meta.env.BASE_URL || '/';
const normalizedBase = rawBase === '/' ? '' : rawBase.replace(/\/$/, '');

/** Add the configured GitHub Pages base path to a site-relative URL. */
export function withBase(path = '/'): string {
  if (!path || path === '/') {
    return normalizedBase ? `${normalizedBase}/` : '/';
  }

  return `${normalizedBase}/${path.replace(/^\//, '')}`;
}
