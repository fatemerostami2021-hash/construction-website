import { ShieldCheck, ChevronDown } from 'lucide-react';

/** فهرست استانداردها و مقررات ملی ساختمان */
export function Standards({ items }) {
  return (
    <ul className="grid sm:grid-cols-2 gap-3">
      {items.map((s) => (
        <li key={s.code} className="flex gap-3 items-start p-4 rounded-xl border border-gold-400/25 bg-white dark:bg-navy-light">
          <ShieldCheck size={22} className="text-gold-600 dark:text-gold-400 shrink-0 mt-0.5" />
          <div><p className="font-black text-brown-700 dark:text-gold-300 text-sm">{s.code}</p><p className="text-sm leading-6 text-brown-600 dark:text-silver-300">{s.title}</p></div>
        </li>
      ))}
    </ul>
  );
}

/** پرسش‌های پرتکرار (بدون جاوااسکریپت) */
export function Faq({ items }) {
  return (
    <div className="space-y-3 max-w-3xl">
      {items.map((x) => (
        <details key={x.q} className="group rounded-xl border border-gold-400/25 bg-white dark:bg-navy-light open:border-gold-400/70">
          <summary className="flex items-center justify-between gap-3 cursor-pointer list-none px-5 py-4 font-black text-brown-700 dark:text-white">
            {x.q}<ChevronDown size={18} className="shrink-0 text-gold-600 transition-transform group-open:rotate-180" />
          </summary>
          <p className="px-5 pb-5 text-sm sm:text-base leading-8 text-brown-600 dark:text-silver-300">{x.a}</p>
        </details>
      ))}
    </div>
  );
}
