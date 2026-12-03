import { getTranslations } from 'next-intl/server';
import PageHero from '@/components/ui/PageHero';
import PanoViewer from '@/components/media/PanoViewer';
import LazyMount from '@/components/ui/LazyMount';
import { ui } from '@/lib/content/ui';
import { slot } from '@/lib/data/images';

export async function generateMetadata({ params: { lang } }) {
  const t = await getTranslations({ locale: lang, namespace: 'Nav' });
  return { title: t('virtualTour'), description: ui(lang).tourSub };
}

export default async function VirtualTourPage({ params: { lang } }) {
  const t = await getTranslations({ locale: lang, namespace: 'Nav' });
  const u = ui(lang);
  return (
    <div>
      <PageHero image={slot('pageTour')} title={t('virtualTour')} subtitle={u.tourSub} />
      <section className="surface py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {['tour1', 'tour2', 'tour3'].map((k, i) => (
            <LazyMount key={k} minHeight={280}><PanoViewer src={slot(k)} title={u[`tourT${i + 1}`]} hint={u.dragToLook} soon={u.tourSoon} /></LazyMount>
          ))}
        </div>
      </section>
    </div>
  );
}
