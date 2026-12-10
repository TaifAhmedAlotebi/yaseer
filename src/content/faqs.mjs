// Short answer pages: the answer first, then the details that matter.
import { toGregorian, toHijri, hijriMonthLength, weekday, formatGregorian, formatHijri, daysBetween, todayUTC, utcDate, diffYMD, HIJRI_MONTHS } from '../assets/js/lib/hijri.js';
import { numberToWords } from '../assets/js/lib/tafqeet.js';

const today = todayUTC();
const th = toHijri(today);
const yStart = toGregorian(th.year, 1, 1), yNext = toGregorian(th.year + 1, 1, 1);
const ramYear = th.month < 9 || (th.month === 9 && th.day === 1) ? th.year : th.year + 1;
const ram = toGregorian(ramYear, 9, 1), fitr = toGregorian(ramYear, 10, 1);

function ageRow(a) {
  const b = utcDate(1990, 1, 1), at = utcDate(1990 + a, 1, 1);
  const h = diffYMD(toHijri(b), toHijri(at), hijriMonthLength);
  return `<tr><td>${a} سنة</td><td>${h.years} سنة${h.months ? ` و${h.months} ${h.months > 2 && h.months < 11 ? 'أشهر' : 'شهرًا'}` : ''}</td></tr>`;
}

const n2 = (x, d = 2) => Number(x.toFixed(d)).toLocaleString('en-US', { maximumFractionDigits: d });
function convRows(list, f, a, b, d = 2) {
  return list.map(v => `<tr><td>${v} ${a}</td><td>${n2(f(v), d)} ${b}</td></tr>`).join('');
}

