// Global UI: mobile menu, site search, "today" widget. ~3 KB, no dependencies.
import { toHijri, todayUTC, formatHijri, formatGregorian, weekday } from './lib/hijri.js';

const base = document.body.dataset.base || '/';

// Mobile menu
const menuBtn = document.querySelector('.menu-btn');
const mnav = document.getElementById('mnav');
if (menuBtn && mnav) {
  menuBtn.addEventListener('click', () => {
    const open = mnav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
}

// Today widget (home page)
const today = document.querySelector('[data-today]');
if (today) {
  const d = todayUTC();
  today.querySelector('[data-hijri]').textContent = formatHijri(toHijri(d));
  today.querySelector('[data-greg]').textContent = formatGregorian(d);
  today.querySelector('[data-weekday]').textContent = 'اليوم ' + weekday(d);
}

// Search
const norm = (s) => String(s || '').toLowerCase()
  .replace(/[ً-ٰٟـ]/g, '')
  .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
  .replace(/^ال|\sال/g, ' ').replace(/\s+/g, ' ').trim();

let index = null;
async function loadIndex() {
  if (index) return index;
  const res = await fetch(base + 'search.json');
  const data = await res.json();
  index = data.map((x) => ({ ...x, n: norm(`${x.t} ${x.d} ${x.k}`), nt: norm(x.t) }));
  return index;
}

function search(q, list) {
  const terms = norm(q).split(' ').filter(Boolean);
  if (!terms.length) return [];
  return list
    .map((x) => {
      let score = 0;
      for (const t of terms) {
        if (x.nt.includes(t)) score += 3;
        else if (x.n.includes(t)) score += 1;
        else if (t.length > 3 && x.n.includes(t.slice(0, -1))) score += 0.5;
        else return null;
      }
      if (x.y === 'أداة') score += 0.5;
      return { x, score };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score)
    .slice(0, 8)
    .map((r) => r.x);
}

function bindSearch(input) {
  const box = input.parentElement.querySelector('.s-results');
  let active = -1;
  const render = (items, q) => {
    active = -1;
    if (!q.trim()) { box.hidden = true; return; }
    box.innerHTML = items.length
      ? items.map((x) => `<li><a href="${x.u}">${x.t}<small>${x.y} · ${x.d}</small></a></li>`).join('')
      : '<li class="s-empty">لا توجد نتائج. جرّب كلمة أخرى مثل: هجري، نسبة، معدل.</li>';
    box.hidden = false;
  };
  input.addEventListener('focus', loadIndex, { once: true });
  input.addEventListener('input', async () => render(search(input.value, await loadIndex()), input.value));
  input.addEventListener('keydown', (e) => {
    const links = [...box.querySelectorAll('a')];
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      if (!links.length) return;
      e.preventDefault();
      active = (active + (e.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length;
      links.forEach((a, i) => a.classList.toggle('active', i === active));
    } else if (e.key === 'Enter') {
      const target = links[active] || links[0];
      if (target) { e.preventDefault(); location.href = target.href; }
    } else if (e.key === 'Escape') {
      box.hidden = true; closeDlg();
    }
  });
  document.addEventListener('click', (e) => { if (!input.parentElement.contains(e.target)) box.hidden = true; });
}
document.querySelectorAll('[data-search]').forEach(bindSearch);

const dlg = document.querySelector('.search-dlg');
function closeDlg() { dlg?.classList.remove('open'); }
document.querySelectorAll('[data-open-search]').forEach((b) => b.addEventListener('click', () => {
  dlg.classList.add('open');
  dlg.querySelector('input').focus();
}));
dlg?.addEventListener('click', (e) => { if (e.target === dlg) closeDlg(); });
document.addEventListener('keydown', (e) => {
  if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); dlg.classList.add('open'); dlg.querySelector('input').focus(); }
});

// Copy buttons: <button data-copy="#selector">
document.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-copy]');
  if (!b) return;
  const el = document.querySelector(b.dataset.copy);
  const text = el?.value ?? el?.textContent ?? '';
  if (!text.trim()) return;
  try {
    await navigator.clipboard.writeText(text.trim());
    const old = b.textContent; b.textContent = 'تم النسخ ✓'; setTimeout(() => (b.textContent = old), 1500);
  } catch { /* clipboard unavailable */ }
});
