import { todayUTC, parseISO, isoDate, addDays, formatGregorian, formatHijri, toHijri, weekday } from '../lib/hijri.js';
import { $, $$, show, err, num, tabs, fmt } from '../lib/ui.js';

const root = $('#tool'), out = $('#wd-out');
const today = todayUTC();
$('#wd-from').value = isoDate(today);
$('#wd-to').value = isoDate(addDays(today, 30));
$('#wa-from').value = isoDate(today);

const weekend = () => new Set($$('[data-wkd]:checked').map((c) => +c.value));
function holidays() {
  const set = new Set(), bad = [];
  for (const line of $('#wd-hol').value.split(/[\n,،]+/).map((s) => s.trim()).filter(Boolean)) {
    const d = parseISO(line);
    d ? set.add(d.getTime()) : bad.push(line);
  }
  return { set, bad };
}

function count() {
  let a = parseISO($('#wd-from').value), b = parseISO($('#wd-to').value);
  if (!a || !b) return err(out, 'اختر التاريخين.');
  if (b < a) [a, b] = [b, a];
  const w = weekend();
  if (w.size === 7) return err(out, 'لا يمكن أن تكون كل أيام الأسبوع عطلة.');
  const { set: hol, bad } = holidays();
  if (bad.length) return err(out, `تاريخ عطلة غير مفهوم: ${bad[0]}. اكتب كل تاريخ بصيغة 2027-03-10.`);
  const end = $('#wd-inc').checked ? b : addDays(b, -1);
  let work = 0, wk = 0, hd = 0, total = 0;
  for (let d = a; d <= end; d = addDays(d, 1)) {
    total++;
    if (w.has(d.getUTCDay())) wk++;
    else if (hol.has(d.getTime())) hd++;
    else work++;
  }
  show(out, `<p class="big">${fmt(work)} يوم عمل</p><p class="sub">من ${formatGregorian(a)} إلى ${formatGregorian(b)}${$('#wd-inc').checked ? ' (شامل يوم النهاية)' : ''}</p>
  <div class="stats"><div class="stat"><b>${fmt(total)}</b><span>إجمالي الأيام</span></div><div class="stat"><b>${fmt(wk)}</b><span>أيام عطلة أسبوعية</span></div><div class="stat"><b>${fmt(hd)}</b><span>عطلات رسمية أدخلتها</span></div></div>`);
}

function addWork() {
  const a = parseISO($('#wa-from').value), n = num($('#wa-n').value);
  if (!a) return err(out, 'اختر تاريخ البداية.');
  if (!Number.isInteger(n) || n < 1 || n > 5000) return err(out, 'أدخل عدد أيام عمل صحيحًا من 1 إلى 5000.');
  const w = weekend();
  if (w.size === 7) return err(out, 'لا يمكن أن تكون كل أيام الأسبوع عطلة.');
  const { set: hol, bad } = holidays();
  if (bad.length) return err(out, `تاريخ عطلة غير مفهوم: ${bad[0]}.`);
  let d = a, left = n;
  while (left > 0) { d = addDays(d, 1); if (!w.has(d.getUTCDay()) && !hol.has(d.getTime())) left--; }
  show(out, `<p class="big">${weekday(d)} ${formatGregorian(d)}</p><p class="big">${formatHijri(toHijri(d))}</p><p class="sub">بعد ${fmt(n)} يوم عمل من ${formatGregorian(a)} (لا يُحسب يوم البداية)، أي ${fmt(Math.round((d - a) / 864e5))} يومًا تقويميًا.</p>`);
}

let mode = 'count';
tabs(root, (t) => { mode = t; t === 'count' ? count() : addWork(); });
$('#wd-btn').addEventListener('click', count);
$('#wa-btn').addEventListener('click', addWork);
root.addEventListener('change', (e) => { if (e.target.matches('[data-wkd],#wd-from,#wd-to,#wd-inc,#wd-hol')) mode === 'count' ? count() : addWork(); });
count();
