// محتوای ثابت سایت به چهار زبان: درباره ما، نظرات کارفرمایان، ویدئوها
// هر متن: [فارسی, English, العربية, Türkçe]
const I = { fa: 0, en: 1, ar: 2, tr: 3 };
const L = (arr, lang) => arr[I[lang] ?? 1];

const ABOUT = {
  storyTitle: ['داستان ما', 'Our story', 'قصتنا', 'Hikâyemiz'],
  story: [
    ['بنیان سازه کوروش کبیر شیراز با یک باور شروع شد: ساختمان خوب از نقشه‌ی دقیق، مصالح درست و کارگاه شفاف می‌آید. بیش از دو دهه است که همین سه اصل را از طراحی تا تحویل کلید دنبال می‌کنیم.', 'Bonyan Sazeh Kourosh Kabir Shiraz started from one belief: a good building comes from a precise drawing, the right materials and an open site. For over two decades we have followed those three principles from design to handover.', 'بدأت «بنيان سازه كوروش كبير شيراز» من قناعة واحدة: البناء الجيد يأتي من مخطط دقيق ومواد صحيحة وموقع شفاف. ومنذ أكثر من عقدين نتبع هذه المبادئ الثلاثة من التصميم حتى تسليم المفتاح.', 'Bonyan Sazeh Kourosh Kabir Şiraz tek bir inançla başladı: iyi bina; hassas proje, doğru malzeme ve şeffaf şantiyeden çıkar. İki on yılı aşkın süredir bu üç ilkeyi tasarımdan anahtar teslimine kadar sürdürüyoruz.'],
    ['از ویلاهای شخصی تا آپارتمان‌های چندطبقه و فضاهای تجاری، تیم فنی ثابت ما هر پروژه را مثل پروژه‌ی اول جدی می‌گیرد. برای ما تحویل به‌موقع یک وعده نیست؛ بخشی از قرارداد است.', 'From private villas to multi-storey apartments and commercial spaces, our permanent technical team treats every project like the first one. For us, on-time delivery is not a promise; it is part of the contract.', 'من الفلل الخاصة إلى العمارات متعددة الطوابق والمساحات التجارية، يتعامل فريقنا الفني الثابت مع كل مشروع كأنه الأول. التسليم في الموعد عندنا ليس وعداً بل جزء من العقد.', 'Özel villalardan çok katlı apartmanlara ve ticari alanlara kadar, sabit teknik ekibimiz her projeye ilk projeymiş gibi yaklaşır. Bizim için zamanında teslim bir söz değil, sözleşmenin parçasıdır.'],
  ],
  missionTitle: ['ماموریت ما', 'Our mission', 'مهمتنا', 'Misyonumuz'],
  mission: ['ساخت بناهایی ایمن، زیبا و ماندگار با مدیریت شفاف زمان و هزینه.', 'To build safe, beautiful and lasting structures with transparent time and cost management.', 'بناء منشآت آمنة وجميلة ودائمة مع إدارة شفافة للوقت والتكلفة.', 'Zaman ve maliyeti şeffaf yöneterek güvenli, güzel ve kalıcı yapılar inşa etmek.'],
  visionTitle: ['چشم‌انداز ما', 'Our vision', 'رؤيتنا', 'Vizyonumuz'],
  vision: ['تبدیل‌شدن به مطمئن‌ترین نام ساخت‌وساز در جنوب ایران، با کیفیتی که در سطح استانداردهای جهانی باشد.', 'To become the most trusted name in construction in southern Iran, with quality at world standards.', 'أن نصبح الاسم الأكثر ثقة في البناء جنوب إيران بجودة بمستوى المعايير العالمية.', 'İran’ın güneyinde inşaatta en güvenilir isim olmak; kalitesi dünya standartlarında.'],
  valuesTitle: ['ارزش‌های ما', 'Our values', 'قيمنا', 'Değerlerimiz'],
  values: [
    [['ایمنی', 'Safety', 'السلامة', 'Güvenlik'], ['جان ساکنان و کارگران از هر برنامه‌ای مهم‌تر است.', 'The safety of residents and workers comes before any schedule.', 'سلامة السكان والعمال قبل أي جدول زمني.', 'Sakinlerin ve çalışanların güvenliği her takvimden önce gelir.']],
    [['دقت', 'Precision', 'الدقة', 'Hassasiyet'], ['اجرای مو‌به‌مو مطابق نقشه و مشخصات فنی.', 'Execution that follows drawings and specifications to the letter.', 'تنفيذ يطابق المخططات والمواصفات حرفياً.', 'Proje ve şartnameye harfiyen uyan uygulama.']],
    [['شفافیت', 'Transparency', 'الشفافية', 'Şeffaflık'], ['گزارش هفتگی، عکس کارگاه و هزینه‌ی روشن.', 'Weekly reports, site photos and clear costs.', 'تقارير أسبوعية وصور من الموقع وتكلفة واضحة.', 'Haftalık rapor, şantiye fotoğrafı ve net maliyet.']],
    [['ماندگاری', 'Durability', 'الديمومة', 'Dayanıklılık'], ['مصالح و جزئیاتی که سال‌ها می‌مانند.', 'Materials and details that last for years.', 'مواد وتفاصيل تدوم لسنوات.', 'Yıllarca dayanan malzeme ve detaylar.']],
  ],
  teamTitle: ['تیم ما', 'Our team', 'فريقنا', 'Ekibimiz'],
  teamSub: ['چهار نقش کلیدی که هر پروژه را از نقشه تا تحویل همراهی می‌کنند', 'Four key roles that accompany every project from drawing to handover', 'أربعة أدوار رئيسية ترافق كل مشروع من المخطط إلى التسليم', 'Her projeye çizimden teslime eşlik eden dört kilit rol'],
  team: [
    [['مهندس سازه', 'Structural engineer', 'مهندس إنشائي', 'Statik mühendisi'], ['محاسبه‌ی اسکلت و کنترل آیین‌نامه‌ها', 'Frame calculation and code compliance', 'حساب الهيكل ومراقبة الأكواد', 'Taşıyıcı hesap ve yönetmelik kontrolü']],
    [['مدیر کارگاه', 'Site manager', 'مدير الموقع', 'Şantiye şefi'], ['برنامه‌ریزی هفتگی و هماهنگی تیم اجرا', 'Weekly planning and site coordination', 'التخطيط الأسبوعي وتنسيق فريق التنفيذ', 'Haftalık planlama ve ekip koordinasyonu']],
    [['مهندس ناظر', 'Supervising engineer', 'مهندس مشرف', 'Denetçi mühendis'], ['بازرسی مراحل و تایید کیفیت', 'Stage inspection and quality approval', 'فحص المراحل واعتماد الجودة', 'Aşama denetimi ve kalite onayı']],
    [['معمار و طراح داخلی', 'Architect & interior designer', 'مهندس معماري ومصمم داخلي', 'Mimar ve iç mimar'], ['طراحی نما، پلان و فضای داخلی', 'Facade, plan and interior design', 'تصميم الواجهة والمخطط والداخل', 'Cephe, plan ve iç mekân tasarımı']],
  ],
};

