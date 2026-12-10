import { toHijri, toGregorian, formatGregorian, formatHijri, weekday, todayUTC, daysBetween } from '../lib/hijri.js';
import { $, fmt } from '../lib/ui.js';

const today = todayUTC();
const h = toHijri(today);

// Next occurrence (today or later) of a Hijri month/day.
function next(m, d) {
  for (const y of [h.year, h.year + 1]) {
    const g = toGregorian(y, m, d);
    if (g && g >= today) return { g, y };
  }
  return null;
}

const events = [
  { id: 'ramadan', name: 'بداية شهر رمضان', m: 9, d: 1 },
  { id: 'fitr', name: 'عيد الفطر', m: 10, d: 1 },
  { id: 'arafah', name: 'يوم عرفة', m: 12, d: 9 },
  { id: 'adha', name: 'عيد الأضحى', m: 12, d: 10 },
  { id: 'newyear', name: 'رأس السنة الهجرية', m: 1, d: 1 }
].map((e) => ({ ...e, ...next(e.m, e.d) }));

const ram = events[0];
const inRamadan = h.month === 9;
$('#rc-title').textContent = inRamadan ? `نحن الآن في رمضان ${h.year} هـ — اليوم ${h.day} من الشهر` : `كم باقي على رمضان ${ram.y} هـ؟`;
$('#rc-date').textContent = `بداية رمضان ${ram.y} هـ حسب تقويم أم القرى: ${weekday(ram.g)} ${formatGregorian(ram.g)}`;

function tick() {
  // Count to local midnight at the start of the target day.
  const target = new Date(ram.g.getUTCFullYear(), ram.g.getUTCMonth(), ram.g.getUTCDate());
  const ms = Math.max(0, target - new Date());
  const d = Math.floor(ms / 864e5), hh = Math.floor(ms / 36e5) % 24, mm = Math.floor(ms / 6e4) % 60, ss = Math.floor(ms / 1e3) % 60;
  $('#cd-d').textContent = fmt(d); $('#cd-h').textContent = hh; $('#cd-m').textContent = mm; $('#cd-s').textContent = ss;
}
tick();
setInterval(tick, 1000);

$('#rc-list').innerHTML = events.map((e) => {
  const n = daysBetween(today, e.g);
  return `<tr><td>${e.name}</td><td>${e.d} ${['محرم', '', '', '', '', '', '', '', 'رمضان', 'شوال', '', 'ذو الحجة'][e.m - 1]} ${e.y} هـ</td><td>${weekday(e.g)} ${formatGregorian(e.g)}</td><td><b>${n === 0 ? 'اليوم' : fmt(n) + ' يوم'}</b></td></tr>`;
}).join('');
$('#rc-today').textContent = `اليوم: ${weekday(today)} ${formatHijri(h)} الموافق ${formatGregorian(today)}`;
