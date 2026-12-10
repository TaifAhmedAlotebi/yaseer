// Unit definitions. factor = how many base units one unit equals. Exact SI definitions where they exist.
export const UNITS = {
  length: {
    name: 'الطول', base: 'm',
    units: {
      mm: ['ملليمتر', 0.001], cm: ['سنتيمتر', 0.01], m: ['متر', 1], km: ['كيلومتر', 1000],
      in: ['إنش (بوصة)', 0.0254], ft: ['قدم', 0.3048], yd: ['ياردة', 0.9144], mi: ['ميل', 1609.344], nmi: ['ميل بحري', 1852]
    }
  },
  weight: {
    name: 'الوزن', base: 'kg',
    units: {
      mg: ['ملليغرام', 1e-6], g: ['غرام', 0.001], kg: ['كيلوغرام', 1], t: ['طن متري', 1000],
      oz: ['أونصة', 0.028349523125], lb: ['باوند (رطل)', 0.45359237], st: ['ستون', 6.35029318]
    }
  },
  area: {
    name: 'المساحة', base: 'm2',
    units: {
      cm2: ['سنتيمتر مربع', 0.0001], m2: ['متر مربع', 1], dunam: ['دونم (متري)', 1000], ha: ['هكتار', 10000], km2: ['كيلومتر مربع', 1e6],
      ft2: ['قدم مربع', 0.09290304], acre: ['إيكر', 4046.8564224], feddan: ['فدان (مصري)', 4200.83]
    }
  },
  volume: {
    name: 'الحجم والسعة', base: 'l',
    units: {
      ml: ['ملليلتر', 0.001], l: ['لتر', 1], m3: ['متر مكعب', 1000],
      tsp: ['ملعقة صغيرة (5 مل)', 0.005], tbsp: ['ملعقة كبيرة (15 مل)', 0.015], cup: ['كوب (250 مل)', 0.25],
      usgal: ['غالون أمريكي', 3.785411784], ukgal: ['غالون بريطاني', 4.54609], floz: ['أونصة سائلة أمريكية', 0.0295735295625]
    }
  },
  speed: {
    name: 'السرعة', base: 'ms',
    units: { kmh: ['كيلومتر/ساعة', 1 / 3.6], ms: ['متر/ثانية', 1], mph: ['ميل/ساعة', 0.44704], kn: ['عقدة', 1852 / 3600] }
  },
  temperature: {
    name: 'درجة الحرارة', base: 'c',
    units: { c: ['مئوية (سيلسيوس)'], f: ['فهرنهايت'], k: ['كلفن'] }
  }
};

const toC = { c: (v) => v, f: (v) => (v - 32) * 5 / 9, k: (v) => v - 273.15 };
const fromC = { c: (v) => v, f: (v) => v * 9 / 5 + 32, k: (v) => v + 273.15 };

export function convert(cat, value, from, to) {
  if (cat === 'temperature') return fromC[to](toC[from](value));
  const u = UNITS[cat].units;
  return value * u[from][1] / u[to][1];
}
