import { $, $$, show, err, num, fmt } from '../lib/ui.js';

// Grade points as used by most Saudi universities.
const SCALES = {
  5: [['A+', 5], ['A', 4.75], ['B+', 4.5], ['B', 4], ['C+', 3.5], ['C', 3], ['D+', 2.5], ['D', 2], ['F', 1]],
  4: [['A+', 4], ['A', 3.75], ['B+', 3.5], ['B', 3], ['C+', 2.5], ['C', 2], ['D+', 1.5], ['D', 1], ['F', 0]]
};
const LABEL = { 'A+': 'ممتاز مرتفع', A: 'ممتاز', 'B+': 'جيد جدًا مرتفع', B: 'جيد جدًا', 'C+': 'جيد مرتفع', C: 'جيد', 'D+': 'مقبول مرتفع', D: 'مقبول', F: 'راسب' };

function rating(g, scale) {
  // General rating thresholds (common Saudi regulation)
  const t = scale === 5 ? [4.5, 3.75, 2.75, 2] : [3.5, 2.75, 1.75, 1];
  if (g >= t[0]) return 'ممتاز';
  if (g >= t[1]) return 'جيد جدًا';
  if (g >= t[2]) return 'جيد';
  if (g >= t[3]) return 'مقبول';
  return 'أقل من الحد الأدنى للتخرج';
}

const list = $('#gpa-courses');
const scaleSel = $('#gpa-scale');
const out = $('#gpa-out');

function gradeOptions(selected) {
  return SCALES[scaleSel.value].map(([g, p]) => `<option value="${g}"${g === selected ? ' selected' : ''}>${g} — ${LABEL[g]} (${p})</option>`).join('');
}

function addRow(grade = 'A', hours = 3) {
  const i = list.children.length + 1;
  const row = document.createElement('div');
  row.className = 'course';
  row.innerHTML = `<div class="field" style="margin:0"><label for="g${i}">تقدير المادة ${i}</label><select id="g${i}" data-grade>${gradeOptions(grade)}</select></div>
  <div class="field" style="margin:0"><label for="h${i}">الساعات</label><input id="h${i}" type="number" inputmode="numeric" min="0" max="12" value="${hours}" data-hours></div>
  <button type="button" class="del" aria-label="حذف المادة ${i}">×</button>`;
  row.querySelector('.del').addEventListener('click', () => { row.remove(); calc(); });
  list.append(row);
}

function calc() {
  const scale = +scaleSel.value;
  const pts = Object.fromEntries(SCALES[scale]);
  let hrs = 0, total = 0;
  for (const r of $$('.course', list)) {
    const h = num(r.querySelector('[data-hours]').value);
    if (!Number.isFinite(h) || h < 0) return err(out, 'أدخل عدد ساعات صحيحًا لكل مادة.');
    hrs += h; total += h * pts[r.querySelector('[data-grade]').value];
  }
  if (!hrs) return err(out, 'أضف مادة واحدة على الأقل بعدد ساعات أكبر من صفر.');
  const sem = total / hrs;
  const pg = $('#gpa-prev').value.trim(), ph = $('#gpa-prev-h').value.trim();
  let cumHtml = '';
  if (pg && ph) {
    const g = num(pg), h = num(ph);
    if (!Number.isFinite(g) || g < 0 || g > scale || !Number.isFinite(h) || h < 0) return err(out, `المعدل السابق يجب أن يكون بين 0 و${scale}، والساعات رقمًا موجبًا.`);
    const cum = (g * h + total) / (h + hrs);
    cumHtml = `<p class="sub" style="margin-top:12px">المعدل التراكمي الجديد</p><p class="big">${cum.toFixed(2)} من ${scale}</p><p class="sub">التقدير العام: ${rating(cum, scale)} · مجموع الساعات: ${fmt(h + hrs)}</p>`;
  }
  show(out, `<p class="sub">المعدل الفصلي</p><p class="big">${sem.toFixed(2)} من ${scale}</p><p class="sub">التقدير العام: ${rating(sem, scale)} · الساعات: ${fmt(hrs)} · مجموع النقاط: ${fmt(total)}</p>${cumHtml}`);
}

scaleSel.addEventListener('change', () => {
  $$('[data-grade]', list).forEach((s) => { const v = s.value; s.innerHTML = gradeOptions(v); });
  $('#gpa-prev').max = scaleSel.value;
  calc();
});
$('#gpa-add').addEventListener('click', () => { addRow('B', 3); calc(); });
$('#tool').addEventListener('input', calc);
[['A+', 3], ['A', 4], ['B+', 3], ['B', 2]].forEach(([g, h]) => addRow(g, h));
calc();
