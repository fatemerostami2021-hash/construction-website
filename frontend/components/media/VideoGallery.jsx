'use client';
import { useState } from 'react';
import { Play, X } from 'lucide-react';
import SmartImage from '@/components/ui/SmartImage';

/** کارت‌های یوتیوب: فقط عکس بندانگشتی؛ بعد از کلیک پلیر بارگذاری می‌شود (صفحه سنگین نمی‌شود). */
export default function VideoGallery({ items, watchLabel }) {
  const [active, setActive] = useState(null);
  return (
    <>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((v) => (
          <button key={v.id || v.mp4} type="button" onClick={() => setActive(v)} className="photo-card group text-start bg-white dark:bg-navy-light">
            <span className="relative block aspect-video bg-navy-dark">
              <SmartImage src={v.poster || `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt="" />
              <span className="absolute inset-0 bg-black/35 group-hover:bg-black/15 transition" />
              <span className="absolute inset-0 flex items-center justify-center"><span className="w-16 h-16 rounded-full bg-gold-gradient text-navy flex items-center justify-center shadow-gold-glow group-hover:scale-110 transition"><Play size={26} /></span></span>
            </span>
            <span className="block p-4"><span className="block text-xs font-bold text-gold-500 mb-1">{watchLabel}</span><span className="block font-black text-brown-700 dark:text-white leading-snug">{v.title}</span></span>
          </button>
        ))}
      </div>
      {active && (
        <div className="fixed inset-0 z-[80] bg-black/85 flex items-center justify-center p-4" onClick={() => setActive(null)} role="dialog" aria-modal="true">
          <div className="w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-3 text-white"><p className="font-bold text-sm sm:text-base">{active.title}</p><button type="button" onClick={() => setActive(null)} aria-label="close"><X size={24} /></button></div>
            <div className="aspect-video bg-black rounded-xl overflow-hidden border border-gold-400/50">
              {active.mp4
                ? <video className="w-full h-full" src={active.mp4} controls autoPlay playsInline preload="none" />
                : <iframe className="w-full h-full" src={`https://www.youtube-nocookie.com/embed/${active.id}?autoplay=1&rel=0`} title={active.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
