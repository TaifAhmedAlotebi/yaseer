// Hijri (Umm al-Qura) <-> Gregorian conversion using the browser's built-in ICU calendar.
// Works in all modern browsers and in Node.js (full-icu). No external data needed.

export const HIJRI_MONTHS = [
  'محرم', 'صفر', 'ربيع الأول', 'ربيع الآخر', 'جمادى الأولى', 'جمادى الآخرة',
  'رجب', 'شعبان', 'رمضان', 'شوال', 'ذو القعدة', 'ذو الحجة'
];
export const GREG_MONTHS = [
  'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
  'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
];
export const GREG_MONTHS_SYRIAC = [
  'كانون الثاني', 'شباط', 'آذار', 'نيسان', 'أيار', 'حزيران',
  'تموز', 'آب', 'أيلول', 'تشرين الأول', 'تشرين الثاني', 'كانون الأول'
];
export const WEEKDAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];

// Supported range of the Umm al-Qura tables in ICU.
export const HIJRI_MIN_YEAR = 1300;
export const HIJRI_MAX_YEAR = 1600;

const fmt = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', {
  timeZone: 'UTC', year: 'numeric', month: 'numeric', day: 'numeric'
});

const DAY = 86400000;

/** Build a UTC Date at midnight. month is 1-12. */
export function utcDate(y, m, d) {
  const dt = new Date(Date.UTC(2000, m - 1, d));
  dt.setUTCFullYear(y);
  return dt;
}

/** Gregorian (UTC date) -> {year, month, day} Hijri Umm al-Qura. */
export function toHijri(date) {
  const parts = fmt.formatToParts(date);
  const get = (t) => parseInt(parts.find((p) => p.type === t).value, 10);
  return { year: get('year'), month: get('month'), day: get('day') };
}

function cmp(a, b) {
  return (a.year - b.year) || (a.month - b.month) || (a.day - b.day);
}

/** Number of days in a Hijri month (29 or 30). */
export function hijriMonthLength(hy, hm) {
  const start = toGregorian(hy, hm, 1);
  if (!start) return null;
  const d29 = toHijri(new Date(start.getTime() + 29 * DAY));
  return d29.day === 30 ? 30 : 29;
}

/** Hijri -> Gregorian UTC Date, or null if the date is invalid/out of range. */
export function toGregorian(hy, hm, hd) {
  if (!Number.isInteger(hy) || !Number.isInteger(hm) || !Number.isInteger(hd)) return null;
  if (hy < HIJRI_MIN_YEAR || hy > HIJRI_MAX_YEAR || hm < 1 || hm > 12 || hd < 1 || hd > 30) return null;
  const target = { year: hy, month: hm, day: hd };
  // Approximation: 1 Muharram 1 AH ~ 16 July 622 (Julian) = day number -42521 from 1970 in proleptic Gregorian.
  const approxDays = Math.floor((hy - 1) * 354.36707 + (hm - 1) * 29.530589 + (hd - 1)) - 492148;
  let t = approxDays * DAY;
  // Walk toward the target; converges within a few steps.
  for (let i = 0; i < 60; i++) {
    const h = toHijri(new Date(t));
    const c = cmp(h, target);
    if (c === 0) return new Date(t);
    const diff = (target.year - h.year) * 354 + (target.month - h.month) * 29.5 + (target.day - h.day);
    const step = Math.abs(diff) < 2 ? Math.sign(diff) : Math.round(diff);
    t += (step || (c < 0 ? 1 : -1)) * DAY;
  }
  return null;
}

/** Validate that a Hijri date exists (e.g. 30th of a 29-day month does not). */
export function isValidHijri(hy, hm, hd) {
  const g = toGregorian(hy, hm, hd);
  if (!g) return false;
  const back = toHijri(g);
  return back.year === hy && back.month === hm && back.day === hd;
}

export function todayUTC() {
  const n = new Date();
  return utcDate(n.getFullYear(), n.getMonth() + 1, n.getDate());
}

export function formatHijri(h) {
  return `${h.day} ${HIJRI_MONTHS[h.month - 1]} ${h.year} هـ`;
}

export function formatGregorian(d) {
  return `${d.getUTCDate()} ${GREG_MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()} م`;
}

export function weekday(d) {
  return WEEKDAYS[d.getUTCDay()];
}

export function pad(n) {
  return String(n).padStart(2, '0');
}

export function isoDate(d) {
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
}

/** Parse yyyy-mm-dd from <input type=date> into UTC Date. */
export function parseISO(s) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || '');
  if (!m) return null;
  const d = utcDate(+m[1], +m[2], +m[3]);
  return isNaN(d) ? null : d;
}

/**
 * Difference between two calendar dates as {years, months, days}.
 * Works for any calendar given functions to read y/m/d and month length.
 */
export function diffYMD(a, b, monthLen) {
  // a <= b, both {year, month, day}
  let years = b.year - a.year;
  let months = b.month - a.month;
  let days = b.day - a.day;
  if (days < 0) {
    months -= 1;
    // borrow days from the month before b
    let pm = b.month - 1, py = b.year;
    if (pm < 1) { pm = 12; py -= 1; }
    days += monthLen(py, pm);
  }
  if (months < 0) { years -= 1; months += 12; }
  return { years, months, days };
}

export function gregMonthLength(y, m) {
  return new Date(Date.UTC(y, m, 0)).getUTCDate();
}

export function gParts(d) {
  return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate() };
}

export function daysBetween(a, b) {
  return Math.round((b.getTime() - a.getTime()) / DAY);
}

export function addDays(d, n) {
  return new Date(d.getTime() + n * DAY);
}
