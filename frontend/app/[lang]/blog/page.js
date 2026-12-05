import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import HeroSlider from '@/components/ui/HeroSlider';
import { isRtl } from '@/lib/content/i18n-helper';
import ArticleCard from '@/components/blog/ArticleCard';
import Reveal from '@/components/motion/Reveal';
import { getArticlesForLang } from '@/lib/api-data';
import { getSampleArticles } from '@/lib/content/articles';
import { ui } from '@/lib/content/ui';
import { slot, isWide } from '@/lib/data/images';

export async function generateMetadata({ params: { lang } }) {
  const t = await getTranslations({ locale: lang, namespace: 'Blog' });
  return { title: t('title'), description: t('subtitle') };
}

export default async function BlogPage({ params: { lang }, searchParams }) {
  const t = await getTranslations({ locale: lang, namespace: 'Blog' });
  const u = ui(lang);
  const q = [searchParams.category && `&category=${encodeURIComponent(searchParams.category)}`, searchParams.page && `&page=${searchParams.page}`].filter(Boolean).join('');
  const { items, sample, totalPages } = await getArticlesForLang(lang, { limit: 9, query: q });
  const cats = sample
    ? [...new Set(getSampleArticles(lang).map((a) => a.category))]
    : [...new Set(items.map((x) => x.category).filter(Boolean))];
  const cur = Number(searchParams.page) || 1;
  const href = (k, v) => { const p = new URLSearchParams(searchParams); v ? p.set(k, v) : p.delete(k); if (k !== 'page') p.delete('page'); const s = p.toString(); return `/${lang}/blog${s ? `?${s}` : ''}`; };
  const chip = (a) => `px-4 py-2 rounded-lg text-sm font-bold transition ${a ? 'bg-gold-gradient text-navy shadow-gold-glow' : 'bg-white/70 dark:bg-navy-light/80 text-brown-600 dark:text-silver-300 border border-gold-400/20 hover:border-gold-400'}`;
  const shown = sample && searchParams.category ? items.filter((a) => a.category === searchParams.category) : items;

  const slides = [
    { image: slot('pageArticles'), wide: true, bare: slot('pageArticles').includes('articles-hero'), eyebrow: t('title'), title: t('title'), text: u.articlesSub, cta: { label: u.learnMore, href: '#articles' } },
    ...items.slice(0, 3).map((a) => ({ image: a.image, wide: isWide(a.image), eyebrow: a.category, title: a.title, text: a.excerpt, cta: { label: u.readArticle, href: `/${lang}/blog/${a.slug}` } })),
  ];
  return (
    <div>
      <HeroSlider slides={slides} rtl={isRtl(lang)} prevLabel={u.prevSlide} nextLabel={u.nextSlide} />
      <section id="articles" className="surface py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {cats.length > 0 && (
            <div className="flex flex-wrap gap-2 items-center mb-10">
              <span className="text-sm font-black text-brown-700 dark:text-gold-300 me-2">{t('category')}:</span>
              <Link href={href('category', '')} className={chip(!searchParams.category)}>{t('filterAll')}</Link>
              {cats.map((c) => <Link key={c} href={href('category', c)} className={chip(searchParams.category === c)}>{c}</Link>)}
            </div>
          )}
          {shown.length === 0 ? <p className="text-center py-16 text-brown-500 dark:text-silver-400 font-bold">{t('noArticles')}</p> : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {shown.map((a, i) => (<Reveal key={a.slug} delay={(i % 3) * 100}><ArticleCard a={a} lang={lang} /></Reveal>))}
            </div>
          )}
          {totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-12">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => <Link key={n} href={href('page', String(n))} className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold ${cur === n ? 'bg-gold-gradient text-navy' : 'border border-gold-400/30 text-brown-600 dark:text-silver-300'}`}>{n}</Link>)}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
