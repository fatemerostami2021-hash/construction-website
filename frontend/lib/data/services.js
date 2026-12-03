import { servicesData as base, serviceSlugs } from './services.fa';
import { EXTRA, SUBTITLE } from './services.extra';

export { serviceSlugs };

// ادغام: فارسی (و انگلیسیِ خدمت اول) از فایل پایه، بقیه از services.extra.js
export const servicesData = Object.fromEntries(
  serviceSlugs.map((slug) => {
    const langs = {};
    for (const lang of ['fa', 'en', 'ar', 'tr']) {
      const src = base[slug]?.[lang] || EXTRA[lang]?.[slug] || base[slug]?.fa;
      langs[lang] = { subtitle: SUBTITLE[lang], ...src };
    }
    return [slug, langs];
  })
);
