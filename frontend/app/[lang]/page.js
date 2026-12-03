import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { ArrowLeft, ArrowRight, Phone } from 'lucide-react';
import PageHero from '@/components/ui/PageHero';
import SmartImage from '@/components/ui/SmartImage';
import SectionHead from '@/components/ui/SectionHead';
import ScrollMarquee from '@/components/motion/ScrollMarquee';
import Reveal from '@/components/motion/Reveal';
import CountUp from '@/components/motion/CountUp';
import LazyMount from '@/components/ui/LazyMount';
import ProcessShowcase from '@/components/process/ProcessShowcase';
import Showreel from '@/components/home/Showreel';
import ArticleCard from '@/components/blog/ArticleCard';
import { servicesData, serviceSlugs } from '@/lib/data/services';
import { HERO_HOME, slot, SERVICE_IMG } from '@/lib/data/images';
import { ui } from '@/lib/content/ui';
import { dirOf, isRtl } from '@/lib/content/i18n-helper';
import { testimonialsFor } from '@/lib/content/site';
import { fetchJson, getArticlesForLang } from '@/lib/api-data';

export async function generateMetadata({ params: { lang } }) {
  const t = await getTranslations({ locale: lang, namespace: 'Metadata' });
  return { title: { absolute: t('title') }, description: t('description') };
}

