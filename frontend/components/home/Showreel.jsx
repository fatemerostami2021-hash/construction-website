'use client';
import { useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';
import SmartImage from '@/components/ui/SmartImage';

const VIDEOS = ['/uploads/hero-page2.mp4', '/uploads/hero-page1.mp4'];

/** ویدیوهای کارگاه: تا نزدیک دیده‌شدن دانلود نمی‌شوند؛ بعدش بی‌صدا و حلقه‌ای پخش می‌شوند. */
export default function Showreel({ poster, playLabel }) {
  const wrap = useRef(null);
  const [near, setNear] = useState(false);
  const [playing, setPlaying] = useState(false);
  const vids = useRef([]);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: '200px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!near) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    vids.current.forEach((v) => v?.play().then(() => setPlaying(true)).catch(() => {}));
  }, [near]);

  const manual = () => vids.current.forEach((v) => v?.play().then(() => setPlaying(true)).catch(() => {}));

  return (
    <div ref={wrap} className="grid md:grid-cols-5 gap-4 sm:gap-6">
      {VIDEOS.map((src, i) => (
        <div key={src} className={`relative rounded-2xl overflow-hidden border border-gold-400/35 bg-navy-dark shadow-gold-glow aspect-video ${i === 0 ? 'md:col-span-3' : 'md:col-span-2'}`}>
          <SmartImage src={poster} alt="" />
          {near && (
            <video ref={(el) => (vids.current[i] = el)} className="absolute inset-0 w-full h-full object-cover" muted loop playsInline preload="metadata" aria-hidden="true">
              <source src={src} type="video/mp4" />
            </video>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
          {!playing && (
            <button type="button" onClick={manual} aria-label={playLabel} className="absolute inset-0 flex items-center justify-center">
              <span className="w-16 h-16 rounded-full bg-gold-gradient text-navy flex items-center justify-center shadow-gold-glow animate-pulse"><Play size={26} /></span>
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
