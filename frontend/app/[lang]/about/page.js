import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import PageHero from '@/components/ui/PageHero';
import SmartImage from '@/components/ui/SmartImage';
import SectionHead from '@/components/ui/SectionHead';
import ScrollText from '@/components/motion/ScrollText';
import Reveal from '@/components/motion/Reveal';
import CountUp from '@/components/motion/CountUp';
import { aboutText } from '@/lib/content/site';
import { ui } from '@/lib/content/ui';
import { slot } from '@/lib/data/images';
import { isRtl } from '@/lib/content/i18n-helper';

export async function generateMetadata({ params: { lang } }) {
  const t = await getTranslations({ locale: lang, namespace: 'Nav' });
  return { title: t('about'), description: ui(lang).aboutSub };
}

export default async function AboutPage({ params: { lang } }) {
  const t = await getTranslations({ locale: lang, namespace: 'Nav' });
  const h = await getTranslations({ locale: lang, namespace: 'Home' });
  const a = aboutText(lang);
  const u = ui(lang);
  const rtl = isRtl(lang);
  const stats = [
    { value: 150, suffix: '+', label: h('statProjects') }, { value: 20, suffix: '+', label: h('statYears') },
    { value: 50, suffix: '+', label: h('statExperts') }, { value: 100, suffix: lang === 'fa' ? '٪' : '%', label: h('statSatisfaction') },
  ];
  return (
    <div>
      <PageHero image={slot('pageAbout')} eyebrow={t('brandName')} title={t('about')} subtitle={u.aboutSub} />

      <section className="surface py-14 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <ScrollText text={a.storyTitle} as="h2" className="text-3xl sm:text-5xl font-black text-brown-700 dark:text-gold-300" />
            <span className="gold-rule" />
            {a.story.map((p, i) => (
              <Reveal key={i} delay={i * 120}><p className="mt-5 text-base sm:text-lg leading-8 sm:leading-9 text-brown-600 dark:text-silver-300">{p}</p></Reveal>
            ))}
          </div>
          <div className="relative h-80 sm:h-[30rem]">
            <div className="photo-card absolute inset-0 end-8 bottom-8"><SmartImage src={slot('aboutStory')} alt="" /></div>
            <div className="photo-card absolute w-1/2 h-1/2 end-0 bottom-0 border-2 border-gold-400"><SmartImage src={slot('aboutVision')} alt="" /></div>
          </div>
        </div>
      </section>

      <section className="surface-alt py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 90}>
              <div className="text-4xl sm:text-6xl font-black text-gold-600 dark:text-gold-400"><CountUp value={s.value} suffix={s.suffix} fa={rtl} /></div>
              <div className="text-sm sm:text-base font-bold text-brown-600 dark:text-silver-400">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="surface py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 grid md:grid-cols-2 gap-6">
          {[[a.missionTitle, a.mission, 'pageProjects'], [a.visionTitle, a.vision, 'pageBlog']].map(([ti, tx, img]) => (
            <Reveal key={ti}>
              <article className="photo-card relative min-h-[280px] flex items-end bg-navy-dark">
                <SmartImage src={slot(img)} alt="" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/20" />
                <div className="relative p-6 sm:p-8"><h3 className="text-2xl sm:text-3xl font-black text-gold-300">{ti}</h3><p className="mt-3 text-silver-200 leading-8">{tx}</p></div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="surface-alt py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <SectionHead title={a.valuesTitle} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {a.values.map((v, i) => (
              <Reveal key={v.title} delay={i * 90}>
                <div className="h-full p-6 rounded-2xl border border-gold-400/25 bg-white/70 dark:bg-navy-light/80 hover:border-gold-400 transition">
                  <div className="outline-text text-5xl font-black leading-none mb-3">{String(i + 1).padStart(2, '0').replace(/\d/g, (d) => (lang === 'fa' ? '۰۱۲۳۴۵۶۷۸۹' : lang === 'ar' ? '٠١٢٣٤٥٦٧٨٩' : '0123456789')[d])}</div>
                  <h3 className="text-xl font-black text-brown-700 dark:text-gold-300 mb-2">{v.title}</h3>
                  <p className="text-sm leading-7 text-brown-500 dark:text-silver-400">{v.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="surface py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <SectionHead title={a.teamTitle} sub={a.teamSub} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {a.team.map((m, i) => (
              <Reveal key={m.title} delay={i * 90}>
                <div className="photo-card group h-72 bg-navy-dark">
                  <SmartImage src={slot(['svcDesign', 'svcConstruction', 'svcSupervision', 'svcInterior'][i])} alt="" />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/35 to-transparent" />
                  <div className="absolute inset-x-4 bottom-4"><h3 className="text-lg font-black text-gold-300">{m.title}</h3><p className="text-sm text-silver-300 leading-6">{m.desc}</p></div>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="text-center mt-12"><Link href={`/${lang}/contact`} className="btn-shine inline-block px-9 py-3 bg-gold-gradient text-navy rounded-lg font-black shadow-gold-glow">{u.requestConsultation}</Link></div>
        </div>
      </section>
    </div>
  );
}