export default async function HomePage({ params: { lang } }) {
  const t = await getTranslations({ locale: lang, namespace: 'Home' });
  const n = await getTranslations({ locale: lang, namespace: 'Nav' });
  const u = ui(lang);
  const rtl = isRtl(lang);
  const Arrow = rtl ? ArrowLeft : ArrowRight;
  const projectsRes = await fetchJson('/api/projects?limit=3&published=true');
  const projects = projectsRes?.data || [];
  const { items: articles } = await getArticlesForLang(lang, { limit: 3 });
  const testimonials = testimonialsFor(lang).slice(0, 3);
  const digits = lang === 'fa' ? '٪' : '%';
  const stats = [
    { value: 150, suffix: '+', label: t('statProjects') },
    { value: 20, suffix: '+', label: t('statYears') },
    { value: 50, suffix: '+', label: t('statExperts') },
    { value: 100, suffix: digits, label: t('statSatisfaction') },
  ];
  const steps = servicesData.construction[lang].steps;

  return (
    <div>
      <PageHero tall image={HERO_HOME} eyebrow={n('brandName')} title={t('heroTitle')} subtitle={t('heroSubtitle')}>
        <Link href={`/${lang}/projects`} className="btn-shine px-7 sm:px-9 py-3 bg-gold-gradient text-navy rounded-lg font-black text-base sm:text-lg shadow-gold-glow hover:brightness-110 transition">{t('viewProjects')}</Link>
        <Link href={`/${lang}/contact`} className="px-7 sm:px-9 py-3 border-2 border-gold-400/80 text-gold-300 rounded-lg font-bold text-base sm:text-lg hover:bg-gold-400/15 transition backdrop-blur-sm">{t('contactUs')}</Link>
      </PageHero>

      <ScrollMarquee dir={dirOf(lang)} words={[u.mqDesign, u.mqEngineering, u.mqBuild]} />

      <section className="surface-alt py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 text-center">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 100}>
              <div className="text-4xl sm:text-5xl lg:text-6xl font-black text-gold-600 dark:text-gold-400 mb-1"><CountUp value={s.value} suffix={s.suffix} fa={rtl} /></div>
              <div className="text-sm sm:text-base font-bold text-brown-600 dark:text-silver-400">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* خدمات با عکس */}
      <section className="surface py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHead title={u.svcSectionTitle} sub={u.svcSectionSub} />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {serviceSlugs.map((slug, i) => (
              <Reveal key={slug} delay={(i % 4) * 90}>
                <Link href={`/${lang}/services/${slug}`} className="photo-card group block h-56 sm:h-72 bg-navy-dark">
                  <SmartImage src={slot(SERVICE_IMG[slug])} alt="" sizes="(max-width: 768px) 50vw, 25vw" />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                  <span className="absolute inset-x-3 sm:inset-x-4 bottom-3 sm:bottom-4">
                    <span className="block text-white font-black text-sm sm:text-lg leading-snug">{servicesData[slug][lang].title.split(/[،,،:]/)[0].slice(0, 46)}</span>
                    <span className="mt-1 inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-gold-300">{u.learnMore} <Arrow size={14} /></span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* آخرین پروژه‌ها */}
      <section className="surface-alt py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between gap-4">
            <SectionHead title={t('latestProjects')} />
            <Link href={`/${lang}/projects`} className="mb-12 shrink-0 flex items-center gap-1 text-gold-600 dark:text-gold-400 font-bold text-sm sm:text-base" aria-label={`${t('viewAll')}: ${t('latestProjects')}`}>{t('viewAll')} <Arrow size={16} /></Link>
          </div>
          {projects.length === 0 ? (
            <p className="text-brown-400 dark:text-silver-500 text-center py-8">{t('noProjects')}</p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {projects.map((p, i) => (
                <Reveal key={p._id} delay={i * 120}>
                  <Link href={`/${lang}/project/${p.slug}`} className="photo-card group block bg-white dark:bg-navy-light h-full">
                    <div className="relative h-52 sm:h-60"><SmartImage src={p.featuredImage} alt={p.title} /></div>
                    <div className="p-5">
                      <h3 className="text-lg font-black mb-1 text-brown-700 dark:text-white group-hover:text-gold-500 transition line-clamp-1">{p.title}</h3>
                      <p className="text-sm text-brown-500 dark:text-silver-400 line-clamp-2">{p.summary}</p>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* مراحل اجرا (انیمیشن اسکرولی جدید) */}
      <ProcessShowcase steps={steps} lang={lang} title={t('processTitle')} subtitle={t('processSubtitle')} />

      {/* ویدیوها: پایین‌تر از هیرو و تنبل */}
      <section className="surface py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHead title={u.showreelTitle} sub={u.showreelSub} />
          <LazyMount minHeight={260}>
            <Showreel poster={slot('showreel')} playLabel={u.playShowreel} />
          </LazyMount>
        </div>
      </section>

      {/* مقاله‌ها */}
      <section className="surface-alt py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between gap-4">
            <SectionHead title={t('latestArticles')} />
            <Link href={`/${lang}/blog`} className="mb-12 shrink-0 flex items-center gap-1 text-gold-600 dark:text-gold-400 font-bold text-sm sm:text-base" aria-label={`${t('viewAll')}: ${t('latestArticles')}`}>{t('viewAll')} <Arrow size={16} /></Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {articles.map((a, i) => (<Reveal key={a.slug} delay={i * 120}><ArticleCard a={a} lang={lang} /></Reveal>))}
          </div>
        </div>
      </section>

      {/* نظرات */}
      <section className="surface py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between gap-4">
            <SectionHead title={u.testiTitle} />
            <Link href={`/${lang}/testimonials`} className="mb-12 shrink-0 flex items-center gap-1 text-gold-600 dark:text-gold-400 font-bold text-sm sm:text-base">{u.viewAllTestimonials} <Arrow size={16} /></Link>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {testimonials.map((x, i) => (
              <Reveal key={x.name} delay={i * 110}>
                <figure className="photo-card h-full p-6 bg-white dark:bg-navy-light">
                  <blockquote className="text-brown-600 dark:text-silver-300 leading-8">“{x.quote}”</blockquote>
                  <figcaption className="mt-5 flex items-center gap-3">
                    <span className="relative w-12 h-12 rounded-full overflow-hidden ring-2 ring-gold-400/60 shrink-0"><SmartImage src={slot(['vid1', 'tour2', 'anim2'][i])} alt="" sizes="48px" /></span>
                    <span><span className="block font-black text-brown-700 dark:text-gold-300 text-sm">{x.name}</span><span className="block text-xs text-brown-400 dark:text-silver-500">{x.role}</span></span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 px-4">
        <div className="max-w-4xl mx-auto bg-gold-gradient rounded-2xl p-7 sm:p-12 text-center text-navy shadow-gold-glow">
          <h2 className="text-2xl sm:text-4xl font-black mb-3">{t('ctaTitle')}</h2>
          <p className="mb-7 font-bold opacity-90">{t('ctaSubtitle')}</p>
          <Link href={`/${lang}/contact`} className="btn-shine inline-flex items-center gap-2 px-8 py-3 bg-navy text-gold-300 rounded-lg font-black hover:bg-navy-light transition"><Phone size={18} /> {t('ctaButton')}</Link>
        </div>
      </section>
    </div>
  );
}
