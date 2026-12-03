'use client';
import { useEffect, useRef } from 'react';
import { useTheme } from 'next-themes';

/**
 * پس‌زمینه‌ی مهندسی کل سایت (ثابت پشت همه‌ی صفحه‌ها):
 *  لایه‌ی ۱ — نقشه‌ی CAD با CSS (همیشه، بسیار سبک)
 *  لایه‌ی ۲ — اسکلت سه‌بعدی برج‌ها + گرید طلایی پرسپکتیو با Three.js (بعد از بارگذاری صفحه، تنبل)
 */
export default function GeoBackground() {
  const canvasRef = useRef(null);
  const apiRef = useRef(null);
  const { resolvedTheme } = useTheme();
  const dark = resolvedTheme !== 'light';
  const darkRef = useRef(dark);
  darkRef.current = dark;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saveData = navigator.connection && navigator.connection.saveData;
    if (saveData) return; // کاربر صرفه‌جویی داده را روشن کرده: فقط لایه‌ی CSS
    const low = window.innerWidth < 768 || (navigator.hardwareConcurrency || 8) <= 4;
    let cancelled = false;
    let onResize, onScroll, onVis, io;

    const boot = async () => {
      try {
        const { createGeoScene } = await import('./geoScene');
        if (cancelled) return;
        const api = createGeoScene(canvas, { low, dark: darkRef.current, reduce });
        apiRef.current = api;
        canvas.dataset.ready = '1';
        onResize = () => api.resize();
        onScroll = () => api.setScroll(window.scrollY);
        onVis = () => (document.hidden ? api.stop() : api.start());
        window.addEventListener('resize', onResize, { passive: true });
        window.addEventListener('scroll', onScroll, { passive: true });
        document.addEventListener('visibilitychange', onVis);
        api.setScroll(window.scrollY);
        api.start();
      } catch {
        // WebGL در دسترس نیست: لایه‌ی CSS کافی است
      }
    };
    // فقط بعد از اولین تعامل کاربر (اسکرول/موس/لمس/کلید) بالا می‌آید تا سرعت اولیه و TBT خراب نشود
    let started = false;
    const go = () => {
      if (started) return; started = true;
      ['scroll', 'pointermove', 'pointerdown', 'keydown', 'touchstart'].forEach((ev) => window.removeEventListener(ev, go));
      (window.requestIdleCallback || ((cb) => setTimeout(cb, 50)))(boot, { timeout: 1500 });
    };
    ['scroll', 'pointermove', 'pointerdown', 'keydown', 'touchstart'].forEach((ev) => window.addEventListener(ev, go, { passive: true, once: true }));
    return () => {
      cancelled = true;
      ['scroll', 'pointermove', 'pointerdown', 'keydown', 'touchstart'].forEach((ev) => window.removeEventListener(ev, go));
      if (onResize) window.removeEventListener('resize', onResize);
      if (onScroll) window.removeEventListener('scroll', onScroll);
      if (onVis) document.removeEventListener('visibilitychange', onVis);
      io?.disconnect();
      apiRef.current?.dispose();
      apiRef.current = null;
    };
  }, []);

  useEffect(() => { apiRef.current?.setTheme(dark); }, [dark]);

  return (
    <div className="geo-bg" aria-hidden="true">
      <div className="bp-grid" />
      <svg className="bp-marks" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice">
        <g fill="none" stroke="currentColor" strokeWidth="1">
          <circle cx="840" cy="170" r="70" /><circle cx="840" cy="170" r="38" strokeDasharray="4 6" />
          <path d="M770 170h140M840 100v140" />
          <path d="M70 820h260M70 812v16M330 812v16M200 812v16" /><path d="M70 760v120" strokeDasharray="2 6" />
        </g>
      </svg>
      <canvas ref={canvasRef} className="geo-canvas" />
      <div className="geo-vignette" />
    </div>
  );
}
