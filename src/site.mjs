// Site-wide configuration. To move to a custom domain, change `origin` and set `basePath` to '/'.
export const site = {
  name: 'يسير',
  nameEn: 'Yaseer',
  tagline: 'أدوات عربية دقيقة للتاريخ والحسابات اليومية',
  description: 'يسير: أدوات مجانية بالعربية لتحويل التاريخ الهجري والميلادي، حساب العمر، النسبة المئوية، ضريبة القيمة المضافة، كتابة الأرقام بالحروف، المعدل الجامعي وعدّ الكلمات. تعمل فورًا في المتصفح.',
  origin: process.env.SITE_ORIGIN || 'https://taifahmedalotebi.github.io',
  basePath: process.env.SITE_BASE || '/yaseer/',
  lang: 'ar',
  locale: 'ar_SA',
  repo: 'https://github.com/TaifAhmedAlotebi/yaseer',
  // Paste the content value of Google's <meta name="google-site-verification"> here (or set the env var).
  googleVerification: process.env.GOOGLE_SITE_VERIFICATION || '',
  // Set to your real publisher id (ca-pub-XXXX) only after AdSense approval. Empty = no ad code is output.
  adsenseClient: process.env.ADSENSE_CLIENT || ''
};

export const categories = [
  { slug: 'dates', name: 'التاريخ والتقويم', icon: 'calendar', desc: 'تحويل التاريخ الهجري والميلادي، حساب العمر، الفرق بين تاريخين، وكم باقي على رمضان.' },
  { slug: 'math', name: 'النسب والأسعار', icon: 'percent', desc: 'حاسبة النسبة المئوية، الخصم، وضريبة القيمة المضافة مع شرح الطريقة والمعادلات.' },
  { slug: 'units', name: 'الوحدات والقياس', icon: 'ruler', desc: 'تحويل الطول والوزن والمساحة والحجم والسرعة ودرجة الحرارة، مع جداول جاهزة للتحويلات الأكثر استخدامًا.' },
  { slug: 'text', name: 'اللغة والنصوص', icon: 'text', desc: 'كتابة الأرقام والمبالغ بالحروف (التفقيط)، عدّ الكلمات والحروف، وتحويل الأرقام العربية والهندية.' },
  { slug: 'study', name: 'الدراسة والمعدلات', icon: 'school', desc: 'حساب المعدل الفصلي والتراكمي في نظامي 5 و4 مع أدلة توضح طريقة الحساب.' }
];

export const nav = [
  { href: 'tools/', label: 'الأدوات' },
  { href: 'guides/', label: 'الأدلة' },
  { href: 'faq/', label: 'أسئلة شائعة' },
  { href: 'about/', label: 'عن يسير' }
];
