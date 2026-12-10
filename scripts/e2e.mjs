// End-to-end test in headless Chrome: every page loads without JS errors, every tool produces correct output.
// Usage: node scripts/e2e.mjs [baseUrl]   (default: local server on dist/)
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join, dirname, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site } from '../src/site.mjs';

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
let BASE = process.argv[2];
let server;
if (!BASE) {
  const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.woff2': 'font/woff2', '.png': 'image/png', '.svg': 'image/svg+xml', '.xml': 'application/xml', '.txt': 'text/plain' };
  server = createServer((req, res) => {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (!p.startsWith(site.basePath)) { res.writeHead(404); return res.end(); }
    p = join(dist, p.slice(site.basePath.length));
    if (existsSync(p) && statSync(p).isDirectory()) p = join(p, 'index.html');
    if (!existsSync(p)) { res.writeHead(404, { 'content-type': types['.html'] }); return res.end(readFileSync(join(dist, '404.html'))); }
    res.writeHead(200, { 'content-type': types[extname(p)] || 'application/octet-stream' });
    res.end(readFileSync(p));
  }).listen(4173);
  BASE = 'http://localhost:4173' + site.basePath;
}
if (!BASE.endsWith('/')) BASE += '/';

const sitemap = readFileSync(join(dist, 'sitemap.xml'), 'utf8');
const paths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].replace(site.origin + site.basePath, ''));

const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
const ctx = await browser.newContext({ locale: 'ar-SA', timezoneId: 'Asia/Riyadh' });
const page = await ctx.newPage();
const problems = [];
let current = '';
page.on('pageerror', (e) => problems.push(`${current}: JS error ${e.message}`));
page.on('console', (m) => { if (current !== '404' && m.type() === 'error') problems.push(`${current}: console ${m.text()}`); });
page.on('response', (r) => { if (current !== '404' && r.status() >= 400 && !r.url().includes('favicon.ico')) problems.push(`${current}: HTTP ${r.status()} ${r.url()}`); });

for (const p of paths) {
  current = p || '/';
  await page.goto(BASE + p, { waitUntil: 'load' });
}
console.log(`Loaded ${paths.length} pages.`);

const results = [];
const expect = (name, cond, detail = '') => { results.push([name, !!cond]); if (!cond) problems.push(`FAIL ${name} ${detail}`); };
const text = (sel) => page.locator(sel).innerText();

// Hijri converter
current = 'hijri'; await page.goto(BASE + 'tools/hijri-gregorian-converter/');
await page.fill('#g-date', '2027-02-08'); await page.dispatchEvent('#g-date', 'change');
expect('g2h 2027-02-08 = 1 رمضان 1448', (await text('#conv-out')).includes('1 رمضان 1448'));
await page.click('[data-tab=h2g]');
await page.selectOption('#h-day', '1'); await page.selectOption('#h-month', '1'); await page.fill('#h-year', '1447'); await page.click('#h2g-btn');
expect('h2g 1/1/1447 = 26 يونيو 2025', (await text('#conv-out')).includes('26 يونيو 2025'));
await page.selectOption('#h-day', '30'); await page.selectOption('#h-month', '9'); await page.fill('#h-year', '1448'); await page.click('#h2g-btn');
expect('h2g invalid 30 Ramadan 1448 shows error', (await text('#conv-out')).includes('29 يومًا'));

// Age
current = 'age'; await page.goto(BASE + 'tools/age-calculator/');
await page.fill('#b-date', '2000-03-15'); await page.fill('#at-date', '2026-12-10'); await page.click('#age-btn');
const age = await text('#age-out');
expect('age 26y 8m 25d', age.includes('26 سنة') && age.includes('8 أشهر') && age.includes('25 يومًا'), age.slice(0, 120));
expect('age weekday الأربعاء', age.includes('الأربعاء'));

// Date difference
current = 'diff'; await page.goto(BASE + 'tools/date-difference-calculator/');
await page.fill('#d-from', '2026-03-20'); await page.fill('#d-to', '2026-06-15'); await page.click('#diff-btn');
expect('diff 87 days', (await text('#diff-out')).includes('87 يومًا'));
await page.click('[data-tab=add]'); await page.fill('#a-from', '2026-12-10'); await page.fill('#a-n', '90'); await page.click('#add-btn');
expect('add 90 days = 10 مارس 2027', (await text('#diff-out')).includes('10 مارس 2027'));

