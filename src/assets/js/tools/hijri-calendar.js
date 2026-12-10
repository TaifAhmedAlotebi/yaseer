import { toHijri, toGregorian, hijriMonthLength, todayUTC, addDays, HIJRI_MONTHS, GREG_MONTHS, HIJRI_MIN_YEAR, HIJRI_MAX_YEAR } from '../lib/hijri.js';
import { $, num } from '../lib/ui.js';

const DAYS = ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'];
const today = todayUTC();
const th = toHijri(today);
const ySel = $('#hc-year'), mSel = $('#hc-month'), grid = $('#hc-grid'), title = $('#hc-title');
mSel.innerHTML = HIJRI_MONTHS.map((m, i) => `<option value="${i + 1}">${m}</option>`).join('');

const q = new URLSearchParams(location.search);
let y = +q.get('y') || th.year, m = +q.get('m') || th.month;

function render() {
  if (y < HIJRI_MIN_YEAR) y = HIJRI_MIN_YEAR;
  if (y > HIJRI_MAX_YEAR) y = HIJRI_MAX_YEAR;
  ySel.value = y; mSel.value = m;
  const start = toGregorian(y, m, 1), len = hijriMonthLength(y, m), end = addDays(start, len - 1);
  const gm = start.getUTCMonth() === end.getUTCMonth() ? `${GREG_MONTHS[start.getUTCMonth()]} ${start.getUTCFullYear()}` : `${GREG_MONTHS[start.getUTCMonth()]}${start.getUTCFullYear() !== end.getUTCFullYear() ? ' ' + start.getUTCFullYear() : ''} – ${GREG_MONTHS[end.getUTCMonth()]} ${end.getUTCFullYear()}`;
  title.innerHTML = `${HIJRI_MONTHS[m - 1]} ${y} هـ <small>· ${gm} · ${len} يومًا</small>`;
  let cells = '';
  for (let i = 0; i < start.getUTCDay(); i++) cells += '<td></td>';
  for (let d = 1; d <= len; d++) {
    const g = addDays(start, d - 1);
    const isToday = g.getTime() === today.getTime();
    cells += `<td${isToday ? ' class="today" aria-current="date"' : ''}><b>${d}</b><span>${g.getUTCDate()}${g.getUTCDate() === 1 || d === 1 ? ' ' + GREG_MONTHS[g.getUTCMonth()] : ''}</span></td>`;
    if ((start.getUTCDay() + d) % 7 === 0 && d < len) cells += '</tr><tr>';
  }
  grid.innerHTML = `<thead><tr>${DAYS.map((x) => `<th>${x}</th>`).join('')}</tr></thead><tbody><tr>${cells}</tr></tbody>`;
  history.replaceState(null, '', `?y=${y}&m=${m}`);
}

function step(n) { m += n; if (m < 1) { m = 12; y--; } if (m > 12) { m = 1; y++; } render(); }
$('#hc-prev').addEventListener('click', () => step(-1));
$('#hc-next').addEventListener('click', () => step(1));
$('#hc-today').addEventListener('click', () => { y = th.year; m = th.month; render(); });
mSel.addEventListener('change', () => { m = +mSel.value; render(); });
ySel.addEventListener('change', () => { const v = num(ySel.value); if (Number.isInteger(v)) { y = v; render(); } });
$('#hc-print').addEventListener('click', () => window.print());
render();
