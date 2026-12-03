import Link from 'next/link';
import { useLocale } from 'next-intl';
import { ui } from '@/lib/content/ui';

export default function NotFound() {
  const locale = useLocale();
  const u = ui(locale);
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="outline-text text-8xl sm:text-9xl font-black mb-4">404</h1>
        <p className="text-xl text-brown-600 dark:text-silver-300 mb-6 font-bold">{u.notFoundTitle}</p>
        <Link href={`/${locale}`} className="btn-shine inline-block px-7 py-3 bg-gold-gradient text-navy font-black rounded-lg shadow-gold-glow hover:brightness-110 transition">{u.backHome}</Link>
      </div>
    </div>
  );
}
