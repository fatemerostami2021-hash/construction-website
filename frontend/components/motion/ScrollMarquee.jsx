'use client';
import { useEffect, useRef } from 'react';
import { loadGsap, prefersReducedMotion, whenNear } from '@/lib/gsapClient';

/** دو ردیف متن بزرگ توخالی که با اسکرول در دو جهت مخالف حرکت می‌کنند. */
export default function ScrollMarquee({ words = [], dir = 'ltr' }) {
  const wrap = useRef(null);
  const r1 = useRef(null);
  const r2 = useRef(null);
  const sign = dir === 'rtl' ? -1 : 1;
  const row = (arr, k) => Array.from({ length: 4 }).flatMap((_, n) =>
    arr.map((w, i) => (
      <span key={`${k}${n}${i}`} className="inline-flex items-center gap-6 sm:gap-10 pe-6 sm:pe-10">
        <span>{w}</span>
        <span aria-hidden className="inline-block w-3 h-3 sm:w-4 sm:h-4 rotate-45 bg-gold-gradient" />
      </span>
    )));

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let ctx; let dead = false;
    const off = whenNear(wrap.current, () => loadGsap().then(({ gsap }) => {
      if (dead || !wrap.current) return;
      ctx = gsap.context(() => {
        const st = { trigger: wrap.current, start: 'top bottom', end: 'bottom top', scrub: 0.8 };
        gsap.fromTo(r1.current, { xPercent: -8 * sign }, { xPercent: 14 * sign, ease: 'none', scrollTrigger: st });
        gsap.fromTo(r2.current, { xPercent: 14 * sign }, { xPercent: -8 * sign, ease: 'none', scrollTrigger: st });
      }, wrap);
    }));
    return () => { dead = true; off(); ctx?.revert(); };
  }, [sign]);

  return (
    <div ref={wrap} dir="ltr" aria-hidden="true" className="overflow-hidden py-6 sm:py-10 select-none">
      <div ref={r1} className="whitespace-nowrap flex w-max outline-text text-5xl sm:text-7xl lg:text-8xl font-black leading-none">{row(words, 'a')}</div>
      <div ref={r2} className="whitespace-nowrap flex w-max mt-2 sm:mt-4 text-5xl sm:text-7xl lg:text-8xl font-black leading-none text-gold-400/90 dark:text-gold-400/80">{row([...words].reverse(), 'b')}</div>
    </div>
  );
}
