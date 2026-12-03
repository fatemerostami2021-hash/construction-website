import { getTranslations } from 'next-intl/server';
import PageHero from '@/components/ui/PageHero';
import SmartImage from '@/components/ui/SmartImage';
import SectionHead from '@/components/ui/SectionHead';
import LazyMount from '@/components/ui/LazyMount';
import VideoGallery from '@/components/media/VideoGallery';
import Showreel from '@/components/home/Showreel';
import { YOUTUBE } from '@/lib/content/site';
import { ui } from '@/lib/content/ui';
import { slot, siteImg } from '@/lib/data/images';

export async function generateMetadata({ params: { lang } }) {
  const t = await getTranslations({ locale: lang, namespace: 'Nav' });
  return { title: t('projectVideos'), description: ui(lang).videosSub };
}

export default async function VideosPage({ params: { lang } }) {
  const t = await getTranslations({ locale: lang, namespace: 'Nav' });
  const u = ui(lang);
  const items = YOUTUBE.map((id, i) => ({ id, title: u[`vidT${i + 1}`] }));
  return (
    <div>
      <PageHero image={slot('pageVideos')} title={t('projectVideos')} subtitle={u.videosSub} />
      <section className="surface py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <VideoGallery items={items} watchLabel={u.watchVideo} />
        </div>
      </section>
      <section className="surface-alt py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHead title={u.showreelTitle} sub={u.showreelSub} />
          <LazyMount minHeight={260}><Showreel poster={slot('showreel')} playLabel={u.playShowreel} /></LazyMount>
        </div>
      </section>
      <section className="surface py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHead title={u.gallery} sub={u.gallerySub} />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {Array.from({ length: 8 }, (_, i) => (
              <div key={i} className={`photo-card relative bg-navy-dark ${i % 5 === 0 ? 'row-span-2 h-[22rem]' : 'h-44 sm:h-52'}`}><SmartImage src={siteImg(i * 3 + 2)} alt="" /></div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
