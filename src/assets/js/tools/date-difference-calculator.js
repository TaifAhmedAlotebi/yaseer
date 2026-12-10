import { toHijri, todayUTC, parseISO, isoDate, formatHijri, formatGregorian, weekday, diffYMD, gregMonthLength, gParts, daysBetween, addDays } from '../lib/hijri.js';
import { $, show, err, tabs, num, fmt, ymd, days as daysW } from '../lib/ui.js';

const root = $('#tool');
const out = $('#diff-out');
const today = todayUTC();
$('#d-from').value = isoDate(today);
$('#d-to').value = isoDate(addDays(today, 30));
$('#a-from').value = isoDate(today);

function diff() {
  let a = parseISO($('#d-from').value), b = parseISO($('#d-to').value);
  if (!a || !b) return err(out, 'اختر التاريخين.');
  let sign = '';
  if (b < a) { [a, b] = [b, a]; sign = '(التاريخ الثاني يسبق الأول) '; }
  const inc = $('#d-inc').checked ? 1 : 0;
  const n = daysBetween(a, b) + inc;
  const y = diffYMD(gParts(a), gParts(addDays(b, inc)), gregMonthLength);
  show(out, `<p class="big">${daysW(n)}</p><p class="sub">${sign}من ${formatGregorian(a)} إلى ${formatGregorian(b)}${inc ? ' مع احتساب يوم النهاية' : ''}</p>
  <div class="stats">
    <div class="stat"><b>${fmt(Math.floor(n / 7))} أسبوع${n % 7 ? ` و${n % 7} يوم` : ''}</b><span>بالأسابيع</span></div>
    <div class="stat"><b>${ymd(y)}</b><span>بالسنوات والأشهر والأيام</span></div>
    <div class="stat"><b>${fmt(n * 24)}</b><span>ساعة</span></div>
  </div>`);
}

function add() {
  const a = parseISO($('#a-from').value);
  const n = num($('#a-n').value);
  if (!a) return err(out, 'اختر تاريخ البداية.');
  if (!Number.isInteger(n) || Math.abs(n) > 100000) return err(out, 'أدخل عدد أيام صحيحًا (رقم بدون كسور).');
  const r = addDays(a, $('#a-op').value === 'sub' ? -n : n);
  show(out, `<p class="big">${formatGregorian(r)}</p><p class="big">${formatHijri(toHijri(r))}</p><p class="sub">يوم ${weekday(r)} · ${$('#a-op').value === 'sub' ? 'قبل' : 'بعد'} ${daysW(n)} من ${formatGregorian(a)}</p>`);
}

tabs(root, (t) => (t === 'diff' ? diff() : add()));
$('#diff-btn').addEventListener('click', diff);
$('#add-btn').addEventListener('click', add);
['#d-from', '#d-to', '#d-inc'].forEach((s) => $(s).addEventListener('change', diff));
diff();
