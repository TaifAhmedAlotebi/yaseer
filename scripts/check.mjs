// Post-build checks: internal links, assets, titles, descriptions, canonicals, JSON-LD, sitemap coverage.
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site } from '../src/site.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const base = site.basePath;
const files = [];
(function walk(d) { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : f.endsWith('.html') && !/^google[0-9a-f]+\.html$/.test(f) && files.push(p); } })(root);

const errors = [];
const titles = new Map(), descs = new Map();
const sitemap = readFileSync(join(root, 'sitemap.xml'), 'utf8');
const resolveFile = (urlPath) => {
  if (!urlPath.startsWith(base)) return null;
  let rel = decodeURIComponent(urlPath.slice(base.length).split('#')[0].split('?')[0]);
  if (rel === '' || rel.endsWith('/')) rel += 'index.html';
  return join(root, rel);
};

for (const f of files) {
  const html = readFileSync(f, 'utf8');
  const rel = f.slice(root.length + 1);
  const pageUrl = base + rel.replace(/index\.html$/, '');
  const title = (html.match(/<title>(.*?)<\/title>/) || [])[1];
  const desc = (html.match(/<meta name="description" content="(.*?)">/) || [])[1];
  const canon = (html.match(/<link rel="canonical" href="(.*?)">/) || [])[1];
  if (!title) errors.push(`${rel}: missing <title>`);
  if (!desc) errors.push(`${rel}: missing description`);
  if (!canon) errors.push(`${rel}: missing canonical`);
  if ((html.match(/<h1[ >]/g) || []).length !== 1) errors.push(`${rel}: expected exactly one <h1>`);
  if (title) { if (titles.has(title)) errors.push(`${rel}: duplicate title with ${titles.get(title)}`); titles.set(title, rel); }
  if (desc) { if (descs.has(desc)) errors.push(`${rel}: duplicate description with ${descs.get(desc)}`); descs.set(desc, rel); }
  const noindex = html.includes('noindex');
  if (canon && !noindex && !sitemap.includes(`<loc>${canon}</loc>`)) errors.push(`${rel}: canonical not in sitemap`);
  if (canon && canon !== site.origin + pageUrl && !noindex) errors.push(`${rel}: canonical ${canon} != ${site.origin + pageUrl}`);
  for (const m of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
    try { JSON.parse(m[1]); } catch { errors.push(`${rel}: invalid JSON-LD`); }
  }
  for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const link = m[1];
    if (/^(https?:|mailto:|data:|#)/.test(link)) continue;
    const abs = new URL(link, 'https://x' + pageUrl).pathname;
    const file = resolveFile(abs);
    if (!file || !existsSync(file)) errors.push(`${rel}: broken link ${link}`);
  }
  // id references from labels
  for (const m of html.matchAll(/<label for="([^"]+)"/g)) if (!html.includes(`id="${m[1]}"`)) errors.push(`${rel}: label for missing id ${m[1]}`);
}
// JS module imports resolve
(function walkJs(d) { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) walkJs(p); else if (f.endsWith('.js')) { for (const m of readFileSync(p, 'utf8').matchAll(/from '(\.[^']+)'/g)) if (!existsSync(join(dirname(p), m[1]))) errors.push(`${p}: missing import ${m[1]}`); } } })(join(root, 'assets/js'));

const sitemapUrls = (sitemap.match(/<loc>/g) || []).length;
console.log(`Checked ${files.length} HTML files, ${sitemapUrls} sitemap URLs.`);
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log('All checks passed.');
