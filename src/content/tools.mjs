// Tool definitions: UI markup + original explanatory content.
import { HIJRI_MONTHS } from '../assets/js/lib/hijri.js';

const monthOpts = HIJRI_MONTHS.map((m, i) => `<option value="${i + 1}">${i + 1} — ${m}</option>`).join('');
const dayOpts = Array.from({ length: 30 }, (_, i) => `<option value="${i + 1}">${i + 1}</option>`).join('');
const hijriInputs = (p, label) => `<div class="lbl" style="font-size:.88rem;font-weight:700;color:var(--ink-2);margin-bottom:6px">${label}</div>
<div class="row c3 stack-sm">
  <div class="field"><label for="${p}-day">اليوم</label><select id="${p}-day">${dayOpts}</select></div>
  <div class="field"><label for="${p}-month">الشهر</label><select id="${p}-month">${monthOpts}</select></div>
  <div class="field"><label for="${p}-year">السنة</label><input id="${p}-year" type="number" inputmode="numeric" min="1300" max="1600" placeholder="مثال: 1420"></div>
</div>`;

const tabsHtml = (items) => `<div class="tabs" role="tablist">${items.map(([k, l], i) => `<button type="button" role="tab" data-tab="${k}" aria-selected="${i === 0}">${l}</button>`).join('')}</div>`;

