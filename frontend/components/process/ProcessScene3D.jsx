'use client';
import { useEffect, useRef, useState } from 'react';

/**
 * بوم سه‌بعدی؛ فقط روی کلاینت و لیزی لود می‌شود (سه‌جی‌اس + GSAP).
 * progress: عددی بین ۰ تا ۱ که ساختمان را مرحله‌به‌مرحله می‌سازد.
 */
export default function ProcessScene3D({ progress = 0, label }) {
  const hostRef = useRef(null);
  const apiRef = useRef(null);
  const tweenRef = useRef(null);
  const gsapRef = useRef(null);
  const progressRef = useRef(progress);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);

  progressRef.current = progress;

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let disposed = false;
    let raf = 0;
    let visible = true;
    let io, ro, onVis;
    const cleanups = [];

    (async () => {
      try {
        const [{ createBuildingScene }, gsapMod] = await Promise.all([
          import('./buildingScene'),
          import('gsap'),
        ]);
        if (disposed) return;
        const gsap = gsapMod.gsap || gsapMod.default;
        gsapRef.current = gsap;

        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const lowPower =
          window.matchMedia('(pointer: coarse)').matches ||
          window.innerWidth < 768 ||
          (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);

        const api = createBuildingScene(host, { reducedMotion: reduce, lowPower });
        apiRef.current = api;
        api.jumpTo(progressRef.current);

        // لاست‌شدن کانتکست WebGL → نمایش حالت جایگزین
        const onLost = (e) => { e.preventDefault(); setFailed(true); };
        api.canvas.addEventListener('webglcontextlost', onLost);
        cleanups.push(() => api.canvas.removeEventListener('webglcontextlost', onLost));

        ro = new ResizeObserver(() => { api.resize(); if (reduce) api.render(); });
        ro.observe(host);

        io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { rootMargin: '120px' });
        io.observe(host);
        onVis = () => { visible = !document.hidden && visible; };
        document.addEventListener('visibilitychange', onVis);

        let last = performance.now();
        const loop = (now) => {
          raf = requestAnimationFrame(loop);
          const dt = Math.min((now - last) / 1000, 0.05);
          last = now;
          if (!visible || document.hidden) return;
          if (reduce) return; // حالت کاهش حرکت: فقط هنگام تغییر مرحله رندر می‌شود
          api.frame(dt, now / 1000);
          api.render();
        };
        if (reduce) { api.frame(0.016, 0); api.render(); }
        raf = requestAnimationFrame(loop);
        setReady(true);
      } catch (err) {
        setFailed(true);
      }
    })();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      tweenRef.current?.kill();
      io?.disconnect();
      ro?.disconnect();
      if (onVis) document.removeEventListener('visibilitychange', onVis);
      cleanups.forEach((fn) => fn());
      apiRef.current?.dispose();
      apiRef.current = null;
    };
  }, []);

  // هر بار مرحله عوض شد، پیشرفت را با GSAP نرم جابه‌جا می‌کنیم
  useEffect(() => {
    const api = apiRef.current;
    const gsap = gsapRef.current;
    if (!api || !gsap) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    tweenRef.current?.kill();
    if (reduce) {
      api.jumpTo(progress);
      api.frame(0.016, 0);
      api.render();
      return;
    }
    const proxy = { p: api.getProgress ? api.getProgress() : 0 };
    tweenRef.current = gsap.to(proxy, {
      p: progress,
      duration: 1.6,
      ease: 'power2.inOut',
      onUpdate: () => api.jumpTo(proxy.p),
    });
  }, [progress, ready]);

  return (
    <div className="relative w-full h-full" role="img" aria-label={label}>
      <div ref={hostRef} className="absolute inset-0" />
      {!ready && !failed && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="w-8 h-8 rounded-full border-2 border-gold-400/30 border-t-gold-400 animate-spin" />
        </div>
      )}
      {failed && (
        <div className="absolute inset-0 flex items-center justify-center bg-metallic-dark">
          <span className="text-gold-400 text-sm">{label}</span>
        </div>
      )}
    </div>
  );
}
