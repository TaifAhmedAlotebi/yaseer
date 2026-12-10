// Small helpers shared by tool scripts.
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const nf = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 });
const nf4 = new Intl.NumberFormat('en-US', { maximumFractionDigits: 4 });
export const fmt = (n, precise = false) => (Number.isFinite(n) ? (precise ? nf4 : nf).format(n) : '—');

/** Parse a number typed with Western or Arabic-Indic digits and Arabic separators. */
export function num(v) {
  if (v == null) return NaN;
  const s = String(v).trim()
    .replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
    .replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d))
    .replace(/٫/g, '.').replace(/[٬,\s]/g, '');
  if (s === '' || !/^-?\d*\.?\d+$/.test(s)) return NaN;
  return parseFloat(s);
}

/** Show a result panel. html = inner HTML. */
export function show(el, html, isError = false) {
  el.innerHTML = html;
  el.hidden = false;
  el.classList.toggle('err', isError);
}
export const err = (el, msg) => show(el, `<p class="big">${msg}</p>`, true);

/** Tabs: container with buttons [data-tab=x]; panels [data-panel=x]. */
export function tabs(root, onChange) {
  const btns = $$('[role=tab]', root);
  const select = (name) => {
    btns.forEach((b) => b.setAttribute('aria-selected', String(b.dataset.tab === name)));
    $$('[data-panel]', root).forEach((p) => (p.hidden = p.dataset.panel !== name));
    onChange?.(name);
  };
  btns.forEach((b) => b.addEventListener('click', () => select(b.dataset.tab)));
  return select;
}

export const plural = (n, [one, two, few, many]) => {
  // Arabic counting words for durations: يوم/يومان/أيام/يومًا
  if (n === 1) return one;
  if (n === 2) return two;
  const r = n % 100;
  if (r >= 3 && r <= 10) return `${fmt(n)} ${few}`;
  return `${fmt(n)} ${many}`;
};
export const years = (n) => (n === 0 ? '0 سنة' : plural(n, ['سنة واحدة', 'سنتان', 'سنوات', 'سنة']));
export const months = (n) => (n === 0 ? '0 شهر' : plural(n, ['شهر واحد', 'شهران', 'أشهر', 'شهرًا']));
export const days = (n) => (n === 0 ? '0 يوم' : plural(n, ['يوم واحد', 'يومان', 'أيام', 'يومًا']));
export const ymd = (o) => [o.years ? years(o.years) : '', o.months ? months(o.months) : '', o.days || (!o.years && !o.months) ? days(o.days) : ''].filter(Boolean).join(' و');
