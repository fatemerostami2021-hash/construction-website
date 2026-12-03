import { getTranslations } from 'next-intl/server';
import { Quote } from 'lucide-react';
import PageHero from '@/components/ui/PageHero';
import SmartImage from '@/components/ui/SmartImage';
import Reveal from '@/components/motion/Reveal';
import { testimonialsFor } from '@/lib/content/site';
import { ui } from '@/lib/content/ui';
import { slot } from '@/lib/data/images';

export async function generateMetadata({ params: { lang } }) {
  const t = await getTranslations({ locale: lang, namespace: 'Nav' });
  return { title: t('testimonials'), description: ui(lang).testimonialsSub };
}

export default async function TestimonialsPage({ params: { lang } }) {
  const t = await getTranslations({ locale: lang, namespace: 'Nav' });
  const items = testimonialsFor(lang);
  const avatars = ['vid1', 'tour2', 'anim2', 'vid3', 'tour3', 'anim3'];
  return (
    <div>
      <PageHero image={slot('pageTestimonials')} title={t('testimonials')} subtitle={ui(lang).testimonialsSub} />
      <section className="surface py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((x, i) => (
            <Reveal key={x.name} delay={(i % 3) * 100}>
              <figure className="photo-card h-full p-6 bg-white dark:bg-navy-light flex flex-col">
                <Quote size={30} className="text-gold-400 mb-3" />
                <blockquote className="text-brown-600 dark:text-silver-300 leading-8 flex-1">{x.quote}</blockquote>
                <figcaption className="mt-6 pt-4 border-t border-gold-400/20 flex items-center gap-3">
                  <span className="relative w-14 h-14 rounded-full overflow-hidden ring-2 ring-gold-400/70 shrink-0"><SmartImage src={slot(avatars[i])} alt="" sizes="56px" /></span>
                  <span><span className="block font-black text-brown-700 dark:text-gold-300">{x.name}</span><span className="block text-xs text-brown-400 dark:text-silver-500">{x.role}</span></span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
