import { $, show, err, num, fmt } from '../lib/ui.js';

const out = $('#vat-out');
const rateSel = $('#vat-rate'), custom = $('#vat-custom');

function rate() {
  return rateSel.value === 'custom' ? num(custom.value) : num(rateSel.value);
}

function calc() {
  custom.parentElement.hidden = rateSel.value !== 'custom';
  const a = num($('#vat-amount').value), r = rate();
  const mode = document.querySelector('input[name=vat-mode]:checked').value;
  if (!$('#vat-amount').value.trim()) { out.hidden = true; return; }
  if (!Number.isFinite(a) || a < 0) return err(out, 'أدخل مبلغًا صحيحًا.');
  if (!Number.isFinite(r) || r < 0 || r > 100) return err(out, 'أدخل نسبة ضريبة بين 0 و100.');
  let net, tax, gross, formula;
  if (mode === 'add') {
    net = a; tax = a * r / 100; gross = net + tax;
    formula = `${fmt(a)} × ${fmt(r)} ÷ 100 = ${fmt(tax)}`;
  } else {
    gross = a; net = a / (1 + r / 100); tax = gross - net;
    formula = `${fmt(a)} ÷ ${fmt(1 + r / 100, true)} = ${fmt(net)}`;
  }
  show(out, `<div class="stats">
    <div class="stat"><b>${fmt(net)}</b><span>المبلغ قبل الضريبة</span></div>
    <div class="stat"><b>${fmt(tax)}</b><span>قيمة الضريبة (${fmt(r)}%)</span></div>
    <div class="stat"><b>${fmt(gross)}</b><span>الإجمالي شامل الضريبة</span></div>
  </div><p class="sub" style="margin-top:10px">الحساب: <bdi class="num">${formula}</bdi></p>`);
}

document.querySelectorAll('#tool input, #tool select').forEach((i) => i.addEventListener('input', calc));
calc();
