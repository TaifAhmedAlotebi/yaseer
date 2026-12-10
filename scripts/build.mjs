// Static site generator for Yaseer. Zero dependencies: `node scripts/build.mjs` -> dist/
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site, categories, nav } from '../src/site.mjs';
import { icons, logo } from '../src/icons.mjs';
import { tools } from '../src/content/tools.mjs';
import { guides } from '../src/content/guides.mjs';
import { faqs } from '../src/content/faqs.mjs';
import { staticPages } from '../src/content/pages.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'dist');
const BUILD_DATE = process.env.BUILD_DATE || new Date().toISOString().slice(0, 10);

const base = site.basePath;
const u = (p = '') => base + p.replace(/^\//, '');
const abs = (p = '') => site.origin + u(p);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const countAr = (n, [one, two, few, many]) => (n === 1 ? one : n === 2 ? two : n % 100 >= 3 && n % 100 <= 10 ? `${n} ${few}` : `${n} ${many}`);
const strip = (h) => String(h).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

const catBySlug = Object.fromEntries(categories.map((c) => [c.slug, c]));
const toolBySlug = Object.fromEntries(tools.map((t) => [t.slug, t]));
const guideBySlug = Object.fromEntries(guides.map((g) => [g.slug, g]));
const faqBySlug = Object.fromEntries(faqs.map((f) => [f.slug, f]));

// ---------- validation: every internal reference must exist ----------
function check(kind, list, by) { for (const s of list || []) if (!by[s]) throw new Error(`Unknown ${kind} "${s}"`); }
for (const x of [...tools, ...guides, ...faqs]) {
  if (!catBySlug[x.cat]) throw new Error(`Unknown category ${x.cat} in ${x.slug}`);
  check('tool', x.tools, toolBySlug); check('guide', x.guides, guideBySlug); check('faq', x.faqs, faqBySlug);
  if (!x.title || !x.desc) throw new Error(`Missing title/desc in ${x.slug}`);
  if (x.desc.length > 165) console.warn(`! description long (${x.desc.length}) ${x.slug}`);
}

// ---------- CSS (inlined into every page: one request less, no render blocking) ----------
const css = (readFileSync(join(root, 'src/assets/css/fonts.css'), 'utf8').replace(/\.\.\/fonts\//g, u('assets/fonts/')) +
  readFileSync(join(root, 'src/assets/css/main.css'), 'utf8'))
  .replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '').replace(/\s*([{};:,>])\s*/g, '$1').replace(/;}/g, '}');

// ---------- templates ----------
const header = (active) => `
<a class="skip" href="#main">تخطَّ إلى المحتوى</a>
<header class="hdr"><div class="wrap">
  <a class="logo" href="${u()}" aria-label="${site.name} — الصفحة الرئيسية">${logo}<span>${site.name}</span></a>
  <nav class="nav" aria-label="القائمة الرئيسية">${nav.map((n) => `<a href="${u(n.href)}"${active === n.href ? ' aria-current="page"' : ''}>${n.label}</a>`).join('')}</nav>
  <div class="hdr-actions">
    <button class="icon-btn" type="button" data-open-search aria-label="بحث">${icons.search}</button>
    <button class="icon-btn menu-btn" type="button" aria-expanded="false" aria-controls="mnav" aria-label="القائمة">${icons.menu}</button>
  </div>
</div>
<nav class="mnav" id="mnav" aria-label="قائمة الجوال">${nav.map((n) => `<a href="${u(n.href)}">${n.label}</a>`).join('')}<a href="${u('contact/')}">تواصل معنا</a></nav>
</header>
<div class="search-dlg" role="dialog" aria-modal="true" aria-label="البحث في الموقع"><div class="search">${icons.search.replace('<svg', '<svg class="s-ico"')}<input type="search" placeholder="ابحث عن أداة أو سؤال… مثل: هجري، عمر، ضريبة" aria-label="ابحث في الموقع" autocomplete="off" data-search><ul class="s-results" hidden></ul></div></div>`;

