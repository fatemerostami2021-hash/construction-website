import SmartImage from '@/components/ui/SmartImage';

/**
 * هیرو تمام‌صفحه با عکس (روی دسکتاپ کل ارتفاع صفحه). برای همه‌ی صفحه‌ها یکسان است.
 * tall=true برای صفحه‌ی اول (کمی بلندتر).
 */
export default function PageHero({ image, title, subtitle, eyebrow, children, tall = false }) {
  return (
    <section className={`relative isolate overflow-hidden bg-navy-dark text-white ${tall ? 'min-h-[calc(100svh-200px)]' : 'min-h-[56svh]'} lg:min-h-[calc(100svh-72px)] flex items-end lg:items-center`}>
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <SmartImage src={image} alt="" priority className="ken-burns" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/30 lg:bg-gradient-to-r lg:from-black/80 lg:via-black/45 lg:to-black/10 rtl:lg:bg-gradient-to-l" />
        <div className="absolute inset-0 hero-grid opacity-40" />
        <div className="absolute inset-x-0 top-0 h-[3px] bg-gold-gradient" />
        <div className="absolute inset-x-0 bottom-0 h-px gold-line-run" />
      </div>
      {/* علامت‌های نقشه‌کشی گوشه‌ها */}
      <span aria-hidden className="cad-corner top-4 start-4 border-t-2 border-s-2" />
      <span aria-hidden className="cad-corner top-4 end-4 border-t-2 border-e-2" />
      <span aria-hidden className="cad-corner bottom-4 start-4 border-b-2 border-s-2" />
      <span aria-hidden className="cad-corner bottom-4 end-4 border-b-2 border-e-2" />

      <div className="relative w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pb-28 pt-20 sm:pb-24 lg:py-24">
        <div className="max-w-3xl">
          {eyebrow && <p className="animate-fade-up text-gold-300 font-bold text-base sm:text-lg mb-3 drop-shadow">{eyebrow}</p>}
          <h1 className="animate-fade-up text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black leading-[1.15] drop-shadow-lg" style={{ animationDelay: '100ms' }}>
            {title}
          </h1>
          <span className="gold-rule animate-fade-up" style={{ animationDelay: '200ms' }} />
          {subtitle && (
            <p className="animate-fade-up mt-5 text-base sm:text-xl lg:text-2xl leading-8 sm:leading-9 text-silver-200 max-w-2xl drop-shadow" style={{ animationDelay: '280ms' }}>
              {subtitle}
            </p>
          )}
          {children && <div className="animate-fade-up mt-8 flex flex-wrap gap-3 sm:gap-4" style={{ animationDelay: '380ms' }}>{children}</div>}
        </div>
      </div>
    </section>
  );
}
