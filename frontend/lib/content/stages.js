// مراحل ساخت؛ از فونداسیون تا تحویل (محتوای فنی واقعی). [فارسی, English, العربية, Türkçe]
const I = { fa: 0, en: 1, ar: 2, tr: 3 };
const STAGES = [
  { key: 'foundation',
    title: ['فونداسیون', 'Foundation', 'الأساسات', 'Temel'],
    text: ['گودبرداری، آرماتوربندی و بتن‌ریزی پی طبق نقشه‌ی سازه و گزارش مطالعات خاک. پایه‌ی هر ساختمان همین‌جا ساخته می‌شود.', 'Excavation, rebar and concrete for the footings according to the structural drawings and the soil report. Every building is made or broken here.', 'حفر وتسليح وصب خرسانة القواعد وفق المخططات الإنشائية وتقرير التربة. هنا يُبنى أساس كل مبنى.', 'Yapısal projeye ve zemin raporuna göre kazı, donatı ve temel betonu. Her binanın temeli burada atılır.'],
    bullets: [
      ['گزارش خاک (ژئوتکنیک) پیش از طراحی پی', 'Soil (geotechnical) report before foundation design', 'تقرير التربة (الجيوتقني) قبل تصميم الأساس', 'Temel tasarımından önce zemin (jeoteknik) raporu'],
      ['آرماتوربندی مطابق نقشه و مبحث ۹ مقررات ملی', 'Rebar placed per drawings and Topic 9 of the national code', 'تسليح مطابق للمخططات والمبحث 9 من اللائحة الوطنية', 'Projeye ve ulusal yönetmeliğin 9. bölümüne uygun donatı'],
      ['بتن با عیار تأییدشده و عمل‌آوری درست', 'Concrete of the approved grade with proper curing', 'خرسانة بالرتبة المعتمدة ومعالجة صحيحة', 'Onaylı sınıfta beton ve doğru bakım'],
    ] },
  { key: 'skeleton',
    title: ['اسکلت', 'Structure', 'الهيكل', 'İskelet'],
    text: ['ستون‌ها، تیرها و سقف‌ها با بتن‌آرمه یا فولاد زیر نظر مهندس ناظر اجرا می‌شوند و طبقه‌به‌طبقه بالا می‌روند.', 'Columns, beams and slabs in reinforced concrete or steel go up floor by floor under the supervising engineer.', 'تُنفَّذ الأعمدة والجسور والأسقف بالخرسانة المسلحة أو الفولاذ تحت إشراف المهندس وتعلو طابقاً بعد طابق.', 'Kolon, kiriş ve döşemeler betonarme veya çelikle, denetçi mühendis gözetiminde kat kat yükselir.'],
    bullets: [
      ['کنترل ابعاد و آرماتور هر طبقه پیش از بتن‌ریزی', 'Dimensions and rebar checked on every floor before pouring', 'فحص الأبعاد والتسليح في كل طابق قبل الصب', 'Dökümden önce her katta ölçü ve donatı kontrolü'],
      ['نمونه‌گیری بتن و آزمایش مقاومت', 'Concrete sampling and strength testing', 'أخذ عينات الخرسانة واختبار المقاومة', 'Beton numune alma ve dayanım deneyi'],
      ['رعایت مباحث ۹ و ۱۰ و آیین‌نامه ۲۸۰۰', 'Compliance with Topics 9 and 10 and Standard 2800', 'الالتزام بالمبحثين 9 و10 والمعيار 2800', '9. ve 10. bölüm ile Standart 2800’e uyum'],
    ] },
  { key: 'finishing',
    title: ['نازک‌کاری', 'Finishing', 'التشطيبات', 'İnce işler'],
    text: ['تأسیسات مکانیکی و برقی، کاشی و سرامیک، رنگ، کف‌پوش و نما؛ جزئیاتی که کیفیت نهایی را می‌سازند.', 'Mechanical and electrical services, tiling, paint, flooring and facade: the details that make the final quality.', 'التمديدات الميكانيكية والكهربائية والبلاط والدهان والأرضيات والواجهة؛ تفاصيل تصنع الجودة النهائية.', 'Mekanik ve elektrik tesisat, seramik, boya, zemin kaplaması ve cephe: nihai kaliteyi oluşturan ayrıntılar.'],
    bullets: [
      ['اجرای تأسیسات پیش از پوشش دیوارها و سقف‌ها', 'Services installed before walls and ceilings are closed', 'تنفيذ التمديدات قبل إغلاق الجدران والأسقف', 'Duvar ve tavan kapatılmadan önce tesisat imalatı'],
      ['عایق‌کاری رطوبتی و حرارتی', 'Waterproofing and thermal insulation', 'العزل المائي والحراري', 'Su yalıtımı ve ısı yalıtımı'],
      ['کنترل نهایی کیفیت سطوح و درزها', 'Final quality check of surfaces and joints', 'فحص الجودة النهائي للأسطح والفواصل', 'Yüzey ve derzlerde son kalite kontrolü'],
    ] },
  { key: 'delivered',
    title: ['تحویل', 'Handover', 'التسليم', 'Teslim'],
    text: ['بازرسی نهایی، رفع نواقص و تحویل کلید؛ ساختمان آماده‌ی بهره‌برداری و همراه با مدارک فنی.', 'Final inspection, snagging and key handover: a building ready for use, with its technical documents.', 'فحص نهائي ومعالجة الملاحظات وتسليم المفتاح؛ مبنى جاهز للاستخدام مع وثائقه الفنية.', 'Son kontrol, eksiklerin giderilmesi ve anahtar teslimi: kullanıma hazır, teknik belgeleriyle birlikte bir bina.'],
    bullets: [
      ['بازرسی نهایی با فهرست نواقص', 'Final inspection with a punch list', 'فحص نهائي مع قائمة بالملاحظات', 'Eksik listesiyle son kontrol'],
      ['تحویل مدارک فنی و نقشه‌های چون‌ساخت', 'Handover of technical documents and as-built drawings', 'تسليم الوثائق الفنية والمخططات كما نُفِّذت', 'Teknik belgeler ve uygulama sonrası (as-built) projelerin teslimi'],
      ['پشتیبانی پس از تحویل', 'Support after handover', 'دعم بعد التسليم', 'Tesliminden sonra destek'],
    ] },
];
export const stagesFor = (lang) => {
  const i = I[lang] ?? 1;
  return STAGES.map((s) => ({ key: s.key, title: s.title[i], text: s.text[i], bullets: s.bullets.map((b) => b[i]) }));
};