export const faqs = [
  {
    slug: 'current-hijri-year', cat: 'dates', updated: '2026-12-10',
    title: `كم السنة الهجرية الحالية؟ ومتى تبدأ السنة الجديدة`,
    h1: 'كم السنة الهجرية الحالية؟',
    desc: `السنة الهجرية الحالية ${th.year} هـ حسب تقويم أم القرى. متى بدأت، ومتى تبدأ السنة ${th.year + 1} هـ، وكم يومًا فيها.`,
    keywords: ['السنة الهجرية الحالية', 'كم السنة الهجرية', 'العام الهجري'],
    tools: ['hijri-gregorian-converter', 'ramadan-countdown'], guides: ['hijri-year-table', 'hijri-months'], faqs: ['days-in-hijri-year'],
    answer: `<p>السنة الهجرية الحالية هي <strong>${th.year} هـ</strong>. بدأت يوم ${weekday(yStart)} ${formatGregorian(yStart)}، وتنتهي بنهاية ذي الحجة لتبدأ سنة <strong>${th.year + 1} هـ</strong> يوم ${weekday(yNext)} ${formatGregorian(yNext)} حسب تقويم أم القرى.</p>`,
    body: `<h2>تفاصيل السنة ${th.year} هـ</h2>
<ul><li>عدد أيامها في تقويم أم القرى: <b>${daysBetween(yStart, yNext)} يومًا</b>.</li><li>تاريخ تحديث هذه الصفحة: ${formatHijri(th)} الموافق ${formatGregorian(today)}.</li><li>السنة الهجرية تبدأ بشهر محرم وتنتهي بذي الحجة.</li></ul>
<h2>كيف تعرف السنة الهجرية من الميلادية بسرعة؟</h2>
<p>تقريبًا: الهجري ≈ (الميلادي − 622) × 33 ÷ 32. لكن بما أن السنة الهجرية تبدأ في منتصف السنة الميلادية تقريبًا هذه الأعوام، فكل سنة ميلادية تقع فيها سنتان هجريتان. لمعرفة تاريخ اليوم بدقة استخدم <a href="../../tools/hijri-gregorian-converter/">محول التاريخ</a>.</p>`
  },
  {
    slug: 'days-in-hijri-year', cat: 'dates', updated: '2026-12-10',
    title: 'كم يوم في السنة الهجرية؟ 354 أم 355',
    h1: 'كم يوم في السنة الهجرية؟',
    desc: 'السنة الهجرية 354 يومًا وأحيانًا 355، أي أقصر من الميلادية بنحو 11 يومًا. السبب، وعدد أيام السنة الحالية حسب أم القرى.',
    keywords: ['كم يوم في السنة الهجرية', 'عدد ايام السنة الهجرية'],
    tools: ['hijri-gregorian-converter', 'age-calculator'], guides: ['hijri-vs-gregorian', 'leap-year'], faqs: ['days-in-hijri-month', 'days-in-gregorian-year'],
    answer: `<p>السنة الهجرية <strong>354 يومًا</strong> في الغالب، وأحيانًا <strong>355 يومًا</strong>. والسنة الحالية ${th.year} هـ عدد أيامها ${daysBetween(yStart, yNext)} يومًا في تقويم أم القرى.</p>`,
    body: `<h2>لماذا هذا العدد؟</h2>
<p>السنة الهجرية 12 شهرًا قمريًا، والشهر القمري 29 أو 30 يومًا (متوسطه 29.53). 12 × 29.53 ≈ 354.37 يومًا. لذلك تأتي بعض السنوات 354 وبعضها 355.</p>
<h2>المقارنة مع السنة الميلادية</h2>
<div class="tbl-wrap"><table><thead><tr><th></th><th>الهجرية</th><th>الميلادية</th></tr></thead><tbody><tr><td>عدد الأيام</td><td>354 أو 355</td><td>365 أو 366</td></tr><tr><td>عدد الأسابيع</td><td>50 أسبوعًا و4 أو 5 أيام</td><td>52 أسبوعًا ويوم أو يومان</td></tr></tbody></table></div>
<p>الفرق نحو 11 يومًا، ولهذا تتقدم المناسبات الهجرية كل عام. جدول أطوال السنوات في <a href="../../guides/hijri-year-table/">جدول بدايات السنوات الهجرية</a>.</p>`
  },
  {
    slug: 'days-in-hijri-month', cat: 'dates', updated: '2026-12-10',
    title: 'كم يوم في الشهر الهجري؟ 29 أم 30 يومًا',
    h1: 'كم يوم في الشهر الهجري؟',
    desc: 'الشهر الهجري 29 أو 30 يومًا ولا يزيد عن ذلك. لماذا، وكيف تعرف عدد أيام الشهر الحالي، وعدد أيام أشهر السنة الحالية حسب أم القرى.',
    keywords: ['كم يوم في الشهر الهجري', 'الشهر الهجري 29 او 30'],
    tools: ['hijri-gregorian-converter', 'ramadan-countdown'], guides: ['hijri-months', 'umm-al-qura-calendar'], faqs: ['days-in-hijri-year'],
    answer: `<p>الشهر الهجري إما <strong>29 يومًا</strong> أو <strong>30 يومًا</strong>. الشهر الحالي (${HIJRI_MONTHS[th.month - 1]} ${th.year} هـ) عدده ${hijriMonthLength(th.year, th.month)} يومًا في تقويم أم القرى.</p>`,
    body: `<h2>لماذا لا يكون 31 يومًا؟</h2>
<p>الشهر الهجري يبدأ بظهور هلال جديد، والمدة بين هلالين متوسطها 29.53 يومًا. لذلك ينتهي الشهر بعد 29 يومًا إذا ثبت الهلال الجديد، وإلا يكتمل 30 يومًا.</p>
<h2>هل يوجد ترتيب ثابت؟</h2>
<p>في التقويم الهجري الجدولي تتناوب الأشهر بين 30 و29 تقريبًا. أما في تقويم أم القرى والرؤية فلا يوجد ترتيب ثابت، وقد يأتي شهران متتاليان بعدد الأيام نفسه. جدول السنة الحالية في <a href="../../guides/hijri-months/">دليل الأشهر الهجرية</a>.</p>`
  },
  {
    slug: 'days-in-gregorian-year', cat: 'dates', updated: '2026-12-10',
    title: 'كم يوم في السنة الميلادية؟ 365 أم 366',
    h1: 'كم يوم في السنة الميلادية؟',
    desc: 'السنة الميلادية 365 يومًا، والسنة الكبيسة 366 يومًا بإضافة 29 فبراير. كيف تعرف السنة الكبيسة، وعدد أيام كل شهر.',
    keywords: ['كم يوم في السنة', 'عدد ايام السنة الميلادية'],
    tools: ['date-difference-calculator'], guides: ['leap-year', 'gregorian-months-arabic'], faqs: ['weeks-in-year', 'days-in-hijri-year'],
    answer: `<p>السنة الميلادية <strong>365 يومًا</strong>، والسنة الكبيسة <strong>366 يومًا</strong> (يُضاف فيها يوم 29 فبراير). سنة ${today.getUTCFullYear()} عدد أيامها ${daysBetween(utcDate(today.getUTCFullYear(), 1, 1), utcDate(today.getUTCFullYear() + 1, 1, 1))} يومًا.</p>`,
    body: `<h2>توزيع الأيام على الأشهر</h2>
<p>7 أشهر من 31 يومًا (يناير، مارس، مايو، يوليو، أغسطس، أكتوبر، ديسمبر)، و4 أشهر من 30 يومًا (أبريل، يونيو، سبتمبر، نوفمبر)، وفبراير 28 يومًا أو 29 في السنة الكبيسة. 7 × 31 + 4 × 30 + 28 = 365.</p>
<h2>متى تكون السنة كبيسة؟</h2>
<p>إذا قبلت القسمة على 4، ما عدا سنوات القرون التي لا تقبل القسمة على 400. السنوات الكبيسة القادمة: 2028، 2032، 2036. التفاصيل في <a href="../../guides/leap-year/">دليل السنة الكبيسة</a>.</p>`
  },
  {
    slug: 'weeks-in-year', cat: 'dates', updated: '2026-12-10',
    title: 'كم أسبوع في السنة؟ 52 أسبوعًا وكم يومًا',
    h1: 'كم أسبوع في السنة؟',
    desc: 'السنة الميلادية 52 أسبوعًا ويوم واحد، والكبيسة 52 أسبوعًا ويومان. والسنة الهجرية 50 أسبوعًا و4 أو 5 أيام. مع طريقة الحساب.',
    keywords: ['كم اسبوع في السنة', 'عدد اسابيع السنة'],
    tools: ['date-difference-calculator'], guides: ['days-between-dates', 'day-of-week-from-date'], faqs: ['days-in-gregorian-year'],
    answer: `<p>السنة الميلادية <strong>52 أسبوعًا ويوم واحد</strong> (365 ÷ 7)، والسنة الكبيسة <strong>52 أسبوعًا ويومان</strong>. أما السنة الهجرية فـ <strong>50 أسبوعًا و4 أيام</strong> (أو 5 أيام إذا كانت 355 يومًا).</p>`,
    body: `<h2>الحساب</h2>
<div class="tbl-wrap"><table><thead><tr><th>السنة</th><th>الأيام</th><th>القسمة على 7</th></tr></thead><tbody>
<tr><td>ميلادية عادية</td><td>365</td><td>52 أسبوعًا + 1 يوم</td></tr><tr><td>ميلادية كبيسة</td><td>366</td><td>52 أسبوعًا + 2 يوم</td></tr><tr><td>هجرية (354)</td><td>354</td><td>50 أسبوعًا + 4 أيام</td></tr><tr><td>هجرية (355)</td><td>355</td><td>50 أسبوعًا + 5 أيام</td></tr>
</tbody></table></div>
<h2>نتيجة عملية</h2>
<p>بسبب اليوم الزائد، يتقدم يوم الأسبوع لأي تاريخ ميلادي يومًا واحدًا كل سنة (ويومين بعد 29 فبراير). فإذا كان عيد ميلادك هذا العام يوم أحد، فغالبًا يكون العام القادم يوم اثنين. ولحساب عدد الأسابيع بين تاريخين استخدم <a href="../../tools/date-difference-calculator/">حاسبة الفرق بين تاريخين</a>.</p>`
  },
  {
    slug: 'ramadan-start-date', cat: 'dates', updated: '2026-12-10',
    title: `متى يبدأ رمضان ${ramYear}؟ الموعد حسب تقويم أم القرى`,
    h1: `متى يبدأ رمضان ${ramYear} هـ؟`,
    desc: `أول أيام رمضان ${ramYear} هـ حسب تقويم أم القرى يوافق ${formatGregorian(ram)}، وعيد الفطر ${formatGregorian(fitr)}، مع تنبيه حول إعلان الرؤية.`,
    keywords: ['متى رمضان', 'موعد رمضان', 'بداية رمضان', `رمضان ${ramYear}`],
    tools: ['ramadan-countdown', 'hijri-gregorian-converter'], guides: ['umm-al-qura-calendar', 'hijri-months'], faqs: ['days-in-hijri-month'],
    answer: `<p>حسب تقويم أم القرى، يبدأ رمضان ${ramYear} هـ يوم <strong>${weekday(ram)} ${formatGregorian(ram)}</strong>، ويكون عيد الفطر يوم <strong>${weekday(fitr)} ${formatGregorian(fitr)}</strong>. البداية الفعلية تُعلن بعد تحري رؤية الهلال وقد تختلف بيوم.</p>`,
    body: `<h2>كم باقي على رمضان؟</h2>
<p>من تاريخ تحديث هذه الصفحة (${formatGregorian(today)}) يتبقى ${daysBetween(today, ram)} يومًا. للعد المباشر بالأيام والساعات افتح <a href="../../tools/ramadan-countdown/">عداد رمضان</a>.</p>
<h2>لماذا يتغير موعد رمضان كل سنة؟</h2>
<p>رمضان شهر قمري، والسنة الهجرية أقصر من الميلادية بنحو 11 يومًا، فيأتي رمضان كل عام مبكرًا بنحو 10 إلى 12 يومًا عن العام السابق.</p>
<div class="tbl-wrap"><table><thead><tr><th>السنة</th><th>1 رمضان (أم القرى)</th></tr></thead><tbody>
${[ramYear - 1, ramYear, ramYear + 1, ramYear + 2].map((y) => { const g = toGregorian(y, 9, 1); return `<tr><td>${y} هـ</td><td>${weekday(g)} ${formatGregorian(g)}</td></tr>`; }).join('')}
</tbody></table></div>`
  },
  {
    slug: 'hijri-age-from-gregorian', cat: 'dates', updated: '2026-12-10',
    title: 'كم عمري بالهجري إذا كان عمري بالميلادي 30 سنة؟',
    h1: 'كم عمري بالهجري إذا عرفت عمري بالميلادي؟',
    desc: 'اضرب عمرك الميلادي في 1.0307 لتقدير عمرك الهجري. جدول للأعمار من 18 إلى 60، وطريقة الحساب الدقيق من تاريخ الميلاد.',
    keywords: ['كم عمري بالهجري', 'تحويل العمر', 'العمر الهجري'],
    tools: ['age-calculator'], guides: ['hijri-vs-gregorian-age', 'calculate-age-manually'], faqs: ['days-in-hijri-year'],
    answer: `<p>اضرب عمرك بالميلادي في <strong>1.0307</strong>. مثلًا عمر 30 سنة ميلادية ≈ <strong>30.92 سنة هجرية</strong>، أي 30 سنة و11 شهرًا تقريبًا.</p>`,
    body: `<h2>جدول سريع (محسوب)</h2>
<div class="tbl-wrap"><table><thead><tr><th>العمر بالميلادي</th><th>العمر بالهجري تقريبًا</th></tr></thead><tbody>
${[18, 20, 25, 30, 35, 40, 50, 60].map(ageRow).join('')}
</tbody></table></div>
<p>القيم محسوبة لعمر تام يبدأ من 1 يناير، وقد يختلف الشهر بحسب تاريخ ميلادك الفعلي.</p>
<h2>للحساب الدقيق</h2>
<p>أدخل تاريخ ميلادك في <a href="../../tools/age-calculator/">حاسبة العمر</a> فتحصل على عمرك بالسنوات والأشهر والأيام في التقويمين.</p>`
  },
  {
    slug: 'remove-vat-from-price', cat: 'math', updated: '2026-12-10',
    title: 'كيف أعرف السعر قبل الضريبة؟ (استخراج 15% من المبلغ)',
    h1: 'كيف أعرف السعر قبل الضريبة من السعر الشامل؟',
    desc: 'اقسم السعر الشامل على 1.15 لتعرف السعر قبل ضريبة 15%، والضريبة هي الفرق. أمثلة جاهزة، ولماذا لا يصح ضرب السعر في 15%.',
    keywords: ['السعر قبل الضريبة', 'استخراج الضريبة', 'حذف الضريبة'],
    tools: ['vat-calculator', 'discount-calculator'], guides: ['vat-calculation'], faqs: [],
    answer: `<p>اقسم السعر الشامل على <strong>1.15</strong>. مثال: 230 ÷ 1.15 = <strong>200</strong> قبل الضريبة، والضريبة 30. ولنسبة 5% اقسم على 1.05.</p>`,
    body: `<h2>أمثلة</h2>
<div class="tbl-wrap"><table><thead><tr><th>السعر الشامل</th><th>قبل الضريبة (÷ 1.15)</th><th>الضريبة</th></tr></thead><tbody>
${[115, 230, 345, 1000, 2500].map((v) => `<tr><td>${v}</td><td>${(v / 1.15).toFixed(2)}</td><td>${(v - v / 1.15).toFixed(2)}</td></tr>`).join('')}
</tbody></table></div>
<h2>لماذا لا أطرح 15%؟</h2>
<p>الضريبة محسوبة على السعر قبلها، لا على الإجمالي. 230 − 15% = 195.5 وهذا خطأ، لأن 195.5 × 1.15 = 224.8 وليس 230. القسمة على 1.15 تعيدك للرقم الصحيح.</p>
<p>استخدم <a href="../../tools/vat-calculator/">حاسبة الضريبة</a> واختر "شامل الضريبة" لتحصل على الرقمين فورًا.</p>`
  },
  {
    slug: 'numbers-1-to-100-in-words', cat: 'text', updated: '2026-12-10',
    title: 'كتابة الأرقام من 1 إلى 100 بالحروف العربية (جدول كامل)',
    h1: 'كتابة الأرقام من 1 إلى 100 بالحروف',
    desc: 'جدول كامل بالأرقام من 1 إلى 100 مكتوبة بالحروف العربية بصيغة المذكر، مع ملاحظات على المؤنث وكتابة 11 و12 والعقود.',
    keywords: ['كتابة الارقام بالحروف', 'الارقام من 1 الى 100', 'الاعداد بالحروف'],
    tools: ['number-to-arabic-words'], guides: ['numbers-in-words-rules', 'cheque-amount-words'], faqs: [],
    answer: `<p>من 1 إلى 10: واحد، اثنان، ثلاثة، أربعة، خمسة، ستة، سبعة، ثمانية، تسعة، عشرة. والجدول الكامل حتى <strong>مائة</strong> بالأسفل (بصيغة المذكر، كما نعدّ الريالات أو الأيام).</p>`,
    body: `<div class="tbl-wrap"><table><thead><tr><th>الرقم</th><th>بالحروف</th><th>الرقم</th><th>بالحروف</th></tr></thead><tbody>
${Array.from({ length: 50 }, (_, i) => `<tr><td>${i + 1}</td><td>${numberToWords(i + 1)}</td><td>${i + 51}</td><td>${numberToWords(i + 51)}</td></tr>`).join('')}
</tbody></table></div>
<h2>مع المؤنث</h2>
<p>من 3 إلى 10 تُحذف التاء مع المؤنث: ثلاث ساعات، عشر دقائق. و11 و12 تصبحان: إحدى عشرة، اثنتا عشرة. القواعد كاملة في <a href="../../guides/numbers-in-words-rules/">دليل العدد والمعدود</a>، ولأي رقم آخر استخدم <a href="../../tools/number-to-arabic-words/">أداة التفقيط</a>.</p>`
  },
  {
    slug: 'excellent-gpa', cat: 'study', updated: '2026-12-10',
    title: 'كم المعدل الممتاز من 5 ومن 4؟ جدول التقديرات العامة',
    h1: 'كم المعدل الممتاز من 5 ومن 4؟',
    desc: 'المعدل الممتاز من 4.50 إلى 5 في نظام 5، ومن 3.50 إلى 4 في نظام 4. جدول التقديرات العامة (ممتاز، جيد جدًا، جيد، مقبول) في الجامعات السعودية.',
    keywords: ['المعدل الممتاز', 'تقدير ممتاز', 'تقدير جيد جدا'],
    tools: ['gpa-calculator'], guides: ['gpa-calculation', 'gpa-5-to-4'], faqs: [],
    answer: `<p>في نظام 5: <strong>ممتاز من 4.50 إلى 5.00</strong>. في نظام 4: <strong>ممتاز من 3.50 إلى 4.00</strong>. هذا هو التقسيم الشائع في لوائح الجامعات السعودية.</p>`,
    body: `<h2>التقديرات العامة</h2>
<div class="tbl-wrap"><table><thead><tr><th>التقدير العام</th><th>من 5</th><th>من 4</th></tr></thead><tbody>
<tr><td>ممتاز</td><td>4.50 – 5.00</td><td>3.50 – 4.00</td></tr><tr><td>جيد جدًا</td><td>3.75 – أقل من 4.50</td><td>2.75 – أقل من 3.50</td></tr><tr><td>جيد</td><td>2.75 – أقل من 3.75</td><td>1.75 – أقل من 2.75</td></tr><tr><td>مقبول</td><td>2.00 – أقل من 2.75</td><td>1.00 – أقل من 1.75</td></tr>
</tbody></table></div>
<p>لاحظ أن حدود نظام 4 أقل بنقطة واحدة من نظام 5، تمامًا كجدول نقاط المواد. الشرح في <a href="../../guides/gpa-5-to-4/">تحويل المعدل بين النظامين</a>.</p>
<h2>مرتبة الشرف</h2>
<p>كثير من الجامعات تمنح مرتبة الشرف الأولى أو الثانية للمعدلات العليا بشروط إضافية مثل عدم الرسوب في أي مادة وإنهاء الدراسة في المدة النظامية. الشروط تختلف بين الجامعات، فراجع لائحة جامعتك.</p>`
  },
  {
    slug: 'inch-to-cm', cat: 'units', updated: '2026-12-10',
    title: 'كم سنتيمتر في الإنش؟ تحويل الإنش إلى سم مع جدول',
    h1: 'كم سنتيمتر في الإنش؟',
    desc: 'الإنش الواحد = 2.54 سم بالضبط. جدول تحويل جاهز من 1 إلى 100 إنش، وطريقة حساب مقاس الشاشات والجوالات بالسنتيمتر.',
    keywords: ['الإنش كم سم', 'تحويل انش الى سم', 'البوصة كم سنتيمتر'],
    tools: ['unit-converter'], guides: ['length-units'], faqs: ['foot-to-meter'],
    answer: `<p>الإنش (البوصة) الواحد يساوي <strong>2.54 سنتيمتر بالضبط</strong>. لتحويل الإنش إلى سنتيمتر اضرب في 2.54، وللعكس اقسم على 2.54.</p>`,
    body: `<h2>جدول تحويل الإنش إلى سنتيمتر</h2>
<div class="tbl-wrap"><table><thead><tr><th>إنش</th><th>سنتيمتر</th></tr></thead><tbody>
${convRows([1, 2, 5, 6, 10, 12, 15, 24, 32, 43, 50, 55, 65, 75, 100], v => v * 2.54, 'إنش', 'سم')}
</tbody></table></div>
<h2>مقاس الشاشة بالإنش</h2>
<p>مقاس الشاشة يُقاس على <b>القطر</b> من زاوية إلى الزاوية المقابلة، وليس العرض. شاشة 55 إنش قطرها ${n2(55 * 2.54, 1)} سم، أما عرضها الفعلي في نسبة 16:9 فحوالي ${n2(55 * 2.54 * 16 / Math.hypot(16, 9), 1)} سم.</p>
<h2>من أين جاء الرقم 2.54؟</h2>
<p>في عام 1959 اتفقت الدول الناطقة بالإنجليزية على تعريف الياردة الدولية بـ 0.9144 متر، ومنها صار الإنش (جزء من 36 من الياردة) يساوي 2.54 سم بالضبط. لذلك التحويل ليس تقريبيًا.</p>
<p>لتحويل أي رقم آخر استخدم <a href="../../tools/unit-converter/?c=length&f=in&t=cm&v=1">محول الوحدات</a>.</p>`
  },
  {
    slug: 'foot-to-meter', cat: 'units', updated: '2026-12-10',
    title: 'كم متر في القدم؟ تحويل القدم إلى متر مع جدول',
    h1: 'كم متر في القدم؟',
    desc: 'القدم الواحد = 0.3048 متر بالضبط، أي 30.48 سم. جدول تحويل للأطوال الشائعة وطريقة تحويل الطول من قدم وإنش إلى سنتيمتر.',
    keywords: ['القدم كم متر', 'تحويل قدم الى متر', 'الطول بالقدم'],
    tools: ['unit-converter'], guides: ['length-units', 'area-units'], faqs: ['inch-to-cm'],
    answer: `<p>القدم الواحد يساوي <strong>0.3048 متر بالضبط</strong>، أي 30.48 سم. القدم فيه 12 إنش. وللعكس: المتر الواحد يساوي تقريبًا ${n2(1 / 0.3048, 4)} قدم.</p>`,
    body: `<h2>جدول تحويل القدم إلى متر</h2>
<div class="tbl-wrap"><table><thead><tr><th>قدم</th><th>متر</th></tr></thead><tbody>
${convRows([1, 2, 3, 5, 6, 10, 20, 50, 100, 1000, 10000, 35000], v => v * 0.3048, 'قدم', 'م', 3)}
</tbody></table></div>
<h2>تحويل طول الشخص من قدم وإنش</h2>
<p>الطول يُكتب أحيانًا مثل 5′10″ أي 5 أقدام و10 إنشات. حوّل الأقدام إلى إنشات (5 × 12 = 60) ثم أضف الإنشات (70 إنش) واضرب في 2.54: النتيجة <b>${n2(70 * 2.54, 1)} سم</b>.</p>
<h2>القدم المربع</h2>
<p>في المساحات لا تضرب في 0.3048 بل في مربعه: القدم المربع = ${n2(0.3048 ** 2, 5)} م². شقة مساحتها 1000 قدم مربع تساوي حوالي ${n2(1000 * 0.3048 ** 2, 1)} م². التفاصيل في <a href="../../guides/area-units/">دليل وحدات المساحة</a>.</p>`
  },
  {
    slug: 'pound-to-kg', cat: 'units', updated: '2026-12-10',
    title: 'كم كيلو في الباوند؟ تحويل الرطل إلى كيلوغرام مع جدول',
    h1: 'كم كيلو في الباوند؟',
    desc: 'الباوند (الرطل) = 0.45359237 كيلوغرام بالضبط. جدول تحويل للأوزان الشائعة وطريقة سريعة للحساب الذهني.',
    keywords: ['الباوند كم كيلو', 'تحويل باوند الى كيلو', 'الرطل كم كيلو'],
    tools: ['unit-converter'], guides: [], faqs: ['inch-to-cm'],
    answer: `<p>الباوند (الرطل الدولي، lb) يساوي <strong>0.45359237 كيلوغرام بالضبط</strong>، أي تقريبًا 454 غرامًا. والكيلوغرام يساوي تقريبًا ${n2(1 / 0.45359237, 3)} باوند.</p>`,
    body: `<h2>جدول تحويل الباوند إلى كيلو</h2>
<div class="tbl-wrap"><table><thead><tr><th>باوند</th><th>كيلوغرام</th></tr></thead><tbody>
${convRows([1, 2, 5, 10, 20, 50, 100, 150, 180, 200, 250], v => v * 0.45359237, 'باوند', 'كغ')}
</tbody></table></div>
<h2>طريقة ذهنية سريعة</h2>
<p>اقسم الباوند على 2 ثم اطرح 10% من الناتج. مثال: 180 باوند ÷ 2 = 90، ناقص 9 = <b>81 كغ</b>، والقيمة الدقيقة ${n2(180 * 0.45359237)} كغ. الخطأ في هذه الطريقة أقل من 1%.</p>
<h2>الأونصة</h2>
<p>الباوند فيه 16 أونصة، والأونصة العادية = ${n2(0.45359237 / 16 * 1000, 2)} غرام. انتبه: أونصة الذهب (الأونصة التروي) مختلفة وتساوي 31.1035 غرام.</p>
<p>للتحويل بين أي وحدتي وزن استخدم <a href="../../tools/unit-converter/?c=weight&f=lb&t=kg&v=1">محول الوحدات</a>.</p>`
  }
];
