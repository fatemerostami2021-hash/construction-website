import SmartImage from '@/components/ui/SmartImage';
import { slot, isCutout } from '@/lib/data/images';
import { ui } from '@/lib/content/ui';
import { toLocalDigits } from '@/lib/gsapClient';

const SLOTS = ['process1', 'process2', 'process3', 'process4', 'process5', 'process6'];

/** مراحل اجرا — ساده و ثابت: شماره، عکس واقعی از کارگاه، عنوان و توضیح. */
export default function ProcessSteps({ steps, lang }) {
  const u = ui(lang);
  return (
    <ol className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {steps.map((s, i) => (
        <li key={i} className="rounded-2xl overflow-hidden border border-gold-400/25 bg-white dark:bg-navy-light flex flex-col">
          <div className={`relative h-48 ${isCutout(slot(SLOTS[i % SLOTS.length])) ? 'bg-white' : 'bg-navy-dark'}`}>
            <SmartImage src={slot(SLOTS[i % SLOTS.length])} alt="" fit={isCutout(slot(SLOTS[i % SLOTS.length])) ? 'contain' : 'cover'} sizes="(max-width: 768px) 100vw, 33vw" />
            <span className="absolute top-3 start-3 px-3 py-1 rounded-full bg-gold-gradient text-navy text-sm font-black">{u.stepWord} {toLocalDigits(i + 1, lang)}</span>
          </div>
          <div className="p-5">
            <h3 className="text-lg font-black text-brown-700 dark:text-white mb-1">{s.title}</h3>
            <p className="text-sm leading-7 text-brown-500 dark:text-silver-400">{s.desc}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
