import { locales } from '@/lib/i18n';
import { serviceSlugs } from '@/lib/data/services';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://construction-website-eosin.vercel.app';

export default function sitemap() {
  const pages = ['', '/about', '/projects', '/blog', '/contact', ...serviceSlugs.map((s) => `/services/${s}`)];
  return locales.flatMap((l) =>
    pages.map((p) => ({
      url: `${SITE_URL}/${l}${p}`,
      lastModified: new Date(),
      changeFrequency: p === '' ? 'weekly' : 'monthly',
      priority: p === '' ? 1 : 0.7,
    }))
  );
}
