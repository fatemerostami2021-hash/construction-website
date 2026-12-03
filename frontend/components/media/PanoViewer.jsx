'use client';
import { useRef, useState } from 'react';
import { Move, Orbit } from 'lucide-react';
import SmartImage from '@/components/ui/SmartImage';

/** نمای ۳۶۰ درجه‌ی پیش‌نمایش: عکس عریض که با کشیدن (موس/لمس) می‌چرخد؛ تا آماده‌شدن تور کامل. */
export default function PanoViewer({ src, title, hint, soon }) {
  const [x, setX] = useState(50);
  const drag = useRef(null);
  const down = (e) => { drag.current = { sx: e.clientX, x }; e.currentTarget.setPointerCapture(e.pointerId); };
  const move = (e) => {
    if (!drag.current) return;
    const w = e.currentTarget.clientWidth || 1;
    setX(Math.max(0, Math.min(100, drag.current.x - ((e.clientX - drag.current.sx) / w) * 70)));
  };
  const up = () => { drag.current = null; };
  return (
    <div className="photo-card bg-navy-dark">
      <div className="relative aspect-video cursor-grab active:cursor-grabbing touch-pan-y select-none" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
        <div className="absolute inset-y-0 start-0 w-[220%]" style={{ transform: `translateX(${-x * 0.545}%)`, transition: drag.current ? 'none' : 'transform .5s ease-out' }}>
          <SmartImage src={src} alt={title} />
        </div>
        <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20 pointer-events-none" />
        <span className="absolute top-3 start-3 flex items-center gap-1 px-3 py-1 rounded-full bg-black/60 text-gold-300 text-xs font-black"><Orbit size={14} />360°</span>
        <span className="absolute bottom-3 inset-x-3 flex items-center justify-between text-xs text-white pointer-events-none"><span className="flex items-center gap-1.5 bg-black/55 px-3 py-1 rounded-full"><Move size={13} />{hint}</span></span>
      </div>
      <div className="p-4"><h3 className="font-black text-white">{title}</h3><p className="text-xs text-gold-400 mt-1">{soon}</p></div>
    </div>
  );
}