const footer = () => `
<footer class="ftr"><div class="wrap">
  <div class="ftr-grid">
    <div class="about"><a class="logo" href="${u()}" style="color:#fff">${logo}<span>${site.name}</span></a><p>${site.tagline}. كل الحسابات تتم داخل متصفحك، ولا نرسل ما تكتبه إلى أي خادم.</p></div>
    <div><h2>الأقسام</h2><ul>${categories.map((c) => `<li><a href="${u(`category/${c.slug}/`)}">${c.name}</a></li>`).join('')}</ul></div>
    <div><h2>الأكثر استخدامًا</h2><ul>${['hijri-gregorian-converter', 'age-calculator', 'percentage-calculator', 'number-to-arabic-words', 'vat-calculator'].map((s) => `<li><a href="${u(`tools/${s}/`)}">${toolBySlug[s].short}</a></li>`).join('')}</ul></div>
    <div><h2>الموقع</h2><ul><li><a href="${u('about/')}">عن يسير</a></li><li><a href="${u('contact/')}">تواصل معنا</a></li><li><a href="${u('privacy/')}">سياسة الخصوصية</a></li><li><a href="${u('terms/')}">شروط الاستخدام</a></li><li><a href="${u('sitemap/')}">خريطة الموقع</a></li></ul></div>
  </div>
  <div class="bottom"><span>© ${BUILD_DATE.slice(0, 4)} ${site.name}. المحتوى أصلي ومكتوب لهذا الموقع.</span><span>${site.nameEn}</span></div>
</div></footer>`;

function breadcrumbs(items) {
  // items: [[label, path|null]]
  const all = [['الرئيسية', ''], ...items];
  const html = `<nav class="crumbs" aria-label="مسار التصفح"><ol>${all.map(([l, p], i) => `<li>${i < all.length - 1 ? `<a href="${u(p)}">${l}</a>` : `<span aria-current="page">${l}</span>`}</li>`).join('')}</ol></nav>`;
  const schema = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: all.map(([l, p], i) => ({ '@type': 'ListItem', position: i + 1, name: l, ...(p !== null ? { item: abs(p) } : {}) })) };
  return { html, schema };
}

function faqBlock(list) {
  if (!list?.length) return { html: '', schema: null };
  const html = `<section class="faq" aria-labelledby="faq-h"><h2 id="faq-h">أسئلة شائعة</h2>${list.map(([q, a]) => `<details><summary>${q}</summary><div>${a.startsWith('<') ? a : `<p>${a}</p>`}</div></details>`).join('')}</section>`;
  const schema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: list.map(([q, a]) => ({ '@type': 'Question', name: strip(q), acceptedAnswer: { '@type': 'Answer', text: strip(a) } })) };
  return { html, schema };
}

const card = (href, icon, title, desc) => `<a class="card" href="${u(href)}"><span class="ico">${icons[icon] || icons.calendar}</span><span><h3>${title}</h3><p>${desc}</p></span></a>`;
const toolCard = (t) => card(`tools/${t.slug}/`, t.icon, t.short, t.cardDesc);
const listLinks = (items) => `<ul class="list">${items.map(([href, label, meta]) => `<li><a href="${u(href)}"><span>${label}</span>${meta ? `<span class="m">${meta}</span>` : ''}</a></li>`).join('')}</ul>`;

