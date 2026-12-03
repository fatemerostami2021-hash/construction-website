'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { useState, useRef, useEffect } from 'react';
import { useTheme } from 'next-themes';
import { Moon, Sun, Phone, Mail, ChevronDown, UserPlus, ShieldCheck, X } from 'lucide-react';
import SmartImage from '@/components/ui/SmartImage';
import { CONTACT } from '@/lib/contact';
import { ui } from '@/lib/content/ui';
import { slot, SERVICE_IMG } from '@/lib/data/images';

const LANGS = [
  { code: 'fa', label: 'فارسی', short: 'FA' },
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'ar', label: 'العربية', short: 'AR' },
  { code: 'tr', label: 'Türkçe', short: 'TR' },
];
const SERVICE_KEYS = [
  ['design', 'servicesDesign'], ['construction', 'servicesConstruction'], ['residential', 'servicesResidential'],
  ['commercial', 'servicesCommercial'], ['renovation', 'servicesRenovation'], ['supervision', 'servicesSupervision'],
  ['interior', 'servicesInterior'], ['landscape', 'servicesLandscape'],
];

export default function Header() {
  const locale = useLocale();
  const t = useTranslations('Nav');
  const u = ui(locale);
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [everOpened, setEverOpened] = useState(false); // عکس‌های منو تا اولین باز شدن دانلود نشوند
  useEffect(() => { if (open) setEverOpened(true); }, [open]);
  const [mega, setMega] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const closeTimer = useRef(null);
  const dark = mounted && resolvedTheme !== 'light';
  useEffect(() => setMounted(true), []);
  useEffect(() => { setOpen(false); setMega(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open]);

  const rest = pathname.replace(new RegExp(`^/${locale}`), '') || '';
  const langHref = (code) => `/${code}${rest === '/' ? '' : rest}`;
  const isActive = (href) => (href === `/${locale}` ? pathname === href : pathname.startsWith(href));
  const nav = [
    { href: `/${locale}`, label: t('home') },
    { href: `/${locale}/projects`, label: t('projects') },
    { href: `/${locale}/blog`, label: t('blog') },
    { href: `/${locale}/about`, label: t('about') },
    { href: `/${locale}/contact`, label: t('contact') },
  ];
  const openMega = () => { clearTimeout(closeTimer.current); setMega(true); };
  const closeMega = () => { closeTimer.current = setTimeout(() => setMega(false), 160); };
  const linkCls = (active) => `nav-bold px-3 xl:px-4 py-2 rounded-lg text-sm xl:text-[15px] whitespace-nowrap transition-colors ${active ? 'text-gold-600 dark:text-gold-300 bg-gold-400/20' : 'text-brown-700 dark:text-silver-300 hover:text-gold-600 dark:hover:text-gold-300 hover:bg-gold-400/10'} ${''}`;

  return (
    <>
      <header className="header-bold">
        <div className="header-wave" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-3 sm:px-5 lg:px-6 flex items-center justify-between gap-2 h-[60px] md:h-[72px]">
          {/* لوگو + نام برند (کوچک و واکنش‌گرا) */}
          <Link href={`/${locale}`} className="flex items-center gap-2 sm:gap-3 min-w-0 shrink" aria-label={t('brandName')}>
            <span className="relative w-10 h-10 md:w-12 md:h-12 shrink-0 rounded-xl overflow-hidden bg-black/60 ring-1 ring-gold-400/60 shadow-gold-glow">
              <Image src="/uploads/logo.png" alt="" fill sizes="48px" priority className="object-contain p-0.5" />
            </span>
            <span className="brand-bold text-brown-700 dark:text-gold-300 text-[11.5px] leading-[1.35] sm:text-sm md:text-base lg:text-[15px] xl:text-base line-clamp-2 max-w-[132px] min-[400px]:max-w-[170px] sm:max-w-[240px] lg:max-w-[210px] xl:max-w-[260px]">
              {t('brandName')}
            </span>
          </Link>

          {/* منوی دسکتاپ */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1" aria-label="main">
            <Link href={nav[0].href} className={linkCls(isActive(nav[0].href))} style={{ '--d': '0s' }}>{nav[0].label}</Link>
            <div className="relative" onMouseEnter={openMega} onMouseLeave={closeMega}>
              <button type="button" aria-expanded={mega} onClick={() => setMega(!mega)} className={`${linkCls(pathname.includes('/services'))} flex items-center gap-1`} style={{ '--d': '.3s' }}>
                {t('services')} <ChevronDown size={14} className={`transition-transform ${mega ? 'rotate-180' : ''}`} />
              </button>
              {mega && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 z-50">
                  <div className="w-[760px] xl:w-[860px] rounded-2xl border border-gold-400/40 bg-navy-dark/95 backdrop-blur shadow-2xl p-4 grid grid-cols-4 gap-3">
                    {SERVICE_KEYS.map(([slug, key]) => (
                      <Link key={slug} href={`/${locale}/services/${slug}`} className="group block rounded-xl overflow-hidden border border-gold-400/15 hover:border-gold-400/70 transition">
                        <span className="relative block h-24 overflow-hidden">
                          <SmartImage src={slot(SERVICE_IMG[slug])} alt="" sizes="220px" className="group-hover:scale-110 transition-transform duration-700" />
                          <span className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                        </span>
                        <span className="block px-3 py-2.5 text-[13px] font-bold text-silver-200 group-hover:text-gold-300 leading-snug">{t(key)}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
            {nav.slice(1).map((n, i) => (
              <Link key={n.href} href={n.href} className={linkCls(isActive(n.href))} style={{ '--d': `${(i + 2) * 0.3}s` }}>{n.label}</Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <a href={`tel:${CONTACT.phoneTel}`} className="hidden md:flex nav-bold items-center gap-1.5 px-3 py-2 rounded-lg text-sm text-brown-700 dark:text-gold-300 border border-gold-500/50 hover:bg-gold-400/10 transition whitespace-nowrap" dir="ltr">
              <Phone size={15} /> {CONTACT.phone}
            </a>
            <button type="button" className="burger" aria-label={open ? u.close : u.menu} aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(!open)}>
              <i /><i /><i /><i />
            </button>
          </div>
        </div>
      </header>

      {/* پنل همبرگری: زبان و تم و همه‌ی لینک‌ها */}
      <div className="menu-backdrop" data-open={open} onClick={() => setOpen(false)} aria-hidden="true" />
      <aside id="site-menu" className="menu-panel text-silver-200" data-open={open} aria-hidden={!open} aria-label={u.menu}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-gold-400/25">
          <span className="brand-bold text-gold-300 text-sm">{t('brandName')}</span>
          <button type="button" onClick={() => setOpen(false)} aria-label={u.close} className="w-10 h-10 rounded-lg border border-gold-400/40 flex items-center justify-center text-gold-300 hover:bg-gold-400/10"><X size={20} /></button>
        </div>

        <nav className="px-5 pt-4" aria-label="menu">
          {nav.map((n, i) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} style={{ '--i': i }}
              className={`menu-item block py-3 text-2xl font-black border-b border-gold-400/10 transition-colors ${isActive(n.href) ? 'text-gold-300' : 'text-silver-200 hover:text-gold-300'}`}>
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="px-5 pt-5">
          <p className="menu-item text-xs font-bold text-gold-400 mb-2" style={{ '--i': 5 }}>{t('services')}</p>
          <div className="grid grid-cols-2 gap-2">
            {everOpened && SERVICE_KEYS.map(([slug, key], i) => (
              <Link key={slug} href={`/${locale}/services/${slug}`} onClick={() => setOpen(false)} style={{ '--i': 6 + i }}
                className="menu-item group relative h-[68px] rounded-xl overflow-hidden border border-gold-400/20 hover:border-gold-400/80 transition">
                <SmartImage src={slot(SERVICE_IMG[slug])} alt="" sizes="200px" className="group-hover:scale-110 transition-transform duration-700" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/20" />
                <span className="absolute inset-x-2 bottom-1.5 text-[12px] font-bold text-white leading-tight line-clamp-2">{t(key)}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* زبان */}
        <div className="px-5 pt-6">
          <p className="menu-item text-xs font-bold text-gold-400 mb-2" style={{ '--i': 14 }}>{u.language}</p>
          <div className="menu-item grid grid-cols-4 gap-2" style={{ '--i': 15 }}>
            {LANGS.map((l) => (
              <Link key={l.code} href={langHref(l.code)} onClick={() => setOpen(false)} hrefLang={l.code} lang={l.code}
                className={`flex flex-col items-center justify-center py-2.5 rounded-xl border text-center transition ${l.code === locale ? 'border-gold-400 bg-gold-400/20 text-gold-300 shadow-gold-glow' : 'border-gold-400/25 text-silver-300 hover:border-gold-400/70'}`}>
                <span className="text-[11px] font-black opacity-70">{l.short}</span>
                <span className="text-[13px] font-bold">{l.label}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* تم */}
        <div className="px-5 pt-5">
          <p className="menu-item text-xs font-bold text-gold-400 mb-2" style={{ '--i': 16 }}>{u.theme}</p>
          <button type="button" onClick={() => setTheme(dark ? 'light' : 'dark')} style={{ '--i': 17 }}
            className="menu-item w-full flex items-center justify-between px-4 py-3 rounded-xl border border-gold-400/30 hover:border-gold-400/80 transition" aria-pressed={dark}>
            <span className="flex items-center gap-2 font-bold">{dark ? <Moon size={18} className="text-gold-300" /> : <Sun size={18} className="text-gold-300" />}{dark ? u.themeDark : u.themeLight}</span>
            <span className={`relative w-12 h-6 rounded-full transition-colors ${dark ? 'bg-gold-500/70' : 'bg-silver-500/50'}`}>
              <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all ${dark ? 'start-[26px]' : 'start-0.5'}`} />
            </span>
          </button>
        </div>

        {/* تماس */}
        <div className="px-5 pt-6 pb-8 mt-auto">
          <div className="grid gap-2">
            <a href={`tel:${CONTACT.phoneTel}`} dir="ltr" className="menu-item flex items-center gap-3 px-4 py-3 rounded-xl bg-gold-gradient text-navy font-black" style={{ '--i': 18 }}><Phone size={18} /> {CONTACT.phone}</a>
            <a href={`mailto:${CONTACT.email}`} dir="ltr" className="menu-item flex items-center gap-3 px-4 py-3 rounded-xl border border-gold-400/30 text-sm break-all hover:border-gold-400/80" style={{ '--i': 19 }}><Mail size={18} className="text-gold-300 shrink-0" /> {CONTACT.email}</a>
          </div>
          <div className="menu-item mt-3 flex gap-2" style={{ '--i': 20 }}>
            <Link href={`/${locale}/register`} onClick={() => setOpen(false)} className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-gold-400/40 text-gold-300 text-sm font-bold hover:bg-gold-400/10"><UserPlus size={15} /> {t('register')}</Link>
            <Link href={`/${locale}/admin/login`} onClick={() => setOpen(false)} className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-gold-400/40 text-gold-300 text-sm font-bold hover:bg-gold-400/10"><ShieldCheck size={15} /> {t('admin')}</Link>
          </div>
        </div>
      </aside>
    </>
  );
}
