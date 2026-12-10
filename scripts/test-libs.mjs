// Unit tests for the calendar and number-to-words libraries (node scripts/test-libs.mjs).
import assert from 'node:assert/strict';
import * as H from '../src/assets/js/lib/hijri.js';
import { numberToWords as w, amountToWords as a } from '../src/assets/js/lib/tafqeet.js';

// Round-trip every 3rd day across the whole supported range.
let n = 0;
for (let t = H.utcDate(1883, 1, 1).getTime(); t < H.utcDate(2170, 1, 1).getTime(); t += 86400000 * 3, n++) {
  const h = H.toHijri(new Date(t));
  assert.equal(H.toGregorian(h.year, h.month, h.day).getTime(), t);
}
// Known Umm al-Qura dates
assert.equal(H.isoDate(H.toGregorian(1447, 1, 1)), '2025-06-26');
assert.equal(H.isoDate(H.toGregorian(1447, 9, 1)), '2026-02-18');
assert.equal(H.isoDate(H.toGregorian(1448, 9, 1)), '2027-02-08');
assert.equal(H.isValidHijri(1448, 9, 30), false);
assert.deepEqual(H.diffYMD({ year: 2000, month: 3, day: 15 }, { year: 2026, month: 12, day: 10 }, H.gregMonthLength), { years: 26, months: 8, days: 25 });

const cases = { 0: 'صفر', 11: 'أحد عشر', 12: 'اثنا عشر', 21: 'واحد وعشرون', 200: 'مئتان', 2500: 'ألفان وخمسمائة', 3000: 'ثلاثة آلاف', 11000: 'أحد عشر ألفًا', 3500000: 'ثلاثة ملايين وخمسمائة ألف' };
for (const [k, v] of Object.entries(cases)) assert.equal(w(+k), v);
assert.equal(a('1'), 'فقط ريال سعودي واحد لا غير');
assert.equal(a('2'), 'فقط ريالان سعوديان لا غير');
assert.equal(a('5'), 'فقط خمسة ريالات سعودية لا غير');
assert.equal(a('15'), 'فقط خمسة عشر ريالًا سعوديًا لا غير');
assert.equal(a('250000'), 'فقط مئتان وخمسون ألف ريال سعودي لا غير');
assert.equal(a('1250.50'), 'فقط ألف ومئتان وخمسون ريالًا سعوديًا وخمسون هللة لا غير');
assert.equal(a('3.03'), 'فقط ثلاثة ريالات سعودية وثلاث هللات لا غير');
assert.equal(a('12.345', 'KWD'), 'فقط اثنا عشر دينارًا كويتيًا وثلاثمائة وخمسة وأربعون فلسًا لا غير');
console.log(`Library tests passed (${n} calendar round-trips).`);
