'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { Phone, Mail, MapPin, Instagram, Send, Linkedin, MessageCircle } from 'lucide-react';
import { ui } from '@/lib/content/ui';
import { CONTACT } from '@/lib/contact';

/** فوتر فشرده: روی موبایل و تبلت حدود یک‌سوم ارتفاع قبلی. */
export default function Footer() {
  const locale = useLocale();
  const t = useTranslations('Footer');
  const n = useTranslations('Nav');
  const u = ui(locale);

  const links = [
    { href: `/${locale}`, label: n('home') },
    { href: `/${locale}/about`, label: n('about') },
    { href: `/${locale}/projects`, label: n('projects') },
    { href: `/${locale}/blog`, label: n('blog') },
    { href: `/${locale}/contact`, label: n('contact') },
  ];

  return (
    <footer id="site-footer" className="relative z-10 bg-navy-dark text-silver-300 border-t border-gold-500/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
        {/* ردیف ۱: برند + لینک‌ها + شبکه‌ها */}
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <Link href={`/${locale}`} className="flex items-center gap-2.5 min-w-0">
            <span className="relative w-8 h-8 sm:w-9 sm:h-9 shrink-0">
              <Image src="/uploads/logo.png" alt={n('brandName')} fill sizes="36px" className="object-contain" />
            </span>
            <span className="text-gold-300 font-black text-[13px] sm:text-base leading-tight">{n('brandName')}</span>
          </Link>

          <nav aria-label="footer" className="order-3 md:order-2 w-full md:w-auto flex flex-wrap items-center justify-center gap-x-4 gap-y-0.5 text-[13px] sm:text-sm">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="py-1 hover:text-gold-400 transition-colors">
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="order-2 md:order-3 flex items-center gap-1.5">
            <Social href={CONTACT.instagram} label="Instagram"><Instagram size={16} /></Social>
            <Social href={CONTACT.whatsapp} label="WhatsApp"><MessageCircle size={16} /></Social>
            <Social href={CONTACT.telegram} label="Telegram"><Send size={16} /></Social>
            <Social href={CONTACT.linkedin} label="LinkedIn"><Linkedin size={16} /></Social>
          </div>
        </div>

        {/* ردیف ۲: تماس فشرده */}
        <ul className="mt-2 pt-2 border-t border-gold-500/15 flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-[12px] sm:text-[13px] text-silver-400">
          <li className="flex items-center gap-1.5">
            <Phone size={13} className="text-gold-400" />
            <a href={`tel:${CONTACT.phoneTel}`} dir="ltr" className="hover:text-gold-300">{CONTACT.phone}</a>
          </li>
          <li className="flex items-center gap-1.5">
            <Mail size={13} className="text-gold-400" />
            <a href={`mailto:${CONTACT.email}`} dir="ltr" className="hover:text-gold-300 break-all">{CONTACT.email}</a>
          </li>
          <li className="flex items-center gap-1.5">
            <MapPin size={13} className="text-gold-400" />
            <span>{u.addressValue}</span>
          </li>
        </ul>

        <p className="mt-1.5 text-center text-[11px] text-silver-500 pe-12 sm:pe-0">
          © {new Date().getFullYear()} {n('brandName')} — {t('rights')}
        </p>
      </div>
    </footer>
  );
}

function Social({ href, label, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-gold-500/30 flex items-center justify-center text-silver-400 hover:text-gold-400 hover:border-gold-400 hover:bg-gold-400/10 transition-all"
    >
      {children}
    </a>
  );
}
