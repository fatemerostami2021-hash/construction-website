'use client';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import SmartImage from '@/components/ui/SmartImage';

/**
 * اسلایدر تمام‌صفحه برای هیروی صفحه‌ها.
 * هر اسلاید: { image, wide, cutout, bare, eyebrow, title, text, cta:{label,href}, cta2 }
 *  wide  → عکس افقی تمام‌عرض (متن سمت چپِ فیزیکی تا تابلوی عکس پوشیده نشود)
 *  بدون wide → قاب عکس عمودی کنار متن با پس‌زمینه‌ی تار
 *  cutout → عکس با زمینه‌ی سفید داخل کارت سفید
 *  bare  → فقط عکس (وقتی متن داخل خود عکس هست)
 */
export default function HeroSlider({ slides, rtl = false, prevLabel = 'Previous', nextLabel = 'Next', interval = 7000 }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const start = useRef(null);
  const n = slides.length;
  const go = useCallback((k) => setI(((k % n) + n) % n), [n]);

  useEffect(() => {
    if (paused || n < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setI((x) => (x + 1) % n), interval);
    return () => clearInterval(id);
  }, [paused, n, interval]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') go(i + (rtl ? -1 : 1));
      if (e.key === 'ArrowLeft') go(i + (rtl ? 1 : -1));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [i, go, rtl]);

  const Btn = ({ c, primary }) => c && (
    <Link href={c.href} target={c.external ? '_blank' : undefined} rel={c.external ? 'noopener noreferrer' : undefined}
      className={primary ? 'px-6 sm:px-8 py-3 bg-gold-gradient text-navy rounded-lg font-black hover:brightness-110 transition' : 'px-6 sm:px-8 py-3 border-2 border-gold-400/80 text-gold-300 rounded-lg font-bold hover:bg-gold-400/15 transition'}>
      {c.label}
    </Link>
  );

  const text = (s, priority) => (
    <div className="max-w-xl">
      {s.eyebrow && <p className="text-gold-300 font-bold text-sm sm:text-lg mb-2 sm:mb-3">{s.eyebrow}</p>}
      {priority ? <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black leading-[1.2] text-white">{s.title}</h1>
        : <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black leading-[1.2] text-white">{s.title}</h2>}
      <span className="gold-rule" />
      {s.text && <p className="mt-4 sm:mt-5 text-base sm:text-xl leading-8 sm:leading-9 text-silver-200">{s.text}</p>}
      {(s.cta || s.cta2) && <div className="mt-6 sm:mt-8 flex flex-wrap gap-3"><Btn c={s.cta} primary /><Btn c={s.cta2} /></div>}
    </div>
  );

  const show = (k) => k === i || k === (i + 1) % n || k === (i - 1 + n) % n;

  return (
    <section className="relative isolate overflow-hidden bg-navy-dark text-white" aria-roledescription="carousel"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}
      onPointerDown={(e) => { start.current = e.clientX; }}
      onPointerUp={(e) => { if (start.current == null) return; const d = e.clientX - start.current; start.current = null; if (Math.abs(d) > 60) go(i + (d < 0 ? 1 : -1) * (rtl ? -1 : 1)); }}>
      <div className="grid">
        {slides.map((s, k) => {
          const active = k === i;
          return (
            <div key={k} className={`col-start-1 row-start-1 relative min-h-[80svh] lg:min-h-[calc(100svh-72px)] flex items-center transition-opacity duration-700 ${active ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}
              aria-hidden={!active} role="group" aria-roledescription="slide" aria-label={`${k + 1} / ${n}`}>
              {s.wide || s.bare ? (
                <>
                  <div className="absolute inset-0">
                    {show(k) && <SmartImage src={s.image} alt="" priority={k === 0} sizes="100vw" style={{ objectPosition: 'right center' }} />}
                    {!s.bare && <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/30 lg:bg-gradient-to-r lg:from-black/85 lg:via-black/45 lg:to-transparent" />}
                  </div>
                  {!s.bare && (
                    <div className="relative w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-16 pb-28 flex items-end lg:items-center min-h-[80svh] lg:min-h-0">
                      <div className="lg:mr-auto lg:ml-0">{text(s, k === 0)}</div>
                    </div>
                  )}
                </>
              ) : (
                <>
                  <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
                    {show(k) && !s.cutout && <SmartImage src={s.image} alt="" className="scale-125 blur-2xl opacity-45" sizes="30vw" />}
                    <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/85" />
                  </div>
                  <div className="relative w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-12 pb-28 lg:py-14 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                    <div className="lg:col-span-7">{text(s, k === 0)}</div>
                    <div className="lg:col-span-5 flex lg:justify-end">
                      <div className={`relative w-full max-w-[460px] mx-auto lg:mx-0 aspect-[4/3] sm:aspect-[4/3] lg:aspect-[4/5] lg:h-[min(66vh,560px)] lg:w-auto rounded-2xl overflow-hidden border border-gold-400/50 shadow-gold-glow ${s.cutout ? 'bg-white' : 'bg-black'}`}>
                        {show(k) && <SmartImage src={s.image} alt={s.title} priority={k === 0} fit={s.cutout ? 'contain' : 'cover'} sizes="(max-width: 1024px) 90vw, 460px" />}
                        <span className="absolute inset-x-0 top-0 h-1 bg-gold-gradient" />
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>

      {n > 1 && (
        <>
          <button type="button" aria-label={prevLabel} onClick={() => go(i - 1)} className="hidden sm:flex absolute z-20 top-1/2 -translate-y-1/2 left-3 w-11 h-11 items-center justify-center rounded-full bg-black/55 border border-gold-400/50 text-gold-300 hover:bg-gold-400/20">
            <ChevronLeft size={22} />
          </button>
          <button type="button" aria-label={nextLabel} onClick={() => go(i + 1)} className="hidden sm:flex absolute z-20 top-1/2 -translate-y-1/2 right-3 w-11 h-11 items-center justify-center rounded-full bg-black/55 border border-gold-400/50 text-gold-300 hover:bg-gold-400/20">
            <ChevronRight size={22} />
          </button>
          <div className="absolute z-20 bottom-20 inset-x-0 flex justify-center gap-2">
            {slides.map((_, k) => (
              <button key={k} type="button" aria-label={`${k + 1}`} aria-current={k === i} onClick={() => go(k)}
                className={`h-2.5 rounded-full transition-all ${k === i ? 'w-9 bg-gold-400' : 'w-2.5 bg-white/45 hover:bg-white/80'}`} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
