import { $, show, err, tabs, num, fmt } from '../lib/ui.js';

const root = $('#tool');
const out = $('#disc-out');

function calc() {
  const p = num($('#dc-price').value), d1 = num($('#dc-d1').value), d2raw = $('#dc-d2').value.trim();
  const d2 = d2raw ? num(d2raw) : 0;
  if (!Number.isFinite(p) || p < 0) return err(out, 'أدخل السعر الأصلي.');
  if (!Number.isFinite(d1) || d1 < 0 || d1 > 100 || !Number.isFinite(d2) || d2 < 0 || d2 > 100) return err(out, 'نسبة الخصم يجب أن تكون بين 0 و100.');
  const after1 = p * (1 - d1 / 100);
  const final = after1 * (1 - d2 / 100);
  const eff = p ? (1 - final / p) * 100 : 0;
  show(out, `<p class="sub">السعر بعد الخصم</p><p class="big">${fmt(final)}</p>
  <div class="stats">
    <div class="stat"><b>${fmt(p - final)}</b><span>مقدار التوفير</span></div>
    <div class="stat"><b>${fmt(eff)}%</b><span>نسبة الخصم الفعلية</span></div>
    ${d2 ? `<div class="stat"><b>${fmt(after1)}</b><span>بعد الخصم الأول فقط</span></div>` : ''}
  </div>
  ${d2 ? `<p class="sub" style="margin-top:10px">ملاحظة: خصم ${fmt(d1)}% ثم ${fmt(d2)}% لا يساوي ${fmt(d1 + d2)}%، بل ${fmt(eff)}% لأن الخصم الثاني يُحسب من السعر بعد الخصم الأول.</p>` : ''}`);
}

function reverse() {
  const o = num($('#rv-orig').value), s = num($('#rv-sale').value);
  if (!Number.isFinite(o) || !Number.isFinite(s) || o <= 0 || s < 0) return err(out, 'أدخل السعرين قبل الخصم وبعده.');
  const pct = (o - s) / o * 100;
  show(out, `<p class="sub">نسبة الخصم</p><p class="big">${fmt(pct)}%</p><p class="sub">وفّرت ${fmt(o - s)} من أصل ${fmt(o)}. المعادلة: <bdi class="num">((${fmt(o)} − ${fmt(s)}) ÷ ${fmt(o)}) × 100</bdi></p>`);
}

tabs(root, (t) => (t === 'disc' ? calc() : reverse()));
['#dc-price', '#dc-d1', '#dc-d2'].forEach((s) => $(s).addEventListener('input', calc));
['#rv-orig', '#rv-sale'].forEach((s) => $(s).addEventListener('input', reverse));
calc();
