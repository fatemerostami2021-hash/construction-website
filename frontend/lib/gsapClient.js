// بارگذاری تنبلِ GSAP + ScrollTrigger (فقط سمت کلاینت و فقط وقتی لازم است)
let promise = null;
export function loadGsap() {
  if (!promise) {
    promise = Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([g, s]) => {
      g.gsap.registerPlugin(s.ScrollTrigger);
      return { gsap: g.gsap, ScrollTrigger: s.ScrollTrigger };
    });
  }
  return promise;
}
export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const toLocalDigits = (n, lang) => {
  const set = lang === 'fa' ? '۰۱۲۳۴۵۶۷۸۹' : lang === 'ar' ? '٠١٢٣٤٥٦٧٨٩' : null;
  return set ? String(n).replace(/\d/g, (d) => set[d]) : String(n);
};
