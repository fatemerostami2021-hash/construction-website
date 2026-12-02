'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { FolderOpen, Phone } from 'lucide-react';

/** دکمه‌های شناور پایین صفحه؛ وقتی فوتر دیده می‌شود پنهان می‌شوند تا فوتر کوتاه بماند. */
export default function FloatingActions() {
  const locale = useLocale();
  const t = useTranslations('Nav');
  const [hide, setHide] = useState(false);

  useEffect(() => {
    const footer = document.getElementById('site-footer');
    if (!footer || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => setHide(e.isIntersecting), { threshold: 0.05 });
    io.observe(footer);
    return () => io.disconnect();
  }, []);

  return (
    <div
      className={`fixed bottom-4 inset-x-0 z-40 flex justify-center gap-2 sm:gap-3 px-3 pointer-events-none transition-all duration-500 ${
        hide ? 'opacity-0 translate-y-6' : 'opacity-100 translate-y-0'
      }`}
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <Link
        href={`/${locale}/projects`}
        className="pointer-events-auto flex items-center gap-2 px-4 py-2.5 rounded-xl bg-navy/95 border border-gold-400/40 text-gold-300 text-sm font-bold shadow-lg hover:shadow-gold-glow transition whitespace-nowrap"
      >
        <FolderOpen size={16} /> {t('floatingProjects')}
      </Link>
      <Link
        href={`/${locale}/contact`}
        className="pointer-events-auto btn-shine flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gold-gradient text-navy text-sm font-black shadow-gold-glow hover:brightness-110 transition whitespace-nowrap"
      >
        <Phone size={16} /> {t('floatingConsultation')}
      </Link>
    </div>
  );
}
