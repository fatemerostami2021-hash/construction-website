import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { MapPin, Filter } from 'lucide-react';
import HeroSlider from '@/components/ui/HeroSlider';
import SectionHead from '@/components/ui/SectionHead';
import StageGallery from '@/components/media/StageGallery';
import { stagesFor } from '@/lib/content/stages';
import { isRtl } from '@/lib/content/i18n-helper';
import SmartImage from '@/components/ui/SmartImage';
import { fetchJson } from '@/lib/api-data';
import { ui } from '@/lib/content/ui';
import { slot, isWide, isCutout, STAGE_GALLERY } from '@/lib/data/images';

const STATUS_KEYS = { foundation: 'statusFoundation', skeleton: 'statusSkeleton', finishing: 'statusFinishing', delivered: 'statusDelivered' };
const TYPE_KEYS = { residential: 'typeResidential', commercial: 'typeCommercial', industrial: 'typeIndustrial' };

export async function generateMetadata({ params: { lang } }) {
  const t = await getTranslations({ locale: lang, namespace: 'Projects' });
  return { title: t('title'), description: t('subtitle') };
}

export default async function ProjectsPage({ params: { lang }, searchParams }) {
  const t = await getTranslations({ locale: lang, namespace: 'Projects' });
  const u = ui(lang);
  const stages = stagesFor(lang).map((x) => ({ ...x, images: STAGE_GALLERY[x.key]() }));
  const slides = stages.map((x, idx) => ({
    image: x.images[0], wide: isWide(x.images[0]), cutout: isCutout(x.images[0]),
    eyebrow: `${t('title')} · ${idx + 1}/${stages.length}`, title: x.title, text: x.text,
    cta: { label: u.viewGallery, href: '#stages' }, cta2: { label: u.requestConsultation, href: `/${lang}/contact` },
  }));
  const types = [
    { key: 'typeResidential', img: slot('svcResidential') }, { key: 'typeCommercial', img: slot('svcCommercial') }, { key: 'typeIndustrial', img: slot('process4') },
  ];
  const hasFilter = Boolean(searchParams.status || searchParams.type);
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
      <HeroSlider slides={slides} rtl={isRtl(lang)} prevLabel={u.prevSlide} nextLabel={u.nextSlide} />

      <section className="surface py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHead title={u.stagesTitle} sub={u.stagesSub} />
          <StageGallery stages={stages} checklistLabel={u.checklist} />
        </div>
      </section>

      <section className="surface-alt py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHead title={u.projectTypesTitle} />
          <div className="grid md:grid-cols-3 gap-5">
            {types.map((x) => (
              <Link key={x.key} href={`/${lang}/projects?type=${x.key.replace('type', '').toLowerCase()}`} className="photo-card group block h-64 bg-navy-dark">
                <SmartImage src={x.img} alt="" sizes="(max-width: 768px) 100vw, 33vw" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent" />
                <span className="absolute inset-x-5 bottom-5 text-2xl font-black text-white">{t(x.key)}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {(projects.length > 0 || hasFilter) && (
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
            <p className="text-center py-10 font-bold text-brown-500 dark:text-silver-400">{t('noProjects')}</p>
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
      )}
    </div>
  );
}
