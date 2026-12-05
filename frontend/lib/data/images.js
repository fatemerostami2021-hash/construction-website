// نقشه‌ی عکس‌های سایت. همه WebP هستند و با  node scripts/convert-images.mjs  ساخته می‌شوند.
// هر بخش یک «عکس نام‌دار» (فایلی که خودتان نام‌گذاری کرده‌اید) و یک «قاب پشتیبان» (frame-شماره) دارد:
// اگر فایل نام‌دار توسط اسکریپت ساخته شده باشد همان نمایش داده می‌شود، وگرنه قاب پشتیبان.
import avail from './available.generated.json';

const HAS = new Set(avail.named || []);
export const HAS_HERO_HOME = HAS.has('hero-home');
export const AVAILABLE_VIDEOS = avail.videos || [];
const DIMS = avail.dims || {};
// عکس افقی است؟ (برای چیدن درست قاب هیرو)
export const isWide = (src) => {
  const key = String(src || '').split('/').pop().replace(/\.webp$/, '');
  const d = DIMS[key];
  return !!d && d[0] > d[1] * 1.15;
};

const frame = (id) => `/uploads/site/frame-${id}.webp`;
export const HERO_HOME = HAS_HERO_HOME ? '/uploads/site/hero-home.webp' : frame('4276');

// [عکس نام‌دار یا null, قاب پشتیبان]
const S = {
  stageFoundation: ['foundation-cutaway', '2262'], stageSkeleton: ['skeleton', '1587'], stageFinishing: ['finishing-development', '4132'], stageDelivered: ['delivered', '10125'],
  pageArticles: ['articles-hero', '3102'],
  pageAbout: [null, '279'], pageProjects: ['sky-borj', '3090'], pageBlog: [null, '3102'], pageContact: [null, '2757'],
  pageTestimonials: ['testimonial-client1', '2262'], pageVideos: [null, '1587'], pageTour: ['virtual-tour1', '241'],
  pageAnimations: ['project-animation1', '7468'], pageRegister: [null, '4276'], pageServices: [null, '5576'],
  svcDesign: [null, '279'], svcConstruction: ['sky-borj', '2262'], svcResidential: ['residential-buildings', '1807'],
  svcCommercial: ['comercial-buildings', '4276'], svcRenovation: [null, '4132'], svcSupervision: [null, '2757'],
  svcInterior: [null, '10125'], svcLandscape: [null, '241'],
  process1: [null, '0b'], process2: ['foundation-cutaway', '1825'], process3: ['skeleton', '1587'], process4: [null, '5576'], process5: ['finishing-development', '1481'], process6: ['delivered', '3918'],
  article1: [null, '2262'], article2: [null, '1587'], article3: [null, '7929'], article4: [null, '4132'],
  aboutStory: [null, '3102'], aboutVision: [null, '3090'],
  tour1: ['virtual-tour1', '3090'], tour2: ['virtual-tour2', '4276'], tour3: [null, '1807'],
  anim1: ['project-animation1', '7468'], anim2: ['project-animation2', '241'], anim3: [null, '3006'],
};
export const slot = (name) => {
  const [named, fb] = S[name] || [null, '4276'];
  return named && HAS.has(named) ? `/uploads/site/${named}.webp` : frame(fb);
};
// گالری صفحه‌ی ویدئوها
export const GALLERY = ['2262', '1825', '1587', '5576', '1807b', '10125', '4132', '7929'].map(frame);

export const SERVICE_IMG = {
  design: 'svcDesign', construction: 'svcConstruction', residential: 'svcResidential',
  commercial: 'svcCommercial', renovation: 'svcRenovation', supervision: 'svcSupervision',
  interior: 'svcInterior', landscape: 'svcLandscape',
};

// عکس‌های «بریده‌شده» با پس‌زمینه‌ی سفید (با contain و زمینه‌ی سفید نشان داده می‌شوند)
export const isCutout = (src) => /foundation-cutaway|\/skeleton/.test(String(src || ''));
export const frameImg = frame;
// گالری هر مرحله‌ی ساخت
export const STAGE_GALLERY = {
  foundation: () => [slot('stageFoundation'), frame('1825'), frame('2262'), frame('1807b'), frame('0b')],
  skeleton: () => [slot('stageSkeleton'), frame('1587'), frame('5576'), frame('3090'), frame('1807')],
  finishing: () => [slot('stageFinishing'), frame('1481'), frame('4132'), frame('10125'), frame('4276')],
  delivered: () => [slot('stageDelivered'), slot('svcCommercial'), slot('svcResidential'), frame('1807'), frame('4276')],
};