// Ramadan
current = 'ramadan'; await page.goto(BASE + 'tools/ramadan-countdown/');
expect('ramadan table rows', (await page.locator('#rc-list tr').count()) === 5);
expect('countdown days numeric', /\d/.test(await text('#cd-d')));

// Percentage
current = 'pct'; await page.goto(BASE + 'tools/percentage-calculator/');
await page.fill('#p1a', '15'); await page.fill('#p1b', '200');
expect('15% of 200 = 30', (await page.locator('[data-calc=of] .result').innerText()).includes('30'));
await page.fill('#p3a', '80'); await page.fill('#p3b', '100');
expect('80->100 = 25%', (await page.locator('[data-calc=change] .result').innerText()).includes('25%'));
await page.fill('#p2a', '٤٥'); await page.fill('#p2b', '٦٠');
expect('arabic digits 45/60 = 75%', (await page.locator('[data-calc=what] .result').innerText()).includes('75%'));

// Discount
current = 'disc'; await page.goto(BASE + 'tools/discount-calculator/');
await page.fill('#dc-price', '100'); await page.fill('#dc-d1', '50'); await page.fill('#dc-d2', '20');
const disc = await text('#disc-out');
expect('50+20 => 40 and 60%', disc.includes('40') && disc.includes('60%'), disc.slice(0, 100));

// VAT
current = 'vat'; await page.goto(BASE + 'tools/vat-calculator/');
await page.fill('#vat-amount', '345'); await page.check('input[value=extract]');
const vat = await text('#vat-out');
expect('extract 345 => 300 + 45', vat.includes('300') && vat.includes('45'), vat.slice(0, 100));
await page.selectOption('#vat-rate', 'custom'); await page.fill('#vat-custom', '10'); await page.check('input[value=add]'); await page.fill('#vat-amount', '200');
expect('custom 10% on 200 => 220', (await text('#vat-out')).includes('220'));

// Tafqeet
current = 'tafqeet'; await page.goto(BASE + 'tools/number-to-arabic-words/');
await page.fill('#tf-num', '1250.50');
expect('tafqeet 1250.50', (await text('#tf-out')).includes('ألف ومئتان وخمسون ريالًا سعوديًا وخمسون هللة'));
await page.selectOption('#tf-cur', 'KWD'); await page.fill('#tf-num', '12.345');
expect('tafqeet KWD', (await text('#tf-out')).includes('اثنا عشر دينارًا كويتيًا وثلاثمائة وخمسة وأربعون فلسًا'));

// Word counter
current = 'wc'; await page.goto(BASE + 'tools/word-counter/');
await page.fill('#wc-text', 'مُحَمَّدٌ رسولُ اللهِ. هذا نص تجريبي!\n\nفقرة ثانية');
expect('word count 8', (await text('#wc-words')) === '8', await text('#wc-words'));
expect('paragraphs 2', (await text('#wc-para')) === '2');
await page.reload();
expect('word counter persisted', (await page.inputValue('#wc-text')).includes('فقرة ثانية'));
await page.click('#wc-clear');

// Numerals
current = 'num'; await page.goto(BASE + 'tools/arabic-numerals-converter/');
await page.fill('#nc-in', 'رقم ٠٥٥١٢٣'); await page.click('#nc-west');
expect('east->west', (await page.inputValue('#nc-out')) === 'رقم 055123');
await page.fill('#nc-in', '2026'); await page.click('#nc-east');
expect('west->east', (await page.inputValue('#nc-out')) === '٢٠٢٦');

// GPA
current = 'gpa'; await page.goto(BASE + 'tools/gpa-calculator/');
// default rows: A+ 3, A 4, B+ 3, B 2 => (15+19+13.5+8)/12 = 4.625 -> 4.63
expect('gpa default 4.63', (await text('#gpa-out')).includes('4.63'), await text('#gpa-out'));
await page.fill('#gpa-prev', '4.20'); await page.fill('#gpa-prev-h', '60');
expect('gpa cumulative', (await text('#gpa-out')).includes('التراكمي'));
await page.selectOption('#gpa-scale', '4');
await page.fill('#gpa-prev', ''); await page.waitForTimeout(50);
expect('gpa scale 4 = 3.63', (await text('#gpa-out')).includes('3.63'), await text('#gpa-out'));

