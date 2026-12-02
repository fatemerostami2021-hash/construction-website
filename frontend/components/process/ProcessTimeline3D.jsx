'use client';
import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';

const ProcessScene3D = dynamic(() => import('./ProcessScene3D'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <span className="w-8 h-8 rounded-full border-2 border-gold-400/30 border-t-gold-400 animate-spin" />
    </div>
  ),
});

const FA = '۰۱۲۳۴۵۶۷۸۹';
const num = (n, fa) => (fa ? String(n).replace(/\d/g, (d) => FA[d]) : String(n));

/**
 * مراحل کار + ساختمان سه‌بعدی همگام.
 * با اسکرول (GSAP ScrollTrigger) مرحله‌ی فعال عوض می‌شود و ساختمان ساخته می‌شود.
 * روی موبایل/تبلت بوم بالای صفحه می‌چسبد و مراحل زیر آن اسکرول می‌شوند.
 */
export default function ProcessTimeline3D({ steps, lang = 'fa', title, subtitle }) {
  const fa = lang === 'fa' || lang === 'ar';
  const total = steps.length;
  const [active, setActive] = useState(0);
  const sectionRef = useRef(null);
  const itemRefs = useRef([]);

  useEffect(() => {
    let ctx;
    let cancelled = false;
    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      ctx = gsap.context(() => {
        itemRefs.current.forEach((el, i) => {
          if (!el) return;
          ScrollTrigger.create({
            trigger: el,
            start: 'top 62%',
            end: 'bottom 62%',
            onToggle: (self) => { if (self.isActive) setActive(i); },
          });
          if (!reduce) {
            gsap.from(el, {
              autoAlpha: 0,
              y: 36,
              duration: 0.8,
              ease: 'power3.out',
              scrollTrigger: { trigger: el, start: 'top 88%', once: true },
            });
          }
        });
      }, sectionRef);
    })();
    return () => { cancelled = true; ctx?.revert(); };
  }, [total]);

  const progress = (active + 1) / total;
  const pct = Math.round(progress * 100);
  const label = fa ? `مرحله ${num(active + 1, true)} از ${num(total, true)}` : `Step ${active + 1} of ${total}`;

  const goTo = (i) => {
    itemRefs.current[i]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setActive(i);
  };

  return (
    <section ref={sectionRef} className="py-12 sm:py-16 px-4 sm:px-8 lg:px-16 bg-cream-100 dark:bg-navy-light">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-brown-700 dark:text-gold-300">{title}</h2>
        <span className="gold-rule" />
        {subtitle && <p className="mt-4 text-sm sm:text-base text-brown-500 dark:text-silver-400 max-w-2xl">{subtitle}</p>}

        <div className="mt-8 grid lg:grid-cols-2 gap-6 lg:gap-12 items-start">
          {/* بوم سه‌بعدی (چسبان) */}
          <div className="sticky top-[72px] sm:top-[84px] lg:top-28 z-10">
            <div className="relative h-[230px] sm:h-[340px] lg:h-[500px] rounded-2xl overflow-hidden border border-gold-500/30 bg-gradient-to-b from-navy-dark via-navy to-navy-light shadow-gold-glow">
              <ProcessScene3D progress={progress} label={label} />
              {/* نوار پیشرفت + شماره مرحله */}
              <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4 bg-gradient-to-t from-black/80 to-transparent pointer-events-none">
                <div className="flex items-center justify-between text-[11px] sm:text-xs font-bold text-gold-300 mb-1.5">
                  <span>{label}</span>
                  <span>{num(pct, fa)}٪</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/15 overflow-hidden">
                  <div className="h-full rounded-full bg-gold-gradient transition-[width] duration-[1400ms] ease-out" style={{ width: `${pct}%` }} />
                </div>
              </div>
            </div>
          </div>

          {/* مراحل */}
          <ol className="relative space-y-4 sm:space-y-5 lg:space-y-0">
            {steps.map((s, i) => {
              const state = i < active ? 'done' : i === active ? 'active' : 'todo';
              return (
                <li
                  key={s.title}
                  ref={(el) => (itemRefs.current[i] = el)}
                  className="lg:min-h-[26vh] lg:py-5 flex items-stretch"
                >
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    aria-current={state === 'active' ? 'step' : undefined}
                    className={`w-full text-start flex gap-4 rounded-2xl border p-4 sm:p-5 transition-all duration-500 ${
                      state === 'active'
                        ? 'border-gold-400 bg-white dark:bg-black/40 shadow-gold-glow lg:scale-[1.02]'
                        : 'border-gold-400/15 bg-white/60 dark:bg-black/20 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <span
                      className={`shrink-0 w-11 h-11 rounded-full flex items-center justify-center font-black text-sm transition-colors duration-500 ${
                        state === 'todo' ? 'bg-brown-700/10 dark:bg-white/10 text-brown-500 dark:text-silver-400' : 'bg-gold-gradient text-navy'
                      }`}
                    >
                      {state === 'done' ? <Check size={18} /> : num(i + 1, fa)}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-base sm:text-lg font-bold text-brown-700 dark:text-cream-100 mb-1">{s.title}</span>
                      <span className="block text-sm sm:text-[15px] leading-7 text-brown-500 dark:text-silver-400">{s.desc}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
