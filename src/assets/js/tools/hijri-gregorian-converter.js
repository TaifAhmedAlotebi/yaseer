import { toHijri, toGregorian, isValidHijri, hijriMonthLength, todayUTC, parseISO, isoDate, formatHijri, formatGregorian, weekday, HIJRI_MIN_YEAR, HIJRI_MAX_YEAR, GREG_MONTHS_SYRIAC } from '../lib/hijri.js';
import { $, show, err, tabs, num } from '../lib/ui.js';

const root = $('#tool');
const out = $('#conv-out');
const today = todayUTC();
const th = toHijri(today);

$('#g-date').value = isoDate(today);
$('#h-day').value = th.day; $('#h-month').value = th.month; $('#h-year').value = th.year;

function render(g, h) {
  show(out, `<p class="big">${formatHijri(h)}</p>
  <p class="big">${formatGregorian(g)}</p>
  <p class="sub">يوافق يوم <b>${weekday(g)}</b> · بالصيغة الرقمية: <bdi class="num">${h.day}/${h.month}/${h.year}</bdi> هـ = <bdi class="num">${g.getUTCDate()}/${g.getUTCMonth() + 1}/${g.getUTCFullYear()}</bdi> م</p>
  <p class="sub">الشهر الميلادي بالسريانية: ${GREG_MONTHS_SYRIAC[g.getUTCMonth()]} · عدد أيام هذا الشهر الهجري: ${hijriMonthLength(h.year, h.month)} يومًا</p>`);
}

function fromG() {
  const g = parseISO($('#g-date').value);
  if (!g) return err(out, 'اختر تاريخًا ميلاديًا صحيحًا.');
  const h = toHijri(g);
  if (h.year < HIJRI_MIN_YEAR || h.year > HIJRI_MAX_YEAR) return err(out, `التحويل متاح للتواريخ بين ${HIJRI_MIN_YEAR} و${HIJRI_MAX_YEAR} هـ (تقريبًا 1882–2174 م).`);
  render(g, h);
}

function fromH() {
  const y = num($('#h-year').value), m = +$('#h-month').value, d = +$('#h-day').value;
  if (!Number.isInteger(y) || y < HIJRI_MIN_YEAR || y > HIJRI_MAX_YEAR) return err(out, `أدخل سنة هجرية بين ${HIJRI_MIN_YEAR} و${HIJRI_MAX_YEAR}.`);
  if (!isValidHijri(y, m, d)) {
    const len = hijriMonthLength(y, m);
    return err(out, `هذا الشهر في تقويم أم القرى ${len} يومًا فقط، لذلك اليوم ${d} غير موجود. اختر يومًا من 1 إلى ${len}.`);
  }
  render(toGregorian(y, m, d), { year: y, month: m, day: d });
}

const select = tabs(root, (t) => (t === 'g2h' ? fromG() : fromH()));
$('#g2h-btn').addEventListener('click', fromG);
$('#h2g-btn').addEventListener('click', fromH);
$('#g-date').addEventListener('change', fromG);
['#h-day', '#h-month'].forEach((s) => $(s).addEventListener('change', fromH));
$('#h-year').addEventListener('keydown', (e) => e.key === 'Enter' && fromH());
select('g2h');
