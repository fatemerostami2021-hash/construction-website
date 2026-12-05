import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { ArrowLeft, ArrowRight, Phone } from 'lucide-react';
import HeroSlider from '@/components/ui/HeroSlider';
import SmartImage from '@/components/ui/SmartImage';
import SectionHead from '@/components/ui/SectionHead';
import { Standards, Faq } from '@/components/ui/Facts';
import ProcessSteps from '@/components/process/ProcessSteps';
import CountUp from '@/components/motion/CountUp';
import ArticleCard from '@/components/blog/ArticleCard';
import { servicesData, serviceSlugs } from '@/lib/data/services';
import { HERO_HOME, slot, isWide, SERVICE_IMG } from '@/lib/data/images';
import { ui } from '@/lib/content/ui';
import { isRtl } from '@/lib/content/i18n-helper';
import { standardsFor, faqFor } from '@/lib/content/site';
import { fetchJson, getArticlesForLang } from '@/lib/api-data';

export async function generateMetadata({ params: { lang } }) {
  const t = await getTranslations({ locale: lang, namespace: 'Metadata' });
  return { title: { absolute: t('title') }, description: t('description') };
}

export default async function HomePage({ params: { lang } }) {
  const [t, n, projectsRes, arts] = await Promise.all([
    getTranslations({ locale: lang, namespace: 'Home' }),
    getTranslations({ locale: lang, namespace: 'Nav' }),
    fetchJson('/api/projects?limit=3&published=true'),
    getArticlesForLang(lang, { limit: 3 }),
  ]);
  const u = ui(lang);
  const rtl = isRtl(lang);
  const Arrow = rtl ? ArrowLeft : ArrowRight;
  const projects = projectsRes?.data || [];
  const stats = [
    { value: 150, suffix: '+', label: t('statProjects') },
    { value: 20, suffix: '+', label: t('statYears') },
    { value: 50, suffix: '+', label: t('statExperts') },
    { value: 100, suffix: lang === 'fa' ? '٪' : '%', label: t('statSatisfaction') },
  ];
  const steps = servicesData.construction[lang].steps;
  const mk = (image, o) => ({ image, wide: isWide(image), ...o });
  const slides = [
    mk(HERO_HOME, { eyebrow: n('brandName'), title: t('heroTitle'), text: t('heroSubtitle'), cta: { label: t('viewProjects'), href: `/${lang}/projects` }, cta2: { label: t('contactUs'), href: `/${lang}/contact` } }),
    mk(slot('svcResidential'), { eyebrow: u.svcSectionTitle, title: n('servicesResidential'), text: servicesData.residential[lang].intro, cta: { label: u.learnMore, href: `/${lang}/services/residential` } }),
    mk(slot('svcCommercial'), { eyebrow: u.svcSectionTitle, title: n('servicesCommercial'), text: servicesData.commercial[lang].intro, cta: { label: u.learnMore, href: `/${lang}/services/commercial` } }),
  ];
  const more = 'mb-10 shrink-0 flex items-center gap-1 text-gold-700 dark:text-gold-400 font-bold text-sm sm:text-base';

  return (
    <div>
      <HeroSlider slides={slides} rtl={rtl} prevLabel={u.prevSlide} nextLabel={u.nextSlide} />

      <section className="surface-alt py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="text-4xl sm:text-5xl font-black text-gold-700 dark:text-gold-400 mb-1"><CountUp value={s.value} suffix={s.suffix} fa={rtl} /></div>
              <div className="text-sm sm:text-base font-bold text-brown-600 dark:text-silver-300">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="surface py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHead title={u.svcSectionTitle} sub={u.svcSectionSub} />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {serviceSlugs.map((slug) => (
              <Link key={slug} href={`/${lang}/services/${slug}`} className="photo-card group block h-56 sm:h-72 bg-navy-dark">
                <SmartImage src={slot(SERVICE_IMG[slug])} alt="" sizes="(max-width: 768px) 50vw, 25vw" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                <span className="absolute inset-x-3 sm:inset-x-4 bottom-3 sm:bottom-4">
                  <span className="block text-white font-black text-sm sm:text-lg leading-snug">{n(`services${slug[0].toUpperCase()}${slug.slice(1)}`)}</span>
                  <span className="mt-1 inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-gold-300">{u.learnMore} <Arrow size={14} /></span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="surface-alt py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHead title={t('processTitle')} sub={t('processSubtitle')} />
          <ProcessSteps steps={steps} lang={lang} />
        </div>
      </section>

      <section className="surface py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHead title={u.standardsTitle} sub={u.standardsSub} />
          <Standards items={standardsFor(lang)} />
        </div>
      </section>

      {projects.length > 0 && (
        <section className="surface-alt py-14 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-end justify-between gap-4">
              <SectionHead title={t('latestProjects')} />
              <Link href={`/${lang}/projects`} className={more} aria-label={`${t('viewAll')}: ${t('latestProjects')}`}>{t('viewAll')} <Arrow size={16} /></Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {projects.map((p) => (
                <Link key={p._id} href={`/${lang}/project/${p.slug}`} className="photo-card group block bg-white dark:bg-navy-light h-full">
                  <div className="relative h-52 sm:h-60"><SmartImage src={p.featuredImage} alt={p.title} /></div>
                  <div className="p-5">
                    <h3 className="text-lg font-black mb-1 text-brown-700 dark:text-white line-clamp-1">{p.title}</h3>
                    <p className="text-sm text-brown-500 dark:text-silver-400 line-clamp-2">{p.summary}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="surface py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between gap-4">
            <SectionHead title={t('latestArticles')} />
            <Link href={`/${lang}/blog`} className={more} aria-label={`${t('viewAll')}: ${t('latestArticles')}`}>{t('viewAll')} <Arrow size={16} /></Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {arts.items.map((a) => <ArticleCard key={a.slug} a={a} lang={lang} />)}
          </div>
        </div>
      </section>

      <section className="surface-alt py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHead title={u.faqTitle} />
          <Faq items={faqFor(lang)} />
        </div>
      </section>

      <section className="py-14 sm:py-20 px-4">
        <div className="max-w-4xl mx-auto bg-gold-gradient rounded-2xl p-7 sm:p-12 text-center text-navy">
          <h2 className="text-2xl sm:text-4xl font-black mb-3">{t('ctaTitle')}</h2>
          <p className="mb-7 font-bold">{t('ctaSubtitle')}</p>
          <Link href={`/${lang}/contact`} className="inline-flex items-center gap-2 px-8 py-3 bg-navy text-gold-300 rounded-lg font-black hover:bg-navy-light transition"><Phone size={18} /> {t('ctaButton')}</Link>
        </div>
      </section>
    </div>
  );
}
