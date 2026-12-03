import { notFound } from 'next/navigation';
import { servicesData, serviceSlugs } from '@/lib/data/services';
import { locales } from '@/lib/i18n';
import ServicePageTemplate from '@/components/services/ServicePageTemplate';

export function generateStaticParams() {
  return locales.flatMap((lang) => serviceSlugs.map((slug) => ({ lang, slug })));
}
export function generateMetadata({ params: { lang, slug } }) {
  const d = servicesData[slug]?.[lang];
  return d ? { title: d.title, description: d.intro } : {};
}
export default function ServicePage({ params: { lang, slug } }) {
  const service = servicesData[slug];
  if (!service) return notFound();
  return <ServicePageTemplate data={service[lang] || service.fa} lang={lang} slug={slug} />;
}
