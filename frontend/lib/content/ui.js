import { buildDict } from './i18n-helper';

// هر کلید: [فارسی, English, العربية, Türkçe]
const D = {
  menu: ['منو', 'Menu', 'القائمة', 'Menü'],
  close: ['بستن', 'Close', 'إغلاق', 'Kapat'],
  language: ['زبان', 'Language', 'اللغة', 'Dil'],
  theme: ['ظاهر سایت', 'Appearance', 'المظهر', 'Görünüm'],
  themeDark: ['حالت تیره', 'Dark mode', 'الوضع الداكن', 'Koyu mod'],
  themeLight: ['حالت روشن', 'Light mode', 'الوضع الفاتح', 'Açık mod'],
  callUs: ['تماس با ما', 'Call us', 'اتصل بنا', 'Bizi arayın'],
  emailUs: ['ایمیل', 'Email', 'البريد الإلكتروني', 'E-posta'],
  allServices: ['همه خدمات', 'All services', 'جميع الخدمات', 'Tüm hizmetler'],
  quickMedia: ['رسانه و نمونه‌کار', 'Media & showcase', 'الوسائط والأعمال', 'Medya ve çalışmalar'],
  learnMore: ['بیشتر بدانید', 'Learn more', 'اعرف المزيد', 'Daha fazla'],

  // زیرعنوان صفحه‌ها
  aboutSub: ['بیش از دو دهه ساختن با دقت مهندسی و تعهد به زمان', 'Over two decades of building with engineering precision and on-time delivery', 'أكثر من عقدين من البناء بدقة هندسية والتزام بالمواعيد', 'İki on yılı aşkın süredir mühendislik hassasiyeti ve zamanında teslimatla inşa ediyoruz'],
  testimonialsSub: ['تجربه واقعی کارفرمایانی که با ما پروژه ساختند', 'Real experiences from clients who built with us', 'تجارب حقيقية من عملاء بنوا مشاريعهم معنا', 'Bizimle proje inşa eden müşterilerin gerçek deneyimleri'],
  videosSub: ['مراحل اجرای پروژه‌ها را به‌صورت تصویری ببینید', 'Watch our construction process on video', 'شاهد مراحل تنفيذ المشاريع بالفيديو', 'İnşaat sürecimizi videolarla izleyin'],
  tourSub: ['پروژه‌ها را پیش از بازدید حضوری تجربه کنید', 'Experience our projects before visiting in person', 'اكتشف المشاريع قبل الزيارة الميدانية', 'Projeleri yerinde ziyaretten önce deneyimleyin'],
  animationsSub: ['نمای نهایی و محوطه پروژه‌ها را به‌صورت انیمیشن ببینید', 'See the final look and landscape of our projects in animation', 'شاهد الواجهة النهائية ومحيط المشاريع بالرسوم المتحركة', 'Projelerin nihai görünümünü ve çevre düzenini animasyonla görün'],
  articlesSub: ['نکته‌های فنی، راهنمای خرید و ساخت، و تجربه‌های کارگاهی از تیم مهندسی ما', 'Technical notes, buying and building guides, and site experience from our engineers', 'ملاحظات فنية وأدلة للشراء والبناء وخبرات الموقع من مهندسينا', 'Mühendislerimizden teknik notlar, satın alma ve inşaat rehberleri, şantiye deneyimleri'],

  standardsTitle: ['استانداردهایی که طبق آن‌ها کار می‌کنیم', 'Standards we build to', 'المعايير التي نعمل بها', 'Çalıştığımız standartlar'],
  standardsSub: ['مقررات ملی ساختمان ایران و استاندارد ۲۸۰۰ مبنای طراحی و اجرای پروژه‌های ماست', 'The Iranian National Building Regulations and Standard 2800 are the basis of our design and construction', 'اللائحة الوطنية الإيرانية للبناء والمعيار 2800 أساس تصميمنا وتنفيذنا', 'İran Ulusal Yapı Yönetmeliği ve Standart 2800 tasarım ve uygulamamızın temelidir'],
  faqTitle: ['پرسش‌های پرتکرار', 'Frequently asked questions', 'أسئلة شائعة', 'Sık sorulan sorular'],
  ownVideo1: ['برج مسکونی ساحلی', 'Seaside residential tower', 'برج سكني على الواجهة البحرية', 'Sahil konut kulesi'],
  ownVideo2: ['مجتمع مسکونی با استخر و منظره‌ی گلف', 'Residential community with pool and golf-course view', 'مجمع سكني بمسبح وإطلالة على ملعب الغولف', 'Havuzlu ve golf sahası manzaralı konut sitesi'],
  ownVideo3: ['مجموعه‌ی برج‌های مسکونی', 'Residential tower complex', 'مجمع أبراج سكنية', 'Konut kuleleri kompleksi'],
  viewGallery: ['مشاهده گالری', 'View gallery', 'عرض المعرض', 'Galeriyi gör'],
  readArticle: ['خواندن مقاله', 'Read the article', 'اقرأ المقال', 'Makaleyi oku'],
  stagesTitle: ['مراحل ساخت؛ از فونداسیون تا تحویل', 'Stages of construction: foundation to handover', 'مراحل البناء: من الأساسات إلى التسليم', 'İnşaat aşamaları: temelden teslime'],
  stagesSub: ['برای هر مرحله عکس و توضیح فنی ببینید و گالری را باز کنید', 'See photos and technical notes for each stage and open the gallery', 'شاهد الصور والملاحظات الفنية لكل مرحلة وافتح المعرض', 'Her aşama için fotoğraf ve teknik notlara bakın, galeriyi açın'],
  projectTypesTitle: ['انواع پروژه‌هایی که اجرا می‌کنیم', 'Project types we deliver', 'أنواع المشاريع التي ننفذها', 'Gerçekleştirdiğimiz proje türleri'],
  prevSlide: ['قبلی', 'Previous', 'السابق', 'Önceki'],
  nextSlide: ['بعدی', 'Next', 'التالي', 'Sonraki'],
  checklist: ['نکته‌های فنی این مرحله', 'Technical notes for this stage', 'ملاحظات فنية لهذه المرحلة', 'Bu aşamanın teknik notları'],
  // صفحه اصلی
  mqDesign: ['طراحی', 'Design', 'تصميم', 'Tasarım'],
  mqEngineering: ['مهندسی', 'Engineering', 'هندسة', 'Mühendislik'],
  mqBuild: ['اجرا', 'Construction', 'تنفيذ', 'İnşaat'],
  svcSectionTitle: ['از نقشه تا تحویل کلید', 'From blueprint to handover', 'من المخطط إلى تسليم المفتاح', 'Projeden anahtar teslimine'],
  svcSectionSub: ['هشت خدمت که یک پروژه را کامل می‌کنند', 'Eight services that complete a project', 'ثماني خدمات تُكمل المشروع', 'Bir projeyi tamamlayan sekiz hizmet'],
  showreelTitle: ['کارگاه در حرکت', 'The site in motion', 'الموقع في حركة', 'Hareket halindeki şantiye'],
  showreelSub: ['چند ثانیه از کارگاه‌ها و پروژه‌های ما', 'A few seconds from our sites and projects', 'ثوانٍ من مواقعنا ومشاريعنا', 'Şantiyelerimizden ve projelerimizden birkaç saniye'],
  playShowreel: ['پخش ویدیو', 'Play video', 'تشغيل الفيديو', 'Videoyu oynat'],
  testiTitle: ['کارفرمایان درباره ما چه می‌گویند', 'What our clients say', 'ماذا يقول عملاؤنا', 'Müşterilerimiz ne diyor'],
  viewAllTestimonials: ['همه نظرات', 'All testimonials', 'كل الآراء', 'Tüm yorumlar'],

  // خدمات و فرایند
  requestConsultation: ['درخواست مشاوره', 'Request Consultation', 'اطلب استشارة', 'Danışmanlık talep et'],
  viewProjects: ['نمونه پروژه‌ها', 'View Projects', 'شاهد المشاريع', 'Projeleri gör'],
  howWeWork: ['مراحل انجام کار', 'How We Work', 'كيف نعمل', 'Nasıl çalışıyoruz'],
  howWeWorkSub: ['با اسکرول کردن، ساخته شدن پروژه را مرحله‌به‌مرحله ببینید', 'Scroll to watch the project take shape, stage by stage', 'مرّر لتشاهد المشروع يتشكل مرحلة بعد مرحلة', 'Kaydırarak projenin aşama aşama şekillenişini izleyin'],
  whyUs: ['چرا ما را انتخاب کنید', 'Why Choose Us', 'لماذا تختارنا', 'Neden bizi seçmelisiniz'],
  getConsult: ['برای پروژه بعدی خود مشاوره بگیرید', 'Get a consultation for your next project', 'احصل على استشارة لمشروعك القادم', 'Bir sonraki projeniz için danışmanlık alın'],
  getConsultSub: ['برآورد اولیه زمان و هزینه در اولین جلسه', 'Initial time & cost estimate in your first session', 'تقدير أولي للوقت والتكلفة في الجلسة الأولى', 'İlk görüşmede zaman ve maliyet tahmini'],
  otherServices: ['سایر خدمات', 'Other services', 'خدمات أخرى', 'Diğer hizmetler'],
  stepWord: ['مرحله', 'Step', 'المرحلة', 'Adım'],
  ofWord: ['از', 'of', 'من', '/'],

  // رسانه
  watchVideo: ['تماشای ویدئو', 'Watch video', 'مشاهدة الفيديو', 'Videoyu izle'],
  gallery: ['گالری تصاویر پروژه‌ها', 'Project photo gallery', 'معرض صور المشاريع', 'Proje fotoğraf galerisi'],
  gallerySub: ['تا زمانی که ویدئوی کامل اضافه شود، نگاهی به تصاویر کارگاه‌ها بیندازید', 'Until the full films are added, take a look at photos from our sites', 'إلى أن تُضاف الأفلام الكاملة، ألقِ نظرة على صور مواقعنا', 'Tam filmler eklenene kadar şantiye fotoğraflarımıza göz atın'],
  dragToLook: ['برای چرخاندن نما بکشید', 'Drag to look around', 'اسحب للنظر حولك', 'Etrafa bakmak için sürükleyin'],
  tourSoon: ['تور کامل ۳۶۰ درجه به‌زودی اضافه می‌شود', 'Full 360° tour coming soon', 'الجولة الكاملة 360° قريباً', 'Tam 360° tur yakında eklenecek'],
  animSoon: ['انیمیشن کامل به‌زودی اضافه می‌شود', 'Full animation coming soon', 'الرسم المتحرك الكامل قريباً', 'Tam animasyon yakında eklenecek'],
  previewLabel: ['پیش‌نمایش', 'Preview', 'معاينة', 'Önizleme'],
  vidT1: ['فیلم معرفی کارگاه و روند اجرا', 'Site overview and construction process', 'نظرة عامة على الموقع ومراحل التنفيذ', 'Şantiyeye genel bakış ve inşaat süreci'],
  vidT2: ['روایت یک پروژه از فونداسیون تا نما', 'A project story from foundation to facade', 'قصة مشروع من الأساسات إلى الواجهة', 'Temelden cepheye bir proje hikâyesi'],
  vidT3: ['نگاهی به نازک‌کاری و تحویل', 'A look at finishing and handover', 'نظرة على التشطيبات والتسليم', 'Tamamlama ve teslimine bir bakış'],
  tourT1: ['تور مجازی برج مسکونی', 'Residential tower virtual tour', 'جولة افتراضية في برج سكني', 'Konut kulesi sanal turu'],
  tourT2: ['تور مجازی مجتمع تجاری', 'Commercial complex virtual tour', 'جولة افتراضية في مجمع تجاري', 'Ticari kompleks sanal turu'],
  tourT3: ['تور مجازی ویلا', 'Villa virtual tour', 'جولة افتراضية في فيلا', 'Villa sanal turu'],
  animT1: ['انیمیشن نمای برج', 'Tower facade animation', 'رسم متحرك لواجهة البرج', 'Kule cephe animasyonu'],
  animT2: ['انیمیشن محوطه و فضای سبز', 'Landscape and green space animation', 'رسم متحرك للمحيط والمساحات الخضراء', 'Çevre düzeni ve yeşil alan animasyonu'],
  animT3: ['انیمیشن مراحل ساخت', 'Construction stages animation', 'رسم متحرك لمراحل البناء', 'İnşaat aşamaları animasyonu'],

  // فهرست‌ها
  filters: ['فیلترها', 'Filters', 'التصفية', 'Filtreler'],
  allTypes: ['همه انواع', 'All types', 'كل الأنواع', 'Tüm türler'],
  nothingFound: ['موردی یافت نشد', 'Nothing found', 'لا توجد نتائج', 'Sonuç bulunamadı'],
  sampleBadge: ['نمونه', 'Sample', 'نموذج', 'Örnek'],
  home: ['صفحه اصلی', 'Home', 'الرئيسية', 'Ana sayfa'],
  minRead: ['دقیقه مطالعه', 'min read', 'دقائق للقراءة', 'dk okuma'],
  relatedArticles: ['مقاله‌های مرتبط', 'Related articles', 'مقالات ذات صلة', 'İlgili makaleler'],
  backToArticles: ['بازگشت به مقالات', 'Back to articles', 'العودة إلى المقالات', 'Makalelere dön'],
  anonymousAuthor: ['تیم مهندسی', 'Engineering team', 'الفريق الهندسي', 'Mühendislik ekibi'],

  // تماس
  contactCardsTitle: ['راه‌های ارتباطی', 'Ways to reach us', 'طرق التواصل', 'Bize ulaşın'],
  addressValue: ['شیراز، خیابان کوروش کبیر', 'Shiraz, Kourosh Kabir St', 'شيراز، شارع كوروش كبير', 'Şiraz, Kourosh Kabir Caddesi'],
  workHours: ['شنبه تا پنجشنبه، ۹ تا ۱۸', 'Saturday – Thursday, 9:00–18:00', 'السبت – الخميس، 9:00–18:00', 'Cumartesi – Perşembe, 09:00–18:00'],
  whatsappChat: ['گفتگو در واتساپ', 'Chat on WhatsApp', 'محادثة عبر واتساب', "WhatsApp'ta yazın"],
  required: ['اجباری', 'Required', 'مطلوب', 'Zorunlu'],

  // ۴۰۴
  notFoundTitle: ['صفحه مورد نظر یافت نشد', 'Page not found', 'الصفحة غير موجودة', 'Sayfa bulunamadı'],
  backHome: ['بازگشت به صفحه اصلی', 'Back to home', 'العودة إلى الرئيسية', 'Ana sayfaya dön'],
};

export const ui = buildDict(D);
