// پایگاه دانش دستیار شناور — پاسخ‌های عمومی درباره‌ی ساخت‌وساز + اطلاعات شرکت.
// قوانین‌محور است (هوش مصنوعی مولد نیست). برای افزودن سؤال جدید، یک آیتم به آرایه اضافه کنید.
// links: مسیرهای داخلی سایت (بدون پیشوند زبان)

export const KB = [
  {
    id: 'greeting',
    k: { fa: ['سلام', 'درود', 'وقت بخیر', 'سلام علیکم'], en: ['hello', 'hi', 'hey', 'good morning', 'good evening'] },
    a: {
      fa: 'سلام! من دستیار آنلاین بنیان سازه هستم. درباره‌ی مراحل ساخت، فونداسیون، بتن، اسکلت، مجوزها، بازسازی، هزینه و زمان‌بندی یا خدمات شرکت بپرسید.',
      en: "Hello! I'm the Bonyan Sazeh assistant. Ask me about construction stages, foundations, concrete, structure, permits, renovation, cost and timing, or our services.",
    },
  },
  {
    id: 'company',
    k: { fa: ['درباره شما', 'درباره ما', 'شرکت', 'معرفی', 'کی هستید', 'شما کی', 'تجربه', 'سابقه'], en: ['about you', 'who are you', 'company', 'experience', 'about us', 'introduce'] },
    a: {
      fa: 'بنیان سازه کوروش کبیر شیراز یک شرکت ساختمانی با بیش از دو دهه تجربه در طراحی، مهندسی و اجرای پروژه‌های مسکونی و تجاری است. تیم فنی ثابت، نظارت مهندسی در هر مرحله و تحویل طبق زمان‌بندی قرارداد، تعهد ماست.',
      en: 'Bonyan Sazeh Kourosh Kabir Shiraz is a construction company with over two decades of experience in designing, engineering and building residential and commercial projects. A permanent technical team, engineering supervision at every stage and on-schedule delivery are our commitments.',
    },
    links: [{ fa: 'درباره ما', en: 'About us', href: '/about' }],
  },
  {
    id: 'services',
    k: { fa: ['خدمات', 'چه کارهایی', 'چه کاری', 'سرویس', 'انجام می دهید', 'انجام میدهید'], en: ['services', 'what do you do', 'what you offer', 'offer'] },
    a: {
      fa: 'خدمات ما: طراحی و مهندسی، اجرا و ساخت، ساختمان مسکونی، ساختمان تجاری، بازسازی و نوسازی، نظارت بر ساخت، طراحی داخلی و محوطه‌سازی.',
      en: 'Our services: design & engineering, construction, residential buildings, commercial buildings, renovation, construction supervision, interior design and landscaping.',
    },
    links: [
      { fa: 'طراحی و مهندسی', en: 'Design & engineering', href: '/services/design' },
      { fa: 'اجرا و ساخت', en: 'Construction', href: '/services/construction' },
      { fa: 'بازسازی و نوسازی', en: 'Renovation', href: '/services/renovation' },
    ],
  },
  {
    id: 'stages',
    k: { fa: ['مراحل', 'مرحله', 'روند ساخت', 'فرایند', 'از کجا شروع', 'چطور ساخته'], en: ['stages', 'steps', 'process', 'phases', 'where to start', 'how is a building built'] },
    a: {
      fa: 'مراحل کلی ساخت: ۱) مشاوره و طراحی و اخذ پروانه ۲) آماده‌سازی کارگاه ۳) گودبرداری و فونداسیون ۴) اسکلت (بتنی یا فلزی) ۵) سفت‌کاری: دیوارچینی، سقف و عایق‌کاری ۶) نازک‌کاری: تاسیسات، کاشی، رنگ و نما ۷) بازرسی نهایی و تحویل. در صفحه‌ی اصلی می‌توانید این مراحل را به‌صورت سه‌بعدی ببینید.',
      en: 'The general stages: 1) consultation, design and permit 2) site preparation 3) excavation and foundation 4) structural frame (concrete or steel) 5) rough construction: masonry, slabs, insulation 6) finishing: MEP, tiling, paint and facade 7) final inspection and handover. You can watch these stages in 3D on the home page.',
    },
    links: [{ fa: 'اجرا و ساخت', en: 'Construction service', href: '/services/construction' }],
  },
  {
    id: 'soil',
    k: { fa: ['آزمایش خاک', 'ژئوتکنیک', 'مکانیک خاک', 'خاک زمین', 'مقاومت خاک'], en: ['soil test', 'geotechnical', 'soil', 'bearing capacity'] },
    a: {
      fa: 'قبل از طراحی فونداسیون، آزمایش مکانیک خاک (ژئوتکنیک) انجام می‌شود تا ظرفیت باربری، نوع خاک و تراز آب زیرزمینی مشخص شود. نوع و ابعاد پی بر اساس همین گزارش تعیین می‌شود؛ حدس‌زدن جایگزین آن نیست.',
      en: 'Before designing the foundation, a geotechnical (soil) investigation determines bearing capacity, soil type and groundwater level. The foundation type and size are based on that report; guesswork is no substitute.',
    },
  },
  {
    id: 'foundation',
    k: { fa: ['فونداسیون', 'پی ', 'پی ساختمان', 'گودبرداری', 'شالوده', 'پی سازی', 'پی'], en: ['foundation', 'footing', 'excavation', 'raft', 'piles'] },
    a: {
      fa: 'فونداسیون بار ساختمان را به زمین منتقل می‌کند. انواع رایج: پی منفرد، پی نواری و پی گسترده (رادیه). انتخاب نوع پی به بار ساختمان، تعداد طبقات و گزارش مکانیک خاک بستگی دارد. اجرای بتن‌ریزی پی باید با میلگردگذاری مطابق نقشه و کنترل مهندس ناظر انجام شود.',
      en: "The foundation transfers the building's load to the ground. Common types: isolated footings, strip footings and raft (mat) foundations. The choice depends on the load, number of floors and the soil report. Rebar placement and pouring must follow the drawings and be checked by the supervising engineer.",
    },
    links: [{ fa: 'طراحی و مهندسی', en: 'Design & engineering', href: '/services/design' }],
  },
  {
    id: 'concrete',
    k: { fa: ['بتن', 'بتن ریزی', 'بتن‌ریزی', 'عمل آوری', 'مقاومت بتن', 'سیمان', 'نسبت آب'], en: ['concrete', 'curing', 'cement', 'pouring', 'slump', 'water cement'] },
    a: {
      fa: 'نکات مهم بتن: نسبت آب به سیمان کمتر یعنی بتن مقاوم‌تر و بادوام‌تر؛ آب اضافه کردن در کارگاه ضعف جدی ایجاد می‌کند. بتن باید پس از ریختن متراکم (ویبره) و سپس چند روز مرطوب نگه داشته شود (عمل‌آوری) تا ترک نخورد. مقاومت طراحی معمولاً در ۲۸ روزگی سنجیده می‌شود. جزئیات در مبحث نهم مقررات ملی ساختمان آمده است.',
      en: 'Key concrete points: a lower water-to-cement ratio gives stronger, more durable concrete; adding water on site seriously weakens it. After pouring, concrete must be compacted (vibrated) and kept moist for several days (curing) to avoid cracking. Design strength is normally checked at 28 days. Details are in Iran’s national building code, topic 9.',
    },
  },
  {
    id: 'rebar',
    k: { fa: ['میلگرد', 'آرماتور', 'آرماتوربندی', 'میل گرد', 'خاموت'], en: ['rebar', 'reinforcement', 'reinforcing', 'stirrup'] },
    a: {
      fa: 'میلگرد تحمل کشش را به بتن می‌دهد. تعداد، قطر و فاصله‌ی میلگردها و خاموت‌ها را نقشه‌ی سازه مشخص می‌کند و نباید در کارگاه کم یا جابه‌جا شود. پوشش بتنی کافی روی میلگرد هم برای جلوگیری از زنگ‌زدگی ضروری است.',
      en: 'Rebar gives concrete its tensile strength. The number, diameter and spacing of bars and stirrups come from the structural drawings and must not be reduced or moved on site. Adequate concrete cover over the bars is also essential to prevent corrosion.',
    },
  },
  {
    id: 'frame',
    k: { fa: ['اسکلت', 'اسکلت فلزی', 'اسکلت بتنی', 'فلزی یا بتنی', 'بتنی یا فلزی', 'سازه', 'تیرچه', 'ستون'], en: ['frame', 'structure', 'steel frame', 'concrete frame', 'steel or concrete', 'column', 'beam'] },
    a: {
      fa: 'اسکلت فلزی معمولاً سریع‌تر اجرا می‌شود و برای دهانه‌های بزرگ مناسب است؛ اسکلت بتنی مقاومت آتش و جرم حرارتی بهتری دارد و در بسیاری از پروژه‌های مسکونی اقتصادی‌تر است. انتخاب نهایی به بودجه، زمان، تعداد طبقات و شرایط زمین بستگی دارد. جزئیات در مباحث نهم (بتن) و دهم (فولاد) مقررات ملی آمده است.',
      en: 'A steel frame usually goes up faster and suits large spans; a concrete frame offers better fire resistance and thermal mass and is often more economical for housing. The final choice depends on budget, schedule, number of floors and site conditions. Details are in the national building code, topics 9 (concrete) and 10 (steel).',
    },
  },
  {
    id: 'seismic',
    k: { fa: ['زلزله', 'لرزه', 'آیین نامه ۲۸۰۰', 'آیین نامه 2800', '2800', '۲۸۰۰', 'مقاوم سازی', 'مقاوم‌سازی', 'ایمن در برابر زلزله'], en: ['earthquake', 'seismic', '2800', 'retrofit', 'quake'] },
    a: {
      fa: 'ایران کشوری لرزه‌خیز است؛ طراحی و اجرای ساختمان باید مطابق آیین‌نامه‌ی ۲۸۰۰ ایران و مباحث مرتبط مقررات ملی ساختمان باشد. عوامل کلیدی: طرح سازه‌ی منظم، اتصالات درست، مصالح استاندارد و اجرای تحت نظارت. برای ساختمان‌های قدیمی، ارزیابی لرزه‌ای و مقاوم‌سازی توسط مهندس سازه توصیه می‌شود.',
      en: "Iran is seismically active, so buildings must be designed and built to Iran's Standard 2800 and the related national building code topics. Key factors: a regular structural layout, sound connections, standard materials and supervised execution. For older buildings, a seismic assessment and retrofit by a structural engineer is recommended.",
    },
  },
  {
    id: 'permit',
    k: { fa: ['پروانه', 'مجوز', 'جواز', 'شهرداری', 'نظام مهندسی', 'مهندس ناظر', 'پایان کار', 'تراکم'], en: ['permit', 'license', 'municipality', 'approval', 'engineering council', 'completion certificate', 'zoning'] },
    a: {
      fa: 'برای ساخت، پروانه‌ی ساختمانی از شهرداری لازم است. روال کلی: تهیه‌ی نقشه‌های معماری و سازه توسط مهندس دارای صلاحیت، ثبت نزد سازمان نظام مهندسی ساختمان و تعیین مهندس ناظر، سپس صدور پروانه. در پایان نیز گواهی پایان کار دریافت می‌شود. جزئیات و هزینه‌ها بسته به شهر و ملک متفاوت است؛ ما این پیگیری‌ها را هم انجام می‌دهیم.',
      en: 'A building permit from the municipality is required to build. The general route: architectural and structural drawings by a qualified engineer, registration with the building engineering organization and assignment of a supervising engineer, then permit issuance. A completion certificate follows at the end. Details and fees vary by city and property; we handle these follow-ups too.',
    },
  },
  {
    id: 'cost',
    k: { fa: ['قیمت', 'هزینه', 'برآورد', 'چند', 'متری', 'تومان', 'بودجه', 'ارزان', 'گران'], en: ['price', 'cost', 'estimate', 'budget', 'how much', 'per square', 'expensive', 'cheap'] },
    a: {
      fa: 'هزینه‌ی ساخت به متراژ، نوع سازه، کیفیت مصالح، تعداد طبقات، شرایط زمین و سطح نازک‌کاری بستگی دارد و عدد ثابتی که برای همه درست باشد وجود ندارد. برآورد دقیق بعد از دیدن نقشه یا بازدید از زمین ارائه می‌شود. جلسه‌ی مشاوره‌ی اولیه‌ی ما شامل برآورد اولیه‌ی زمان و هزینه است.',
      en: 'Construction cost depends on floor area, structure type, material quality, number of floors, site conditions and finishing level, so no single figure fits everyone. An accurate estimate needs the drawings or a site visit. Our first consultation includes an initial time and cost estimate.',
    },
    links: [{ fa: 'درخواست مشاوره', en: 'Request consultation', href: '/contact' }],
    handoff: true,
  },
  {
    id: 'time',
    k: { fa: ['زمان', 'مدت', 'چقدر طول', 'چند ماه', 'تحویل', 'زمان بندی', 'زمان‌بندی', 'کی تمام'], en: ['how long', 'duration', 'timeline', 'schedule', 'time', 'delivery', 'months'] },
    a: {
      fa: 'مدت اجرا به متراژ، نوع سازه، تعداد طبقات، شرایط زمین، فصل و سطح نازک‌کاری بستگی دارد؛ از چند ماه تا بیش از یک سال. زمان‌بندی دقیق پس از نهایی شدن نقشه‌ها و قرارداد تعیین می‌شود و گزارش پیشرفت هفتگی همراه با تصاویر کارگاه ارائه می‌گردد.',
      en: 'Duration depends on floor area, structure type, number of floors, site conditions, season and finishing level, from a few months to over a year. An exact schedule is set once drawings and the contract are final, with weekly progress reports and site photos.',
    },
  },
  {
    id: 'insulation',
    k: { fa: ['عایق', 'عایق کاری', 'عایق‌کاری', 'عایق حرارتی', 'صرفه جویی انرژی', 'مصرف انرژی', 'پنجره دوجداره', 'دوجداره', 'سرما', 'گرما'], en: ['insulation', 'energy', 'thermal', 'double glazing', 'heat loss', 'energy saving'] },
    a: {
      fa: 'عایق‌کاری حرارتی و رطوبتی هزینه‌ی انرژی را کم و دوام ساختمان را زیاد می‌کند. نکات: عایق مناسب در بام و دیوارهای خارجی، پنجره‌ی دوجداره، حذف پل‌های حرارتی و آب‌بندی درزها. ضوابط در مبحث نوزدهم مقررات ملی (صرفه‌جویی در مصرف انرژی) آمده است. در اقلیم گرم و خشک مثل شیراز، عایق‌کاری بام و سایه‌بان‌ها اهمیت ویژه‌ای دارد.',
      en: 'Thermal and moisture insulation cuts energy costs and extends building life. Tips: proper roof and external wall insulation, double glazing, avoiding thermal bridges and sealing joints. The rules are in topic 19 of the national building code (energy saving). In hot, dry climates like Shiraz, roof insulation and shading matter a lot.',
    },
  },
  {
    id: 'waterproof',
    k: { fa: ['نم', 'رطوبت', 'نشت', 'ایزوگام', 'آب بندی', 'آب‌بندی', 'چکه', 'نم زدگی', 'نم‌زدگی'], en: ['damp', 'moisture', 'leak', 'waterproof', 'waterproofing', 'seepage'] },
    a: {
      fa: 'نم‌زدگی معمولاً از آب‌بندی ضعیف پی، بام، حمام‌ها یا درزهای انقطاع ناشی می‌شود. برای پیشگیری: عایق رطوبتی زیر کف و دیوارهای زیرزمین، ایزوگام یا عایق مناسب بام با شیب‌بندی درست، و آب‌بندی کامل کف حمام و آشپزخانه قبل از کاشی‌کاری. یافتن منشأ دقیق نشت نیاز به بازدید دارد.',
      en: 'Damp usually comes from poor waterproofing of the foundation, roof, bathrooms or joints. To prevent it: damp-proofing under floors and basement walls, proper roof membrane with correct slopes, and complete waterproofing of bathroom and kitchen floors before tiling. Finding the exact source of a leak needs an inspection.',
    },
  },
  {
    id: 'materials',
    k: { fa: ['مصالح', 'آجر', 'بلوک', 'سنگ نما', 'نما', 'کاشی', 'مصالح ساختمانی', 'لایت بلوک', 'سفال'], en: ['materials', 'brick', 'block', 'facade', 'stone', 'tile', 'building materials'] },
    a: {
      fa: 'انتخاب مصالح باید ترکیبی از استحکام، دوام، عایق بودن، وزن و بودجه باشد. مثلاً بلوک سبک وزن ساختمان را کم می‌کند، آجر جرم حرارتی خوبی دارد، و نمای سنگ یا سرامیک دوام و ظاهر مناسبی می‌دهد. مهم‌تر از نوع مصالح، استاندارد بودن و کنترل کیفیت آن در هر مرحله است.',
      en: 'Material choice should balance strength, durability, insulation, weight and budget. For example, lightweight blocks reduce building weight, brick offers good thermal mass, and stone or ceramic facades give durability and appearance. More important than the type is that materials are standard and quality-checked at every stage.',
    },
  },
  {
    id: 'renovation',
    k: { fa: ['بازسازی', 'نوسازی', 'تعمیر', 'تغییر چیدمان', 'دیوار باربر', 'تخریب', 'بازسازی خانه', 'ساختمان قدیمی'], en: ['renovation', 'remodel', 'renovate', 'refurbish', 'load bearing', 'old building', 'repair'] },
    a: {
      fa: 'قبل از هر بازسازی، وضعیت سازه بررسی می‌شود؛ برداشتن یا جابه‌جایی دیوار باربر بدون محاسبه‌ی مهندسی خطرناک است. بازسازی شامل ارزیابی، نقشه‌ی جدید، تخریب کنترل‌شده، تقویت سازه در صورت نیاز، تاسیسات و نازک‌کاری است. برای ساختمان‌های قدیمی، مقاوم‌سازی هم توصیه می‌شود.',
      en: 'Before any renovation the structure is assessed; removing or moving a load-bearing wall without engineering calculations is dangerous. Renovation covers assessment, new drawings, controlled demolition, strengthening where needed, MEP and finishing. For older buildings, seismic retrofit is also recommended.',
    },
    links: [{ fa: 'بازسازی و نوسازی', en: 'Renovation service', href: '/services/renovation' }],
  },
  {
    id: 'supervision',
    k: { fa: ['نظارت', 'ناظر', 'کنترل کیفیت', 'بازرسی', 'نظارت بر ساخت'], en: ['supervision', 'supervisor', 'quality control', 'inspection', 'site inspection'] },
    a: {
      fa: 'نظارت یعنی کنترل مستقل اجرا بر اساس نقشه‌ها و استانداردها: بازرسی میلگردگذاری و قالب‌بندی پیش از بتن‌ریزی، نمونه‌گیری بتن، کنترل جوشکاری و اتصالات و ثبت گزارش مراحل. وجود ناظر باتجربه مهم‌ترین ضمانت کیفیت برای کارفرماست.',
      en: "Supervision is independent control of execution against drawings and standards: inspecting rebar and formwork before pouring, concrete sampling, checking welds and connections, and recording stage reports. An experienced supervisor is the client's best guarantee of quality.",
    },
    links: [{ fa: 'نظارت بر ساخت', en: 'Supervision service', href: '/services/supervision' }],
  },
  {
    id: 'mep',
    k: { fa: ['تاسیسات', 'برق', 'لوله کشی', 'لوله‌کشی', 'گرمایش', 'سرمایش', 'فاضلاب', 'پکیج', 'کولر'], en: ['mep', 'plumbing', 'electrical', 'hvac', 'heating', 'cooling', 'sewage', 'wiring'] },
    a: {
      fa: 'تاسیسات مکانیکی (لوله‌کشی، گرمایش و سرمایش) و برقی باید پیش از پوشاندن دیوارها و سقف‌ها طراحی، اجرا و تست شوند. مقررات ملی ساختمان مباحث ۱۴ (مکانیکی) و ۱۳ (برقی) را برای این کار تعیین کرده است. مسیرهای تاسیسات در نقشه‌ی اجرایی هماهنگ می‌شود تا بعداً نیاز به شکستن سازه نباشد.',
      en: 'Mechanical (plumbing, heating, cooling) and electrical systems must be designed, installed and tested before walls and ceilings are closed. The national building code sets topics 14 (mechanical) and 13 (electrical) for this. Routes are coordinated in the execution drawings so the structure never needs to be cut later.',
    },
  },
  {
    id: 'safety',
    k: { fa: ['ایمنی', 'کارگاه', 'حادثه', 'کلاه ایمنی', 'ایمنی کارگاه'], en: ['safety', 'site safety', 'accident', 'helmet', 'hse'] },
    a: {
      fa: 'ایمنی کارگاه شامل حصارکشی، داربست استاندارد، تجهیزات حفاظت فردی (کلاه، کفش و کمربند ایمنی)، حفاظ گودها و مدیریت جرثقیل و برق موقت است. ضوابط در مبحث دوازدهم مقررات ملی ساختمان (ایمنی و حفاظت کار در حین اجرا) آمده است.',
      en: 'Site safety covers fencing, standard scaffolding, personal protective equipment (helmets, boots, harnesses), excavation guards and management of cranes and temporary power. The rules are in topic 12 of the national building code (safety and health during execution).',
    },
  },
  {
    id: 'contract',
    k: { fa: ['قرارداد', 'پیمان', 'پرداخت', 'صورت وضعیت', 'ضمانت', 'تعهد'], en: ['contract', 'payment', 'warranty', 'guarantee', 'agreement'] },
    a: {
      fa: 'یک قرارداد ساخت خوب باید شامل این موارد باشد: شرح دقیق کار و نقشه‌ها، مشخصات مصالح، زمان‌بندی، جدول پرداخت مرحله‌ای متناسب با پیشرفت، مسئولیت‌ها، جریمه‌ی تأخیر و دوره‌ی ضمانت. پیش از امضا، متن قرارداد را با کارشناس حقوقی یا مهندس مشاور مرور کنید.',
      en: 'A good construction contract covers: a precise scope and drawings, material specifications, schedule, stage payments tied to progress, responsibilities, delay penalties and a warranty period. Before signing, review it with a legal expert or consulting engineer.',
    },
  },
  {
    id: 'interior',
    k: { fa: ['طراحی داخلی', 'دکوراسیون', 'مبلمان', 'نورپردازی', 'معماری داخلی'], en: ['interior', 'decor', 'decoration', 'furniture', 'lighting design'] },
    a: {
      fa: 'طراحی داخلی از شناخت سلیقه و نیاز شروع می‌شود، با مود برد و مدل‌سازی سه‌بعدی ادامه می‌یابد و با انتخاب مصالح، مبلمان و نورپردازی به اجرا می‌رسد. هماهنگی آن با تاسیسات و سازه از ابتدا جلوی اصلاحات پرهزینه را می‌گیرد.',
      en: 'Interior design starts from understanding taste and needs, continues with a mood board and 3D modelling, and reaches execution with materials, furniture and lighting. Coordinating with MEP and structure from the start avoids costly rework.',
    },
    links: [{ fa: 'طراحی داخلی', en: 'Interior design', href: '/services/interior' }],
  },
  {
    id: 'landscape',
    k: { fa: ['محوطه', 'محوطه سازی', 'محوطه‌سازی', 'فضای سبز', 'باغ', 'آبیاری', 'حیاط'], en: ['landscape', 'landscaping', 'garden', 'irrigation', 'yard', 'outdoor'] },
    a: {
      fa: 'محوطه‌سازی شامل طراحی مسیرها، کفسازی، زهکشی، آبیاری، کاشت و نورپردازی است. در اقلیم گرم و خشک شیراز، گیاهان بومی کم‌آب‌خواه و آبیاری کم‌مصرف هم هزینه‌ی نگهداری را کم می‌کند و هم محوطه را پایدارتر می‌سازد.',
      en: 'Landscaping covers paths, paving, drainage, irrigation, planting and lighting. In the hot, dry climate of Shiraz, native low-water plants and efficient irrigation reduce upkeep and make the site more sustainable.',
    },
    links: [{ fa: 'محوطه‌سازی', en: 'Landscaping', href: '/services/landscape' }],
  },
  {
    id: 'projects',
    k: { fa: ['پروژه', 'پروژه ها', 'پروژه‌ها', 'نمونه کار', 'نمونه کارها', 'ویلا', 'آپارتمان', 'لواسان'], en: ['project', 'projects', 'portfolio', 'villa', 'apartment', 'examples'] },
    a: {
      fa: 'نمونه‌کارهای ما شامل ویلا و آپارتمان‌های مسکونی است. در صفحه‌ی پروژه‌ها می‌توانید تصاویر، وضعیت پیشرفت و جزئیات هر پروژه را ببینید.',
      en: 'Our portfolio includes residential villas and apartments. On the projects page you can see photos, progress status and details of each project.',
    },
    links: [{ fa: 'مشاهده پروژه‌ها', en: 'View projects', href: '/projects' }],
  },
  {
    id: 'contact',
    k: { fa: ['تماس', 'شماره', 'تلفن', 'آدرس', 'ایمیل', 'واتساپ', 'تلگرام', 'ارتباط', 'مشاوره', 'وقت ملاقات', 'مشاوره رایگان'], en: ['contact', 'phone', 'number', 'address', 'email', 'whatsapp', 'telegram', 'call', 'consultation', 'appointment'] },
    a: {
      fa: 'برای مشاوره می‌توانید از صفحه‌ی تماس با ما پیام بگذارید یا از طریق واتساپ، تلگرام و شبکه‌های اجتماعی که پایین همین پنجره آمده‌اند با ما در ارتباط باشید.',
      en: 'For a consultation you can leave a message on the contact page, or reach us through WhatsApp, Telegram and the social links at the bottom of this window.',
    },
    links: [{ fa: 'صفحه تماس', en: 'Contact page', href: '/contact' }],
    handoff: true,
  },
  {
    id: 'thanks',
    k: { fa: ['ممنون', 'مرسی', 'سپاس', 'دمت گرم', 'خسته نباشید'], en: ['thanks', 'thank you', 'thx', 'appreciate'] },
    a: { fa: 'خواهش می‌کنم! اگر سؤال دیگری درباره‌ی ساخت‌وساز دارید، بپرسید.', en: "You're welcome! Ask me anything else about construction." },
  },
];