function aside(x) {
  const rel = [];
  const ts = (x.tools || []).filter((s) => s !== x.slug).map((s) => toolBySlug[s]);
  const gs = (x.guides || []).map((s) => guideBySlug[s]);
  const fs = (x.faqs || []).map((s) => faqBySlug[s]);
  if (ts.length) rel.push(`<div class="box"><h2>أدوات مرتبطة</h2><ul>${ts.map((t) => `<li><a href="${u(`tools/${t.slug}/`)}">${t.short}</a></li>`).join('')}</ul></div>`);
  if (gs.length) rel.push(`<div class="box"><h2>أدلة مفيدة</h2><ul>${gs.map((g) => `<li><a href="${u(`guides/${g.slug}/`)}">${g.h1}</a></li>`).join('')}</ul></div>`);
  if (fs.length) rel.push(`<div class="box"><h2>أسئلة ذات صلة</h2><ul>${fs.map((f) => `<li><a href="${u(`faq/${f.slug}/`)}">${f.h1}</a></li>`).join('')}</ul></div>`);
  const c = catBySlug[x.cat];
  rel.push(`<div class="box"><h2>${c.name}</h2><ul>${tools.filter((t) => t.cat === x.cat && t.slug !== x.slug && !ts.includes(t)).slice(0, 4).map((t) => `<li><a href="${u(`tools/${t.slug}/`)}">${t.short}</a></li>`).join('')}<li><a href="${u(`category/${c.slug}/`)}">كل ${c.name} ←</a></li></ul></div>`);
  return `<aside class="aside" aria-label="محتوى مرتبط">${rel.join('')}</aside>`;
}

