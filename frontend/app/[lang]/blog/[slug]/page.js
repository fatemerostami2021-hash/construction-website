import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { Calendar, User, Eye, Clock, ArrowRight, ArrowLeft } from 'lucide-react';
import SmartImage from '@/components/ui/SmartImage';
import ArticleCard from '@/components/blog/ArticleCard';
import { fetchJson } from '@/lib/api-data';
import { getSampleArticle, getSampleArticles } from '@/lib/content/articles';
import { DATE_LOCALE, isRtl } from '@/lib/content/i18n-helper';
import { ui } from '@/lib/content/ui';
import { slot } from '@/lib/data/images';

async function load(slug, lang) {
  const api = await fetchJson(`/api/articles/${slug}`);
  if (api && api.title) return { kind: 'api', a: api };
  const s = getSampleArticle(slug, lang);
  return s ? { kind: 'sample', a: s } : null;
}

export async function generateMetadata({ params: { slug, lang } }) {
  const r = await load(slug, lang);
  if (!r) return {};
  return { title: r.a.metaTitle || r.a.title, description: r.a.metaDescription || r.a.excerpt };
}

export default async function ArticlePage({ params: { lang, slug } }) {
  const r = await load(slug, lang);
  if (!r) notFound();
  const u = ui(lang);
  const b = await getTranslations({ locale: lang, namespace: 'Blog' });
  const n = await getTranslations({ locale: lang, namespace: 'Nav' });
  const Back = isRtl(lang) ? ArrowRight : ArrowLeft;
  const { a, kind } = r;
  const image = kind === 'api' ? a.featuredImage : slot(a.slot);
  const date = new Date(kind === 'api' ? a.createdAt : a.date).toLocaleDateString(DATE_LOCALE[lang], { year: 'numeric', month: 'long', day: 'numeric' });
  const related = getSampleArticles(lang).filter((x) => x.slug !== slug).slice(0, 3).map((x) => ({ ...x, image: slot(x.slot) }));

  return (
    <article className="surface" itemScope itemType="https://schema.org/Article">
      <div className="relative h-[46svh] sm:h-[60svh] bg-navy-dark overflow-hidden">
        <SmartImage src={image} alt={a.title} priority className="ken-burns" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20" />
        <div className="absolute inset-x-0 bottom-0 max-w-4xl mx-auto px-5 pb-8">
          <nav className="text-xs sm:text-sm text-silver-300 mb-3 flex flex-wrap gap-2">
            <Link href={`/${lang}`} className="hover:text-gold-300">{u.home}</Link><span>/</span>
            <Link href={`/${lang}/blog`} className="hover:text-gold-300">{n('blog')}</Link>
          </nav>
          <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight" itemProp="headline">{a.title}</h1>
        </div>
      </div>
      <div className="max-w-3xl mx-auto px-5 py-10 sm:py-14">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-brown-500 dark:text-silver-400 mb-8">
          <span className="flex items-center gap-1.5"><Calendar size={15} />{date}</span>
          <span className="flex items-center gap-1.5"><User size={15} />{kind === 'api' ? a.author || u.anonymousAuthor : u.anonymousAuthor}</span>
          {kind === 'sample' ? <span className="flex items-center gap-1.5"><Clock size={15} />{a.minutes} {u.minRead}</span> : <span className="flex items-center gap-1.5"><Eye size={15} />{a.views ?? 0} {b('views')}</span>}
        </div>
        {kind === 'api'
          ? <div className="prose prose-lg max-w-none dark:prose-invert text-brown-700 dark:text-silver-300 leading-9" dangerouslySetInnerHTML={{ __html: a.content }} />
          : (<div className="space-y-6">{a.body.map((p, i) => <p key={i} className={`text-base sm:text-lg leading-9 text-brown-700 dark:text-silver-300 ${i === 0 ? 'first-letter:text-5xl first-letter:font-black first-letter:text-gold-500 first-letter:me-2 first-letter:float-start' : ''}`}>{p}</p>)}</div>)}
        <Link href={`/${lang}/blog`} className="mt-10 inline-flex items-center gap-2 text-gold-600 dark:text-gold-400 font-black"><Back size={18} />{u.backToArticles}</Link>
      </div>
      {kind === 'sample' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
          <h2 className="text-2xl font-black text-brown-700 dark:text-gold-300 mb-6">{u.relatedArticles}</h2>
          <div className="grid md:grid-cols-3 gap-5">{related.map((x) => <ArticleCard key={x.slug} a={x} lang={lang} />)}</div>
        </div>
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: a.title, description: a.excerpt, inLanguage: lang }) }} />
    </article>
  );
}
