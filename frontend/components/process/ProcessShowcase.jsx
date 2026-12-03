'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import SmartImage from '@/components/ui/SmartImage';
import { loadGsap, prefersReducedMotion, toLocalDigits, whenNear } from '@/lib/gsapClient';
import { slot } from '@/lib/data/images';
import { ui } from '@/lib/content/ui';

const PROCESS_SLOTS = ['process1', 'process2', 'process3', 'process4', 'process5', 'process6'];

/**
 * مراحل اجرا — جایگزین ساختمان سه‌بعدی قدیمی.
 * صحنه‌ی چسبان (sticky) تمام‌صفحه: عکسِ مرحله با برش مورب باز می‌شود، خط تراز طلایی با اسکرول بالا می‌رود
 * و متن هر مرحله با اسکرول حرکت می‌کند. عکس‌ها فقط وقتی نوبتشان نزدیک است دانلود می‌شوند.
 */
export default function ProcessShowcase({ steps, lang = 'fa', title, subtitle, images }) {
  const N = steps.length;
  const u = ui(lang);
  const rtl = lang === 'fa' || lang === 'ar';
  const imgs = useMemo(() => images || steps.map((_, i) => slot(PROCESS_SLOTS[i % PROCESS_SLOTS.length])), [images, steps]);

  const [active, setActive] = useState(0);
  const [reduce, setReduce] = useState(false);
  const [ready, setReady] = useState(false); // تا نزدیک نشدن به این بخش، GSAP بارگذاری نمی‌شود
  const seen = useRef(new Set([0, 1]));
  const outer = useRef(null);
  const stage = useRef(null);
  const stRef = useRef(null);
  const prev = useRef(0);

  useEffect(() => { setReduce(prefersReducedMotion()); }, []);
  useEffect(() => whenNear(outer.current, () => setReady(true), '1400px'), []);

  // تعیین مرحله‌ی فعال + مقادیر اسکرابِ پیوسته
  useEffect(() => {
    if (reduce || !ready) return;
    let ctx; let dead = false;
    loadGsap().then(({ gsap, ScrollTrigger }) => {
      if (dead || !outer.current) return;
      ctx = gsap.context(() => {
        const stageEl = stage.current;
        const level = stageEl.querySelector('[data-level]');
        const fill = stageEl.querySelector('[data-fill]');
        const num = stageEl.querySelector('[data-num]');
        const body = stageEl.querySelector('[data-body]');
        stRef.current = ScrollTrigger.create({
          trigger: outer.current, start: 'top top+=64', end: 'bottom bottom', scrub: true,
          onUpdate: (self) => {
            const p = self.progress;
            const idx = Math.min(N - 1, Math.floor(p * N));
            setActive((a) => (a === idx ? a : idx));
            const local = p * N - idx; // پیشرفتِ داخلِ مرحله 0..1
            gsap.set(level, { top: `${(1 - p) * 100}%` });
            gsap.set(fill, { scaleY: p });
            gsap.set(num, { yPercent: (local - 0.5) * -14 });
            gsap.set(body, { x: (local - 0.5) * (rtl ? 26 : -26), opacity: 0.55 + 0.45 * Math.sin(Math.PI * Math.min(1, Math.max(0.08, local))) });
          },
        });
      }, stage);
    });
    return () => { dead = true; stRef.current?.kill(); ctx?.revert(); };
  }, [N, reduce, rtl, ready]);

  // انیمیشن تعویض مرحله (برش مورب + ورود کلمات عنوان)
  useEffect(() => {
    seen.current.add(active); seen.current.add(Math.min(N - 1, active + 1));
    if (reduce || !ready) { prev.current = active; return; }
    let dead = false;
    loadGsap().then(({ gsap }) => {
      if (dead || !stage.current) return;
      const el = stage.current;
      const inc = el.querySelector(`[data-img="${active}"]`);
      const out = el.querySelector(`[data-img="${prev.current}"]`);
      const clipFrom = rtl ? 'polygon(100% 0,100% 0,100% 100%,100% 100%)' : 'polygon(0 0,0 0,0 100%,0 100%)';
      const clipTo = 'polygon(0 0,100% 0,100% 100%,0 100%)';
      if (inc && prev.current !== active) {
        gsap.killTweensOf([inc, out]);
        gsap.set(inc, { zIndex: 2, opacity: 1 });
        if (out) gsap.set(out, { zIndex: 1 });
        gsap.fromTo(inc, { clipPath: clipFrom, scale: 1.18 }, { clipPath: clipTo, scale: 1, duration: 1.1, ease: 'power3.inOut' });
        if (out) gsap.to(out, { opacity: 0, duration: 1.1, delay: 0.3, ease: 'power1.out' });
      } else if (inc) { gsap.set(inc, { zIndex: 2, opacity: 1, clipPath: clipTo }); }
      const words = el.querySelectorAll('[data-title] [data-w]');
      gsap.fromTo(words, { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: 'power3.out', overwrite: true });
      gsap.fromTo(el.querySelectorAll('[data-desc]'), { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, delay: 0.25, ease: 'power2.out', overwrite: true });
      prev.current = active;
    });
    return () => { dead = true; };
  }, [active, N, reduce, rtl, ready]);

  const goTo = (i) => {
    const st = stRef.current;
    if (!st) { setActive(i); return; }
    window.scrollTo({ top: st.start + (st.end - st.start) * ((i + 0.5) / N), behavior: 'smooth' });
  };

  const header = (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pt-12 sm:pt-16 pb-6">
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-brown-700 dark:text-gold-300">{title}</h2>
      <span className="gold-rule" />
      {subtitle && <p className="mt-4 text-sm sm:text-base text-brown-500 dark:text-silver-400 max-w-2xl">{subtitle}</p>}
    </div>
  );

  // حالت کاهش حرکت: کارت‌های ساده، بدون پین
  if (reduce) {
    return (
      <section className="surface-alt">
        {header}
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pb-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {steps.map((s, i) => (
            <article key={i} className="photo-card bg-navy-light">
              <div className="relative h-44"><SmartImage src={imgs[i]} alt="" /></div>
              <div className="p-5">
                <p className="text-gold-400 text-sm font-bold mb-1">{u.stepWord} {toLocalDigits(i + 1, lang)}</p>
                <h3 className="text-lg font-black text-white mb-1">{s.title}</h3>
                <p className="text-sm text-silver-400 leading-relaxed">{s.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    );
  }

  const words = String(steps[active].title).split(/\s+/);
  return (
    <section className="surface-alt">
      {header}
      <div ref={outer} style={{ height: `calc(${N} * 78vh + 100vh)` }} className="relative">
        <div ref={stage} className="sticky top-[64px] md:top-[72px] h-[calc(100svh-64px)] md:h-[calc(100svh-72px)] overflow-hidden">
          <div className="h-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 grid grid-rows-[42%_1fr] lg:grid-rows-1 lg:grid-cols-12 gap-4 lg:gap-10 py-3 lg:py-8">
            {/* قاب عکس */}
            <div className="lg:col-span-7 relative rounded-2xl overflow-hidden border border-gold-400/40 bg-navy-dark shadow-gold-glow">
              {imgs.map((src, i) => (
                <div key={i} data-img={i} className="absolute inset-0" style={{ opacity: i === 0 ? 1 : 0, zIndex: i === 0 ? 2 : 0 }}>
                  {(seen.current.has(i) || i === active) && <SmartImage src={src} alt={steps[i].title} priority={i === 0} sizes="(max-width: 1024px) 100vw, 60vw" />}
                </div>
              ))}
              <div className="absolute inset-0 z-[3] bg-gradient-to-t from-black/70 via-transparent to-black/20 pointer-events-none" />
              {/* لایه‌ی نقشه‌کشی: خط تراز طلایی که با اسکرول بالا می‌رود */}
              <div className="absolute inset-0 z-[4] pointer-events-none overflow-hidden" aria-hidden="true">
                <div className="absolute inset-y-0 start-3 w-3 flex flex-col justify-between py-4">
                  {Array.from({ length: 11 }).map((_, i) => <span key={i} className={`block h-px bg-gold-300/80 ${i % 5 === 0 ? 'w-3' : 'w-1.5'}`} />)}
                </div>
                <div data-level className="absolute inset-x-0 top-full h-px bg-gold-300 shadow-[0_0_14px_3px_rgba(246,222,141,0.7)]">
                  <span className="absolute end-4 -top-6 text-[11px] font-bold text-gold-200 bg-black/60 px-2 py-0.5 rounded">
                    {u.stepWord} {toLocalDigits(active + 1, lang)} {u.ofWord} {toLocalDigits(N, lang)}
                  </span>
                </div>
                <span className="cad-corner top-3 end-3 border-t-2 border-e-2" /><span className="cad-corner bottom-3 end-3 border-b-2 border-e-2" />
              </div>
            </div>

            {/* متن و فهرست مراحل */}
            <div className="lg:col-span-5 flex flex-col justify-center min-h-0">
              <div className="flex items-stretch gap-4 lg:gap-6 min-h-0">
                <div className="relative w-1 shrink-0 rounded bg-gold-400/20 hidden sm:block">
                  <span data-fill className="absolute inset-0 origin-top rounded bg-gold-gradient" style={{ transform: 'scaleY(0)' }} />
                </div>
                <div className="min-w-0 flex-1">
                  <div data-num className="outline-text text-6xl sm:text-7xl lg:text-8xl font-black leading-none select-none" aria-hidden="true">
                    {toLocalDigits(String(active + 1).padStart(2, '0'), lang)}
                  </div>
                  <div data-body className="will-change-transform">
                    <h3 data-title className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-black text-brown-700 dark:text-white leading-tight">
                      {words.map((w, i) => <span key={`${active}-${i}`} data-w className="inline-block me-[0.28em]">{w}</span>)}
                    </h3>
                    <p data-desc className="mt-3 text-sm sm:text-base lg:text-lg text-brown-500 dark:text-silver-300 leading-7 max-w-md">{steps[active].desc}</p>
                  </div>
                  {/* نقطه‌های موبایل */}
                  <div className="mt-4 flex gap-1.5 lg:hidden">
                    {steps.map((_, i) => <span key={i} className={`h-1.5 rounded-full transition-all ${i === active ? 'w-8 bg-gold-400' : 'w-3 bg-gold-400/30'}`} />)}
                  </div>
                  {/* فهرست دسکتاپ */}
                  <ol className="hidden lg:block mt-7 space-y-1">
                    {steps.map((s, i) => (
                      <li key={i}>
                        <button type="button" onClick={() => goTo(i)} aria-current={i === active}
                          className={`w-full text-start flex items-center gap-3 px-3 py-2 rounded-lg transition ${i === active ? 'bg-gold-400/15 text-gold-300' : 'text-brown-500 dark:text-silver-500 hover:text-gold-400'}`}>
                          <span className={`w-6 h-6 rounded-full border text-[12px] font-black flex items-center justify-center ${i === active ? 'border-gold-400 bg-gold-400 text-navy' : 'border-gold-400/40'}`}>{toLocalDigits(i + 1, lang)}</span>
                          <span className="text-sm font-bold">{s.title}</span>
                        </button>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
