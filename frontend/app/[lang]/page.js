const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
import Link from 'next/link';
import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { Building2, FileText, Phone, ArrowLeft } from 'lucide-react';
import Reveal from '@/components/motion/Reveal';
import CountUp from '@/components/motion/CountUp';
import ProcessTimeline3D from '@/components/process/ProcessTimeline3D';
import { servicesData } from '@/lib/data/services';

const EN_STEPS = [
  { title: 'Site Preparation', desc: 'Site setup, safety measures and execution planning' },
  { title: 'Excavation & Foundation', desc: 'Foundation works according to structural drawings' },
  { title: 'Structural Frame', desc: 'Concrete or steel frame under engineer supervision' },
  { title: 'Rough Construction', desc: 'Masonry, slabs and insulation' },
  { title: 'Finishing Works', desc: 'MEP, tiling, painting and final finishes' },
  { title: 'Project Handover', desc: 'Final inspection and key handover to the client' },
];

async function getProjects() {
  try {
    const res = await fetch(`${API}/api/projects?limit=3&published=true`, { next: { revalidate: 60 } });
    const data = await res.json();
    return data.data || [];
  } catch { return []; }
}

async function getArticles() {
  try {
    const res = await fetch(`${API}/api/articles?limit=3&published=true`, { next: { revalidate: 60 } });
    const data = await res.json();
    return data.data || [];
  } catch { return []; }
}