export const aboutText = (lang) => ({
  storyTitle: L(ABOUT.storyTitle, lang),
  story: ABOUT.story.map((p) => L(p, lang)),
  missionTitle: L(ABOUT.missionTitle, lang), mission: L(ABOUT.mission, lang),
  visionTitle: L(ABOUT.visionTitle, lang), vision: L(ABOUT.vision, lang),
  valuesTitle: L(ABOUT.valuesTitle, lang),
  values: ABOUT.values.map(([t, d]) => ({ title: L(t, lang), desc: L(d, lang) })),
  teamTitle: L(ABOUT.teamTitle, lang), teamSub: L(ABOUT.teamSub, lang),
  team: ABOUT.team.map(([t, d]) => ({ title: L(t, lang), desc: L(d, lang) })),
});

const TESTI = [
  { name: ['مهندس رضایی', 'Eng. Rezaei', 'م. رضائي', 'Müh. Rezaei'], role: ['کارفرمای پروژه آپارتمان شمال', 'Client, northern apartment project', 'مالك مشروع العمارة السكنية الشمالية', 'Kuzey apartman projesi müşterisi'], quote: ['کیفیت اجرا و پایبندی به زمان‌بندی فراتر از انتظارم بود.', 'The build quality and respect for the schedule went beyond my expectations.', 'جودة التنفيذ والالتزام بالجدول فاقا توقعاتي.', 'İşçilik kalitesi ve takvime bağlılık beklentimin ötesindeydi.'] },
  { name: ['خانم عباسی‌زاده', 'Ms. Abbasizadeh', 'السيدة عباسي زاده', 'Bayan Abbasizade'], role: ['کارفرمای ویلای لواسان', 'Client, Lavasan villa', 'مالكة فيلا لواسان', 'Lavasan villası müşterisi'], quote: ['طراحی خلاقانه و ارتباط شفاف تیم مهندسی، تجربه‌ای مطمئن ساخت.', 'Creative design and the engineering team’s clear communication made it a confident experience.', 'التصميم المبدع وتواصل الفريق الهندسي الواضح جعلاها تجربة مطمئنة.', 'Yaratıcı tasarım ve mühendislik ekibinin net iletişimi bunu güvenli bir deneyim yaptı.'] },
  { name: ['آقای گرمرودی', 'Mr. Garmroudi', 'السيد غرمرودي', 'Bay Garmrudi'], role: ['کارفرمای پروژه رویان', 'Client, Royan project', 'مالك مشروع رويان', 'Royan projesi müşterisi'], quote: ['از مشاوره اولیه تا تحویل کلید، همراهی حرفه‌ای داشتند.', 'From the first consultation to key handover, they were professional the whole way.', 'من الاستشارة الأولى إلى تسليم المفتاح كانوا محترفين في كل خطوة.', 'İlk danışmanlıktan anahtar teslimine kadar baştan sona profesyonellerdi.'] },
  { name: ['دکتر کریمی', 'Dr. Karimi', 'الدكتور كريمي', 'Dr. Kerimi'], role: ['مالک مجتمع تجاری', 'Owner, commercial complex', 'مالك مجمع تجاري', 'Ticari kompleks sahibi'], quote: ['افتتاح پروژه دقیقاً در تاریخی بود که در قرارداد نوشته بودیم.', 'We opened exactly on the date written in the contract.', 'افتتحنا المشروع بالضبط في التاريخ المكتوب في العقد.', 'Projeyi tam olarak sözleşmede yazan tarihte açtık.'] },
  { name: ['خانم صادقی', 'Ms. Sadeghi', 'السيدة صادقي', 'Bayan Sadeki'], role: ['بازسازی خانه قدیمی', 'Old-house renovation', 'ترميم منزل قديم', 'Eski ev yenilemesi'], quote: ['خانه‌ای که فکر می‌کردم باید خراب شود، با مقاوم‌سازی دوباره جان گرفت.', 'A house I thought had to be demolished came back to life with retrofitting.', 'منزل ظننت أنه يجب هدمه عاد إلى الحياة بالتدعيم.', 'Yıkılması gerektiğini düşündüğüm ev, güçlendirmeyle yeniden hayat buldu.'] },
  { name: ['مهندس نظری', 'Eng. Nazari', 'م. نظري', 'Müh. Nazari'], role: ['سرمایه‌گذار پروژه مسکونی', 'Residential project investor', 'مستثمر في مشروع سكني', 'Konut projesi yatırımcısı'], quote: ['گزارش‌های هفتگی با عکس، خیال مرا از پیشرفت کار راحت می‌کرد.', 'The weekly photo reports put my mind at ease about progress.', 'التقارير الأسبوعية المصورة طمأنتني على سير العمل.', 'Fotoğraflı haftalık raporlar ilerleme konusunda içimi rahatlattı.'] },
];
export const testimonialsFor = (lang) => TESTI.map((t) => ({ name: L(t.name, lang), role: L(t.role, lang), quote: L(t.quote, lang) }));