// Search
current = 'search'; await page.goto(BASE);
await page.fill('.hero [data-search]', 'هجري');
await page.waitForSelector('.hero .s-results a');
expect('search finds converter', (await page.locator('.hero .s-results').innerText()).includes('تحويل التاريخ'));
await page.fill('.hero [data-search]', 'الضريبه');
await page.waitForTimeout(100);
expect('search normalizes ه/ة', (await page.locator('.hero .s-results').innerText()).includes('ضريبة'));
expect('today widget', (await text('[data-hijri]')).includes('هـ'));

// Unit converter
current = 'units'; await page.goto(BASE + 'tools/unit-converter/');
await page.selectOption('#u-cat', 'length'); await page.selectOption('#u-from', 'ft'); await page.selectOption('#u-to', 'm'); await page.fill('#u-val', '1');
expect('1 ft = 0.3048 m', (await text('#u-out')).includes('0.3048'));
await page.selectOption('#u-cat', 'temperature'); await page.selectOption('#u-from', 'c'); await page.selectOption('#u-to', 'f'); await page.fill('#u-val', '100');
expect('100 C = 212 F', (await text('#u-out')).includes('212'));
await page.click('#u-swap');
expect('swap keeps value, F->C', (await text('#u-out')).includes('37.777778'));

// Working days
current = 'workdays'; await page.goto(BASE + 'tools/working-days-calculator/');
await page.fill('#wd-from', '2027-01-03'); await page.fill('#wd-to', '2027-01-28');
if (!(await page.isChecked('#wd-inc'))) await page.check('#wd-inc');
await page.click('#wd-btn');
expect('Jan 3-28 2027 = 20 work days', (await text('#wd-out')).includes('20 يوم عمل'), (await text('#wd-out')).slice(0, 80));
await page.fill('#wd-hol', '2027-01-04');
await page.click('#wd-btn');
expect('holiday removes one day', (await text('#wd-out')).includes('19 يوم عمل'));

// Hijri calendar
current = 'hcal'; await page.goto(BASE + 'tools/hijri-calendar/?y=1448&m=9');
expect('Ramadan 1448 title', (await text('#hc-title')).includes('رمضان 1448'));
const firstCell = await page.locator('#hc-grid tbody td:has(b)').first().innerText();
expect('1 Ramadan 1448 = 8 Feb', firstCell.includes('8') && firstCell.includes('فبراير'), firstCell);
const cellCount = await page.locator('#hc-grid tbody td:has(b)').count();
expect('Ramadan 1448 has 29/30 cells', cellCount === 29 || cellCount === 30, String(cellCount));
await page.click('#hc-next');
expect('next month = Shawwal', (await text('#hc-title')).includes('شوال'));

// Mobile menu
current = 'mobile';
await page.setViewportSize({ width: 390, height: 844 });
await page.goto(BASE + 'tools/');
expect('desktop nav hidden on mobile', !(await page.locator('.nav').isVisible()));
await page.click('.menu-btn');
expect('mobile menu opens', await page.locator('#mnav').isVisible());
const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
expect('no horizontal overflow on mobile (tools)', !overflow);
for (const p of ['tools/hijri-calendar/', 'tools/unit-converter/', 'tools/working-days-calculator/', 'tools/gpa-calculator/', 'guides/hijri-year-table/', 'tools/ramadan-countdown/', '']) {
  await page.goto(BASE + p);
  const o = await page.evaluate(() => [...document.querySelectorAll('body *')].filter((e) => e.getBoundingClientRect().right > window.innerWidth + 1 && !e.closest('.tbl-wrap,.tabs,.chips')).map((e) => e.tagName + '.' + e.className).slice(0, 3));
  expect(`no overflow on mobile ${p || 'home'}`, o.length === 0, o.join(','));
}
await page.click('[data-open-search]');
expect('search dialog opens', await page.locator('.search-dlg').isVisible());

// 404
current = '404';
const r404 = await page.goto(BASE + 'no-such-page/');
expect('404 page served', (await page.locator('h1').innerText()).includes('لم نجد'));

await browser.close();
server?.close();
const passed = results.filter((r) => r[1]).length;
console.log(`Functional checks: ${passed}/${results.length} passed.`);
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
