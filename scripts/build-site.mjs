import { readFile, writeFile } from 'node:fs/promises';
import { build, loadEnv } from 'vite';
import { pageHead, pages } from '../src/seo.js';

const env = loadEnv('production', process.cwd(), '');
const preview = env.VERCEL_ENV === 'preview';
const origin = resolveOrigin(env.SITE_URL, env.VERCEL_PROJECT_PRODUCTION_URL);
const output = new URL('../dist/', import.meta.url);

function resolveOrigin(explicitUrl, vercelDomain) {
  const value = explicitUrl?.trim() || (vercelDomain ? `https://${vercelDomain}` : '');
  if (!value) return undefined;
  const url = new URL(value);
  if (!['http:', 'https:'].includes(url.protocol) || url.pathname !== '/' || url.search || url.hash || url.username || url.password) {
    throw new Error('SITE_URL deve conter apenas a origem do site, como https://www.exemplo.com.br.');
  }
  return url.origin;
}

function escapeMarkup(value) {
  const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return value.replace(/[&<>"']/g, (character) => entities[character]);
}

function renderHead(path) {
  const { title, tags, canonical, structuredData } = pageHead(path, origin, preview);
  const metadata = tags.map((tag) => `<meta data-site-seo ${Object.entries(tag).map(([key, value]) => `${key}="${escapeMarkup(value)}"`).join(' ')} />`);
  if (canonical) metadata.push(`<link data-site-seo rel="canonical" href="${escapeMarkup(canonical)}" />`);
  if (structuredData) metadata.push(`<script data-site-seo type="application/ld+json">${JSON.stringify(structuredData).replaceAll('<', '\\u003c')}</script>`);
  return [`<title>${escapeMarkup(title)}</title>`, ...metadata].join('\n    ');
}

await build();
await build({ build: { ssr: 'src/entry-server.jsx', outDir: 'dist-ssr', copyPublicDir: false } });
const { routes, renderPage } = await import('../dist-ssr/entry-server.js');
const template = await readFile(new URL('index.html', output), 'utf8');

if (routes.length !== Object.keys(pages).length || routes.some((route) => !Object.hasOwn(pages, route))) {
  throw new Error('Cada página deve ter uma entrada de SEO correspondente.');
}
if (!template.includes('<!--app-->') || !template.includes('<!--seo:start-->') || !template.includes('<!--seo:end-->')) {
  throw new Error('Não foram encontrados os marcadores de pré-renderização no HTML.');
}

for (const path of [...routes, '/404']) {
  const filename = path === '/' ? 'index.html' : `${path.slice(1)}.html`;
  const html = template
    .replace('<html lang="pt-BR">', `<html lang="pt-BR"${origin ? ` data-site-origin="${escapeMarkup(origin)}"` : ''}${preview ? ' data-search-preview="true"' : ''}>`)
    .replace(/<!--seo:start-->[\s\S]*?<!--seo:end-->/, () => renderHead(path))
    .replace('<div id="root"><!--app--></div>', () => `<div id="root" data-prerendered>${renderPage(path)}</div>`);
  await writeFile(new URL(filename, output), html);
}

const sitemapUrl = origin && !preview ? new URL('/sitemap.xml', origin).href : undefined;
let robots = 'User-agent: *\nAllow: /\n';
if (sitemapUrl) {
  const urls = routes.map((route) => `  <url><loc>${escapeMarkup(new URL(route, origin).href)}</loc></url>`);
  const xml = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...urls, '</urlset>', ''];
  await writeFile(new URL('sitemap.xml', output), xml.join('\n'));
  robots += `\nSitemap: ${sitemapUrl}\n`;
}
await writeFile(new URL('robots.txt', output), robots);
console.log(`${routes.length} páginas pré-renderizadas, mais a página 404.${sitemapUrl ? ` Sitemap: ${sitemapUrl}` : ''}`);
