'use client';
import { useState } from 'react';

/**
 * عکس WebP با بارگذاری تنبل. اگر فایل هنوز روی سرور نبود، به‌جای عکس شکسته،
 * یک طرح نقشه‌ی مهندسی طلایی نشان می‌دهد (سایت هیچ‌وقت خالی یا شکسته دیده نمی‌شود).
 * والد باید relative و دارای ارتفاع باشد.
 */
export default function SmartImage({ src, alt = '', className = '', priority = false, style, fit = 'cover', ...rest }) {
  const [failed, setFailed] = useState(false);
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
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      onError={() => setFailed(true)}
      className={`absolute inset-0 w-full h-full ${fit === 'contain' ? 'object-contain' : 'object-cover'} ${className}`}
      style={style}
      {...rest}
    />
  );
}