export const SUGGESTIONS = {
  fa: ['مراحل ساخت چیست؟', 'فونداسیون چطور اجرا می‌شود؟', 'برای ساخت چه مجوزهایی لازم است؟', 'هزینه و زمان ساخت چقدر است؟', 'اسکلت فلزی بهتر است یا بتنی؟'],
  en: ['What are the construction stages?', 'How is a foundation built?', 'What permits do I need?', 'How much does it cost and how long?', 'Steel or concrete frame?'],
};

export const COPY = {
  fa: {
    fallback: 'سؤال شما را دقیق متوجه نشدم. می‌توانید درباره‌ی مراحل ساخت، فونداسیون، بتن، اسکلت، مجوزها، بازسازی، هزینه یا زمان‌بندی بپرسید؛ یا برای پاسخ دقیق‌تر با کارشناسان ما در واتساپ صحبت کنید.',
    disclaimer: 'پاسخ‌ها اطلاعات عمومی هستند و جایگزین نظر مهندس ناظر یا طراح نیستند.',
  },
  en: {
    fallback: "I didn't quite get that. You can ask about construction stages, foundations, concrete, structure, permits, renovation, cost or timing, or chat with our team on WhatsApp for a precise answer.",
    disclaimer: 'Answers are general information and do not replace a supervising or design engineer.',
  },
};
