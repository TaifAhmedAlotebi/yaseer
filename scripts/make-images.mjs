// Renders favicon PNGs and the Open Graph image with headless Chrome (run once; outputs are committed).
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const svg = readFileSync(join(root, 'src/static/favicon.svg'), 'utf8');
const font = (w) => `data:font/woff2;base64,${readFileSync(join(root, `src/assets/fonts/plex-arabic-arabic-${w}.woff2`)).toString('base64')}`;
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
const page = await browser.newPage();
for (const [name, size] of [['favicon-32.png', 32], ['apple-touch-icon.png', 180], ['icon-192.png', 192], ['icon-512.png', 512]]) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<html><body style="margin:0">${svg.replace('<svg ', `<svg width="${size}" height="${size}" `)}</body></html>`);
  await page.screenshot({ path: join(root, 'src/static', name), omitBackground: true });
}
await page.setViewportSize({ width: 1200, height: 630 });
await page.setContent(`<html dir="rtl"><head><style>
@font-face{font-family:P;src:url(${font(400)})}@font-face{font-family:P;font-weight:700;src:url(${font(700)})}
body{margin:0;width:1200px;height:630px;background:#f6f6f3;font-family:P;display:flex;flex-direction:column;justify-content:center;padding:0 90px;box-sizing:border-box;color:#14161a}
.b{display:flex;align-items:center;gap:24px}.b svg{width:120px;height:120px}h1{font-size:110px;margin:0;line-height:1}
p{font-size:46px;margin:34px 0 0;color:#454a54;font-weight:700}.c{display:flex;gap:14px;margin-top:40px}.c span{background:#fff;border:2px solid #e6e6e0;border-radius:99px;padding:10px 26px;font-size:30px;color:#0a5448}
</style></head><body><div class="b">${svg}<h1>يسير</h1></div><p>أدوات عربية دقيقة للتاريخ والحسابات اليومية</p><div class="c"><span>هجري ↔ ميلادي</span><span>حساب العمر</span><span>النسبة والضريبة</span><span>التفقيط</span></div></body></html>`);
await page.waitForTimeout(300);
await page.screenshot({ path: join(root, 'src/static/og.png') });
await browser.close();
console.log('images done');