export const tools = [
  {
    slug: 'hijri-gregorian-converter', cat: 'dates', icon: 'calendar', updated: '2026-12-10',
    short: 'تحويل التاريخ هجري ميلادي',
    cardDesc: 'حوّل أي تاريخ بين الهجري (أم القرى) والميلادي مع اليوم.',
    title: 'تحويل التاريخ من هجري إلى ميلادي والعكس (تقويم أم القرى)',
    h1: 'تحويل التاريخ من هجري إلى ميلادي والعكس',
    desc: 'محول تاريخ دقيق بتقويم أم القرى: حوّل من هجري إلى ميلادي ومن ميلادي إلى هجري، واعرف اليوم الموافق وعدد أيام الشهر الهجري. مجاني وفوري.',
    lead: 'اختر اتجاه التحويل وأدخل التاريخ. النتيجة تظهر فورًا مع اسم اليوم، وتعتمد على تقويم أم القرى المعتمد رسميًا في السعودية.',
    keywords: ['هجري', 'ميلادي', 'تحويل التاريخ', 'محول التاريخ', 'ام القرى', 'التاريخ اليوم', 'hijri'],
    tools: ['age-calculator', 'date-difference-calculator', 'ramadan-countdown'],
    guides: ['hijri-vs-gregorian', 'hijri-months', 'umm-al-qura-calendar', 'hijri-year-table'],
    faqs: ['current-hijri-year', 'days-in-hijri-month'],
    ui: `${tabsHtml([['g2h', 'من ميلادي إلى هجري'], ['h2g', 'من هجري إلى ميلادي']])}
    <div data-panel="g2h"><div class="field"><label for="g-date">التاريخ الميلادي</label><input id="g-date" type="date" min="1883-01-01" max="2170-12-31"></div><button class="btn" id="g2h-btn" type="button">حوّل إلى هجري</button></div>
    <div data-panel="h2g" hidden>${hijriInputs('h', 'التاريخ الهجري')}<button class="btn" id="h2g-btn" type="button">حوّل إلى ميلادي</button></div>
    <div class="result" id="conv-out" aria-live="polite" hidden></div>`,
    body: `<h2>كيف تستخدم محول التاريخ؟</h2>
<ol><li>اختر <b>من ميلادي إلى هجري</b> ثم اختر التاريخ من التقويم، أو اختر <b>من هجري إلى ميلادي</b> وحدد اليوم والشهر والسنة.</li>
<li>تظهر النتيجة مباشرة بالصيغة الكتابية والرقمية، مع اسم اليوم.</li>
<li>إذا أدخلت يوم 30 في شهر هجري عدد أيامه 29، ستظهر رسالة توضح ذلك بدل نتيجة خاطئة.</li></ol>
<h2>على أي تقويم يعتمد التحويل؟</h2>
<p>نستخدم <b>تقويم أم القرى</b>، وهو التقويم الهجري الرسمي في المملكة العربية السعودية، وتطبيقه المدمج في المتصفحات الحديثة (مكتبة ICU). لذلك تعمل الأداة بدون إنترنت بعد تحميل الصفحة، ولا ترسل أي بيانات.</p>
<p>تقويم أم القرى حسابي فلكي، أما بداية الأشهر الدينية مثل رمضان وشوال فتُعلن غالبًا بالرؤية، وقد تختلف عن التقويم بيوم واحد. التفاصيل في دليل <a href="../../guides/umm-al-qura-calendar/">ما هو تقويم أم القرى</a>.</p>
<h2>أمثلة محسوبة</h2>
<div class="tbl-wrap"><table><thead><tr><th>الهجري</th><th>الميلادي الموافق</th></tr></thead><tbody>
<tr><td>1 محرم 1447 هـ</td><td>26 يونيو 2025 م</td></tr>
<tr><td>1 رمضان 1447 هـ</td><td>18 فبراير 2026 م</td></tr>
<tr><td>1 محرم 1448 هـ</td><td>16 يونيو 2026 م</td></tr>
<tr><td>1 رمضان 1448 هـ</td><td>8 فبراير 2027 م</td></tr>
</tbody></table></div>
<p>تريد بدايات كل السنوات؟ راجع <a href="../../guides/hijri-year-table/">جدول بدايات السنوات الهجرية بالميلادي</a>.</p>
<h2>النطاق المدعوم</h2>
<p>من سنة 1300 هـ إلى 1600 هـ (تقريبًا من 1882 م إلى 2174 م)، وهو النطاق الذي تغطيه جداول أم القرى في المتصفحات.</p>`,
    faq: [
      ['هل التحويل دقيق؟', 'نعم، وفق تقويم أم القرى الرسمي. لكن الأشهر التي تُبدأ بالرؤية الشرعية (رمضان، شوال، ذو الحجة) قد تختلف فعليًا بيوم عن التقويم.'],
      ['لماذا يظهر لي أن اليوم 30 غير موجود؟', 'الشهر الهجري 29 أو 30 يومًا. إذا كان الشهر الذي اخترته 29 يومًا في تقويم أم القرى فلا يوجد يوم 30 فيه.'],
      ['هل تعمل الأداة على الجوال؟', 'نعم، الصفحة مصممة للجوال أولًا، والتحويل يتم داخل المتصفح نفسه.']
    ]
  },
  {
    slug: 'age-calculator', cat: 'dates', icon: 'cake', updated: '2026-12-10',
    short: 'حساب العمر بالهجري والميلادي',
    cardDesc: 'عمرك بالسنوات والأشهر والأيام في التقويمين، وموعد عيد ميلادك.',
    title: 'حساب العمر بالهجري والميلادي بدقة (سنوات وأشهر وأيام)',
    h1: 'حاسبة العمر بالهجري والميلادي',
    desc: 'احسب عمرك بالسنوات والأشهر والأيام بالتقويمين الهجري والميلادي معًا، مع عدد الأيام والأسابيع ويوم ولادتك والأيام المتبقية لعيد ميلادك.',
    lead: 'أدخل تاريخ ميلادك بالميلادي أو بالهجري، وستحصل على عمرك في التقويمين معًا وإحصاءات إضافية.',
    keywords: ['حساب العمر', 'احسب عمرك', 'العمر بالهجري', 'كم عمري', 'age'],
    tools: ['hijri-gregorian-converter', 'date-difference-calculator'],
    guides: ['calculate-age-manually', 'hijri-vs-gregorian-age'],
    faqs: ['hijri-age-from-gregorian', 'days-in-hijri-year'],
    ui: `${tabsHtml([['g', 'تاريخ الميلاد ميلادي'], ['h', 'تاريخ الميلاد هجري']])}
    <div data-panel="g"><div class="field"><label for="b-date">تاريخ الميلاد</label><input id="b-date" type="date" min="1883-01-01"></div></div>
    <div data-panel="h" hidden>${hijriInputs('bh', 'تاريخ الميلاد الهجري')}</div>
    <div class="field"><label for="at-date">احسب العمر حتى تاريخ</label><input id="at-date" type="date"><small>اتركه على تاريخ اليوم، أو غيّره لمعرفة عمرك في تاريخ معين.</small></div>
    <button class="btn" id="age-btn" type="button">احسب العمر</button>
    <div class="result" id="age-out" aria-live="polite" hidden></div>`,
    body: `<h2>كيف تُحسب النتيجة؟</h2>
<p>نطرح تاريخ الميلاد من تاريخ اليوم بالسنوات ثم الأشهر ثم الأيام، ونستلف من الشهر السابق عند الحاجة. نفعل ذلك مرتين: مرة بالتقويم الميلادي ومرة بالتقويم الهجري (أم القرى)، لأن طول الشهر والسنة يختلف بينهما.</p>
<h2>لماذا عمري بالهجري أكبر؟</h2>
<p>السنة الهجرية أقصر من الميلادية بنحو 11 يومًا (354 أو 355 يومًا مقابل 365 أو 366). لذلك يزيد العمر الهجري سنة كاملة تقريبًا كل 33 سنة ميلادية.</p>
<div class="tbl-wrap"><table><thead><tr><th>العمر بالميلادي</th><th>العمر بالهجري تقريبًا</th></tr></thead><tbody>
<tr><td>18 سنة</td><td>18 سنة و6–7 أشهر</td></tr><tr><td>30 سنة</td><td>30 سنة و11 شهرًا تقريبًا</td></tr><tr><td>40 سنة</td><td>41 سنة و2–3 أشهر</td></tr><tr><td>60 سنة</td><td>61 سنة و10 أشهر تقريبًا</td></tr>
</tbody></table></div>
<p>الأرقام تقريبية لأن النتيجة الدقيقة تعتمد على تاريخ ميلادك. الشرح الكامل في <a href="../../guides/hijri-vs-gregorian-age/">لماذا يختلف عمرك بالهجري عن الميلادي</a>.</p>
<h2>مثال</h2>
<p>شخص مولود في 15 مارس 2000 م، وتاريخ اليوم 10 ديسمبر 2026 م: عمره بالميلادي 26 سنة و8 أشهر و25 يومًا. أدخل التاريخ نفسه في الأداة لترى عمره بالهجري وعدد الأيام.</p>`,
    faq: [
      ['هل أدخل تاريخ ميلادي بالهجري أم بالميلادي؟', 'أيهما تعرفه. الأداة تحوّل التاريخ تلقائيًا وتعطيك العمر في التقويمين.'],
      ['ماذا لو ولدت في 29 فبراير؟', 'في السنوات غير الكبيسة نعتبر عيد ميلادك يوم 28 فبراير عند حساب الأيام المتبقية.'],
      ['هل تحفظون تاريخ ميلادي؟', 'لا. الحساب يتم داخل جهازك ولا يُرسل أي شيء إلى خادم.']
    ]
  },
  {
    slug: 'date-difference-calculator', cat: 'dates', icon: 'clock', updated: '2026-12-10',
    short: 'حساب الفرق بين تاريخين',
    cardDesc: 'عدد الأيام والأسابيع بين تاريخين، أو التاريخ بعد عدد أيام.',
    title: 'حساب الفرق بين تاريخين بالأيام والأسابيع والأشهر',
    h1: 'حساب الفرق بين تاريخين وإضافة الأيام',
    desc: 'احسب عدد الأيام بين تاريخين بالأيام والأسابيع والسنوات والأشهر، أو اعرف التاريخ بعد أو قبل عدد معين من الأيام بالميلادي والهجري.',
    lead: 'أداتان في صفحة واحدة: احسب المدة بين تاريخين، أو أضف أيامًا إلى تاريخ لتعرف الموعد الناتج.',
    keywords: ['الفرق بين تاريخين', 'عدد الأيام', 'كم يوم', 'حساب المدة', 'اضافة ايام'],
    tools: ['hijri-gregorian-converter', 'age-calculator'],
    guides: ['days-between-dates', 'leap-year', 'day-of-week-from-date'],
    faqs: ['weeks-in-year', 'days-in-gregorian-year'],
    ui: `${tabsHtml([['diff', 'الفرق بين تاريخين'], ['add', 'إضافة أو طرح أيام']])}
    <div data-panel="diff"><div class="row c2"><div class="field"><label for="d-from">من تاريخ</label><input id="d-from" type="date"></div><div class="field"><label for="d-to">إلى تاريخ</label><input id="d-to" type="date"></div></div>
    <div class="field"><label style="font-weight:400"><input id="d-inc" type="checkbox"> احسب يوم النهاية ضمن المدة</label></div><button class="btn" id="diff-btn" type="button">احسب المدة</button></div>
    <div data-panel="add" hidden><div class="row c3 stack-sm"><div class="field"><label for="a-from">التاريخ</label><input id="a-from" type="date"></div><div class="field"><label for="a-op">العملية</label><select id="a-op"><option value="add">إضافة</option><option value="sub">طرح</option></select></div><div class="field"><label for="a-n">عدد الأيام</label><input id="a-n" type="number" inputmode="numeric" value="90"></div></div><button class="btn" id="add-btn" type="button">احسب التاريخ</button></div>
    <div class="result" id="diff-out" aria-live="polite" hidden></div>`,
    body: `<h2>متى تحتاج هذه الأداة؟</h2>
<ul><li>معرفة عدد الأيام المتبقية على موعد سفر أو اختبار أو مناسبة.</li><li>حساب مدة عقد أو إجازة أو فترة تجربة بالأيام.</li><li>معرفة تاريخ انتهاء مدة محددة، مثل 90 يومًا من اليوم.</li></ul>
<h2>هل يُحسب يوم البداية والنهاية؟</h2>
<p>الطريقة الافتراضية تحسب الفرق كما يحسبه التقويم: من 1 يناير إلى 2 يناير = يوم واحد. إذا كنت تحسب أيام إجازة أو حضور وتريد احتساب اليومين معًا، فعّل خيار <b>احسب يوم النهاية</b> فتصبح النتيجة يومين.</p>
<h2>أمثلة</h2>
<div class="tbl-wrap"><table><thead><tr><th>من</th><th>إلى</th><th>المدة</th></tr></thead><tbody>
<tr><td>1 يناير 2026</td><td>31 ديسمبر 2026</td><td>364 يومًا (365 مع يوم النهاية)</td></tr>
<tr><td>1 يناير 2028</td><td>1 يناير 2029</td><td>366 يومًا (2028 سنة كبيسة)</td></tr>
<tr><td>10 ديسمبر 2026</td><td>+ 90 يومًا</td><td>10 مارس 2027</td></tr>
</tbody></table></div>
<p>لمعرفة الطريقة اليدوية راجع <a href="../../guides/days-between-dates/">كيف تحسب عدد الأيام بين تاريخين</a>.</p>`,
    faq: [
      ['هل تراعي الأداة السنوات الكبيسة؟', 'نعم، الحساب يعتمد على التقويم الفعلي فيضيف يوم 29 فبراير في السنوات الكبيسة تلقائيًا.'],
      ['هل يمكن حساب أيام العمل فقط؟', 'ليس حاليًا. الأداة تحسب الأيام التقويمية كاملة.']
    ]
  },
  {
    slug: 'ramadan-countdown', cat: 'dates', icon: 'moon', updated: '2026-12-10',
    short: 'كم باقي على رمضان',
    cardDesc: 'عدّاد تنازلي لرمضان والعيدين ورأس السنة الهجرية.',
    title: 'كم باقي على رمضان؟ عداد تنازلي بالأيام والساعات',
    h1: 'كم باقي على رمضان؟',
    desc: 'عداد تنازلي مباشر لبداية شهر رمضان القادم حسب تقويم أم القرى، مع مواعيد عيد الفطر ويوم عرفة وعيد الأضحى ورأس السنة الهجرية والأيام المتبقية لكل منها.',
    lead: 'العداد يتحدث كل ثانية ويحسب الموعد تلقائيًا من تقويم أم القرى، فيبقى صحيحًا كل عام دون تعديل.',
    keywords: ['رمضان', 'كم باقي على رمضان', 'العيد', 'عيد الفطر', 'عيد الاضحى', 'عداد'],
    tools: ['hijri-gregorian-converter', 'date-difference-calculator'],
    guides: ['umm-al-qura-calendar', 'hijri-months'],
    faqs: ['ramadan-start-date', 'days-in-hijri-month'],
    ctaText: 'شاهد العدّاد التنازلي لرمضان والعيدين',
    ui: `<p class="big" id="rc-title" style="font-weight:700;font-size:1.2rem;margin:0 0 6px">كم باقي على رمضان؟</p>
    <div class="countdown" aria-live="off"><div><b id="cd-d">—</b><span>يوم</span></div><div><b id="cd-h">—</b><span>ساعة</span></div><div><b id="cd-m">—</b><span>دقيقة</span></div><div><b id="cd-s">—</b><span>ثانية</span></div></div>
    <p class="sub" id="rc-date" style="margin:6px 0 0;color:var(--ink-2)"></p>
    <div class="prose"><div class="tbl-wrap"><table><thead><tr><th>المناسبة</th><th>بالهجري</th><th>بالميلادي (أم القرى)</th><th>المتبقي</th></tr></thead><tbody id="rc-list"></tbody></table></div></div>
    <p class="sub" id="rc-today" style="color:var(--muted);font-size:.9rem;margin:0"></p>`,
    body: `<h2>كيف نحسب موعد رمضان؟</h2>
<p>نقرأ تاريخ اليوم بالهجري من تقويم أم القرى، ثم نبحث عن أول يوم 1 رمضان قادم ونحوّله إلى الميلادي. العداد ينتهي عند منتصف الليل في بداية ذلك اليوم بتوقيت جهازك.</p>
<div class="note">بداية رمضان والعيدين تُعلن رسميًا بعد تحري رؤية الهلال، وقد تأتي قبل تاريخ التقويم أو بعده بيوم. استخدم العداد للتخطيط، واعتمد الإعلان الرسمي في بلدك.</div>
<h2>مواعيد ثابتة في التقويم الهجري</h2>
<div class="tbl-wrap"><table><thead><tr><th>المناسبة</th><th>التاريخ الهجري</th></tr></thead><tbody>
<tr><td>بداية رمضان</td><td>1 رمضان (الشهر التاسع)</td></tr><tr><td>عيد الفطر</td><td>1 شوال</td></tr><tr><td>يوم عرفة</td><td>9 ذو الحجة</td></tr><tr><td>عيد الأضحى</td><td>10 ذو الحجة</td></tr><tr><td>رأس السنة الهجرية</td><td>1 محرم</td></tr>
</tbody></table></div>
<p>لأن السنة الهجرية أقصر بنحو 11 يومًا، يأتي رمضان كل عام قبل موعده في العام السابق بنحو 10–12 يومًا ميلاديًا، ويدور على فصول السنة كلها خلال 33 عامًا تقريبًا.</p>`,
    faq: [
      ['هل العداد بتوقيت السعودية؟', 'العداد يعتمد على ساعة جهازك وينتهي عند منتصف الليل في يوم 1 رمضان حسب تقويم أم القرى.'],
      ['كم يوم في رمضان؟', 'رمضان 29 أو 30 يومًا. في التقويم يظهر عدد محدد، لكن نهايته الفعلية تُعلن برؤية هلال شوال.']
    ]
  },
  {
    slug: 'percentage-calculator', cat: 'math', icon: 'percent', updated: '2026-12-10',
    short: 'حاسبة النسبة المئوية',
    cardDesc: 'أربع حاسبات: نسبة من رقم، كم تمثل النسبة، الزيادة والنقصان.',
    title: 'حاسبة النسبة المئوية: احسب النسبة والزيادة والنقصان',
    h1: 'حاسبة النسبة المئوية',
    desc: 'حاسبة نسبة مئوية بالعربي: احسب كم يساوي ٪ من رقم، وكم نسبة رقم من آخر، ونسبة الزيادة أو النقصان، وإضافة أو طرح نسبة، مع عرض المعادلة.',
    lead: 'اختر السؤال الذي يناسبك من الحاسبات الأربع. النتيجة تظهر أثناء الكتابة مع المعادلة المستخدمة.',
    keywords: ['نسبة مئوية', 'حساب النسبة', 'النسبة المئوية', 'نسبة الزيادة', 'percentage'],
    tools: ['discount-calculator', 'vat-calculator'],
    guides: ['percentage-basics', 'percentage-change'],
    faqs: ['remove-vat-from-price'],
    ui: `<div class="pc-row" data-calc="of"><h3 style="margin-top:0">كم يساوي <span style="color:var(--brand)">٪</span> من رقم؟</h3><div class="row c2"><div class="field"><label for="p1a">النسبة (%)</label><input id="p1a" data-a type="text" inputmode="decimal" placeholder="15"></div><div class="field"><label for="p1b">من الرقم</label><input id="p1b" data-b type="text" inputmode="decimal" placeholder="200"></div></div><div class="result" aria-live="polite" hidden></div></div>
    <hr style="border:0;border-top:1px solid var(--line);margin:18px 0">
    <div class="pc-row" data-calc="what"><h3 style="margin-top:0">كم نسبة رقم من رقم آخر؟</h3><div class="row c2"><div class="field"><label for="p2a">الرقم</label><input id="p2a" data-a type="text" inputmode="decimal" placeholder="45"></div><div class="field"><label for="p2b">من أصل</label><input id="p2b" data-b type="text" inputmode="decimal" placeholder="60"></div></div><div class="result" aria-live="polite" hidden></div></div>
    <hr style="border:0;border-top:1px solid var(--line);margin:18px 0">
    <div class="pc-row" data-calc="change"><h3 style="margin-top:0">نسبة الزيادة أو النقصان</h3><div class="row c2"><div class="field"><label for="p3a">القيمة القديمة</label><input id="p3a" data-a type="text" inputmode="decimal" placeholder="80"></div><div class="field"><label for="p3b">القيمة الجديدة</label><input id="p3b" data-b type="text" inputmode="decimal" placeholder="100"></div></div><div class="result" aria-live="polite" hidden></div></div>
    <hr style="border:0;border-top:1px solid var(--line);margin:18px 0">
    <div class="pc-row" data-calc="addsub"><h3 style="margin-top:0">إضافة نسبة إلى رقم أو طرحها منه</h3><div class="row c3 stack-sm"><div class="field"><label for="p4b">الرقم</label><input id="p4b" data-b type="text" inputmode="decimal" placeholder="1000"></div><div class="field"><label for="p4o">العملية</label><select id="p4o" data-op><option value="add">إضافة</option><option value="sub">طرح</option></select></div><div class="field"><label for="p4a">النسبة (%)</label><input id="p4a" data-a type="text" inputmode="decimal" placeholder="10"></div></div><div class="result" aria-live="polite" hidden></div></div>`,
    body: `<h2>المعادلات المستخدمة</h2>
<div class="tbl-wrap"><table><thead><tr><th>السؤال</th><th>المعادلة</th><th>مثال</th></tr></thead><tbody>
<tr><td>كم يساوي س% من ص؟</td><td><code>ص × س ÷ 100</code></td><td>15% من 200 = 30</td></tr>
<tr><td>كم نسبة س من ص؟</td><td><code>(س ÷ ص) × 100</code></td><td>45 من 60 = 75%</td></tr>
<tr><td>نسبة التغير من س إلى ص</td><td><code>((ص − س) ÷ س) × 100</code></td><td>من 80 إلى 100 = زيادة 25%</td></tr>
<tr><td>ص بعد إضافة س%</td><td><code>ص × (1 + س ÷ 100)</code></td><td>1000 + 10% = 1100</td></tr>
</tbody></table></div>
<h2>خطأ شائع: الزيادة ثم النقص بالنسبة نفسها</h2>
<p>إذا زاد سعر من 100 إلى 110 (زيادة 10%) ثم انخفض 10%، يصبح 99 وليس 100، لأن النقص الثاني حُسب من 110. لهذا نعرض لك المعادلة مع كل نتيجة.</p>
<p>مزيد من الأمثلة في <a href="../../guides/percentage-basics/">كيف تحسب النسبة المئوية</a> و<a href="../../guides/percentage-change/">حساب نسبة الزيادة والنقصان</a>.</p>`,
    faq: [
      ['هل يمكن كتابة الأرقام بالهندي (١٢٣)؟', 'نعم، الحاسبة تقبل الأرقام العربية ٠١٢٣ والإنجليزية 0123 والفاصلة العشرية.'],
      ['كيف أحسب درجتي من 100 كنسبة؟', 'استخدم حاسبة "كم نسبة رقم من رقم آخر": اكتب درجتك ثم الدرجة الكاملة.']
    ]
  },
  {
    slug: 'discount-calculator', cat: 'math', icon: 'tag', updated: '2026-12-10',
    short: 'حاسبة الخصم',
    cardDesc: 'السعر بعد الخصم ومقدار التوفير، والخصم المزدوج.',
    title: 'حاسبة الخصم: السعر بعد الخصم ونسبة التخفيض',
    h1: 'حاسبة الخصم والسعر بعد التخفيض',
    desc: 'احسب السعر بعد الخصم ومقدار ما توفره، والخصم المزدوج مثل 50% + 20%، أو استخرج نسبة الخصم من السعر قبل التخفيض وبعده.',
    lead: 'أدخل السعر ونسبة الخصم لتعرف السعر النهائي فورًا. وإذا كان هناك خصم إضافي، أضفه في الخانة الثانية.',
    keywords: ['خصم', 'السعر بعد الخصم', 'نسبة الخصم', 'تخفيضات', 'تنزيلات'],
    tools: ['percentage-calculator', 'vat-calculator'],
    guides: ['discount-calculation', 'percentage-basics'],
    faqs: ['remove-vat-from-price'],
    ui: `${tabsHtml([['disc', 'السعر بعد الخصم'], ['rev', 'استخراج نسبة الخصم']])}
    <div data-panel="disc"><div class="row c3 stack-sm"><div class="field"><label for="dc-price">السعر الأصلي</label><input id="dc-price" type="text" inputmode="decimal" value="250"></div><div class="field"><label for="dc-d1">الخصم (%)</label><input id="dc-d1" type="text" inputmode="decimal" value="30"></div><div class="field"><label for="dc-d2">خصم إضافي (%)</label><input id="dc-d2" type="text" inputmode="decimal" placeholder="اختياري"></div></div></div>
    <div data-panel="rev" hidden><div class="row c2"><div class="field"><label for="rv-orig">السعر قبل الخصم</label><input id="rv-orig" type="text" inputmode="decimal" placeholder="400"></div><div class="field"><label for="rv-sale">السعر بعد الخصم</label><input id="rv-sale" type="text" inputmode="decimal" placeholder="280"></div></div></div>
    <div class="result" id="disc-out" aria-live="polite" hidden></div>`,
    body: `<h2>طريقة حساب الخصم</h2>
<p class="formula">السعر بعد الخصم = السعر × (1 − نسبة الخصم ÷ 100)</p>
<p>مثال: قطعة سعرها 250 ريالًا عليها خصم 30%: <code>250 × 0.70 = 175</code>، والتوفير 75 ريالًا.</p>
<h2>الخصم المزدوج لا يُجمع</h2>
<p>عرض "50% + 20% إضافي" يعني خصم 50% ثم خصم 20% من السعر الجديد، والنتيجة خصم فعلي 60% وليس 70%.</p>
<div class="tbl-wrap"><table><thead><tr><th>العرض</th><th>الخصم الفعلي</th><th>سعر قطعة بـ 100</th></tr></thead><tbody>
<tr><td>50% + 20%</td><td>60%</td><td>40</td></tr><tr><td>30% + 10%</td><td>37%</td><td>63</td></tr><tr><td>70% + 10%</td><td>73%</td><td>27</td></tr><tr><td>20% + 20%</td><td>36%</td><td>64</td></tr>
</tbody></table></div>
<h2>هل الخصم قبل الضريبة أم بعدها؟</h2>
<p>إذا كان السعر المعروض شاملًا للضريبة، فالخصم عليه يعطيك السعر النهائي مباشرة. ولمعرفة الضريبة داخل السعر استخدم <a href="../vat-calculator/">حاسبة ضريبة القيمة المضافة</a>.</p>`,
    faq: [
      ['كيف أعرف نسبة الخصم إذا كنت أعرف السعرين فقط؟', 'استخدم تبويب "استخراج نسبة الخصم": ((السعر القديم − الجديد) ÷ القديم) × 100.'],
      ['هل خصم 50% ثم 50% يجعل السعر مجانيًا؟', 'لا. يصبح السعر ربع الأصلي، أي خصم فعلي 75%.']
    ]
  },
  {
    slug: 'vat-calculator', cat: 'math', icon: 'receipt', updated: '2026-12-10',
    short: 'حاسبة ضريبة القيمة المضافة',
    cardDesc: 'أضف ضريبة 15% أو 5% أو استخرجها من السعر الشامل.',
    title: 'حاسبة ضريبة القيمة المضافة 15%: إضافة واستخراج الضريبة',
    h1: 'حاسبة ضريبة القيمة المضافة',
    desc: 'احسب ضريبة القيمة المضافة 15% (السعودية) أو 5% أو أي نسبة: أضف الضريبة إلى السعر، أو استخرج السعر قبل الضريبة وقيمة الضريبة من مبلغ شامل.',
    lead: 'اختر هل المبلغ قبل الضريبة أم شامل لها، وحدد النسبة. تحصل على المبلغ الصافي والضريبة والإجمالي معًا.',
    keywords: ['ضريبة القيمة المضافة', 'الضريبة', '15%', 'vat', 'حساب الضريبة', 'استخراج الضريبة'],
    tools: ['percentage-calculator', 'discount-calculator', 'number-to-arabic-words'],
    guides: ['vat-calculation', 'cheque-amount-words'],
    faqs: ['remove-vat-from-price'],
    ui: `<div class="field"><span class="lbl">نوع المبلغ</span><div class="tabs" style="margin:0"><label style="flex:1;display:flex;gap:6px;align-items:center;justify-content:center;padding:8px;cursor:pointer"><input type="radio" name="vat-mode" value="add" checked> قبل الضريبة (أضف الضريبة)</label><label style="flex:1;display:flex;gap:6px;align-items:center;justify-content:center;padding:8px;cursor:pointer"><input type="radio" name="vat-mode" value="extract"> شامل الضريبة (استخرجها)</label></div></div>
    <div class="row c2"><div class="field"><label for="vat-amount">المبلغ</label><input id="vat-amount" type="text" inputmode="decimal" value="1000"></div>
    <div class="field"><label for="vat-rate">نسبة الضريبة</label><select id="vat-rate"><option value="15">15% (السعودية)</option><option value="5">5% (الإمارات، عُمان)</option><option value="10">10% (البحرين)</option><option value="custom">نسبة أخرى…</option></select></div></div>
    <div class="field" hidden><label for="vat-custom">النسبة المخصصة (%)</label><input id="vat-custom" type="text" inputmode="decimal" placeholder="14"></div>
    <div class="result" id="vat-out" aria-live="polite" hidden></div>`,
    body: `<h2>المعادلات</h2>
<div class="tbl-wrap"><table><thead><tr><th>المطلوب</th><th>المعادلة (عند 15%)</th><th>مثال على 1000</th></tr></thead><tbody>
<tr><td>قيمة الضريبة على مبلغ صافٍ</td><td><code>المبلغ × 0.15</code></td><td>150</td></tr>
<tr><td>الإجمالي شامل الضريبة</td><td><code>المبلغ × 1.15</code></td><td>1150</td></tr>
<tr><td>السعر قبل الضريبة من مبلغ شامل</td><td><code>المبلغ ÷ 1.15</code></td><td>869.57</td></tr>
<tr><td>الضريبة داخل مبلغ شامل</td><td><code>المبلغ − (المبلغ ÷ 1.15)</code></td><td>130.43</td></tr>
</tbody></table></div>
<div class="note">خطأ شائع: لاستخراج الضريبة من 1150 لا تضرب في 15%. فـ <code>1150 × 0.15 = 172.5</code> خطأ، والصحيح 150، لأن الـ 15% محسوبة من المبلغ قبل الضريبة.</div>
<h2>نسب الضريبة في دول الخليج</h2>
<p>نسبة ضريبة القيمة المضافة في السعودية 15% منذ يوليو 2020، وفي الإمارات وعُمان 5%، وفي البحرين 10%. النسب قد تتغير بقرارات حكومية، لذلك يمكنك إدخال أي نسبة يدويًا. للتأكد من النسبة الحالية راجع الجهة الضريبية في بلدك.</p>
<p>الشرح خطوة بخطوة في <a href="../../guides/vat-calculation/">كيف تحسب ضريبة القيمة المضافة</a>.</p>`,
    faq: [
      ['كيف أعرف السعر قبل الضريبة؟', 'اقسم السعر الشامل على 1.15 عند نسبة 15%، أو على 1.05 عند نسبة 5%.'],
      ['هل هذه الحاسبة بديل عن المحاسب؟', 'لا. هي لحساب المبالغ بسرعة فقط، ولا تحدد هل السلعة خاضعة للضريبة أم معفاة.']
    ]
  },
  {
    slug: 'number-to-arabic-words', cat: 'text', icon: 'pen', updated: '2026-12-10',
    short: 'تفقيط: كتابة الأرقام بالحروف',
    cardDesc: 'حوّل المبلغ إلى كتابة عربية للشيكات والفواتير.',
    title: 'تفقيط المبالغ: تحويل الأرقام إلى حروف عربية (ريال، درهم، دينار)',
    h1: 'تفقيط: تحويل الأرقام والمبالغ إلى كلمات عربية',
    desc: 'اكتب أي رقم أو مبلغ بالحروف العربية للشيكات والفواتير والعقود: ريال سعودي، درهم، دينار كويتي، جنيه، دولار، مع الهللات وصيغة "فقط ... لا غير".',
    lead: 'اكتب الرقم واختر العملة، وانسخ الكتابة الجاهزة. الأداة تراعي قواعد العدد والمعدود مثل: ريالان، ثلاثة ريالات، أحد عشر ريالًا.',
    keywords: ['تفقيط', 'كتابة الارقام بالحروف', 'تحويل الارقام الى حروف', 'كتابة المبلغ', 'شيك'],
    tools: ['vat-calculator', 'arabic-numerals-converter'],
    guides: ['cheque-amount-words', 'numbers-in-words-rules'],
    faqs: ['numbers-1-to-100-in-words'],
    ui: `<div class="row c2"><div class="field"><label for="tf-num">الرقم أو المبلغ</label><input id="tf-num" class="ltr" type="text" inputmode="decimal" value="1250.50"><small>استخدم النقطة للهللات أو الفلوس، مثل 99.75</small></div>
    <div class="field"><label for="tf-cur">العملة</label><select id="tf-cur"><option value="SAR">ريال سعودي</option><option value="AED">درهم إماراتي</option><option value="KWD">دينار كويتي</option><option value="QAR">ريال قطري</option><option value="EGP">جنيه مصري</option><option value="USD">دولار أمريكي</option><option value="none">رقم فقط بدون عملة</option></select></div></div>
    <div class="actions" style="gap:16px"><label><input id="tf-cheque" type="checkbox" checked> صيغة الشيك (فقط ... لا غير)</label><label><input id="tf-nat" type="checkbox" checked> اذكر الجنسية (سعودي، إماراتي…)</label></div>
    <div class="result" id="tf-result" aria-live="polite" hidden></div>`,
    body: `<h2>أمثلة جاهزة</h2>
<div class="tbl-wrap"><table><thead><tr><th>الرقم</th><th>الكتابة</th></tr></thead><tbody>
<tr><td>1</td><td>ريال سعودي واحد</td></tr><tr><td>2</td><td>ريالان سعوديان</td></tr><tr><td>5</td><td>خمسة ريالات سعودية</td></tr><tr><td>15</td><td>خمسة عشر ريالًا سعوديًا</td></tr><tr><td>100</td><td>مائة ريال سعودي</td></tr><tr><td>2500</td><td>ألفان وخمسمائة ريال سعودي</td></tr><tr><td>1250.50</td><td>ألف ومئتان وخمسون ريالًا سعوديًا وخمسون هللة</td></tr><tr><td>3,500,000</td><td>ثلاثة ملايين وخمسمائة ألف ريال سعودي</td></tr>
</tbody></table></div>
<h2>كيف تتعامل الأداة مع قواعد العدد؟</h2>
<ul><li><b>1 و2:</b> يأتي المعدود أولًا: ريال واحد، ريالان.</li><li><b>3 إلى 10:</b> المعدود جمع: ثلاثة ريالات، عشرة دراهم.</li><li><b>11 إلى 99:</b> المعدود مفرد منصوب: أحد عشر ريالًا، خمسون درهمًا.</li><li><b>100 فأكثر:</b> المعدود مفرد: مائة ريال، ألف ريال.</li><li><b>الهللة مؤنثة:</b> لذلك نكتب: ثلاث هللات، خمس وسبعون هللة.</li></ul>
<p>نكتب "مائة" بالألف كما هو شائع في الشيكات والمستندات الرسمية، ويصح أيضًا "مئة". وتجد الشرح الكامل في <a href="../../guides/numbers-in-words-rules/">قواعد كتابة الأعداد بالحروف</a>.</p>
<div class="note">راجع المبلغ المكتوب قبل استخدامه في مستند مالي رسمي. الأداة تتبع الأسلوب الشائع في الشيكات والفواتير، وبعض الجهات تشترط صيغة معينة.</div>`,
    faq: [
      ['ما معنى التفقيط؟', 'التفقيط هو كتابة المبلغ بالحروف بعد الأرقام، وسُمّي كذلك لأنه يبدأ عادة بكلمة "فقط" وينتهي بـ "لا غير" لمنع التلاعب بالمبلغ.'],
      ['ما أكبر رقم يمكن تحويله؟', 'حتى 999 تريليون، مع جزء عشري حتى خانتين (أو ثلاث للدينار الكويتي).']
    ]
  },
  {
    slug: 'word-counter', cat: 'text', icon: 'text', updated: '2026-12-10',
    short: 'عداد الكلمات والحروف',
    cardDesc: 'عدد الكلمات والحروف والجمل ووقت القراءة للنص العربي.',
    title: 'عداد الكلمات والحروف للنص العربي (مع وقت القراءة)',
    h1: 'عداد الكلمات والحروف',
    desc: 'الصق نصك واعرف فورًا عدد الكلمات والحروف بمسافات وبدونها والجمل والفقرات ووقت القراءة، مع إزالة التشكيل وعداد حد 280 حرفًا لمنصة X.',
    lead: 'اكتب أو الصق النص في المربع. العدّ يتم أثناء الكتابة، ويبقى النص محفوظًا في متصفحك فقط حتى تمسحه.',
    keywords: ['عدد الكلمات', 'عداد الكلمات', 'عدد الحروف', 'حساب الكلمات', 'word count'],
    tools: ['arabic-numerals-converter', 'number-to-arabic-words'],
    guides: ['word-count-guide'],
    faqs: [],
    ui: `<div class="field"><label for="wc-text">النص</label><textarea id="wc-text" placeholder="اكتب أو الصق النص هنا…"></textarea></div>
    <div class="actions"><button class="btn ghost sm" id="wc-strip" type="button">إزالة التشكيل والتطويل</button><button class="btn ghost sm" type="button" data-copy="#wc-text">نسخ النص</button><button class="btn ghost sm" id="wc-clear" type="button">مسح</button></div>
    <div class="stats" aria-live="polite">
      <div class="stat"><b id="wc-words">0</b><span>كلمة</span></div><div class="stat"><b id="wc-chars">0</b><span>حرف مع المسافات</span></div><div class="stat"><b id="wc-nospace">0</b><span>حرف بدون مسافات</span></div>
      <div class="stat"><b id="wc-sent">0</b><span>جملة</span></div><div class="stat"><b id="wc-para">0</b><span>فقرة</span></div><div class="stat"><b id="wc-read">0</b><span>وقت القراءة (تقديري)</span></div>
      <div class="stat"><b id="wc-ar">0</b><span>حرف عربي (بدون تشكيل)</span></div><div class="stat"><b id="wc-x">0 / 280</b><span>حد منشور X</span></div>
    </div>`,
    body: `<h2>كيف نعدّ الكلمات؟</h2>
<p>الكلمة هي أي مجموعة متصلة من الحروف أو الأرقام. علامات الترقيم لا تُحسب كلمات، والحركات (الفتحة والضمة وغيرها) لا تقسم الكلمة. لذلك "مُحَمَّدٌ" كلمة واحدة.</p>
<ul><li><b>الحروف مع المسافات:</b> كل رمز في النص، ومنها المسافات والتشكيل وعلامات الترقيم.</li><li><b>الحروف العربية:</b> الحروف الأبجدية فقط بدون تشكيل، وهو الرقم المفيد عند حساب طول النص الفعلي.</li><li><b>وقت القراءة:</b> تقدير على أساس 200 كلمة في الدقيقة، وهو متوسط تقريبي يختلف من قارئ لآخر.</li></ul>
<h2>استخدامات عملية</h2>
<div class="tbl-wrap"><table><thead><tr><th>الاستخدام</th><th>ما تحتاج معرفته</th></tr></thead><tbody>
<tr><td>منشور على X</td><td>الحد 280 حرفًا للحسابات العادية</td></tr><tr><td>واجب أو بحث بعدد كلمات محدد</td><td>عدد الكلمات</td></tr><tr><td>عنوان ووصف صفحة لمحركات البحث</td><td>عدد الحروف مع المسافات</td></tr>
</tbody></table></div>
<p>المزيد في <a href="../../guides/word-count-guide/">كم كلمة تحتاج؟ دليل عدد الكلمات</a>.</p>`,
    faq: [
      ['هل يُرسل النص إلى أي خادم؟', 'لا. العدّ يتم في متصفحك، والنص يُحفظ محليًا في جهازك فقط لتجده إذا أعدت فتح الصفحة.'],
      ['لماذا يختلف العدد عن برنامج Word؟', 'قد تختلف البرامج في التعامل مع الأرقام والرموز والكلمات الموصولة بشرطة، لكن الفرق عادة صغير جدًا.']
    ]
  },
  {
    slug: 'arabic-numerals-converter', cat: 'text', icon: 'hash', updated: '2026-12-10',
    short: 'تحويل الأرقام العربية والهندية',
    cardDesc: 'حوّل ١٢٣ إلى 123 والعكس داخل أي نص.',
    title: 'تحويل الأرقام الهندية (١٢٣) إلى عربية (123) والعكس',
    h1: 'تحويل الأرقام بين ٠١٢٣ و0123',
    desc: 'حوّل الأرقام في أي نص من الأرقام المشرقية (٠١٢٣٤٥٦٧٨٩) إلى الأرقام الغربية (0123456789) والعكس، مع دعم الأرقام الفارسية. مفيد للنماذج الإلكترونية والجداول.',
    lead: 'الصق نصًا فيه أرقام، واختر اتجاه التحويل. باقي النص يبقى كما هو.',
    keywords: ['الارقام الهندية', 'الارقام العربية', 'تحويل الارقام', '١٢٣', 'arabic numerals'],
    tools: ['number-to-arabic-words', 'word-counter'],
    guides: ['arabic-hindi-numerals'],
    faqs: [],
    ui: `<div class="field"><label for="nc-in">النص أو الرقم</label><textarea id="nc-in" style="min-height:110px" placeholder="مثال: رقم الجوال ٠٥٥١٢٣٤٥٦٧ والمبلغ ١٫٢٥٠"></textarea></div>
    <div class="actions"><button class="btn" id="nc-west" type="button">إلى 0123</button><button class="btn ghost" id="nc-east" type="button">إلى ٠١٢٣</button></div>
    <div class="field" style="margin-top:14px"><label for="nc-out">النتيجة</label><textarea id="nc-out" style="min-height:110px" readonly></textarea></div>
    <button class="btn ghost sm" type="button" data-copy="#nc-out">نسخ النتيجة</button>`,
    body: `<h2>لماذا تحتاج هذا التحويل؟</h2>
<p>كثير من النماذج الإلكترونية والأنظمة البنكية وجداول Excel لا تتعرف على الأرقام المشرقية (٠١٢٣) فترفض رقم الجوال أو الهوية أو تعتبره نصًا. تحويلها إلى 0123 يحل المشكلة. والعكس مفيد عند تنسيق مستند عربي بأرقام مشرقية.</p>
<h2>جدول المقابلة</h2>
<div class="tbl-wrap"><table><thead><tr><th>غربي</th><th>مشرقي (عربي-هندي)</th><th>فارسي</th></tr></thead><tbody>
<tr><td>0 1 2 3 4</td><td>٠ ١ ٢ ٣ ٤</td><td>۰ ۱ ۲ ۳ ۴</td></tr><tr><td>5 6 7 8 9</td><td>٥ ٦ ٧ ٨ ٩</td><td>۵ ۶ ۷ ۸ ۹</td></tr>
</tbody></table></div>
<p>نحوّل أيضًا الفاصلة العشرية العربية (٫) إلى نقطة، وفاصل الآلاف (٬) إلى فاصلة. القصة الكاملة لأسماء الأرقام في <a href="../../guides/arabic-hindi-numerals/">الأرقام العربية والهندية: ما الفرق؟</a></p>`,
    faq: [
      ['أيهما الأرقام العربية: 123 أم ١٢٣؟', 'كلاهما يُسمى عربيًا بحسب السياق. 0123 تُعرف عالميًا بالأرقام العربية، و٠١٢٣ تُسمى في المشرق أرقامًا هندية أو عربية مشرقية.']
    ]
  },
  {
    slug: 'gpa-calculator', cat: 'study', icon: 'school', updated: '2026-12-10',
    short: 'حساب المعدل الجامعي',
    cardDesc: 'المعدل الفصلي والتراكمي من 5 ومن 4 مع التقدير.',
    title: 'حساب المعدل الجامعي الفصلي والتراكمي (من 5 ومن 4)',
    h1: 'حاسبة المعدل الجامعي الفصلي والتراكمي',
    desc: 'احسب معدلك الفصلي والتراكمي في نظام 5 أو نظام 4 كما في الجامعات السعودية: أدخل تقدير كل مادة وساعاتها، وأضف معدلك السابق لمعرفة التراكمي الجديد.',
    lead: 'اختر نظام المعدل، وأدخل تقدير كل مادة وعدد ساعاتها. لحساب التراكمي أضف معدلك السابق ومجموع ساعاتك المجتازة.',
    keywords: ['حساب المعدل', 'المعدل التراكمي', 'المعدل الجامعي', 'gpa', 'معدل من 5', 'معدل من 4'],
    tools: ['percentage-calculator'],
    guides: ['gpa-calculation', 'gpa-5-to-4'],
    faqs: ['excellent-gpa'],
    ui: `<div class="field"><label for="gpa-scale">نظام المعدل</label><select id="gpa-scale"><option value="5">من 5</option><option value="4">من 4</option></select></div>
    <div class="courses" id="gpa-courses"></div>
    <button class="btn ghost sm" id="gpa-add" type="button">+ أضف مادة</button>
    <h3 style="font-size:1rem">لحساب المعدل التراكمي (اختياري)</h3>
    <div class="row c2"><div class="field"><label for="gpa-prev">المعدل التراكمي السابق</label><input id="gpa-prev" type="text" inputmode="decimal" placeholder="مثال: 4.12"></div><div class="field"><label for="gpa-prev-h">الساعات المجتازة سابقًا</label><input id="gpa-prev-h" type="number" inputmode="numeric" placeholder="مثال: 60"></div></div>
    <div class="result" id="gpa-out" aria-live="polite" hidden></div>`,
    body: `<h2>جدول النقاط المستخدم</h2>
<div class="tbl-wrap"><table><thead><tr><th>التقدير</th><th>الرمز</th><th>نظام 5</th><th>نظام 4</th></tr></thead><tbody>
<tr><td>ممتاز مرتفع</td><td>A+</td><td>5</td><td>4</td></tr><tr><td>ممتاز</td><td>A</td><td>4.75</td><td>3.75</td></tr><tr><td>جيد جدًا مرتفع</td><td>B+</td><td>4.5</td><td>3.5</td></tr><tr><td>جيد جدًا</td><td>B</td><td>4</td><td>3</td></tr><tr><td>جيد مرتفع</td><td>C+</td><td>3.5</td><td>2.5</td></tr><tr><td>جيد</td><td>C</td><td>3</td><td>2</td></tr><tr><td>مقبول مرتفع</td><td>D+</td><td>2.5</td><td>1.5</td></tr><tr><td>مقبول</td><td>D</td><td>2</td><td>1</td></tr><tr><td>راسب</td><td>F</td><td>1</td><td>0</td></tr>
</tbody></table></div>
<p>هذا هو الجدول الشائع في الجامعات السعودية. إذا كانت جامعتك تستخدم نقاطًا مختلفة فراجع لائحتها، لأن النتيجة تعتمد على الجدول.</p>
<h2>المعادلة</h2>
<p class="formula">المعدل = مجموع (نقاط التقدير × ساعات المادة) ÷ مجموع الساعات</p>
<p>مثال (نظام 5): مادة 3 ساعات بتقدير A+ (15 نقطة)، ومادة 4 ساعات بتقدير B (16 نقطة). المجموع 31 ÷ 7 ساعات = <b>4.43</b>.</p>
<p class="formula">المعدل التراكمي الجديد = (المعدل السابق × ساعاته + نقاط الفصل) ÷ (الساعات السابقة + ساعات الفصل)</p>
<p>الشرح المفصل في <a href="../../guides/gpa-calculation/">كيف تحسب المعدل الفصلي والتراكمي</a>.</p>`,
    faq: [
      ['هل المواد الراسبة تدخل في المعدل؟', 'في أغلب اللوائح نعم، تُحسب بنقطة 1 (نظام 5) أو 0 (نظام 4) حتى تُعاد. راجع لائحة جامعتك لأن بعضها يستبدل الدرجة عند الإعادة.'],
      ['هل الحاسبة رسمية؟', 'لا، هي أداة تقديرية. المعدل الرسمي هو ما يظهر في نظام جامعتك.']
    ]
  },
  {
    slug: 'hijri-calendar', cat: 'dates', icon: 'grid', updated: '2026-12-10',
    short: 'التقويم الهجري الشهري',
    cardDesc: 'تقويم شهري هجري بأم القرى مع التاريخ الميلادي لكل يوم.',
    title: 'التقويم الهجري: تقويم شهري بأم القرى مع الميلادي (قابل للطباعة)',
    h1: 'التقويم الهجري الشهري مع الميلادي',
    desc: 'اعرض أي شهر هجري كتقويم كامل بتقويم أم القرى مع التاريخ الميلادي الموافق لكل يوم، وتنقّل بين الأشهر والسنوات واطبع التقويم.',
    lead: 'اختر الشهر والسنة، أو تنقّل بالأسهم. اليوم الحالي مظلل، وتحت كل يوم هجري تاريخه الميلادي.',
    keywords: ['التقويم الهجري', 'تقويم ام القرى', 'تقويم 1448', 'التقويم الهجري والميلادي', 'calendar'],
    tools: ['hijri-gregorian-converter', 'ramadan-countdown', 'working-days-calculator'],
    guides: ['hijri-calendar-1448', 'hijri-calendar-1449', 'hijri-months'],
    faqs: ['days-in-hijri-month', 'current-hijri-year'],
    ui: `<div class="cal-nav">
      <button class="btn ghost sm" id="hc-next" type="button" aria-label="الشهر التالي">التالي ←</button>
      <div class="field"><label for="hc-month">الشهر</label><select id="hc-month"></select></div>
      <div class="field"><label for="hc-year">السنة</label><input id="hc-year" type="number" inputmode="numeric" min="1300" max="1600"></div>
      <button class="btn ghost sm" id="hc-prev" type="button" aria-label="الشهر السابق">→ السابق</button>
    </div>
    <p class="cal-title" id="hc-title" aria-live="polite"></p>
    <table class="cal" id="hc-grid"></table>
    <div class="actions" style="margin-top:12px"><button class="btn ghost sm" id="hc-today" type="button">الشهر الحالي</button><button class="btn ghost sm" id="hc-print" type="button">طباعة</button></div>`,
    body: `<h2>كيف تقرأ التقويم؟</h2>
<ul><li>الرقم الكبير هو اليوم الهجري، والرقم الصغير تحته هو اليوم الميلادي الموافق.</li><li>يظهر اسم الشهر الميلادي في أول يوم من الشهر الهجري، وعند بداية كل شهر ميلادي.</li><li>الأسبوع يبدأ يوم الأحد، كما في التقاويم الرسمية الشائعة في السعودية.</li></ul>
<h2>طباعة التقويم</h2>
<p>اضغط «طباعة» لتحصل على صفحة نظيفة فيها التقويم والشرح فقط، بدون القوائم. ولتقويم السنة كاملة في صفحة واحدة راجع <a href="../../guides/hijri-calendar-1448/">تقويم 1448 هـ كاملًا</a>.</p>
<h2>دقة التواريخ</h2>
<p>التقويم محسوب من تقويم أم القرى المدمج في المتصفح، وهو التقويم الرسمي للمعاملات في السعودية. أيام رمضان وشوال وذي الحجة قد تبدأ فعليًا بالرؤية بفارق يوم.</p>`,
    faq: [
      ['هل يمكن عرض سنوات قديمة؟', 'نعم، من 1300 هـ حتى 1600 هـ. اكتب السنة في خانة السنة.'],
      ['لماذا يختلف عدد أيام الأشهر بين السنوات؟', 'الشهر الهجري 29 أو 30 يومًا حسب الحساب الفلكي لبداية الشهر، ولا يوجد ترتيب ثابت في تقويم أم القرى.']
    ]
  },
  {
    slug: 'working-days-calculator', cat: 'dates', icon: 'briefcase', updated: '2026-12-10',
    short: 'حاسبة أيام العمل',
    cardDesc: 'عدد أيام الدوام بين تاريخين بدون العطل، أو موعد بعد عدد أيام عمل.',
    title: 'حاسبة أيام العمل: عدد أيام الدوام بين تاريخين بدون العطل',
    h1: 'حاسبة أيام العمل بين تاريخين',
    desc: 'احسب عدد أيام العمل بين تاريخين مع استبعاد عطلة نهاية الأسبوع (الجمعة والسبت أو أي أيام تختارها) والعطلات الرسمية، أو اعرف التاريخ بعد عدد أيام عمل.',
    lead: 'اختر التاريخين وأيام العطلة الأسبوعية، وأضف العطلات الرسمية إن وجدت. تحصل على عدد أيام الدوام الفعلية.',
    keywords: ['ايام العمل', 'حساب ايام الدوام', 'ايام العمل بين تاريخين', 'working days'],
    tools: ['date-difference-calculator', 'hijri-calendar'],
    guides: ['working-days-guide', 'days-between-dates'],
    faqs: ['weeks-in-year'],
    ui: `${tabsHtml([['count', 'عدد أيام العمل'], ['add', 'التاريخ بعد أيام عمل']])}
    <div data-panel="count"><div class="row c2"><div class="field"><label for="wd-from">من تاريخ</label><input id="wd-from" type="date"></div><div class="field"><label for="wd-to">إلى تاريخ</label><input id="wd-to" type="date"></div></div>
    <div class="field"><label style="font-weight:400"><input id="wd-inc" type="checkbox" checked> احسب يوم النهاية ضمن المدة</label></div>
    <button class="btn" id="wd-btn" type="button">احسب أيام العمل</button></div>
    <div data-panel="add" hidden><div class="row c2"><div class="field"><label for="wa-from">تاريخ البداية</label><input id="wa-from" type="date"></div><div class="field"><label for="wa-n">عدد أيام العمل</label><input id="wa-n" type="number" inputmode="numeric" value="10" min="1"></div></div>
    <button class="btn" id="wa-btn" type="button">احسب التاريخ</button></div>
    <div class="field" style="margin-top:16px"><span class="lbl">أيام العطلة الأسبوعية</span><div class="weekdays">${['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'].map((d, i) => `<label><input type="checkbox" data-wkd value="${i}"${i >= 5 ? ' checked' : ''}> ${d}</label>`).join('')}</div></div>
    <div class="field"><label for="wd-hol">عطلات رسمية (اختياري)</label><textarea id="wd-hol" class="ltr" style="min-height:70px;direction:ltr;text-align:left" placeholder="2027-02-23&#10;2027-03-10"></textarea><small>تاريخ في كل سطر بصيغة سنة-شهر-يوم. العطلة التي تقع في يوم عطلة أسبوعية لا تُحسب مرتين.</small></div>
    <div class="result" id="wd-out" aria-live="polite" hidden></div>`,
    body: `<h2>متى تحتاجها؟</h2>
<ul><li>حساب مدة تنفيذ مشروع أو طلب بأيام العمل.</li><li>معرفة عدد أيام الدوام في شهر أو فصل دراسي.</li><li>معرفة موعد انتهاء مهلة محددة بأيام عمل، مثل «خلال 10 أيام عمل».</li></ul>
<h2>كيف تحسب الأداة؟</h2>
<p>تمرّ على كل يوم بين التاريخين، وتستبعد أيام العطلة الأسبوعية التي اخترتها، ثم التواريخ التي أدخلتها كعطلات. الافتراضي الجمعة والسبت، ويمكنك تغييرهما حسب جهة عملك أو بلدك.</p>
<h2>مثال</h2>
<p>من الأحد 3 يناير 2027 إلى الخميس 28 يناير 2027 مع احتساب يوم النهاية وعطلة الجمعة والسبت: 26 يومًا، منها 6 أيام عطلة أسبوعية، فتبقى <b>20 يوم عمل</b>.</p>
<div class="note">المهل النظامية والتعاقدية قد يكون لها طريقة احتساب محددة، مثل استبعاد يوم البداية أو تمديد المهلة إذا انتهت في عطلة. راجع النص الذي يحدد المهلة.</div>
<p>الشرح الكامل في <a href="../../guides/working-days-guide/">كيف تحسب أيام العمل</a>.</p>`,
    faq: [
      ['هل تضيف الأداة العطلات الرسمية تلقائيًا؟', 'لا، لأن مواعيدها تختلف بين الدول والجهات وبعضها يُعلن قبلها بفترة قصيرة. أضفها يدويًا في خانة العطلات.'],
      ['هل يُحسب يوم البداية في «التاريخ بعد أيام عمل»؟', 'لا. نبدأ العد من اليوم التالي لتاريخ البداية، وهي الطريقة الشائعة في المهل.']
    ]
  },
  {
    slug: 'unit-converter', cat: 'units', icon: 'ruler', updated: '2026-12-10',
    short: 'تحويل الوحدات',
    cardDesc: 'الطول والوزن والمساحة والحجم والسرعة ودرجة الحرارة.',
    title: 'تحويل الوحدات: الطول والوزن والمساحة والحرارة بالعربي',
    h1: 'محول الوحدات',
    desc: 'حوّل بين وحدات الطول (قدم، إنش، متر، ميل) والوزن (باوند، كيلو، أونصة) والمساحة (متر مربع، دونم، فدان، هكتار) والحجم والسرعة ودرجة الحرارة فورًا.',
    lead: 'اختر نوع القياس والوحدتين واكتب القيمة. تظهر النتيجة مع جدول يحوّل القيمة نفسها إلى كل الوحدات الأخرى.',
    keywords: ['تحويل الوحدات', 'تحويل القدم الى متر', 'باوند كيلو', 'انش سم', 'فهرنهايت', 'دونم', 'فدان'],
    tools: ['percentage-calculator'],
    guides: ['length-units', 'area-units', 'temperature-conversion'],
    faqs: ['inch-to-cm', 'pound-to-kg', 'foot-to-meter'],
    ui: `<div class="field"><label for="u-cat">نوع القياس</label><select id="u-cat"><option value="length">الطول</option><option value="weight">الوزن</option><option value="area">المساحة</option><option value="volume">الحجم والسعة</option><option value="speed">السرعة</option><option value="temperature">درجة الحرارة</option></select></div>
    <div class="row c2"><div class="field"><label for="u-val">القيمة</label><input id="u-val" type="text" inputmode="decimal" value="1"></div><div class="field"><label for="u-from">من</label><select id="u-from"></select></div></div>
    <div class="row c2"><div class="field"><label for="u-to">إلى</label><select id="u-to"></select></div><div class="field"><span class="lbl">&nbsp;</span><button class="btn ghost" id="u-swap" type="button">⇄ اعكس الوحدتين</button></div></div>
    <div class="result" id="u-out" aria-live="polite" hidden></div>`,
    body: `<h2>معاملات التحويل المستخدمة</h2>
<div class="tbl-wrap"><table><thead><tr><th>الوحدة</th><th>تساوي</th><th>ملاحظة</th></tr></thead><tbody>
<tr><td>1 إنش</td><td>2.54 سم</td><td>تعريف دولي دقيق</td></tr><tr><td>1 قدم</td><td>30.48 سم</td><td>12 إنش</td></tr><tr><td>1 ميل</td><td>1.609344 كم</td><td>دقيق</td></tr>
<tr><td>1 باوند</td><td>0.45359237 كغ</td><td>تعريف دولي دقيق</td></tr><tr><td>1 أونصة</td><td>28.3495 غرام</td><td>أونصة الوزن العادية</td></tr>
<tr><td>1 دونم</td><td>1000 م²</td><td>الدونم المتري المستخدم في الشام والعراق</td></tr><tr><td>1 فدان مصري</td><td>4200.83 م² تقريبًا</td><td>القيمة الشائعة في مصر</td></tr><tr><td>1 هكتار</td><td>10,000 م²</td><td>دقيق</td></tr>
<tr><td>1 غالون أمريكي</td><td>3.785 لتر</td><td>البريطاني 4.546 لتر</td></tr>
</tbody></table></div>
<h2>درجة الحرارة</h2>
<p class="formula">°C = (°F − 32) × 5 ÷ 9 &nbsp;&nbsp;|&nbsp;&nbsp; °F = °C × 9 ÷ 5 + 32 &nbsp;&nbsp;|&nbsp;&nbsp; K = °C + 273.15</p>
<p>جداول جاهزة في أدلة <a href="../../guides/length-units/">وحدات الطول</a> و<a href="../../guides/area-units/">وحدات المساحة</a> و<a href="../../guides/temperature-conversion/">تحويل الحرارة</a>.</p>
<div class="note">في المطبخ: الكوب هنا 250 مل والملعقة الكبيرة 15 مل، وهي القيم المترية الشائعة. الكوب الأمريكي نحو 240 مل، فقد تختلف الوصفات قليلًا.</div>`,
    faq: [
      ['هل يمكن مشاركة نتيجة التحويل؟', 'نعم، الرابط في المتصفح يتغير مع كل تحويل، فانسخه وأرسله ليفتح على النتيجة نفسها.'],
      ['لماذا يختلف الفدان والدونم بين الدول؟', 'هي وحدات تقليدية تختلف قيمتها تاريخيًا بين البلدان. نستخدم القيم الشائعة حاليًا ونذكرها في الجدول.']
    ]
  }
];
