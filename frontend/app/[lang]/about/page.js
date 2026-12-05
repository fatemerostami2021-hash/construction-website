import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import HeroSlider from '@/components/ui/HeroSlider';
import { isRtl } from '@/lib/content/i18n-helper';
import SmartImage from '@/components/ui/SmartImage';
import SectionHead from '@/components/ui/SectionHead';
import { Standards, Faq } from '@/components/ui/Facts';
import ProcessSteps from '@/components/process/ProcessSteps';
import { aboutText, standardsFor, faqFor } from '@/lib/content/site';
import { servicesData, serviceSlugs } from '@/lib/data/services';
import { ui } from '@/lib/content/ui';
import { slot, isWide, SERVICE_IMG, HERO_HOME, HAS_HERO_HOME, frameImg } from '@/lib/data/images';

export async function generateMetadata({ params: { lang } }) {
  const t = await getTranslations({ locale: lang, namespace: 'Nav' });
  return { title: t('about'), description: ui(lang).aboutSub };
}

export default async function AboutPage({ params: { lang } }) {
  const t = await getTranslations({ locale: lang, namespace: 'Nav' });
  const a = aboutText(lang);
  const u = ui(lang);
  const mk = (image, o) => ({ image, wide: isWide(image), ...o });
  const slides = [
    mk(HAS_HERO_HOME ? HERO_HOME : slot('pageAbout'), { eyebrow: t('brandName'), title: t('about'), text: u.aboutSub, cta: { label: a.storyTitle, href: '#story' }, cta2: { label: u.requestConsultation, href: `/${lang}/contact` } }),
    mk(slot('pageAbout'), { eyebrow: a.missionTitle, title: a.mission, text: a.vision, cta: { label: u.faqTitle, href: '#faq' } }),
    mk(slot('aboutStory'), { eyebrow: u.standardsTitle, title: u.standardsTitle, text: u.standardsSub, cta: { label: u.learnMore, href: '#standards' } }),
    mk(slot('svcCommercial'), { eyebrow: t('services'), title: u.svcSectionTitle, text: u.svcSectionSub, cta: { label: u.allServices, href: `/${lang}/services/design` } }),
  ];
  return (
    <div>
      <HeroSlider slides={slides} rtl={isRtl(lang)} prevLabel={u.prevSlide} nextLabel={u.nextSlide} />

      <section id="story" className="surface py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <SectionHead title={a.storyTitle} />
            {a.story.map((p, i) => <p key={i} className="mb-5 text-base sm:text-lg leading-8 sm:leading-9 text-brown-600 dark:text-silver-300">{p}</p>)}
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="relative h-64 sm:h-80 rounded-2xl overflow-hidden border border-gold-400/30"><SmartImage src={slot('aboutStory')} alt="" /></div>
            <div className="relative h-64 sm:h-80 rounded-2xl overflow-hidden border border-gold-400/30 mt-8"><SmartImage src={slot('aboutVision')} alt="" /></div>
          </div>
        </div>
      </section>

      <section className="surface-alt py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 grid md:grid-cols-2 gap-5">
          {[[a.missionTitle, a.mission], [a.visionTitle, a.vision]].map(([ti, tx]) => (
            <div key={ti} className="p-7 rounded-2xl border border-gold-400/30 bg-white dark:bg-navy-light">
              <h3 className="text-2xl font-black text-brown-700 dark:text-gold-300 mb-3">{ti}</h3>
              <p className="leading-8 text-brown-600 dark:text-silver-300">{tx}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="surface py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <SectionHead title={u.svcSectionTitle} sub={u.svcSectionSub} />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {serviceSlugs.map((slug) => (
              <Link key={slug} href={`/${lang}/services/${slug}`} className="photo-card group block h-52 sm:h-60 bg-navy-dark">
                <SmartImage src={slot(SERVICE_IMG[slug])} alt="" sizes="(max-width: 768px) 50vw, 25vw" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent" />
                <span className="absolute inset-x-3 bottom-3 text-white font-black text-sm sm:text-base leading-snug">{servicesData[slug][lang].title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="surface-alt py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <SectionHead title={u.howWeWork} />
          <ProcessSteps steps={servicesData.construction[lang].steps} lang={lang} />
        </div>
      </section>

      <section id="standards" className="surface py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <SectionHead title={u.standardsTitle} sub={u.standardsSub} />
          <Standards items={standardsFor(lang)} />
        </div>
      </section>

      <section id="faq" className="surface-alt py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <SectionHead title={u.faqTitle} />
          <Faq items={faqFor(lang)} />
          <Link href={`/${lang}/contact`} className="inline-block mt-10 px-9 py-3 bg-gold-gradient text-navy rounded-lg font-black">{u.requestConsultation}</Link>
        </div>
      </section>
    </div>
  );
}
