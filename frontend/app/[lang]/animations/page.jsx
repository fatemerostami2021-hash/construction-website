import { getTranslations } from 'next-intl/server';
import PageHero from '@/components/ui/PageHero';
import AnimationCards from '@/components/media/AnimationCards';
import { ui } from '@/lib/content/ui';
import { slot } from '@/lib/data/images';

export async function generateMetadata({ params: { lang } }) {
  const t = await getTranslations({ locale: lang, namespace: 'Nav' });
  return { title: t('animations'), description: ui(lang).animationsSub };
}

export default async function AnimationsPage({ params: { lang } }) {
  const t = await getTranslations({ locale: lang, namespace: 'Nav' });
  const u = ui(lang);
  const items = ['anim1', 'anim2', 'anim3'].map((k, i) => ({ src: slot(k), title: u[`animT${i + 1}`] }));
  return (
    <div>
      <PageHero image={slot('pageAnimations')} title={t('animations')} subtitle={u.animationsSub} />
      <section className="surface py-12 sm:py-20"><div className="max-w-7xl mx-auto px-4 sm:px-6"><AnimationCards items={items} soon={u.animSoon} preview={u.previewLabel} /></div></section>
    </div>
  );
}
