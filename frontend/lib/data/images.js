// نقشه‌ی عکس‌های سایت. همه‌ی عکس‌ها WebP هستند و با اسکریپت scripts/convert-images.mjs
// از پوشه‌ی public/uploads/image-video ساخته می‌شوند (site-01.webp ... site-NN.webp).
// برای عوض‌کردن عکس یک بخش، فقط شماره‌ی آن بخش را در SLOT عوض کنید.
import gen from './siteImages.generated.json';

const COUNT = Math.max(1, gen.count || 25);
export const siteImg = (n) => `/uploads/site/site-${String(((n - 1) % COUNT) + 1).padStart(2, '0')}.webp`;

// عکس اصلی هیرو صفحه‌ی اول (همان hero-home.png که فرستاده‌اید)
export const HERO_HOME = '/uploads/site/hero-home.webp';

// شماره‌ی عکس برای هر بخش (به ترتیب اسم)
export const SLOT = {
  pageAbout: 3, pageProjects: 5, pageBlog: 9, pageContact: 12, pageTestimonials: 7,
  pageVideos: 14, pageTour: 16, pageAnimations: 20, pageRegister: 22, pageServices: 1,
  svcDesign: 2, svcConstruction: 4, svcResidential: 6, svcCommercial: 8,
  svcRenovation: 10, svcSupervision: 11, svcInterior: 13, svcLandscape: 15,
  process1: 17, process2: 18, process3: 19, process4: 21, process5: 23, process6: 24,
  article1: 25, article2: 4, article3: 8, article4: 18,
  aboutStory: 6, aboutVision: 19, showreel: 2,
  tour1: 5, tour2: 12, tour3: 24, anim1: 9, anim2: 16, anim3: 21,
  vid1: 3, vid2: 11, vid3: 20,
};
export const slot = (name) => siteImg(SLOT[name] || 1);

export const SERVICE_IMG = {
  design: 'svcDesign', construction: 'svcConstruction', residential: 'svcResidential',
  commercial: 'svcCommercial', renovation: 'svcRenovation', supervision: 'svcSupervision',
  interior: 'svcInterior', landscape: 'svcLandscape',
};
