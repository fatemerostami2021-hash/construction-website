import Link from 'next/link';
import { Calendar, Clock } from 'lucide-react';
import SmartImage from '@/components/ui/SmartImage';
import { DATE_LOCALE } from '@/lib/content/i18n-helper';
import { ui } from '@/lib/content/ui';

export default function ArticleCard({ a, lang }) {
  const u = ui(lang);
  const date = a.date ? new Date(a.date).toLocaleDateString(DATE_LOCALE[lang] || 'en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : '';
  return (
    <Link href={`/${lang}/blog/${a.slug}`} className="photo-card group flex flex-col h-full bg-white dark:bg-navy-light">
      <div className="relative h-52 sm:h-56 overflow-hidden">
        <SmartImage src={a.image} alt={a.title} />
        <span className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        {a.category && <span className="absolute top-3 start-3 px-3 py-1 rounded-full text-xs font-bold bg-gold-gradient text-navy">{a.category}</span>}
      </div>
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center gap-4 text-xs text-brown-400 dark:text-silver-500 mb-3">
          {date && <span className="flex items-center gap-1"><Calendar size={13} />{date}</span>}
          {a.minutes && <span className="flex items-center gap-1"><Clock size={13} />{a.minutes} {u.minRead}</span>}
        </div>
        <h3 className="text-lg font-black mb-2 text-brown-700 dark:text-white group-hover:text-gold-500 dark:group-hover:text-gold-300 transition line-clamp-2">{a.title}</h3>
        <p className="text-sm text-brown-500 dark:text-silver-400 leading-7 line-clamp-3">{a.excerpt}</p>
      </div>
    </Link>
  );
}
