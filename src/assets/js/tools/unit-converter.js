import { UNITS, convert } from '../lib/units.js';
import { $, num, show, err } from '../lib/ui.js';

const cat = $('#u-cat'), from = $('#u-from'), to = $('#u-to'), val = $('#u-val'), out = $('#u-out');
const DEFAULTS = { length: ['ft', 'm'], weight: ['lb', 'kg'], area: ['m2', 'dunam'], volume: ['usgal', 'l'], speed: ['kmh', 'mph'], temperature: ['f', 'c'] };
const nf = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 8 });
const f = (n) => (Math.abs(n) >= 1e-6 || n === 0 ? nf.format(n) : n.toExponential(4));

function fill(keepSel) {
  const u = UNITS[cat.value].units;
  const opts = Object.entries(u).map(([k, [n]]) => `<option value="${k}">${n}</option>`).join('');
  from.innerHTML = opts; to.innerHTML = opts;
  const [a, b] = keepSel || DEFAULTS[cat.value];
  from.value = a; to.value = b;
}

function run() {
  const v = num(val.value);
  if (!val.value.trim()) { out.hidden = true; return; }
  if (!Number.isFinite(v)) return err(out, 'أدخل رقمًا صحيحًا.');
  const c = cat.value, u = UNITS[c].units;
  const r = convert(c, v, from.value, to.value);
  const rows = Object.keys(u).filter((k) => k !== from.value).map((k) => `<tr><td>${u[k][0]}</td><td><bdi class="num">${f(convert(c, v, from.value, k))}</bdi></td></tr>`).join('');
  show(out, `<p class="big"><bdi class="num">${f(v)}</bdi> ${u[from.value][0]} = <bdi class="num">${f(r)}</bdi> ${u[to.value][0]}</p>
  <div class="prose"><div class="tbl-wrap"><table><thead><tr><th>الوحدة</th><th>القيمة</th></tr></thead><tbody>${rows}</tbody></table></div></div>`);
  history.replaceState(null, '', `?c=${c}&f=${from.value}&t=${to.value}&v=${encodeURIComponent(val.value)}`);
}

const q = new URLSearchParams(location.search);
if (q.get('c') && UNITS[q.get('c')]) {
  cat.value = q.get('c');
  const u = UNITS[cat.value].units;
  fill(u[q.get('f')] && u[q.get('t')] ? [q.get('f'), q.get('t')] : null);
  if (q.get('v')) val.value = q.get('v');
} else fill();

cat.addEventListener('change', () => { fill(); run(); });
[from, to, val].forEach((e) => e.addEventListener('input', run));
$('#u-swap').addEventListener('click', () => { [from.value, to.value] = [to.value, from.value]; run(); });
run();
