'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import { FolderOpen, Phone, Moon, Sun } from 'lucide-react';
import { Flag } from '@/components/ui/Flags';
import { ui } from '@/lib/content/ui';

const LANGS = [['fa', 'فارسی'], ['en', 'English'], ['ar', 'العربية'], ['tr', 'Türkçe']];

/** نوار ثابت پایین: نمونه‌کارها، مشاوره، یک دکمه‌ی زبان با چهار پرچم، و حالت تیره/روشن. */
export default function BottomBar() {
  const locale = useLocale();
  const t = useTranslations('Nav');
  const u = ui(locale);
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dark = mounted && resolvedTheme !== 'light';
  const rest = pathname.replace(new RegExp(`^/${locale}`), '') || '';
  const href = (code) => `/${code}${rest === '/' ? '' : rest}`;

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 border-t border-gold-400/50 bg-[#0B0A09]/95 backdrop-blur" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
      <div className="max-w-7xl mx-auto px-2 sm:px-4 py-2 flex items-center justify-center gap-1.5 sm:gap-3">
        <Link href={`/${locale}/contact`} className="flex items-center gap-1.5 px-3 sm:px-5 h-10 rounded-xl bg-gold-gradient text-navy text-[12px] sm:text-sm font-black whitespace-nowrap hover:brightness-110 transition">
          <Phone size={15} /> {t('floatingConsultation')}
        </Link>
        <Link href={`/${locale}/projects`} className="flex items-center gap-1.5 px-2.5 sm:px-4 h-10 rounded-xl border border-gold-400/50 text-gold-300 text-[12px] sm:text-sm font-bold whitespace-nowrap hover:bg-gold-400/10 transition">
          <FolderOpen size={15} /> {t('floatingProjects')}
        </Link>
        {/* یک دکمه با چهار پرچم */}
        <div role="group" aria-label={u.language} className="flex items-center gap-1 h-10 px-1.5 rounded-xl border border-gold-400/50 bg-black/40">
          {LANGS.map(([code, label]) => (
            <Link key={code} href={href(code)} hrefLang={code} lang={code} title={label} aria-label={label} aria-current={code === locale ? 'true' : undefined}
              className={`flex items-center justify-center w-8 h-7 rounded-md transition ${code === locale ? 'ring-2 ring-gold-400 bg-gold-400/20' : 'opacity-70 hover:opacity-100'}`}>
              <Flag code={code} />
            </Link>
          ))}
        </div>
        <button type="button" onClick={() => setTheme(dark ? 'light' : 'dark')} aria-label={dark ? u.themeLight : u.themeDark} title={dark ? u.themeLight : u.themeDark}
          className="flex items-center justify-center w-10 h-10 rounded-xl border border-gold-400/50 text-gold-300 hover:bg-gold-400/10 transition">
          {dark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </div>
  );
}
