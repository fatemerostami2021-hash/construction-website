import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { MapPin, Filter } from 'lucide-react';
import PageHero from '@/components/ui/PageHero';
import SmartImage from '@/components/ui/SmartImage';
import { fetchJson } from '@/lib/api-data';
import { ui } from '@/lib/content/ui';
import { slot } from '@/lib/data/images';

const STATUS_KEYS = { foundation: 'statusFoundation', skeleton: 'statusSkeleton', finishing: 'statusFinishing', delivered: 'statusDelivered' };
const TYPE_KEYS = { residential: 'typeResidential', commercial: 'typeCommercial', industrial: 'typeIndustrial' };

export async function generateMetadata({ params: { lang } }) {
  const t = await getTranslations({ locale: lang, namespace: 'Projects' });
  return { title: t('title'), description: t('subtitle') };
}

export default async function ProjectsPage({ params: { lang }, searchParams }) {
  const t = await getTranslations({ locale: lang, namespace: 'Projects' });
  const u = ui(lang);
  const q = new URLSearchParams({ published: 'true' });
  ['status', 'type', 'page'].forEach((k) => searchParams[k] && q.set(k, searchParams[k]));
  const data = (await fetchJson(`/api/projects?${q.toString()}`)) || {};
  const projects = data.data || [];
  const totalPages = data.totalPages || 1;
  const cur = Number(searchParams.page) || 1;
  const url = (key, value) => {
    const p = new URLSearchParams(searchParams);
    if (value) p.set(key, value); else p.delete(key);
    if (key !== 'page') p.delete('page');
    const s = p.toString();
    return `/${lang}/projects${s ? `?${s}` : ''}`;
  };
  const chip = (active) => `px-4 py-2 rounded-lg text-sm font-bold transition ${active ? 'bg-gold-gradient text-navy shadow-gold-glow' : 'bg-white/70 dark:bg-navy-light/80 text-brown-600 dark:text-silver-300 border border-gold-400/20 hover:border-gold-400'}`;

  return (
    <div>
      <PageHero image={slot('pageProjects')} title={t('title')} subtitle={t('subtitle')} />
      <section className="surface py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="rounded-2xl border border-gold-400/25 bg-white/60 dark:bg-navy-light/70 p-4 mb-10">
            <div className="flex items-center gap-2 mb-3 text-brown-700 dark:text-gold-300 font-black"><Filter size={18} />{u.filters}</div>
            <div className="flex flex-wrap gap-x-8 gap-y-3">
              <div className="flex flex-wrap gap-2">
                <Link href={url('status', '')} className={chip(!searchParams.status)}>{t('filterAll')}</Link>
                {Object.entries(STATUS_KEYS).map(([k, key]) => <Link key={k} href={url('status', k)} className={chip(searchParams.status === k)}>{t(key)}</Link>)}
              </div>
              <div className="flex flex-wrap gap-2">
                <Link href={url('type', '')} className={chip(!searchParams.type)}>{u.allTypes}</Link>
                {Object.entries(TYPE_KEYS).map(([k, key]) => <Link key={k} href={url('type', k)} className={chip(searchParams.type === k)}>{t(key)}</Link>)}
              </div>
            </div>
          </div>

          {projects.length === 0 ? (
            <div className="text-center py-16 text-brown-500 dark:text-silver-400">
              <div className="relative w-40 h-28 mx-auto mb-4 rounded-xl overflow-hidden"><SmartImage src={slot('pageProjects')} alt="" /></div>
              <p className="font-bold">{t('noProjects')}</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((p) => (
                <Link key={p._id} href={`/${lang}/project/${p.slug}`} className="photo-card group block bg-white dark:bg-navy-light">
                  <div className="relative h-56">
                    <SmartImage src={p.featuredImage} alt={p.title} />
                    <span className="absolute top-3 end-3 px-3 py-1 rounded-full text-xs font-black bg-gold-gradient text-navy">{STATUS_KEYS[p.status] ? t(STATUS_KEYS[p.status]) : p.status}</span>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-black mb-2 text-brown-700 dark:text-white group-hover:text-gold-500 transition">{p.title}</h3>
                    <p className="text-sm text-brown-500 dark:text-silver-400 line-clamp-2 mb-3">{p.summary}</p>
                    {p.location && <span className="flex items-center gap-1 text-sm text-brown-400 dark:text-silver-500"><MapPin size={14} />{p.location}</span>}
                  </div>
                </Link>
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-12">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => <Link key={n} href={url('page', String(n))} className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold ${cur === n ? 'bg-gold-gradient text-navy' : 'border border-gold-400/30 text-brown-600 dark:text-silver-300'}`}>{n}</Link>)}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
