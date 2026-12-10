import { $, $$, show, err, num, fmt } from '../lib/ui.js';

const calcs = {
  of: (a, b) => [`${fmt(a)}% من ${fmt(b)} = <b>${fmt(a / 100 * b, true)}</b>`, `${fmt(b)} × ${fmt(a)} ÷ 100`],
  what: (a, b) => b === 0 ? null : [`${fmt(a)} تمثّل <b>${fmt(a / b * 100, true)}%</b> من ${fmt(b)}`, `(${fmt(a)} ÷ ${fmt(b)}) × 100`],
  change: (a, b) => a === 0 ? null : (() => { const c = (b - a) / Math.abs(a) * 100; return [`${c >= 0 ? 'زيادة' : 'نقص'} بنسبة <b>${fmt(Math.abs(c), true)}%</b> (الفرق ${fmt(b - a)})`, `((${fmt(b)} − ${fmt(a)}) ÷ ${fmt(Math.abs(a))}) × 100`]; })(),
  addsub: (a, b, op) => { const r = op === 'sub' ? b * (1 - a / 100) : b * (1 + a / 100); return [`${fmt(b)} ${op === 'sub' ? 'ناقص' : 'زائد'} ${fmt(a)}% = <b>${fmt(r, true)}</b>`, `${fmt(b)} × (1 ${op === 'sub' ? '−' : '+'} ${fmt(a)} ÷ 100)`]; }
};

$$('.pc-row').forEach((row) => {
  const type = row.dataset.calc;
  const out = row.querySelector('.result');
  const run = () => {
    const a = num(row.querySelector('[data-a]').value), b = num(row.querySelector('[data-b]').value);
    if (!Number.isFinite(a) || !Number.isFinite(b)) { if (row.querySelector('[data-a]').value && row.querySelector('[data-b]').value) err(out, 'أدخل أرقامًا صحيحة.'); else out.hidden = true; return; }
    const r = calcs[type](a, b, row.querySelector('[data-op]')?.value);
    if (!r) return err(out, 'لا يمكن القسمة على صفر.');
    show(out, `<p class="big" style="font-size:1.15rem">${r[0]}</p><p class="sub">الطريقة: <bdi class="num">${r[1]}</bdi></p>`);
  };
  row.querySelectorAll('input,select').forEach((i) => i.addEventListener('input', run));
  run();
});