// ویدئوهای یوتیوب (فقط شناسه). با کلیک بارگذاری می‌شوند تا صفحه سنگین نشود.
export const YOUTUBE = ['72VODRWclkk', 'DYMYjzbbt18', 'XMWBCHwDRAw'];

// ─── استانداردها و پرسش‌های پرتکرار (محتوای واقعی حوزه‌ی ساخت‌وساز) ───
const N = (fa, en, ar, tr) => ({ fa, en, ar, tr });
const STANDARDS = [
  [N('استاندارد ۲۸۰۰', 'Standard 2800', 'المعيار 2800', 'Standart 2800'), N('آیین‌نامه طراحی ساختمان‌ها در برابر زلزله', 'Seismic design code for buildings', 'مدونة تصميم المباني ضد الزلازل', 'Binaların depreme dayanıklı tasarım yönetmeliği')],
  [N('مبحث ۶', 'Topic 6', 'المبحث 6', 'Bölüm 6'), N('بارهای وارد بر ساختمان', 'Loads on buildings', 'الأحمال الواقعة على المباني', 'Yapılara etkiyen yükler')],
  [N('مبحث ۷', 'Topic 7', 'المبحث 7', 'Bölüm 7'), N('پی و پی‌سازی', 'Foundations', 'الأساسات', 'Temeller ve temel inşaatı')],
  [N('مبحث ۹', 'Topic 9', 'المبحث 9', 'Bölüm 9'), N('طرح و اجرای ساختمان‌های بتن‌آرمه', 'Design and construction of reinforced concrete buildings', 'تصميم وتنفيذ المباني الخرسانية المسلحة', 'Betonarme yapıların tasarımı ve uygulaması')],
  [N('مبحث ۱۰', 'Topic 10', 'المبحث 10', 'Bölüm 10'), N('طرح و اجرای ساختمان‌های فولادی', 'Design and construction of steel buildings', 'تصميم وتنفيذ المباني الفولاذية', 'Çelik yapıların tasarımı ve uygulaması')],
  [N('مبحث ۱۲', 'Topic 12', 'المبحث 12', 'Bölüm 12'), N('ایمنی و حفاظت کار در حین اجرا', 'Safety and occupational protection during construction', 'السلامة والحماية المهنية أثناء التنفيذ', 'Uygulama sırasında iş güvenliği ve korunma')],
  [N('مبحث ۱۹', 'Topic 19', 'المبحث 19', 'Bölüm 19'), N('صرفه‌جویی در مصرف انرژی', 'Energy conservation', 'ترشيد استهلاك الطاقة', 'Enerji tasarrufu')],
];
export const standardsFor = (lang) => STANDARDS.map(([c, t]) => ({ code: c[lang], title: t[lang] }));