const pages = []; // for sitemap
function page({ path, title, desc, body, schemas = [], scripts = [], active = '', ogType = 'website', noindex = false, updated = BUILD_DATE, priority = '0.6', inSitemap = true }) {
  const canonical = abs(path);
  const fullTitle = path === '' ? title : `${title} | ${site.name}`;
  const html = `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(desc)}">
${noindex ? '<meta name="robots" content="noindex,follow">' : '<meta name="robots" content="index,follow,max-image-preview:large">'}
<link rel="canonical" href="${canonical}">
<meta name="theme-color" content="#0d6e5f">
<link rel="icon" href="${u('favicon.svg')}" type="image/svg+xml">
<link rel="icon" href="${u('favicon-32.png')}" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="${u('apple-touch-icon.png')}">
<link rel="manifest" href="${u('site.webmanifest')}">
<link rel="preload" href="${u('assets/fonts/plex-arabic-arabic-400.woff2')}" as="font" type="font/woff2" crossorigin>
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="${site.name}">
<meta property="og:locale" content="${site.locale}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${abs('og.png')}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${abs('og.png')}">
${site.googleVerification ? `<meta name="google-site-verification" content="${esc(site.googleVerification)}">` : ''}
${site.adsenseClient ? `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${esc(site.adsenseClient)}" crossorigin="anonymous"></script>` : ''}
<style>${css}</style>
${schemas.filter(Boolean).map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join('\n')}
</head>
<body data-base="${base}">
${header(active)}
<main id="main">${body}</main>
${footer()}
<script type="module" src="${u('assets/js/app.js')}"></script>
${scripts.map((s) => `<script type="module" src="${u(s)}"></script>`).join('\n')}
</body>
</html>`;
  const file = join(out, path, path.endsWith('.html') ? '' : 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html.replace(/\n{2,}/g, '\n'));
  if (inSitemap && !noindex) pages.push({ loc: canonical, lastmod: updated, priority });
}

const orgSchema = { '@context': 'https://schema.org', '@type': 'WebSite', name: site.name, alternateName: site.nameEn, url: abs(''), inLanguage: 'ar', description: site.description };

// ---------- build ----------
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync(join(root, 'src/assets/fonts'), join(out, 'assets/fonts'), { recursive: true });
cpSync(join(root, 'src/assets/js'), join(out, 'assets/js'), { recursive: true });
cpSync(join(root, 'src/static'), out, { recursive: true });

// Home
{
  const popular = ['hijri-gregorian-converter', 'age-calculator', 'number-to-arabic-words', 'percentage-calculator', 'vat-calculator', 'gpa-calculator'].map((s) => toolBySlug[s]);
  const body = `<div class="wrap">
  <section class="hero">
    <h1>${site.tagline}</h1>
    <p class="lead">حوّل التاريخ بين الهجري والميلادي، احسب عمرك والنسب والضريبة، واكتب المبالغ بالحروف. أدوات مجانية بالعربية تعطيك النتيجة فورًا مع شرح واضح للطريقة.</p>
    <div class="search">${icons.search.replace('<svg', '<svg class="s-ico"')}<input type="search" placeholder="ماذا تريد أن تحسب؟ جرّب: هجري، عمر، خصم، تفقيط" aria-label="ابحث عن أداة" autocomplete="off" data-search><ul class="s-results" hidden></ul></div>
    <div class="chips">${popular.map((t) => `<a class="chip" href="${u(`tools/${t.slug}/`)}">${t.short}</a>`).join('')}</div>
    <div class="today" data-today aria-live="polite">
      <div><span class="lbl">اليوم بالهجري (أم القرى)</span><div class="val" data-hijri>—</div></div>
      <div><span class="lbl">اليوم بالميلادي</span><div class="val" data-greg>—</div></div>
      <div class="full"><span data-weekday></span><a href="${u('tools/hijri-gregorian-converter/')}">حوّل تاريخًا آخر ←</a></div>
    </div>
  </section>
  <section class="sec" aria-labelledby="h-tools"><div class="sec-h"><h2 id="h-tools">كل الأدوات</h2><a href="${u('tools/')}">عرض حسب القسم ←</a></div>
    <div class="grid g3">${tools.map(toolCard).join('')}</div></section>
  <section class="sec" aria-labelledby="h-cats"><div class="sec-h"><h2 id="h-cats">الأقسام</h2></div>
    <div class="grid">${categories.map((c) => `<a class="card cat-card" href="${u(`category/${c.slug}/`)}"><span class="ico">${icons[c.icon]}</span><span><h3>${c.name}</h3><p>${c.desc}</p></span><span class="count">${countAr(tools.filter((t) => t.cat === c.slug).length, ['أداة واحدة', 'أداتان', 'أدوات', 'أداة'])} · ${countAr(guides.filter((g) => g.cat === c.slug).length, ['دليل واحد', 'دليلان', 'أدلة', 'دليلًا'])}</span></a>`).join('')}</div></section>
  <section class="sec" aria-labelledby="h-guides"><div class="sec-h"><h2 id="h-guides">أدلة عملية</h2><a href="${u('guides/')}">كل الأدلة ←</a></div>
    ${listLinks(guides.slice(0, 8).map((g) => [`guides/${g.slug}/`, g.h1, catBySlug[g.cat].name]))}</section>
  <section class="sec" aria-labelledby="h-faq"><div class="sec-h"><h2 id="h-faq">إجابات سريعة</h2><a href="${u('faq/')}">كل الأسئلة ←</a></div>
    ${listLinks(faqs.slice(0, 6).map((f) => [`faq/${f.slug}/`, f.h1, '']))}</section>
</div>`;
  page({ path: '', title: `${site.name} — ${site.tagline}`, desc: site.description, body, schemas: [orgSchema], priority: '1.0' });
}

// Tools index
{
  const bc = breadcrumbs([['الأدوات', null]]);
  const body = `<div class="wrap">${bc.html}<div class="page-head"><h1>كل الأدوات والحاسبات</h1><p class="sub">${tools.length} أدوات مجانية تعمل داخل المتصفح بدون تسجيل. اختر القسم أو استخدم البحث.</p></div>
  ${categories.map((c) => `<section class="sec"><div class="sec-h"><h2>${c.name}</h2><a href="${u(`category/${c.slug}/`)}">صفحة القسم ←</a></div><div class="grid g3">${tools.filter((t) => t.cat === c.slug).map(toolCard).join('')}</div></section>`).join('')}</div>`;
  const list = { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: tools.map((t, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(`tools/${t.slug}/`), name: t.short })) };
  page({ path: 'tools/', title: 'كل الأدوات والحاسبات العربية المجانية', desc: 'قائمة أدوات يسير: محول التاريخ الهجري، حاسبة العمر، النسبة المئوية، الخصم، الضريبة، التفقيط، عداد الكلمات، المعدل الجامعي والمزيد.', body, schemas: [bc.schema, list], active: 'tools/', priority: '0.9' });
}

// Tool pages
for (const t of tools) {
  const c = catBySlug[t.cat];
  const bc = breadcrumbs([['الأدوات', 'tools/'], [c.name, `category/${c.slug}/`], [t.short, null]]);
  const fq = faqBlock(t.faq);
  const app = { '@context': 'https://schema.org', '@type': 'WebApplication', name: t.h1, url: abs(`tools/${t.slug}/`), applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', inLanguage: 'ar', description: t.desc, isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'SAR' } };
  const body = `<div class="wrap">${bc.html}
  <div class="page-head"><h1>${t.h1}</h1><p class="sub">${t.lead}</p></div>
  <div class="layout"><article>
    <section class="tool" id="tool" aria-label="${esc(t.short)}">${t.ui}</section>
    <div class="prose">${t.body}${fq.html}</div>
    <p class="meta">آخر تحديث: <time datetime="${t.updated || BUILD_DATE}">${t.updated || BUILD_DATE}</time></p>
  </article>${aside(t)}</div></div>`;
  page({ path: `tools/${t.slug}/`, title: t.title, desc: t.desc, body, schemas: [bc.schema, app, fq.schema], scripts: [`assets/js/tools/${t.js || t.slug}.js`], active: 'tools/', updated: t.updated || BUILD_DATE, priority: '0.9' });
}

// Category pages
for (const c of categories) {
  const bc = breadcrumbs([[c.name, null]]);
  const ts = tools.filter((t) => t.cat === c.slug), gs = guides.filter((g) => g.cat === c.slug), fs = faqs.filter((f) => f.cat === c.slug);
  const body = `<div class="wrap">${bc.html}<div class="page-head"><h1>${c.name}</h1><p class="sub">${c.desc}</p></div>
  <section class="sec"><h2>الأدوات</h2><div class="grid g3">${ts.map(toolCard).join('')}</div></section>
  ${gs.length ? `<section class="sec"><h2>أدلة وشروحات</h2>${listLinks(gs.map((g) => [`guides/${g.slug}/`, g.h1, '']))}</section>` : ''}
  ${fs.length ? `<section class="sec"><h2>أسئلة شائعة</h2>${listLinks(fs.map((f) => [`faq/${f.slug}/`, f.h1, '']))}</section>` : ''}</div>`;
  page({ path: `category/${c.slug}/`, title: `${c.name}: أدوات وأدلة`, desc: c.desc, body, schemas: [bc.schema], priority: '0.7' });
}

// Guides
{
  const bc = breadcrumbs([['الأدلة', null]]);
  const body = `<div class="wrap">${bc.html}<div class="page-head"><h1>أدلة عملية مختصرة</h1><p class="sub">شروحات مباشرة بأمثلة وجداول: كيف تُحسب الأشياء التي تستخدم أدواتنا لحسابها.</p></div>
  ${categories.map((c) => { const gs = guides.filter((g) => g.cat === c.slug); return gs.length ? `<section class="sec"><h2>${c.name}</h2>${listLinks(gs.map((g) => [`guides/${g.slug}/`, g.h1, '']))}</section>` : ''; }).join('')}</div>`;
  page({ path: 'guides/', title: 'أدلة وشروحات: التقويم الهجري، النسب، التفقيط والمعدلات', desc: 'أدلة عربية مختصرة بأمثلة وجداول: الفرق بين الهجري والميلادي، حساب العمر، النسبة المئوية، الضريبة، كتابة الأعداد بالحروف وحساب المعدل.', body, schemas: [bc.schema], active: 'guides/', priority: '0.8' });
}
for (const g of guides) {
  const c = catBySlug[g.cat];
  const bc = breadcrumbs([['الأدلة', 'guides/'], [g.h1, null]]);
  const fq = faqBlock(g.faq);
  const art = { '@context': 'https://schema.org', '@type': 'Article', headline: g.h1, description: g.desc, inLanguage: 'ar', datePublished: g.published || BUILD_DATE, dateModified: g.updated || BUILD_DATE, mainEntityOfPage: abs(`guides/${g.slug}/`), author: { '@type': 'Organization', name: site.name, url: abs('about/') }, publisher: { '@type': 'Organization', name: site.name, logo: { '@type': 'ImageObject', url: abs('apple-touch-icon.png') } }, image: abs('og.png') };
  const primary = g.tools?.[0] ? toolBySlug[g.tools[0]] : null;
  const body = `<div class="wrap">${bc.html}<div class="layout"><article class="prose">
    <h1>${g.h1}</h1><p class="meta">${c.name} · آخر تحديث <time datetime="${g.updated || BUILD_DATE}">${g.updated || BUILD_DATE}</time></p>
    ${g.body}
    ${primary ? `<div class="cta"><p>${primary.ctaText || `جرّب ${primary.short} مجانًا`}</p><a class="btn" href="${u(`tools/${primary.slug}/`)}">افتح الأداة</a></div>` : ''}
    ${fq.html}</article>${aside(g)}</div></div>`;
  page({ path: `guides/${g.slug}/`, title: g.title, desc: g.desc, body, schemas: [bc.schema, art, fq.schema], active: 'guides/', ogType: 'article', updated: g.updated || BUILD_DATE, priority: '0.7' });
}

// FAQ
{
  const bc = breadcrumbs([['أسئلة شائعة', null]]);
  const body = `<div class="wrap">${bc.html}<div class="page-head"><h1>أسئلة شائعة وإجابات سريعة</h1><p class="sub">إجابة مباشرة في أول سطر، ثم التفاصيل والأمثلة لمن يريد.</p></div>
  ${categories.map((c) => { const fs = faqs.filter((f) => f.cat === c.slug); return fs.length ? `<section class="sec"><h2>${c.name}</h2>${listLinks(fs.map((f) => [`faq/${f.slug}/`, f.h1, '']))}</section>` : ''; }).join('')}</div>`;
  page({ path: 'faq/', title: 'أسئلة شائعة عن التاريخ الهجري والنسب والمعدلات', desc: 'إجابات مباشرة: كم يوم في السنة الهجرية، كم السنة الهجرية الحالية، كيف تحذف الضريبة من السعر، كم المعدل الممتاز وغيرها.', body, schemas: [bc.schema], active: 'faq/', priority: '0.7' });
}
for (const f of faqs) {
  const bc = breadcrumbs([['أسئلة شائعة', 'faq/'], [f.h1, null]]);
  const qa = { '@context': 'https://schema.org', '@type': 'QAPage', mainEntity: { '@type': 'Question', name: f.h1, answerCount: 1, acceptedAnswer: { '@type': 'Answer', text: strip(f.answer), url: abs(`faq/${f.slug}/`) } } };
  const body = `<div class="wrap">${bc.html}<div class="layout"><article class="prose">
    <h1>${f.h1}</h1><div class="answer">${f.answer}</div>${f.body}
    <p class="meta">آخر تحديث: <time datetime="${f.updated || BUILD_DATE}">${f.updated || BUILD_DATE}</time></p></article>${aside(f)}</div></div>`;
  page({ path: `faq/${f.slug}/`, title: f.title, desc: f.desc, body, schemas: [bc.schema, qa], scripts: f.js ? [`assets/js/${f.js}`] : [], active: 'faq/', updated: f.updated || BUILD_DATE, priority: '0.6' });
}

// Static pages
for (const p of staticPages) {
  const bc = breadcrumbs([[p.h1, null]]);
  const body = `<div class="wrap">${bc.html}<article class="prose" style="margin-bottom:48px"><h1>${p.h1}</h1>${p.body({ u, site, BUILD_DATE })}</article></div>`;
  page({ path: `${p.slug}/`, title: p.title, desc: p.desc, body, schemas: [bc.schema], scripts: p.scripts || [], active: `${p.slug}/`, priority: '0.3' });
}

// HTML sitemap
{
  const bc = breadcrumbs([['خريطة الموقع', null]]);
  const body = `<div class="wrap">${bc.html}<article class="prose" style="margin-bottom:48px"><h1>خريطة الموقع</h1>
  <h2>الأدوات</h2><ul>${tools.map((t) => `<li><a href="${u(`tools/${t.slug}/`)}">${t.h1}</a></li>`).join('')}</ul>
  <h2>الأدلة</h2><ul>${guides.map((g) => `<li><a href="${u(`guides/${g.slug}/`)}">${g.h1}</a></li>`).join('')}</ul>
  <h2>أسئلة شائعة</h2><ul>${faqs.map((f) => `<li><a href="${u(`faq/${f.slug}/`)}">${f.h1}</a></li>`).join('')}</ul>
  <h2>الأقسام</h2><ul>${categories.map((c) => `<li><a href="${u(`category/${c.slug}/`)}">${c.name}</a></li>`).join('')}</ul>
  <h2>صفحات الموقع</h2><ul>${staticPages.map((p) => `<li><a href="${u(`${p.slug}/`)}">${p.h1}</a></li>`).join('')}</ul></article></div>`;
  page({ path: 'sitemap/', title: 'خريطة الموقع', desc: 'جميع صفحات يسير: الأدوات والأدلة والأسئلة الشائعة والأقسام.', body, schemas: [bc.schema], priority: '0.3' });
}

// 404
page({ path: '404.html', title: 'الصفحة غير موجودة', desc: 'لم نجد الصفحة المطلوبة.', noindex: true, inSitemap: false,
  body: `<div class="wrap err-page"><div class="code">404</div><h1>لم نجد هذه الصفحة</h1><p>ربما تغيّر الرابط. جرّب البحث أو ابدأ من الأدوات.</p><div class="search" style="max-width:520px;margin:20px auto">${icons.search.replace('<svg', '<svg class="s-ico"')}<input type="search" placeholder="ابحث عن أداة…" aria-label="ابحث" autocomplete="off" data-search><ul class="s-results" hidden></ul></div><p><a class="btn" href="${u('tools/')}">تصفح كل الأدوات</a></p></div>` });

// Search index
const searchIndex = [
  ...tools.map((t) => ({ t: t.short, d: t.cardDesc, u: u(`tools/${t.slug}/`), k: (t.keywords || []).join(' '), y: 'أداة' })),
  ...guides.map((g) => ({ t: g.h1, d: strip(g.desc), u: u(`guides/${g.slug}/`), k: (g.keywords || []).join(' '), y: 'دليل' })),
  ...faqs.map((f) => ({ t: f.h1, d: strip(f.desc), u: u(`faq/${f.slug}/`), k: (f.keywords || []).join(' '), y: 'سؤال' }))
];
writeFileSync(join(out, 'search.json'), JSON.stringify(searchIndex));

// sitemap.xml (regenerated on every build from the page list above)
writeFileSync(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${p.loc}</loc><lastmod>${p.lastmod}</lastmod><priority>${p.priority}</priority></url>`).join('\n')}
</urlset>
`);
writeFileSync(join(out, 'robots.txt'), `User-agent: *
Allow: /

Sitemap: ${abs('sitemap.xml')}
`);
writeFileSync(join(out, 'site.webmanifest'), JSON.stringify({ name: `${site.name} — ${site.nameEn}`, short_name: site.name, lang: 'ar', dir: 'rtl', start_url: u(), scope: u(), display: 'standalone', background_color: '#f6f6f3', theme_color: '#0d6e5f', icons: [{ src: u('icon-192.png'), sizes: '192x192', type: 'image/png' }, { src: u('icon-512.png'), sizes: '512x512', type: 'image/png' }] }));
writeFileSync(join(out, '.nojekyll'), '');
if (site.customDomain) writeFileSync(join(out, 'CNAME'), site.customDomain + '\n');
if (site.adsenseClient) writeFileSync(join(out, 'ads.txt'), `google.com, ${site.adsenseClient.replace('ca-', '')}, DIRECT, f08c47fec0942fa0\n`);

console.log(`Built ${pages.length} indexable pages -> dist/ (${tools.length} tools, ${guides.length} guides, ${faqs.length} faq)`);
