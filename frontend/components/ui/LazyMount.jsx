'use client';
import { useEffect, useRef, useState } from 'react';

/** محتوای سنگین را فقط وقتی نزدیک دیده‌شدن است می‌سازد (دانلود نمی‌شود تا کاربر اسکرول کند). */
export default function LazyMount({ children, rootMargin = '300px', minHeight = 200, className = '', placeholder = null }) {
  const ref = useRef(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (show) return;
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) { setShow(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShow(true); io.disconnect(); } }, { rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [show, rootMargin]);
  return (
    <div ref={ref} className={className} style={show ? undefined : { minHeight }}>
      {show ? children : placeholder}
    </div>
  );
}
