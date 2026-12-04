import Link from 'next/link';
import { Phone, Check } from 'lucide-react';
import PageHero from '@/components/ui/PageHero';
import SmartImage from '@/components/ui/SmartImage';
import SectionHead from '@/components/ui/SectionHead';
import ProcessSteps from '@/components/process/ProcessSteps';
import { CONTACT } from '@/lib/contact';
import { ui } from '@/lib/content/ui';
import { slot, SERVICE_IMG } from '@/lib/data/images';

export default function ServicePageTemplate({ data, lang, slug }) {
  const u = ui(lang);
  const { title, subtitle, intro, steps, whyUs } = data;
  return (
    <div>
      <PageHero image={slot(SERVICE_IMG[slug])} eyebrow={subtitle} title={title} subtitle={intro}>
        <Link href={`/${lang}/contact`} className="px-7 py-3 bg-gold-gradient text-navy rounded-lg font-black hover:brightness-110 transition">{u.requestConsultation}</Link>
        <Link href={`/${lang}/projects`} className="px-7 py-3 rounded-lg border border-gold-400/70 text-gold-300 font-bold hover:bg-gold-400/15 transition backdrop-blur-sm">{u.viewProjects}</Link>
      </PageHero>

      <section className="surface-alt py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <SectionHead title={u.howWeWork} />
          <ProcessSteps steps={steps} lang={lang} />
        </div>
      </section>

      <section className="surface py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
          <div>
            <SectionHead title={u.whyUs} />
            <ul className="space-y-3">
              {whyUs.map((w) => (
                <li key={w} className="flex gap-3 p-4 rounded-xl border border-gold-400/20 bg-white/60 dark:bg-navy-light/70">
                  <span className="mt-1 w-6 h-6 shrink-0 rounded-full bg-gold-gradient text-navy flex items-center justify-center"><Check size={14} strokeWidth={3} /></span>
                  <p className="text-sm sm:text-base text-brown-600 dark:text-silver-300 leading-7">{w}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="photo-card relative h-72 sm:h-[26rem]"><SmartImage src={slot('pageServices')} alt="" /></div>
        </div>
      </section>

      <section className="bg-navy px-4 sm:px-8 lg:px-16 py-10 flex flex-col sm:flex-row items-center justify-between gap-5 border-t border-gold-400/30">
        <div>
          <h3 className="text-cream-50 text-lg sm:text-xl font-black mb-1">{u.getConsult}</h3>
          <p className="text-silver-400 text-sm">{u.getConsultSub}</p>
        </div>
        <a href={`tel:${CONTACT.phoneTel}`} dir="ltr" className="flex items-center gap-2 bg-gold-gradient text-navy px-7 py-3 rounded-lg font-black shadow-gold-glow shrink-0"><Phone size={16} /> {CONTACT.phone}</a>
      </section>
    </div>
  );
}
