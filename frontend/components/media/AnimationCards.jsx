'use client';
import { useState } from 'react';
import { X } from 'lucide-react';
import SmartImage from '@/components/ui/SmartImage';

/** کارت‌های انیمیشن پروژه: عکس زنده با حرکت آرام دوربین + خطوط طلایی که کشیده می‌شوند. */
export default function AnimationCards({ items, soon, preview }) {
  const [active, setActive] = useState(null);
  return (
    <>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((a) => (
          <button key={a.title} type="button" onClick={() => setActive(a)} className="photo-card group text-start bg-white dark:bg-navy-light">
            <span className="relative block aspect-[4/3] overflow-hidden bg-navy-dark">
              <SmartImage src={a.src} alt="" className="ken-burns" />
              <svg viewBox="0 0 100 75" className="absolute inset-0 w-full h-full" aria-hidden="true" preserveAspectRatio="none">
                <path d="M0 60 L30 40 L55 52 L100 18" fill="none" stroke="#F6DE8D" strokeWidth="0.5" strokeDasharray="140" className="draw-line" />
                <path d="M0 70 L40 55 L70 62 L100 40" fill="none" stroke="#D4AF37" strokeWidth="0.35" strokeDasharray="140" className="draw-line" style={{ animationDelay: '.8s' }} />
              </svg>
              <span className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <span className="absolute top-3 end-3 px-3 py-1 rounded-full text-xs font-black bg-gold-gradient text-navy">{preview}</span>
            </span>
            <span className="block p-4 font-black text-brown-700 dark:text-white">{a.title}</span>
          </button>
        ))}
      </div>
      {active && (
        <div className="fixed inset-0 z-[80] bg-black/85 flex items-center justify-center p-4" onClick={() => setActive(null)} role="dialog" aria-modal="true">
          <div className="w-full max-w-3xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-3 text-white"><p className="font-bold">{active.title}</p><button type="button" onClick={() => setActive(null)} aria-label="close"><X size={24} /></button></div>
            <div className="relative aspect-video rounded-xl overflow-hidden border border-gold-400/50 bg-black"><SmartImage src={active.src} alt="" className="ken-burns" /><span className="absolute inset-x-0 bottom-0 p-3 text-center text-sm text-gold-200 bg-black/60">{soon}</span></div>
          </div>
        </div>
      )}
    </>
  );
}
