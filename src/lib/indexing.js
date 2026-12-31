// Keep sitemap entries and page-level robots directives in sync.
export const base = '/cyberportfolio/';
const excluded = new Set(['search', 'comingsoon', 'projects']);

export function isIndexable(url) {
  const path = new URL(url).pathname.slice(base.length).replace(/\/$/, '');
  return !excluded.has(path);
}
