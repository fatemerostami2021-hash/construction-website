import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n.js');

const isDev = process.env.NODE_ENV !== 'production';
const apiOrigin = (() => {
  try { return new URL(process.env.NEXT_PUBLIC_API_URL || '').origin; } catch { return ''; }
})();

// سیاست امنیت محتوا (CSP). inline لازم است چون Next.js اسکریپت‌های کوچک inline می‌سازد.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "media-src 'self' blob: https:",
  "font-src 'self' data:",
  `connect-src 'self' ${apiOrigin} https://res.cloudinary.com ${isDev ? 'ws: http://localhost:*' : ''}`.trim(),
  'frame-src https://www.youtube-nocookie.com https://www.youtube.com',
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  'upgrade-insecure-requests',
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin-allow-popups' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
];

const nextConfig = {
  productionBrowserSourceMaps: true,
  images: {
    domains: ['localhost'],
    formats: ['image/webp'],
  },
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      // عکس‌ها و فایل‌های ثابت: کش یک‌ساله (با تغییر نام فایل، نسخه‌ی جدید گرفته می‌شود)
      { source: '/uploads/site/:file*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
    ];
  },
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://localhost:5000/api/:path*',
      },
    ];
  },
};

export default withNextIntl(nextConfig);