const FAQ = [
  [N('پیش از شروع ساخت به چه مدارکی نیاز دارم؟', 'What do I need before construction starts?', 'ماذا أحتاج قبل بدء البناء؟', 'İnşaat başlamadan önce nelere ihtiyacım var?'),
   N('سند مالکیت زمین، پروانه‌ی ساختمان از شهرداری، نقشه‌های معماری و سازه‌ی تهیه‌شده توسط مهندسان دارای صلاحیت و در بیشتر پروژه‌ها گزارش مطالعات خاک (ژئوتکنیک).', 'The land title, a building permit from the municipality, architectural and structural drawings prepared by licensed engineers and, for most projects, a soil (geotechnical) report.', 'سند ملكية الأرض ورخصة البناء من البلدية ومخططات معمارية وإنشائية يعدّها مهندسون مرخصون، وفي معظم المشاريع تقرير دراسة التربة (الجيوتقنية).', 'Arsa tapusu, belediyeden yapı ruhsatı, yetkili mühendislerce hazırlanan mimari ve statik projeler ve çoğu projede zemin (jeoteknik) etüt raporu.')],
  [N('ساخت یک ساختمان چقدر طول می‌کشد؟', 'How long does a building take?', 'كم يستغرق بناء مبنى؟', 'Bir binanın inşası ne kadar sürer?'),
   N('بسته به متراژ، نوع سازه و فصل اجرا فرق می‌کند. بعد از بررسی فنی، زمان‌بندی مرحله‌به‌مرحله در قرارداد نوشته می‌شود و هفتگی با پیشرفت واقعی مقایسه می‌شود.', 'It depends on floor area, structure type and season. After a technical review, a stage-by-stage schedule is written into the contract and compared with real progress every week.', 'يختلف حسب المساحة ونوع الهيكل وفصل التنفيذ. بعد المراجعة الفنية يُكتب جدول زمني لكل مرحلة في العقد ويُقارن أسبوعياً بالتقدم الفعلي.', 'Alana, taşıyıcı sisteme ve mevsime göre değişir. Teknik incelemeden sonra aşama aşama takvim sözleşmeye yazılır ve her hafta gerçek ilerlemeyle karşılaştırılır.')],
  [N('نظارت بر ساخت چگونه انجام می‌شود؟', 'How is construction supervised?', 'كيف يتم الإشراف على البناء؟', 'İnşaat denetimi nasıl yapılır?'),
   N('مهندس ناظر در مراحل کلیدی (پی، آرماتوربندی، بتن‌ریزی، اسکلت) بازدید می‌کند، مصالح را با مشخصات فنی تطبیق می‌دهد و گزارش مکتوب می‌دهد.', 'The supervising engineer inspects the key stages (foundation, rebar, concrete pour, frame), checks materials against specifications and issues written reports.', 'يزور المهندس المشرف المراحل الرئيسية (الأساسات، التسليح، صب الخرسانة، الهيكل) ويطابق المواد مع المواصفات ويقدّم تقارير مكتوبة.', 'Denetçi mühendis kilit aşamaları (temel, donatı, beton dökümü, iskelet) kontrol eder, malzemeyi şartnameyle karşılaştırır ve yazılı rapor verir.')],
  [N('بازسازی بهتر است یا ساخت دوباره؟', 'Is renovation better than rebuilding?', 'هل الترميم أفضل من إعادة البناء؟', 'Yenileme mi, yeniden yapım mı daha iyi?'),
   N('اول وضعیت سازه ارزیابی می‌شود. اگر اسکلت سالم یا قابل مقاوم‌سازی باشد، بازسازی معمولاً ارزان‌تر و سریع‌تر است. مقاله‌ی «بازسازی کنیم یا از نو بسازیم؟» را ببینید.', 'The structure is assessed first. If the frame is sound or can be retrofitted, renovation is usually cheaper and faster. See our article “Renovate or rebuild?”.', 'يُقيَّم الهيكل أولاً. إن كان سليماً أو قابلاً للتدعيم فالترميم أرخص وأسرع عادةً. اطّلع على مقال «نرمم أم نبني من جديد؟».', 'Önce yapı değerlendirilir. İskelet sağlamsa veya güçlendirilebiliyorsa yenileme genellikle daha ucuz ve hızlıdır. “Yenileyelim mi, yeniden mi yapalım?” makalemize bakın.')],
];
export const faqFor = (lang) => FAQ.map(([q, a]) => ({ q: q[lang], a: a[lang] }));
