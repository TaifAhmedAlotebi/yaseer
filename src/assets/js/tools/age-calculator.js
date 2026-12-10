import { toHijri, toGregorian, isValidHijri, hijriMonthLength, todayUTC, parseISO, isoDate, formatHijri, formatGregorian, weekday, diffYMD, gregMonthLength, gParts, daysBetween, utcDate, HIJRI_MIN_YEAR } from '../lib/hijri.js';
import { $, show, err, tabs, num, fmt, ymd, days as daysW } from '../lib/ui.js';

const root = $('#tool');
const out = $('#age-out');
const today = todayUTC();
$('#at-date').value = isoDate(today);
let mode = 'g';

function birthDate() {
  if (mode === 'g') return parseISO($('#b-date').value);
  const y = num($('#bh-year').value), m = +$('#bh-month').value, d = +$('#bh-day').value;
  if (!Number.isInteger(y) || !isValidHijri(y, m, d)) return null;
  return toGregorian(y, m, d);
}

function calc() {
  const b = birthDate();
  const at = parseISO($('#at-date').value) || today;
  if (!b) return err(out, mode === 'g' ? 'أدخل تاريخ ميلادك.' : `أدخل تاريخ ميلاد هجريًا صحيحًا (السنة من ${HIJRI_MIN_YEAR} فما بعد، واليوم موجود في الشهر).`);
  if (b > at) return err(out, 'تاريخ الميلاد بعد تاريخ الحساب. تأكد من التاريخين.');
  const g = diffYMD(gParts(b), gParts(at), gregMonthLength);
  const hb = toHijri(b), ha = toHijri(at);
  const h = diffYMD(hb, ha, hijriMonthLength);
  const total = daysBetween(b, at);
  // next Gregorian birthday
  let nb = utcDate(at.getUTCFullYear(), b.getUTCMonth() + 1, Math.min(b.getUTCDate(), gregMonthLength(at.getUTCFullYear(), b.getUTCMonth() + 1)));
  if (nb < at) nb = utcDate(at.getUTCFullYear() + 1, b.getUTCMonth() + 1, Math.min(b.getUTCDate(), gregMonthLength(at.getUTCFullYear() + 1, b.getUTCMonth() + 1)));
  const toNext = daysBetween(at, nb);
  show(out, `<p class="sub">عمرك بالتقويم الميلادي</p><p class="big">${ymd(g)}</p>
  <p class="sub">عمرك بالتقويم الهجري</p><p class="big">${ymd(h)}</p>
  <div class="stats">
    <div class="stat"><b>${fmt(total)}</b><span>إجمالي الأيام</span></div>
    <div class="stat"><b>${fmt(Math.floor(total / 7))}</b><span>إجمالي الأسابيع</span></div>
    <div class="stat"><b>${fmt(g.years * 12 + g.months)}</b><span>إجمالي الأشهر الميلادية</span></div>
    <div class="stat"><b>${fmt(total * 24)}</b><span>ساعات تقريبًا</span></div>
    <div class="stat"><b>${toNext === 0 ? 'اليوم 🎉' : daysW(toNext)}</b><span>على عيد ميلادك القادم</span></div>
    <div class="stat"><b>${weekday(b)}</b><span>يوم ولادتك</span></div>
  </div>
  <p class="sub" style="margin-top:12px">تاريخ ميلادك: ${formatGregorian(b)} = ${formatHijri(hb)}</p>`);
}

tabs(root, (t) => { mode = t; });
$('#age-btn').addEventListener('click', calc);
root.addEventListener('keydown', (e) => e.key === 'Enter' && e.target.matches('input') && calc());
