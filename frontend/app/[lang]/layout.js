import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { locales } from '@/lib/i18n';
import { servicesData, serviceSlugs } from '@/lib/data/services';
import { CONTACT } from '@/lib/contact';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import FloatingActions from '@/components/common/FloatingActions';
import SupportChat from '@/components/chat/SupportChat';
import HtmlDirection from '@/components/common/HtmlDirection';
import GeoBackground from '@/components/background/GeoBackground';
import MediaStrip from '@/components/common/MediaStrip';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://construction-website-eosin.vercel.app';
const OG_LOCALE = { fa: 'fa_IR', en: 'en_US', ar: 'ar_AR', tr: 'tr_TR' };
const KEYWORDS = {
  fa: ['شرکت ساختمانی شیراز', 'ساخت و ساز', 'طراحی و مهندسی', 'بازسازی ساختمان', 'نظارت بر ساخت', 'بنیان سازه کوروش کبیر'],
  en: ['construction company Shiraz', 'building contractor', 'structural design', 'renovation', 'construction supervision'],
  ar: ['شركة مقاولات شيراز', 'بناء', 'تصميم هندسي', 'ترميم', 'بنيان سازه كوروش كبير'],
  tr: ['Şiraz inşaat şirketi', 'inşaat', 'yapı tasarımı', 'tadilat'],
};

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

// عنوان، توضیحات، آیکن و اشتراک‌گذاری — همان چیزی که در تب کروم و نتایج گوگل دیده می‌شود
export async function generateMetadata({ params: { lang } }) {
  if (!locales.includes(lang)) return {};
  const t = await getTranslations({ locale: lang, namespace: 'Metadata' });
  const title = t('title');
  const description = t('description');
  return {
    title: { default: title, template: `%s | ${title}` },
    description,
    keywords: KEYWORDS[lang],
    alternates: {
      canonical: `/${lang}`,
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}`])),
    },
    openGraph: {
      type: 'website',
      siteName: title,
      title,
      description,
      url: `${SITE_URL}/${lang}`,
      locale: OG_LOCALE[lang],
      images: [{ url: '/uploads/og-image.jpg', width: 1200, height: 630, alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [{ url: '/uploads/og-image.jpg', alt: title }] },
    authors: [{ name: title, url: SITE_URL }],
    creator: title,
    publisher: title,
    robots: { index: true, follow: true },
  };
}

export default async function LocaleLayout({ children, params: { lang } }) {
  if (!locales.includes(lang)) notFound();

  const messages = await getMessages();
  const mt = await getTranslations({ locale: lang, namespace: 'Metadata' });
  // داده‌ی ساختاریافته (Schema.org) برای گوگل و هوش‌های مصنوعی
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['GeneralContractor', 'LocalBusiness'],
        '@id': `${SITE_URL}/#business`,
        name: mt('title'),
        alternateName: ['بنیان سازه کوروش کبیر شیراز', 'Bonyan Sazeh Kourosh Kabir Shiraz'],
        description: mt('description'),
        url: `${SITE_URL}/${lang}`,
        logo: `${SITE_URL}/uploads/logo.png`,
        image: `${SITE_URL}/uploads/og-image.jpg`,
        telephone: CONTACT.phoneTel,
        email: CONTACT.email,
        priceRange: '$$',
        address: { '@type': 'PostalAddress', streetAddress: 'Kourosh Kabir St', addressLocality: 'Shiraz', addressRegion: 'Fars', addressCountry: 'IR' },
        areaServed: { '@type': 'City', name: 'Shiraz' },
        knowsLanguage: ['fa', 'en', 'ar', 'tr'],
        openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'], opens: '09:00', closes: '18:00' }],
        sameAs: [CONTACT.instagram, CONTACT.telegram, CONTACT.linkedin].filter(Boolean),
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: lang === 'fa' ? 'خدمات ساختمانی' : 'Construction services',
          itemListElement: serviceSlugs.map((slug) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: servicesData[slug][lang].title, description: servicesData[slug][lang].intro, url: `${SITE_URL}/${lang}/services/${slug}` },
          })),
        },
      },
      { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: SITE_URL, name: mt('title'), inLanguage: lang, publisher: { '@id': `${SITE_URL}/#business` } },
    ],
  };

  return (
    <NextIntlClientProvider locale={lang} messages={messages}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HtmlDirection />
      <GeoBackground />
      <div className="page-shell min-h-screen flex flex-col">
        <Header lang={lang} />
        <MediaStrip lang={lang} />
        <main className="flex-grow">{children}</main>
        <Footer lang={lang} />
      </div>
      <FloatingActions />
      <SupportChat />
    </NextIntlClientProvider>
  );
}
