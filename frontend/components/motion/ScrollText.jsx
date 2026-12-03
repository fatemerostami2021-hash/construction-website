'use client';
import { useEffect, useRef } from 'react';
import { loadGsap, prefersReducedMotion, whenNear } from '@/lib/gsapClient';

/** متنی که با اسکرول کلمه‌به‌کلمه روشن می‌شود و بالا می‌آید (scrub). */
export default function ScrollText({ text, as: Tag = 'h2', className = '', start = 'top 90%', end = 'top 40%' }) {
  const ref = useRef(null);
  const words = String(text).split(/\s+/).filter(Boolean);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let ctx; let dead = false;
    const off = whenNear(ref.current, () => loadGsap().then(({ gsap }) => {
      if (dead || !ref.current) return;
      ctx = gsap.context(() => {
        const els = ref.current.querySelectorAll('[data-w]');
        gsap.fromTo(els, { opacity: 0.62, y: 30 }, {
          opacity: 1, y: 0, ease: 'none', stagger: 0.12,
          scrollTrigger: { trigger: ref.current, start, end, scrub: 0.6 },
        });
      }, ref);
    }));
    return () => { dead = true; off(); ctx?.revert(); };
  }, [text, start, end]);

  return (
    <Tag ref={ref} className={className}>
      {words.map((w, i) => (
        <span key={i} data-w className="inline-block will-change-transform">
          {w}{i < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </Tag>
  );
}
