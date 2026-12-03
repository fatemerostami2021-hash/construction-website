import { pick } from './i18n-helper';

// مقاله‌های نمونه (وقتی API مقاله‌ای برنگرداند یا برای تکمیل صفحه نمایش داده می‌شوند).
// هر متن: [فارسی, English, العربية, Türkçe]
const A = (slug, slot, date, minutes, category, title, excerpt, body) => ({ slug, slot, date, minutes, category, title, excerpt, body });

export const SAMPLE_ARTICLES = [
  A('choosing-the-right-foundation', 'article1', '2026-09-14', 5,
    ['اجرا', 'Execution', 'التنفيذ', 'Uygulama'],
    ['پی مناسب زمین شما کدام است؟', 'Which foundation suits your land?', 'ما هو الأساس المناسب لأرضك؟', 'Arazinize hangi temel uygun?'],
    ['پیش از انتخاب نوع پی، سه چیز را باید بدانید: جنس خاک، سطح آب زیرزمینی و بار ساختمان.', 'Before choosing a foundation type, you need to know three things: the soil, the groundwater level and the building load.', 'قبل اختيار نوع الأساس يجب معرفة ثلاثة أمور: نوع التربة ومستوى المياه الجوفية وحمل المبنى.', 'Temel türünü seçmeden önce üç şeyi bilmelisiniz: zemin, yeraltı su seviyesi ve yapı yükü.'],
    [
      ['هر پروژه‌ی جدی با مطالعات ژئوتکنیک شروع می‌شود. نتیجه‌ی گمانه‌زنی مشخص می‌کند خاک شما رسی، شنی یا آبرفتی است و چه ظرفیت باربری دارد؛ تصمیم درباره‌ی پی بدون این عدد حدس است.', 'Every serious project starts with a geotechnical study. Boring results tell you whether your soil is clay, sand or alluvium and what bearing capacity it has; deciding on a foundation without that number is guessing.', 'يبدأ كل مشروع جاد بدراسة جيوتقنية. تكشف نتائج الحفر ما إذا كانت التربة طينية أو رملية أو غرينية وما قدرتها على التحمل؛ واختيار الأساس بدون هذا الرقم تخمين.', 'Her ciddi proje jeoteknik etütle başlar. Sondaj sonuçları zeminin kil, kum ya da alüvyon olduğunu ve taşıma kapasitesini gösterir; bu değer olmadan temel seçmek tahmin yürütmektir.'],
      ['برای ساختمان‌های کوتاه روی خاک مناسب، پی منفرد یا نواری معمولاً اقتصادی‌ترین انتخاب است. هر چه ارتفاع بیشتر یا خاک ضعیف‌تر باشد، به سمت پی گسترده یا شمع می‌رویم تا بار روی سطح بزرگ‌تری پخش شود.', 'For low-rise buildings on good soil, isolated or strip footings are usually the most economical choice. The taller the building or the weaker the soil, the more we move to a raft or piles so the load spreads over a larger area.', 'للمباني المنخفضة على تربة جيدة تكون القواعد المنفصلة أو الشريطية عادةً الأوفر. وكلما زاد الارتفاع أو ضعفت التربة اتجهنا إلى اللبشة أو الخوازيق لتوزيع الحمل على مساحة أكبر.', 'İyi zeminde az katlı yapılarda tekil veya şerit temel genellikle en ekonomik seçimdir. Yapı yükseldikçe ya da zemin zayıfladıkça, yükü daha geniş alana yaymak için radye veya kazığa yöneliriz.'],
      ['اجرای دقیق به اندازه‌ی طراحی مهم است: آرماتوربندی طبق نقشه، بتن با عیار تایید‌شده و عمل‌آوری درست. نظارت مهندس در همین مرحله جلوی گران‌ترین خطاهای یک پروژه را می‌گیرد.', 'Execution matters as much as design: rebar per drawing, concrete of the approved grade and proper curing. Engineer supervision at exactly this stage prevents the most expensive mistakes in a project.', 'التنفيذ لا يقل أهمية عن التصميم: حديد التسليح حسب المخطط وخرسانة بالرتبة المعتمدة ومعالجة صحيحة. وإشراف المهندس في هذه المرحلة يمنع أغلى أخطاء المشروع.', 'Uygulama tasarım kadar önemlidir: projeye uygun donatı, onaylı sınıfta beton ve doğru bakım. Mühendis denetimi tam bu aşamada bir projedeki en pahalı hataları önler.'],
    ]),
  A('seismic-design-for-owners', 'article2', '2026-09-28', 6,
    ['طراحی', 'Design', 'التصميم', 'Tasarım'],
    ['آیین‌نامه ۲۸۰۰ برای مالکان یعنی چه؟', 'What the 2800 seismic code means for owners', 'ماذا يعني كود الزلازل 2800 للمالكين؟', '2800 deprem yönetmeliği malikler için ne demek?'],
    ['آیین‌نامه فقط یک ضمیمه‌ی فنی نیست؛ تعیین می‌کند ساختمان شما در زلزله چطور رفتار کند.', 'The code is not just a technical appendix; it decides how your building behaves in an earthquake.', 'الكود ليس مجرد ملحق فني؛ إنه يحدد كيف سيتصرف مبناك أثناء الزلزال.', 'Yönetmelik yalnızca teknik bir ek değildir; binanızın depremde nasıl davranacağını belirler.'],
    [
      ['هدف آیین‌نامه ۲۸۰۰ این است که در زلزله‌ی متوسط سازه آسیب جدی نبیند و در زلزله‌ی شدید فرو نریزد. یعنی ممکن است ترک بخورد، اما جان ساکنان حفظ شود.', 'The aim of code 2800 is that the structure suffers no serious damage in a moderate quake and does not collapse in a severe one. It may crack, but occupants stay safe.', 'هدف الكود 2800 ألا تتضرر المنشأة بشدة في الزلزال المتوسط ولا تنهار في الزلزال الشديد؛ قد تتشقق لكن يبقى السكان آمنين.', '2800 yönetmeliğinin amacı, orta şiddetli depremde yapının ciddi hasar görmemesi, şiddetli depremde ise göçmemesidir. Çatlayabilir, ancak can güvenliği korunur.'],
      ['برای مالک سه چیز مهم است: نقشه‌ی سازه توسط مهندس دارای صلاحیت محاسبه شده باشد، مصالح با مشخصات طراحی بخورد، و اجرا زیر نظارت باشد. هر سه حلقه باید سالم باشد؛ یک حلقه‌ی ضعیف کل زنجیره را ضعیف می‌کند.', 'Three things matter to an owner: the structural drawings are calculated by a licensed engineer, materials match the design specification, and execution is supervised. All three links must hold; one weak link weakens the whole chain.', 'ثلاثة أمور تهم المالك: أن يحسب المخططات الإنشائية مهندس مرخص، وأن تطابق المواد مواصفات التصميم، وأن يتم التنفيذ تحت الإشراف. يجب أن تصمد الحلقات الثلاث؛ حلقة ضعيفة تُضعف السلسلة كلها.', 'Malik için üç şey önemlidir: statik projenin yetkili bir mühendis tarafından hesaplanması, malzemenin tasarım şartnamesine uygunluğu ve uygulamanın denetlenmesi. Üç halka da sağlam olmalı; tek zayıf halka tüm zinciri zayıflatır.'],
      ['اگر ساختمان قدیمی دارید، پیش از هر بازسازی ارزیابی لرزه‌ای انجام دهید. مقاوم‌سازی هدفمند معمولاً بسیار ارزان‌تر از ساخت دوباره است و ارزش ملک را هم بالا می‌برد.', 'If you own an older building, get a seismic assessment before any renovation. Targeted retrofit is usually far cheaper than rebuilding and raises the property value too.', 'إن كان لديك مبنى قديم فأجرِ تقييماً زلزالياً قبل أي ترميم. التدعيم الموجّه أرخص عادةً من إعادة البناء ويرفع قيمة العقار أيضاً.', 'Eski bir binanız varsa, herhangi bir yenilemeden önce deprem değerlendirmesi yaptırın. Hedefli güçlendirme genellikle yeniden yapmaktan çok daha ucuzdur ve mülkün değerini de artırır.'],
    ]),
  A('why-projects-run-late', 'article3', '2026-10-12', 4,
    ['مدیریت پروژه', 'Project management', 'إدارة المشاريع', 'Proje yönetimi'],
    ['چرا پروژه‌ها دیر تحویل می‌شوند؟', 'Why do projects run late?', 'لماذا تتأخر المشاريع؟', 'Projeler neden gecikir?'],
    ['تأخیر معمولاً از یک اتفاق بزرگ نمی‌آید؛ از ده تصمیم کوچکِ دیر گرفته‌شده می‌آید.', 'Delay rarely comes from one big event; it comes from ten small decisions made too late.', 'نادراً يأتي التأخير من حدث كبير؛ بل من عشرة قرارات صغيرة اتُّخذت متأخرة.', 'Gecikme nadiren tek büyük bir olaydan gelir; geç alınmış on küçük karardan gelir.'],
    [
      ['رایج‌ترین دلیل، تغییر نقشه بعد از شروع اجراست. هر تغییر یعنی بازبینی سازه، سفارش دوباره‌ی مصالح و گاهی تخریب بخشی از کار انجام‌شده.', 'The most common cause is changing the drawings after work has started. Every change means re-checking the structure, re-ordering materials and sometimes demolishing finished work.', 'السبب الأكثر شيوعاً تغيير المخططات بعد بدء التنفيذ. كل تغيير يعني مراجعة الهيكل وإعادة طلب المواد وأحياناً هدم عمل منجز.', 'En yaygın neden, iş başladıktan sonra projenin değişmesidir. Her değişiklik yapının yeniden kontrolü, malzemenin yeniden siparişi ve bazen bitmiş işin yıkılması demektir.'],
      ['دلیل دوم، تأمین دیرهنگام مصالح و نبود برنامه‌ی هفتگی است. پیمانکار خوب مصالح مراحل بعد را از پیش سفارش می‌دهد و هر هفته پیشرفت واقعی را با برنامه مقایسه می‌کند.', 'The second cause is late material supply and the lack of a weekly plan. A good contractor orders next-stage materials early and compares real progress with the plan every week.', 'السبب الثاني تأخر توريد المواد وغياب خطة أسبوعية. يطلب المقاول الجيد مواد المرحلة التالية مبكراً ويقارن التقدم الفعلي بالخطة كل أسبوع.', 'İkinci neden, malzemenin geç tedariki ve haftalık planın olmamasıdır. İyi bir müteahhit sonraki aşamanın malzemesini önceden sipariş eder ve her hafta gerçek ilerlemeyi planla karşılaştırır.'],
      ['به‌عنوان کارفرما بپرسید: گزارش پیشرفت چه زمانی و با چه قالبی ارسال می‌شود؟ شفافیت هفتگی با عکس از کارگاه، ساده‌ترین نشانه‌ی یک تیم قابل اعتماد است.', 'As a client, ask: when and in what format will progress reports arrive? Weekly transparency with site photos is the simplest sign of a trustworthy team.', 'اسأل كعميل: متى وبأي شكل تصلك تقارير التقدم؟ الشفافية الأسبوعية مع صور الموقع أبسط علامة على فريق جدير بالثقة.', 'Müşteri olarak sorun: ilerleme raporları ne zaman ve hangi formatta gelecek? Şantiye fotoğraflı haftalık şeffaflık, güvenilir bir ekibin en basit işaretidir.'],
    ]),
  A('renovate-or-rebuild', 'article4', '2026-11-03', 5,
    ['بازسازی', 'Renovation', 'الترميم', 'Yenileme'],
    ['بازسازی کنیم یا از نو بسازیم؟', 'Renovate or rebuild?', 'نرمم أم نبني من جديد؟', 'Yenileyelim mi, yeniden mi yapalım?'],
    ['پاسخ به عدد بستگی دارد: وضعیت سازه، هزینه‌ی مقاوم‌سازی و آنچه از ساختمان می‌خواهید.', 'The answer comes down to numbers: the condition of the structure, the cost of retrofit and what you want from the building.', 'الجواب يعتمد على الأرقام: حالة الهيكل وتكلفة التدعيم وما تريده من المبنى.', 'Cevap rakamlara bağlı: yapının durumu, güçlendirme maliyeti ve binadan beklentiniz.'],
    [
      ['اول سازه را ارزیابی کنید. اگر اسکلت سالم یا قابل مقاوم‌سازی است، بازسازی معمولاً ۳۰ تا ۵۰ درصد ارزان‌تر از ساخت دوباره تمام می‌شود و زمان کمتری می‌برد.', 'Assess the structure first. If the frame is sound or can be retrofitted, renovation usually costs 30–50% less than rebuilding and takes less time.', 'قيّم الهيكل أولاً. إذا كان سليماً أو قابلاً للتدعيم فالترميم يكلف عادةً أقل بنسبة 30–50% من إعادة البناء ويستغرق وقتاً أقصر.', 'Önce yapıyı değerlendirin. İskelet sağlamsa ya da güçlendirilebiliyorsa, yenileme genellikle yeniden yapmaktan %30–50 daha ucuz ve daha kısa sürelidir.'],
      ['اما اگر پلان ساختمان با نیازهای امروز شما نمی‌خواند، یا مقاوم‌سازی از نیمی از هزینه‌ی ساخت نو بیشتر می‌شود، ساخت دوباره منطقی‌تر است و امکان طراحی بهینه می‌دهد.', 'But if the plan no longer fits how you live today, or retrofit would cost more than half of a new build, rebuilding makes more sense and allows an optimised design.', 'لكن إن لم يعد المخطط يناسب احتياجاتك اليوم، أو كان التدعيم يتجاوز نصف تكلفة البناء الجديد، فإعادة البناء أنسب وتتيح تصميماً أمثل.', 'Ancak plan bugünkü ihtiyacınıza uymuyorsa ya da güçlendirme yeni yapı maliyetinin yarısını aşıyorsa, yeniden yapmak daha mantıklıdır ve optimize bir tasarıma imkân verir.'],
      ['در هر دو حالت، یک جلسه‌ی ارزیابی فنی قبل از تصمیم ارزش دارد. تیم ما این بازدید را انجام می‌دهد و با برآورد زمان و هزینه، تصمیم را برایتان شفاف می‌کند.', 'In both cases, a technical assessment visit before deciding is worth it. Our team carries it out and, with time and cost estimates, makes the decision clear for you.', 'في الحالتين تستحق زيارة التقييم الفني قبل القرار. يقوم فريقنا بها ويوضح لك القرار بتقدير للوقت والتكلفة.', 'Her iki durumda da karar öncesi teknik değerlendirme ziyareti değerlidir. Ekibimiz bunu yapar ve zaman ile maliyet tahminiyle kararı sizin için netleştirir.'],
    ]),
].map((a) => a);

const I = { fa: 0, en: 1, ar: 2, tr: 3 };
export function localizeArticle(a, lang) {
  const i = I[lang] ?? 1;
  return {
    slug: a.slug, slot: a.slot, date: a.date, minutes: a.minutes,
    category: a.category[i], title: a.title[i], excerpt: a.excerpt[i],
    body: a.body.map((p) => p[i]),
  };
}
export const getSampleArticles = (lang) => SAMPLE_ARTICLES.map((a) => localizeArticle(a, lang));
export const getSampleArticle = (slug, lang) => {
  const a = SAMPLE_ARTICLES.find((x) => x.slug === slug);
  return a ? localizeArticle(a, lang) : null;
};
export { pick };
