// Arabic number-to-words (تفقيط) following the common cheque/invoice convention.
// Supports integers up to 999,999,999,999,999 and two/three-digit fractional sub-units.

const ONES_M = ['', 'واحد', 'اثنان', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة', 'عشرة'];
const ONES_F = ['', 'واحدة', 'اثنتان', 'ثلاث', 'أربع', 'خمس', 'ست', 'سبع', 'ثماني', 'تسع', 'عشر'];
const TENS = ['', 'عشرة', 'عشرون', 'ثلاثون', 'أربعون', 'خمسون', 'ستون', 'سبعون', 'ثمانون', 'تسعون'];
const HUNDREDS = ['', 'مائة', 'مئتان', 'ثلاثمائة', 'أربعمائة', 'خمسمائة', 'ستمائة', 'سبعمائة', 'ثمانمائة', 'تسعمائة'];

// Scale words: [singular, dual, plural (3-10), accusative singular (11-99)]
const SCALES = [
  null,
  ['ألف', 'ألفان', 'آلاف', 'ألفًا'],
  ['مليون', 'مليونان', 'ملايين', 'مليونًا'],
  ['مليار', 'ملياران', 'مليارات', 'مليارًا'],
  ['تريليون', 'تريليونان', 'تريليونات', 'تريليونًا']
];

/** Words for 1..999. fem = feminine counted noun. */
function belowThousand(n, fem) {
  const h = Math.floor(n / 100);
  const r = n % 100;
  const parts = [];
  if (h) parts.push(HUNDREDS[h]);
  if (r) {
    const ones = fem ? ONES_F : ONES_M;
    if (r <= 10) {
      parts.push(r === 10 ? (fem ? 'عشر' : 'عشرة') : ones[r]);
    } else if (r < 20) {
      const u = r % 10;
      if (u === 1) parts.push(fem ? 'إحدى عشرة' : 'أحد عشر');
      else if (u === 2) parts.push(fem ? 'اثنتا عشرة' : 'اثنا عشر');
      else parts.push(`${ones[u]} ${fem ? 'عشرة' : 'عشر'}`);
    } else {
      const t = Math.floor(r / 10);
      const u = r % 10;
      if (u === 0) parts.push(TENS[t]);
      else if (u === 1) parts.push(`${fem ? 'إحدى' : 'واحد'} و${TENS[t]}`);
      else parts.push(`${ones[u]} و${TENS[t]}`);
    }
  }
  return parts.join(' و');
}

/** Integer to Arabic words (no counted noun). */
export function numberToWords(num, { fem = false, noun = false } = {}) {
  if (typeof num === 'bigint') num = Number(num);
  if (!Number.isFinite(num) || num < 0 || !Number.isInteger(num)) return '';
  if (num === 0) return 'صفر';
  if (num > 999999999999999) return '';
  const groups = [];
  let n = num;
  while (n > 0) { groups.push(n % 1000); n = Math.floor(n / 1000); }
  const words = [];
  const lowest = groups.findIndex((g) => g !== 0);
  for (let i = groups.length - 1; i >= 0; i--) {
    const g = groups[i];
    if (!g) continue;
    if (i === 0) {
      words.push(belowThousand(g, fem));
    } else {
      const s = SCALES[i];
      const r = g % 100;
      if (g === 1) words.push(s[0]);
      else if (g === 2) words.push(s[1]);
      else if (r >= 3 && r <= 10) words.push(`${belowThousand(g, false)} ${s[2]}`);
      // "أحد عشر ألفًا" but "أحد عشر ألف ريال" when a counted noun follows directly.
      else if (r >= 11 && r <= 99) words.push(`${belowThousand(g, false)} ${noun && i === lowest ? s[0] : s[3]}`);
      else words.push(`${belowThousand(g, false)} ${s[0]}`);
    }
  }
  return words.join(' و');
}

// Currency definitions. forms: [single, dual, plural 3-10, tamyeez 11-99 (accusative), base for 100+]
export const CURRENCIES = {
  SAR: { label: 'ريال سعودي', main: { fem: false, forms: ['ريال', 'ريالان', 'ريالات', 'ريالًا', 'ريال'], suffix: 'سعودي', suffixPl: 'سعودية' }, sub: { fem: true, forms: ['هللة', 'هللتان', 'هللات', 'هللة', 'هللة'] }, subDigits: 2 },
  AED: { label: 'درهم إماراتي', main: { fem: false, forms: ['درهم', 'درهمان', 'دراهم', 'درهمًا', 'درهم'], suffix: 'إماراتي', suffixPl: 'إماراتية' }, sub: { fem: false, forms: ['فلس', 'فلسان', 'فلوس', 'فلسًا', 'فلس'] }, subDigits: 2 },
  KWD: { label: 'دينار كويتي', main: { fem: false, forms: ['دينار', 'ديناران', 'دنانير', 'دينارًا', 'دينار'], suffix: 'كويتي', suffixPl: 'كويتية' }, sub: { fem: false, forms: ['فلس', 'فلسان', 'فلوس', 'فلسًا', 'فلس'] }, subDigits: 3 },
  QAR: { label: 'ريال قطري', main: { fem: false, forms: ['ريال', 'ريالان', 'ريالات', 'ريالًا', 'ريال'], suffix: 'قطري', suffixPl: 'قطرية' }, sub: { fem: false, forms: ['درهم', 'درهمان', 'دراهم', 'درهمًا', 'درهم'] }, subDigits: 2 },
  EGP: { label: 'جنيه مصري', main: { fem: false, forms: ['جنيه', 'جنيهان', 'جنيهات', 'جنيهًا', 'جنيه'], suffix: 'مصري', suffixPl: 'مصرية' }, sub: { fem: false, forms: ['قرش', 'قرشان', 'قروش', 'قرشًا', 'قرش'] }, subDigits: 2 },
  USD: { label: 'دولار أمريكي', main: { fem: false, forms: ['دولار', 'دولاران', 'دولارات', 'دولارًا', 'دولار'], suffix: 'أمريكي', suffixPl: 'أمريكية' }, sub: { fem: false, forms: ['سنت', 'سنتان', 'سنتات', 'سنتًا', 'سنت'] }, subDigits: 2 }
};

/** Pick the counted-noun form for a number per Arabic agreement rules (simplified, cheque style). */
function countedForm(n, forms) {
  const r = n % 100;
  if (n === 1) return { pre: false, word: forms[0] };
  if (n === 2) return { pre: false, word: forms[1] };
  if (r >= 3 && r <= 10) return { pre: true, word: forms[2] };
  if (r >= 11 && r <= 99) return { pre: true, word: forms[3] };
  return { pre: true, word: forms[4] };
}

function withNoun(n, unit, adj = '') {
  const f = countedForm(n, unit.forms);
  const a = adj ? ' ' + adj : '';
  if (!f.pre) {
    // "ريال سعودي واحد" / "ريالان سعوديان" style
    return n === 1 ? `${f.word}${a} ${unit.fem ? 'واحدة' : 'واحد'}` : f.word + a;
  }
  return `${numberToWords(n, { fem: unit.fem, noun: true })} ${f.word}${a}`;
}

/**
 * Amount to words with currency, e.g. 1250.5 SAR ->
 * "ألف ومئتان وخمسون ريالًا سعوديًا وخمسون هللة"
 */
export function amountToWords(value, code = 'SAR', { cheque = true, nationality = true } = {}) {
  const cur = CURRENCIES[code];
  if (!cur) return '';
  const str = String(value).trim().replace(/,/g, '');
  if (!/^\d+(\.\d+)?$/.test(str)) return '';
  const [intStr, fracStr = ''] = str.split('.');
  const intPart = Number(intStr);
  if (intPart > 999999999999999) return '';
  const subRaw = (fracStr + '000').slice(0, cur.subDigits);
  const sub = Number(subRaw);
  const parts = [];
  if (intPart > 0) {
    parts.push(withNoun(intPart, cur.main, nationality ? nationalityAdj(intPart, cur.main) : ''));
  }
  if (sub > 0) parts.push(withNoun(sub, cur.sub));
  if (!parts.length) parts.push(`صفر ${cur.main.forms[4]}`);
  const body = parts.join(' و');
  return cheque ? `فقط ${body} لا غير` : body;
}

function nationalityAdj(n, unit) {
  const r = n % 100;
  if (n === 2) return unit.suffix + 'ان';
  if (r >= 3 && r <= 10) return unit.suffixPl;
  if (r >= 11 && r <= 99) return unit.suffix + 'ًا';
  return unit.suffix;
}
