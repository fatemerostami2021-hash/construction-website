const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://construction-website-eosin.vercel.app';

export default function robots() {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/*/admin'] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
