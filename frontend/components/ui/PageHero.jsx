import SmartImage from '@/components/ui/SmartImage';

/**
 * هیروی صفحه‌ها.
 *  portrait (پیش‌فرض): عکس عمودی در یک قاب، کنار متن؛ پشت آن همان عکس تار و تیره — عکس‌های ویدئویی هیچ‌وقت کشیده یا پیکسلی نمی‌شوند.
 *  portrait=false: عکس افقی تمام‌عرض (مثل hero-home).
 */
export default function PageHero({ image, title, subtitle, eyebrow, children, portrait = true }) {
  const text = (
    <div className="max-w-2xl">
      {eyebrow && <p className="text-gold-300 font-bold text-base sm:text-lg mb-3">{eyebrow}</p>}
      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.2] text-white">{title}</h1>
      <span className="gold-rule" />
      {subtitle && <p className="mt-5 text-base sm:text-xl leading-8 sm:leading-9 text-silver-200">{subtitle}</p>}
      {children && <div className="mt-8 flex flex-wrap gap-3 sm:gap-4">{children}</div>}
    </div>
  );

  if (!portrait) {
    return (
      <section className="relative isolate overflow-hidden bg-navy-dark min-h-[calc(100svh-200px)] lg:min-h-[calc(100svh-72px)] flex items-end lg:items-center">
        <div className="absolute inset-0 -z-10">
          <SmartImage src={image} alt="" priority sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/30 lg:bg-gradient-to-r lg:from-black/85 lg:via-black/50 lg:to-transparent rtl:lg:bg-gradient-to-l" />
        </div>
        <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pb-28 pt-20 sm:pb-24 lg:py-24">{text}</div>
      </section>
    );
  }

  return (
    <section className="relative isolate overflow-hidden bg-navy-dark lg:min-h-[calc(100svh-72px)] flex items-center">
      <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <SmartImage src={image} alt="" className="scale-125 blur-2xl opacity-45" sizes="30vw" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/85" />
      </div>
      <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-16 lg:py-14 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-7">{text}</div>
        <div className="lg:col-span-5 flex lg:justify-end">
          <div className="relative w-full max-w-[420px] mx-auto lg:mx-0 aspect-[4/5] lg:aspect-[3/4] lg:h-[min(72vh,620px)] lg:w-auto rounded-2xl overflow-hidden border border-gold-400/50 shadow-gold-glow bg-black">
            <SmartImage src={image} alt={typeof title === 'string' ? title : ''} priority sizes="(max-width: 1024px) 90vw, 420px" />
            <span className="absolute inset-x-0 top-0 h-1 bg-gold-gradient" />
          </div>
        </div>
      </div>
    </section>
  );
}
