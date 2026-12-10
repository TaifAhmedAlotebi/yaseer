import { $, fmt } from '../lib/ui.js';

const ta = $('#wc-text');
const KEY = 'yaseer-wc';

function stats(t) {
  const clean = t.replace(/[ً-ٰٟ]/g, ''); // ignore Arabic diacritics in letter counts
  const words = (t.match(/[\p{L}\p{N}][\p{L}\p{N}\p{M}'’ـ-]*/gu) || []).length;
  const chars = [...t].length;
  const noSpace = [...t.replace(/\s/g, '')].length;
  const arabic = (clean.match(/[ء-يٱ-ۓ]/g) || []).length;
  const latin = (t.match(/[A-Za-z]/g) || []).length;
  const sentences = t.trim() ? (t.match(/[^.!?؟…\n]+[.!?؟…]+|[^.!?؟…\n]+$/gm) || []).filter((s) => s.trim()).length : 0;
  const paras = t.split(/\n\s*\n|\n/).filter((p) => p.trim()).length;
  const readMin = words / 200; // estimate
  return { words, chars, noSpace, arabic, latin, sentences, paras, readMin };
}

function render() {
  const s = stats(ta.value);
  $('#wc-words').textContent = fmt(s.words);
  $('#wc-chars').textContent = fmt(s.chars);
  $('#wc-nospace').textContent = fmt(s.noSpace);
  $('#wc-sent').textContent = fmt(s.sentences);
  $('#wc-para').textContent = fmt(s.paras);
  $('#wc-read').textContent = s.words ? (s.readMin < 1 ? 'أقل من دقيقة' : `${Math.round(s.readMin)} دقيقة`) : '0';
  $('#wc-ar').textContent = fmt(s.arabic);
  $('#wc-x').textContent = `${fmt(s.chars)} / 280`;
  $('#wc-x').parentElement.style.borderColor = s.chars > 280 ? 'var(--danger)' : '';
  try { localStorage.setItem(KEY, ta.value); } catch {}
}

try { ta.value = localStorage.getItem(KEY) || ''; } catch {}
ta.addEventListener('input', render);
$('#wc-clear').addEventListener('click', () => { ta.value = ''; render(); ta.focus(); });
$('#wc-strip').addEventListener('click', () => { ta.value = ta.value.replace(/[ً-ٰٟ]/g, '').replace(/ـ/g, ''); render(); });
render();