export default async function HomePage({ params: { lang } }) {
  const t = await getTranslations('Home');
  const n = await getTranslations('Nav');
  const projects = await getProjects();
  const articles = await getArticles();

  const isFa = lang === 'fa' || lang === 'ar';
  const stats = [
    { value: 150, suffix: '+', label: t('statProjects') },
    { value: 20, suffix: '+', label: t('statYears') },
    { value: 50, suffix: '+', label: t('statExperts') },
    { value: 100, suffix: isFa ? '٪' : '%', label: t('statSatisfaction') },
  ];
  const processSteps = lang === 'fa' ? servicesData.construction.fa.steps : EN_STEPS;

  return (
    <div>
      {/* Hero: روی موبایل/تبلت ویدیو کم‌ارتفاع در بالا و متن جدا در زیر آن؛ روی دسکتاپ متن روی ویدیو */}
      <section className="relative w-full bg-navy-dark lg:min-h-[80vh] lg:overflow-hidden">
        <div className="relative h-[210px] sm:h-[300px] md:h-[380px] lg:absolute lg:inset-0 lg:h-auto overflow-hidden">
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src="/uploads/hero-page2.mp4" type="video/mp4" />
            <source src="/uploads/hero-page1.mp4" type="video/mp4" />
          </video>
          {/* دسکتاپ: اوورلای تیره برای خوانایی متن روی ویدیو */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/30 lg:from-black/55 lg:via-black/40 lg:to-black/70" />
          {/* موبایل: محو شدن ویدیو به پس‌زمینه متن */}
          <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-navy-dark to-transparent lg:hidden" />
          <div className="absolute inset-x-0 top-0 h-[3px] bg-gold-gradient" />
        </div>

        <div className="relative z-10 flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-5 pb-10 sm:pt-7 sm:pb-12 lg:py-0 lg:min-h-[80vh] bg-metallic-dark lg:bg-none">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-block animate-fade-up text-gold-300 text-base sm:text-lg md:text-xl font-bold tracking-wide mb-2 sm:mb-3 drop-shadow-lg">
              {n('brandName')}
            </span>
            <h1 className="animate-fade-up text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black mb-3 sm:mb-5 text-white leading-tight drop-shadow-lg" style={{ animationDelay: '120ms' }}>
              {t('heroTitle')}
            </h1>
            <p className="animate-fade-up text-[17px] sm:text-xl lg:text-2xl leading-8 sm:leading-9 mb-6 sm:mb-8 text-silver-200 max-w-3xl mx-auto drop-shadow-md" style={{ animationDelay: '240ms' }}>
              {t('heroSubtitle')}
            </p>
            <div className="animate-fade-up flex flex-wrap justify-center gap-3 sm:gap-4" style={{ animationDelay: '360ms' }}>
              <Link href={`/${lang}/projects`}
                className="btn-shine px-7 sm:px-9 py-3 bg-gold-gradient text-navy rounded-lg font-black text-base sm:text-lg shadow-gold-glow hover:brightness-110 transition">
                {t('viewProjects')}
              </Link>
              <Link href={`/${lang}/contact`}
                className="px-7 sm:px-9 py-3 border-2 border-gold-400/80 text-gold-300 rounded-lg font-bold text-base sm:text-lg hover:bg-gold-400/15 transition backdrop-blur-sm">
                {t('contactUs')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 sm:py-16 bg-cream-100 dark:bg-navy-light">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 text-center">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 100}>
              <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-gold-600 dark:text-gold-400 mb-1 sm:mb-2">
                <CountUp value={s.value} suffix={s.suffix} fa={isFa} />
              </div>
              <div className="text-sm sm:text-base font-medium text-brown-600 dark:text-silver-400">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Latest Projects */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-6 sm:mb-8">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-brown-700 dark:text-gold-300">
              {t('latestProjects')}
            </h2>
            <Link href={`/${lang}/projects`} className="flex items-center gap-1 text-gold-600 dark:text-gold-400 hover:text-gold-700 dark:hover:text-gold-300 font-medium text-sm sm:text-base">
              {t('viewAll')} <ArrowLeft size={16} className="sm:w-[18px] sm:h-[18px]" />
            </Link>
          </div>
          {projects.length === 0 ? (
            <p className="text-brown-400 dark:text-silver-500 text-center py-8">{t('noProjects')}</p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {projects.map((p, i) => (
                <Reveal key={p._id} delay={i * 120}>
                <Link href={`/${lang}/project/${p.slug}`} className="group block h-full bg-white dark:bg-navy-light border border-transparent dark:border-gold-500/10 rounded-xl shadow-md hover:shadow-gold-glow hover:-translate-y-1 transition-all duration-300 overflow-hidden">
                  <div className="relative h-48 sm:h-56 overflow-hidden">
                    {p.featuredImage ? (
                      <Image src={p.featuredImage} alt={p.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <div className="w-full h-full bg-cream-200 dark:bg-navy flex items-center justify-center">
                        <Building2 size={40} className="text-brown-300 dark:text-silver-500" />
                      </div>
                    )}
                  </div>
                  <div className="p-4 sm:p-5">
                    <h3 className="text-base sm:text-lg font-bold mb-1 text-brown-700 dark:text-white group-hover:text-gold-600 dark:group-hover:text-gold-400 transition line-clamp-1">
                      {p.title}
                    </h3>
                    <p className="text-brown-500 dark:text-silver-400 text-sm line-clamp-2">{p.summary}</p>
                  </div>
                </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* مراحل اجرای پروژه — ساختمان سه‌بعدی */}
      <ProcessTimeline3D
        steps={processSteps}
        lang={lang}
        title={t('processTitle')}
        subtitle={t('processSubtitle')}
      />

      {/* Latest Articles */}
      <section className="py-12 sm:py-16 lg:py-20 bg-cream-100 dark:bg-navy-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-6 sm:mb-8">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-brown-700 dark:text-gold-300">
              {t('latestArticles')}
            </h2>
            <Link href={`/${lang}/blog`} className="flex items-center gap-1 text-gold-600 dark:text-gold-400 hover:text-gold-700 dark:hover:text-gold-300 font-medium text-sm sm:text-base">
              {t('viewAll')} <ArrowLeft size={16} className="sm:w-[18px] sm:h-[18px]" />
            </Link>
          </div>
          {articles.length === 0 ? (
            <p className="text-brown-400 dark:text-silver-500 text-center py-8">{t('noArticles')}</p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {articles.map((a, i) => (
                <Reveal key={a._id} delay={i * 120}>
                <Link href={`/${lang}/blog/${a.slug}`} className="group block h-full bg-white dark:bg-navy-light border border-transparent dark:border-gold-500/10 rounded-xl shadow-md hover:shadow-gold-glow hover:-translate-y-1 transition-all duration-300 overflow-hidden">
                  <div className="relative h-48 sm:h-56 overflow-hidden">
                    {a.featuredImage ? (
                      <Image src={a.featuredImage} alt={a.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <div className="w-full h-full bg-cream-200 dark:bg-navy flex items-center justify-center">
                        <FileText size={40} className="text-brown-300 dark:text-silver-500" />
                      </div>
                    )}
                  </div>
                  <div className="p-4 sm:p-5">
                    <h3 className="text-base sm:text-lg font-bold mb-1 text-brown-700 dark:text-white group-hover:text-gold-600 dark:group-hover:text-gold-400 transition line-clamp-2">
                      {a.title}
                    </h3>
                    <p className="text-brown-500 dark:text-silver-400 text-sm line-clamp-2">{a.excerpt}</p>
                  </div>
                </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 sm:py-16 lg:py-20 px-4">
        <div className="max-w-4xl mx-auto bg-gold-gradient rounded-2xl p-6 sm:p-8 lg:p-12 text-center text-navy shadow-gold-glow">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-3 sm:mb-4">{t('ctaTitle')}</h2>
          <p className="mb-6 sm:mb-8 opacity-90 font-medium text-sm sm:text-base">{t('ctaSubtitle')}</p>
          <Link href={`/${lang}/contact`} className="inline-flex items-center gap-2 px-6 sm:px-8 py-2.5 sm:py-3 bg-navy text-gold-300 rounded-lg font-bold hover:bg-navy-light btn-shine transition text-sm sm:text-base">
            <Phone size={16} className="sm:w-[18px] sm:h-[18px]" /> {t('ctaButton')}
          </Link>
        </div>
      </section>
    </div>
  );
}