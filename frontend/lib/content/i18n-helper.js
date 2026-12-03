export const LANGS = ['fa', 'en', 'ar', 'tr'];
export const isRtl = (lang) => lang === 'fa' || lang === 'ar';
export const dirOf = (lang) => (isRtl(lang) ? 'rtl' : 'ltr');
export const pick = (obj, lang) => (obj ? obj[lang] ?? obj.en ?? obj.fa : '');
export const DATE_LOCALE = { fa: 'fa-IR', en: 'en-US', ar: 'ar', tr: 'tr-TR' };
// دیکشنری فشرده: هر کلید یک آرایه [fa, en, ar, tr]
export function buildDict(D) {
  const idx = { fa: 0, en: 1, ar: 2, tr: 3 };
  const out = {};
  for (const l of LANGS) {
    out[l] = {};
    for (const k of Object.keys(D)) out[l][k] = D[k][idx[l]];
  }
  return (lang) => out[lang] || out.en;
}
