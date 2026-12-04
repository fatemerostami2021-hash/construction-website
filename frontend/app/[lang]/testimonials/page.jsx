import { getTranslations } from 'next-intl/server';
import { Quote } from 'lucide-react';
import PageHero from '@/components/ui/PageHero';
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
  return (
    <div>
      <PageHero image={slot('pageTestimonials')} title={t('testimonials')} subtitle={ui(lang).testimonialsSub} />
      <section className="surface py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((x, i) => (
            <Reveal key={x.name} delay={(i % 3) * 100}>
              <figure className="rounded-2xl border border-gold-400/25 h-full p-6 bg-white dark:bg-navy-light flex flex-col">
                <Quote size={30} className="text-gold-400 mb-3" />
                <blockquote className="text-brown-600 dark:text-silver-300 leading-8 flex-1">{x.quote}</blockquote>
                <figcaption className="mt-6 pt-4 border-t border-gold-400/20 flex items-center gap-3">
                  <span className="w-12 h-12 rounded-full bg-gold-gradient text-navy font-black text-lg flex items-center justify-center shrink-0" aria-hidden="true">{[...x.name.replace(/^(مهندس|خانم|آقای|دکتر|Eng\.|Ms\.|Mr\.|Dr\.|Müh\.|Bayan|Bay|م\.|السيدة|السيد|الدكتور)\s+/,'')][0]}</span>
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
