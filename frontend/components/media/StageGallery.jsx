'use client';
import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';
import SmartImage from '@/components/ui/SmartImage';
import { isCutout } from '@/lib/data/images';

/** مراحل ساخت با تب‌های تعاملی: توضیح فنی + گالری عکس + نمایش بزرگ. */
export default function StageGallery({ stages, checklistLabel }) {
  const [k, setK] = useState(0);
  const [lb, setLb] = useState(null); // index of lightbox image
  const s = stages[k];
  const imgs = s.images;
  const fit = (src) => (isCutout(src) ? 'contain' : 'cover');
  const bg = (src) => (isCutout(src) ? 'bg-white' : 'bg-navy-dark');

  return (
    <div id="stages">
      <div role="tablist" className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 mb-8">
        {stages.map((x, idx) => (
          <button key={x.key} role="tab" aria-selected={idx === k} onClick={() => { setK(idx); setLb(null); }}
            className={`relative h-24 sm:h-28 rounded-xl overflow-hidden border-2 text-start transition ${idx === k ? 'border-gold-400 shadow-gold-glow' : 'border-gold-400/20 opacity-80 hover:opacity-100'}`}>
            <span className={`absolute inset-0 ${bg(x.images[0])}`}><SmartImage src={x.images[0]} alt="" fit={fit(x.images[0])} sizes="25vw" /></span>
            <span className="absolute inset-0 bg-gradient-to-t from-black/85 to-black/10" />
            <span className="absolute bottom-2 inset-x-3 text-white font-black text-sm sm:text-base">{x.title}</span>
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-5 gap-6 lg:gap-10 items-start" role="tabpanel">
        <div className="lg:col-span-3">
          <button type="button" onClick={() => setLb(0)} className={`relative block w-full aspect-[16/10] rounded-2xl overflow-hidden border border-gold-400/40 ${bg(imgs[0])}`} aria-label={s.title}>
            <SmartImage src={imgs[0]} alt={s.title} fit={fit(imgs[0])} sizes="(max-width: 1024px) 100vw, 60vw" />
          </button>
          <div className="mt-3 grid grid-cols-4 gap-2 sm:gap-3">
            {imgs.slice(1, 5).map((src, idx) => (
              <button key={src} type="button" onClick={() => setLb(idx + 1)} className={`relative aspect-square rounded-xl overflow-hidden border border-gold-400/25 hover:border-gold-400 transition ${bg(src)}`} aria-label={`${s.title} ${idx + 2}`}>
                <SmartImage src={src} alt="" fit={fit(src)} sizes="20vw" />
              </button>
            ))}
          </div>
        </div>
        <div className="lg:col-span-2">
          <h3 className="text-2xl sm:text-3xl font-black text-brown-700 dark:text-gold-300">{s.title}</h3>
          <p className="mt-3 leading-8 text-brown-600 dark:text-silver-300">{s.text}</p>
          <p className="mt-6 mb-3 text-sm font-black text-gold-700 dark:text-gold-400">{checklistLabel}</p>
          <ul className="space-y-2">
            {s.bullets.map((b) => (
              <li key={b} className="flex gap-2.5 items-start text-sm sm:text-base leading-7 text-brown-700 dark:text-silver-200">
                <CheckCircle2 size={19} className="mt-1 shrink-0 text-gold-600 dark:text-gold-400" />{b}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {lb !== null && (
        <div className="fixed inset-0 z-[80] bg-black/90 flex items-center justify-center p-4" role="dialog" aria-modal="true" onClick={() => setLb(null)}>
          <button type="button" aria-label="close" className="absolute top-4 end-4 text-white" onClick={() => setLb(null)}><X size={28} /></button>
          <button type="button" aria-label="prev" className="absolute start-3 text-white p-2" onClick={(e) => { e.stopPropagation(); setLb((lb - 1 + imgs.length) % imgs.length); }}><ChevronLeft size={32} /></button>
          <div className={`relative w-full max-w-4xl aspect-[4/3] max-h-[82vh] rounded-xl overflow-hidden ${bg(imgs[lb])}`} onClick={(e) => e.stopPropagation()}>
            <SmartImage src={imgs[lb]} alt={s.title} fit="contain" sizes="90vw" />
          </div>
          <button type="button" aria-label="next" className="absolute end-3 text-white p-2" onClick={(e) => { e.stopPropagation(); setLb((lb + 1) % imgs.length); }}><ChevronRight size={32} /></button>
        </div>
      )}
    </div>
  );
}
