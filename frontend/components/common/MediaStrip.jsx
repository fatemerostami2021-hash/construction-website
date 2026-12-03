import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import SmartImage from '@/components/ui/SmartImage';
import { slot } from '@/lib/data/images';

/** چهار دکمه‌ی رسانه زیر هدر؛ به‌جای آیکون، عکس کوچک دارند. */
export default async function MediaStrip({ lang }) {
  const t = await getTranslations({ locale: lang, namespace: 'Nav' });
  const items = [
    { href: `/${lang}/testimonials`, label: t('testimonials'), img: slot('pageTestimonials') },
    { href: `/${lang}/videos`, label: t('projectVideos'), img: slot('vid1') },
    { href: `/${lang}/virtual-tour`, label: t('virtualTour'), img: slot('tour1') },
    { href: `/${lang}/animations`, label: t('animations'), img: slot('anim1') },
  ];
  return (
    <div className="relative z-10 bg-metallic-dark border-b border-gold-500/25">
      <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-6 py-2.5">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {items.map((it) => (
            <Link key={it.href} href={it.href} className="group flex items-center gap-2.5 p-1.5 pe-3 rounded-xl border border-gold-500/35 bg-black/45 hover:border-gold-400 hover:bg-gold-400/10 transition min-h-[52px]">
              <span className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-lg overflow-hidden shrink-0 ring-1 ring-gold-400/40">
                <SmartImage src={it.img} alt="" sizes="48px" className="group-hover:scale-110 transition-transform duration-500" />
              </span>
              <span className="text-[12.5px] sm:text-sm font-bold text-gold-300 leading-tight">{it.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
