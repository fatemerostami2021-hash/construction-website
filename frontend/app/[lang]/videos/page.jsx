import { getTranslations } from 'next-intl/server';
import PageHero from '@/components/ui/PageHero';
import SmartImage from '@/components/ui/SmartImage';
import SectionHead from '@/components/ui/SectionHead';
import VideoGallery from '@/components/media/VideoGallery';
import { YOUTUBE } from '@/lib/content/site';
import { ui } from '@/lib/content/ui';
import { slot, GALLERY, AVAILABLE_VIDEOS } from '@/lib/data/images';

export async function generateMetadata({ params: { lang } }) {
  const t = await getTranslations({ locale: lang, namespace: 'Nav' });
  return { title: t('projectVideos'), description: ui(lang).videosSub };
}

export default async function VideosPage({ params: { lang } }) {
  const t = await getTranslations({ locale: lang, namespace: 'Nav' });
  const u = ui(lang);
  // ویدئوهای خود شرکت (در صورت وجود) و بعد ویدئوهای یوتیوب
  const own = AVAILABLE_VIDEOS.slice(0, 6).map((v, i) => ({
    mp4: `/uploads/videos/${v.slug}.mp4`,
    poster: v.poster ? `/uploads/videos/${v.slug}.jpg` : GALLERY[i % GALLERY.length],
    title: u[`ownVideo${(i % 3) + 1}`],
  }));
  const yt = YOUTUBE.map((id, i) => ({ id, title: u[`vidT${i + 1}`] }));
  return (
    <div>
      <PageHero image={slot('pageVideos')} title={t('projectVideos')} subtitle={u.videosSub} />
      <section className="surface py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <VideoGallery items={[...own, ...yt]} watchLabel={u.watchVideo} />
        </div>
      </section>
      <section className="surface-alt py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHead title={u.gallery} />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {GALLERY.map((src, i) => (
              <div key={src} className={`relative rounded-xl overflow-hidden border border-gold-400/25 bg-navy-dark ${i % 5 === 0 ? 'row-span-2 h-[22rem]' : 'h-44 sm:h-52'}`}><SmartImage src={src} alt="" /></div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
