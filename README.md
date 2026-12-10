# يسير — Yaseer

أدوات عربية دقيقة للتاريخ والحسابات اليومية: تحويل التاريخ الهجري والميلادي (أم القرى)، حساب العمر، الفرق بين تاريخين، عداد رمضان، النسبة المئوية، الخصم، ضريبة القيمة المضافة، التفقيط، عداد الكلمات، تحويل الأرقام، وحاسبة المعدل الجامعي.

الموقع: https://taifahmedalotebi.github.io/yaseer/

## التقنية

- مولّد مواقع ثابتة بسيط بلغة Node.js **بدون أي اعتماديات** (`scripts/build.mjs`).
- كل أداة سكربت ES module صغير يعمل في المتصفح. التحويل الهجري يستخدم تقويم `islamic-umalqura` المدمج في المتصفح (ICU).
- CSS واحد مضمّن في كل صفحة، وخط IBM Plex Sans Arabic مستضاف محليًا (رخصة OFL).
- النشر تلقائي: GitHub Actions يبني الموقع ويختبره عند كل push (وأسبوعيًا) ثم ينشر dist/ في فرع gh-pages الذي يخدمه GitHub Pages.

## الأوامر

```bash
node scripts/build.mjs        # يبني الموقع في dist/
node scripts/check.mjs        # يفحص الروابط والعناوين والوصف وcanonical وJSON-LD وتغطية sitemap
node scripts/test-libs.mjs    # اختبارات التقويم والتفقيط
node scripts/e2e.mjs          # اختبار كل الصفحات والأدوات في Chrome (يتطلب playwright)
```

## إضافة محتوى

- **أداة جديدة:** أضف عنصرًا في `src/content/tools.mjs` وسكربتًا باسم الـ slug في `src/assets/js/tools/`.
- **دليل:** أضف عنصرًا في `src/content/guides.mjs`.
- **سؤال شائع:** أضف عنصرًا في `src/content/faqs.mjs`.

الصفحة الجديدة تدخل تلقائيًا في `sitemap.xml` والبحث وخريطة الموقع والأقسام والروابط المرتبطة. البناء يفشل إذا أشرت إلى أداة أو دليل غير موجود.

## الإعدادات (GitHub → Settings → Secrets and variables → Actions → Variables)

| المتغير | الاستخدام |
|---|---|
| `GOOGLE_SITE_VERIFICATION` | قيمة `content` من وسم التحقق في Google Search Console |
| `ADSENSE_CLIENT` | معرّف الناشر `ca-pub-…` بعد الموافقة فقط؛ يضيف السكربت و`ads.txt` |
| `SITE_ORIGIN` / `SITE_BASE` | عند الانتقال لدومين خاص: مثلًا `https://yaseertools.com` و `/` |
