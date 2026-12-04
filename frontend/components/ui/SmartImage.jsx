'use client';
import { useEffect, useRef, useState } from 'react';

/**
 * عکس WebP با بارگذاری تنبل. اگر فایل هنوز روی سرور نبود، به‌جای عکس شکسته،
 * یک طرح نقشه‌ی مهندسی طلایی نشان می‌دهد (سایت هیچ‌وقت خالی یا شکسته دیده نمی‌شود).
 * والد باید relative و دارای ارتفاع باشد.
 */
// عکس‌های /uploads/site سه اندازه دارند: -xs (۲۴۰)، -sm (۶۴۰) و اصلی (۱۶۰۰؛ هیرو ۱۹۲۰). مرورگر فقط اندازه‌ی لازم را می‌گیرد.
const SITE = /^(\/uploads\/site\/[a-z0-9-]+?)\.webp$/;
function buildSrcSet(src) {
  const m = SITE.exec(src || '');
  if (!m) return undefined;
  if (/-(sm|xs)$/.test(m[1])) return undefined;
  const big = m[1].endsWith('hero-home') ? 1920 : 1200;
  return `${m[1]}-xs.webp 240w, ${m[1]}-sm.webp 640w, ${src} ${big}w`;
}

export default function SmartImage({ src, alt = '', className = '', priority = false, style, fit = 'cover', sizes = '(max-width: 768px) 100vw, 33vw', ...rest }) {
  const [failed, setFailed] = useState(false);
  const imgRef = useRef(null);
  const [noSet, setNoSet] = useState(false); // اگر نسخه‌های -sm/-xs هنوز ساخته نشده‌اند، به عکس اصلی برمی‌گردد
  const onErr = () => (buildSrcSet(src) && !noSet ? setNoSet(true) : setFailed(true));
  // خطایی که قبل از هیدریت اتفاق افتاده (onError ری‌اکت آن را نمی‌بیند) را بعد از mount می‌گیریم
  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth === 0) onErr();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src, noSet]);
  if (failed || !src) {
    return (
      <div className={`absolute inset-0 bp-fallback ${className}`} role="img" aria-label={alt} style={style}>
        <svg viewBox="0 0 120 80" className="absolute inset-0 w-full h-full opacity-60" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth="0.35" className="text-gold-400">
            <path d="M30 70V28l14-8 14 8v42M44 20V8M58 70V34l12-6 12 6v36M82 34V22M16 70h88" />
            <path d="M30 40h28M30 52h28M58 46h24M58 58h24" opacity=".6" />
            <circle cx="96" cy="16" r="6" opacity=".5" /><path d="M90 16h12M96 10v12" opacity=".5" />
          </g>
        </svg>
      </div>
    );
  }
  // eslint-disable-next-line @next/next/no-img-element
  return (
    <img
      ref={imgRef}
      src={src}
      srcSet={noSet ? undefined : buildSrcSet(src)}
      sizes={!noSet && buildSrcSet(src) ? sizes : undefined}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      onError={onErr}
      className={`absolute inset-0 w-full h-full ${fit === 'contain' ? 'object-contain' : 'object-cover'} ${className}`}
      style={style}
      {...rest}
    />
  );
}
