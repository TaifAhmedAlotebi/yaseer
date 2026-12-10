import { amountToWords, numberToWords } from '../lib/tafqeet.js';
import { $, show, err } from '../lib/ui.js';

const res = $('#tf-result');

function run() {
  const raw = $('#tf-num').value.trim()
    .replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/٫/g, '.').replace(/[,٬\s]/g, '');
  const cur = $('#tf-cur').value;
  if (!raw) { res.hidden = true; return; }
  if (!/^\d+(\.\d+)?$/.test(raw)) return err(res, 'أدخل رقمًا موجبًا فقط (يمكن استخدام الفاصلة العشرية للهللات).');
  if (raw.split('.')[0].length > 15) return err(res, 'أكبر رقم مدعوم هو 999 تريليون.');
  let text;
  if (cur === 'none') {
    const [i, f] = raw.split('.');
    text = numberToWords(Number(i)) + (f && Number(f) ? ` فاصلة ${numberToWords(Number(f))}` : '');
  } else {
    text = amountToWords(raw, cur, { cheque: $('#tf-cheque').checked, nationality: $('#tf-nat').checked });
  }
  res.hidden = false; res.classList.remove('err');
  res.innerHTML = `<div class="copy-out"><output id="tf-out">${text}</output><button type="button" class="btn ghost sm" data-copy="#tf-out">نسخ</button></div>`;
}

['#tf-num', '#tf-cur', '#tf-cheque', '#tf-nat'].forEach((s) => $(s).addEventListener('input', run));
run();
