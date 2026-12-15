import { t3 } from '../i18n'

export const projects = [
  {
    slug: 'wardak-university-teaching-hospital',
    order: 1,
    featured: true,
    province: 'wardak',
    projectStatus: 'proposal',
    sectors: ['healthcare', 'education'],
    title: t3(
      '1,000-Bed Teaching Hospital, Wardak University',
      'شفاخانه آموزشی ۱۰۰۰ بستری پوهنتون وردک',
      'د وردګ پوهنتون ۱۰۰۰ بستریز تدریسي روغتون',
    ),
    summary: t3(
      'Proposal and cost estimate for a 1,000-bed teaching hospital, prepared so the Ministry can approach international donors for funding.',
      'پیشنهادنامه و برآورد مصارف برای یک شفاخانه آموزشی ۱۰۰۰ بستری، تا وزارت بتواند برای تمویل به تمویل‌کنندگان بین‌المللی مراجعه کند.',
      'د یوه ۱۰۰۰ بستریز تدریسي روغتون لپاره وړاندیز او د لګښت اټکل، څو وزارت وکولای شي د تمویل لپاره نړیوالو تمویلوونکو ته مراجعه وکړي.',
    ),
    client: t3('Ministry of Higher Education', 'وزارت تحصیلات عالی', 'د لوړو زده کړو وزارت'),
    location: t3('Wardak Province, Afghanistan', 'ولایت میدان وردک، افغانستان', 'میدان وردګ ولایت، افغانستان'),
    scope: t3(
      'Proposal development and cost estimation for the design and construction of a 1,000-bed teaching hospital, including advanced healthcare facilities, educational spaces, staff accommodation and supporting infrastructure.',
      'تهیه پیشنهادنامه و برآورد مصارف برای دیزاین و ساخت یک شفاخانه آموزشی ۱۰۰۰ بستری، شامل تسهیلات پیشرفته صحی، فضاهای آموزشی، رهایشگاه کارمندان و زیربناهای حمایوی.',
      'د یوه ۱۰۰۰ بستریز تدریسي روغتون د ډیزاین او جوړولو لپاره د وړاندیز چمتو کول او د لګښت اټکل، چې پرمختللې روغتیايي اسانتیاوې، تعلیمي ځایونه، د کارکوونکو استوګنځایونه او ملاتړې زېربناوې پکې شاملې دي.',
    ),
    purpose: t3(
      'To give the Ministry a complete proposal and budget framework to approach international donors and NGOs for project financing.',
      'فراهم کردن یک پیشنهادنامه کامل و چارچوب بودجه برای وزارت، تا برای تمویل پروژه به تمویل‌کنندگان بین‌المللی و موسسات غیردولتی مراجعه کند.',
      'وزارت ته د یوه بشپړ وړاندیز او بودیجوي چوکاټ برابرول، څو د پروژې د تمویل لپاره نړیوالو تمویلوونکو او غیر دولتي موسسو ته مراجعه وکړي.',
    ),
    achievements: [
      t3(
        'Delivered detailed cost projections and documentation aligned with international benchmarks.',
        'برآورد مفصل مصارف و اسناد مطابق به معیارهای بین‌المللی تحویل داده شد.',
        'د نړیوالو معیارونو سره سم د لګښت مفصل اټکلونه او اسناد وسپارل شول.',
      ),
      t3(
        'Strengthened the Ministry’s capacity to secure external funding.',
        'ظرفیت وزارت برای جلب تمویل خارجی تقویت شد.',
        'د بهرني تمویل د جلبولو لپاره د وزارت ظرفیت پیاوړی شو.',
      ),
      t3(
        'Demonstrated large-scale healthcare and educational infrastructure planning.',
        'توانایی در پلان‌گذاری زیربناهای بزرگ صحی و آموزشی به نمایش گذاشته شد.',
        'د لویو روغتیايي او تعلیمي زېربناوو په پلان جوړونه کې وړتیا وښودل شوه.',
      ),
    ],
    keyFacts: [
      { label: t3('Beds', 'بستر', 'بسترې'), value: t3('1,000', '۱۰۰۰', '۱۰۰۰') },
      {
        label: t3('Programme', 'برنامه', 'پروګرام'),
        value: t3('Hospital, teaching, staff housing', 'شفاخانه، آموزش، رهایش کارمندان', 'روغتون، تدریس، د کارکوونکو استوګنه'),
      },
      {
        label: t3('Deliverable', 'محصول کار', 'سپارنه'),
        value: t3('Proposal and cost estimate', 'پیشنهادنامه و برآورد مصارف', 'وړاندیز او د لګښت اټکل'),
      },
    ],
  },
  {
    slug: 'torghondy-shindand-railway',
    order: 2,
    featured: true,
    province: 'herat',
    projectStatus: 'ongoing',
    sectors: ['transport'],
    title: t3(
      'Torghondy–Shindand Railway Design and Management',
      'دیزاین و مدیریت خط آهن تورغندی – شیندند',
      'د تورغونډۍ – شینډنډ د اورګاډي پټلۍ ډیزاین او مدیریت',
    ),
    summary: t3(
      'Ongoing design and management of two railway sections in Herat, strengthening regional connectivity and trade.',
      'دیزاین و مدیریت جاری دو بخش خط آهن در هرات که اتصال منطقوی و تجارت را تقویت می‌کند.',
      'په هرات کې د اورګاډي د دوو برخو روان ډیزاین او مدیریت چې سیمه‌ییز نښلون او سوداګري پیاوړې کوي.',
    ),
    client: t3('Government of Afghanistan', 'حکومت افغانستان', 'د افغانستان حکومت'),
    location: t3('Herat Province, Afghanistan', 'ولایت هرات، افغانستان', 'هرات ولایت، افغانستان'),
    scope: t3(
      'Ongoing design and management of two railway sections, contributing to Afghanistan’s transportation and logistics infrastructure.',
      'دیزاین و مدیریت جاری دو بخش خط آهن، به عنوان بخشی از زیربناهای ترانسپورتی و لوجستیکی افغانستان.',
      'د اورګاډي د دوو برخو روان ډیزاین او مدیریت، د افغانستان د ټرانسپورټي او لوجستیکي زېربناوو د یوې برخې په توګه.',
    ),
    purpose: t3(
      'To support the government’s efforts to improve regional connectivity and trade through modern railway systems.',
      'حمایت از تلاش‌های حکومت برای بهبود اتصال منطقوی و تجارت از طریق سیستم‌های عصری خط آهن.',
      'د عصري اورګاډي سیستمونو له لارې د سیمه‌ییز نښلون او سوداګرۍ د ښه کولو لپاره د حکومت د هڅو ملاتړ.',
    ),
    achievements: [
      t3(
        'Applied international railway engineering standards adapted to Afghan conditions.',
        'معیارهای بین‌المللی انجنیری خط آهن مطابق به شرایط افغانستان تطبیق شد.',
        'د اورګاډي د انجنیرۍ نړیوال معیارونه د افغانستان له شرایطو سره سم پلي شول.',
      ),
      t3(
        'Contributing to a project of strategic national and economic importance.',
        'سهم‌گیری در پروژه‌ای با اهمیت ستراتیژیک ملی و اقتصادی.',
        'په یوه ملي او اقتصادي ستراتیژیک اهمیت لرونکې پروژه کې ونډه.',
      ),
      t3(
        'Ensuring compliance with technical and environmental regulations.',
        'اطمینان از رعایت مقررات تخنیکی و محیط زیستی.',
        'د تخنیکي او چاپېریالي مقرراتو د رعایت ډاډ.',
      ),
    ],
    keyFacts: [
      { label: t3('Sections', 'بخش‌ها', 'برخې'), value: t3('2 railway sections', '۲ بخش خط آهن', 'د اورګاډي ۲ برخې') },
      {
        label: t3('Services', 'خدمات', 'خدمتونه'),
        value: t3('Design and management', 'دیزاین و مدیریت', 'ډیزاین او مدیریت'),
      },
    ],
  },
  {
    slug: 'commercial-and-residential-projects',
    order: 3,
    featured: false,
    province: 'nationwide',
    projectStatus: 'completed',
    sectors: ['residential', 'commercial'],
    title: t3(
      'Commercial and Residential Projects Nationwide',
      'پروژه‌های تجارتی و رهایشی در سراسر کشور',
      'په ټول هېواد کې سوداګریزې او استوګنیزې پروژې',
    ),
    summary: t3(
      'Design and supervision of multi-storey residential, office and retail buildings for private developers and institutions.',
      'دیزاین و نظارت تعمیرات چندمنزله رهایشی، اداری و تجارتی برای سرمایه‌گذاران خصوصی و نهادها.',
      'د خصوصي پانګوالو او ادارو لپاره د څو پوړیزو استوګنیزو، دفتري او سوداګریزو ودانیو ډیزاین او نظارت.',
    ),
    client: t3(
      'Private developers and institutional partners',
      'سرمایه‌گذاران خصوصی و شرکای نهادی',
      'خصوصي پانګوال او اداري شریکان',
    ),
    location: t3('Multiple provinces, Afghanistan', 'ولایات مختلف، افغانستان', 'بېلابېل ولایتونه، افغانستان'),
    scope: t3(
      'Design and supervision of commercial and residential projects, including accommodation complexes and office and retail developments.',
      'دیزاین و نظارت پروژه‌های تجارتی و رهایشی، شامل مجتمع‌های رهایشی و تعمیرات اداری و تجارتی.',
      'د سوداګریزو او استوګنیزو پروژو ډیزاین او نظارت، په شمول د استوګنیزو کمپلکسونو او دفتري او سوداګریزو ودانیو.',
    ),
    purpose: t3(
      'To deliver functional, cost-efficient and high-quality buildings tailored to each client.',
      'تحویل تعمیرات کاربردی، کم‌مصرف و باکیفیت مطابق به نیازهای هر کارفرما.',
      'د هر کارفرما له اړتیاوو سره سم د ګټورو، ارزانه او لوړ کیفیت لرونکو ودانیو سپارل.',
    ),
    achievements: [
      t3(
        'Delivered multi-storey residential and commercial buildings across different provinces.',
        'تعمیرات چندمنزله رهایشی و تجارتی در ولایات مختلف به پایه اکمال رسید.',
        'په بېلابېلو ولایتونو کې څو پوړیزې استوګنیزې او سوداګریزې ودانۍ بشپړې شوې.',
      ),
      t3(
        'Maintained strong quality assurance and cost control through each project.',
        'تضمین کیفیت و کنترول مصارف در تمام مراحل پروژه‌ها حفظ شد.',
        'د پروژو په ټولو پړاوونو کې د کیفیت تضمین او د لګښت کنټرول وساتل شو.',
      ),
      t3(
        'Worked for both private and institutional clients.',
        'برای کارفرمایان خصوصی و نهادی هر دو کار شد.',
        'د خصوصي او اداري دواړو کارفرمایانو لپاره کار وشو.',
      ),
    ],
    keyFacts: [
      {
        label: t3('Building types', 'نوع تعمیرات', 'د ودانیو ډولونه'),
        value: t3('Housing, offices, retail', 'رهایشی، اداری، تجارتی', 'استوګنیز، دفتري، سوداګریز'),
      },
      {
        label: t3('Services', 'خدمات', 'خدمتونه'),
        value: t3('Design and supervision', 'دیزاین و نظارت', 'ډیزاین او نظارت'),
      },
    ],
  },
  {
    slug: 'masjids-in-multiple-provinces',
    order: 4,
    featured: false,
    province: 'multiple',
    projectStatus: 'completed',
    sectors: ['religious'],
    title: t3('Masjids in Multiple Provinces', 'مساجد در ولایات مختلف', 'په بېلابېلو ولایتونو کې جوماتونه'),
    summary: t3(
      'Architecture, engineering and site supervision for masjids that combine traditional Afghan design with modern construction.',
      'معماری، انجنیری و نظارت ساحوی برای مساجدی که دیزاین سنتی افغانی را با ساخت‌وساز عصری یکجا می‌کنند.',
      'د هغو جوماتونو لپاره معماري، انجنیري او ساحوي نظارت چې دودیز افغاني ډیزاین له عصري جوړونې سره یوځای کوي.',
    ),
    client: t3(
      'Community organisations and private donors',
      'نهادهای اجتماعی و خیرین خصوصی',
      'ټولنیزې ادارې او خصوصي خیریه کوونکي',
    ),
    location: t3('Multiple provinces, Afghanistan', 'ولایات مختلف، افغانستان', 'بېلابېل ولایتونه، افغانستان'),
    scope: t3(
      'Architectural and engineering design, and site supervision, for several masjids across Afghanistan.',
      'دیزاین معماری و انجنیری و نظارت ساحوی برای چندین مسجد در سراسر افغانستان.',
      'د افغانستان په کچه د څو جوماتونو لپاره معماري او انجنیري ډیزاین او ساحوي نظارت.',
    ),
    purpose: t3(
      'To provide places of worship that serve their communities and reflect Afghan cultural identity.',
      'ایجاد عبادتگاه‌هایی که به جوامع خود خدمت کنند و هویت فرهنگی افغانی را بازتاب دهند.',
      'د داسې عبادت ځایونو جوړول چې خپلو ټولنو ته خدمت وکړي او افغاني فرهنګي هویت منعکس کړي.',
    ),
    achievements: [
      t3(
        'Integrated traditional Afghan design principles with modern engineering practice.',
        'اصول دیزاین سنتی افغانی با روش‌های عصری انجنیری یکجا شد.',
        'د دودیز افغاني ډیزاین اصول له عصري انجنیري کړنو سره یوځای شول.',
      ),
      t3(
        'Strengthened community engagement through accessible religious facilities.',
        'مشارکت اجتماعی از طریق تسهیلات مذهبی قابل دسترس تقویت شد.',
        'د لاسرسي وړ دیني اسانتیاوو له لارې ټولنیز ګډون پیاوړی شو.',
      ),
      t3(
        'Delivered on time and within budget for multiple clients.',
        'برای چندین کارفرما به موقع و در حدود بودجه تحویل داده شد.',
        'د څو کارفرمایانو لپاره په ټاکلي وخت او بودیجې کې وسپارل شول.',
      ),
    ],
    keyFacts: [
      {
        label: t3('Services', 'خدمات', 'خدمتونه'),
        value: t3('Design and supervision', 'دیزاین و نظارت', 'ډیزاین او نظارت'),
      },
    ],
  },
  {
    slug: 'balkh-mixed-use-development',
    order: 5,
    featured: true,
    province: 'balkh',
    projectStatus: 'proposal',
    sectors: ['mixed-use', 'urban-planning', 'hospitality'],
    title: t3('Balkh Mixed-Use Development', 'پروژه چندمنظوره بلخ', 'د بلخ څو موخیزه پروژه'),
    summary: t3(
      'A 240,000 m² masterplan with a shopping mall, residential and commercial towers, a hotel, a masjid and a multipurpose hall, prepared for tender as a public–private partnership.',
      'یک ماسترپلان ۲۴۰٬۰۰۰ متر مربعی شامل مرکز خرید، برج‌های رهایشی و تجارتی، هوتل، مسجد و تالار چندمنظوره، که برای داوطلبی به شکل مشارکت عامه و خصوصی آماده شده است.',
      'یو ۲۴۰٬۰۰۰ مربع متره ماسټرپلان چې د پېرودنې مرکز، استوګنیز او سوداګریز برجونه، هوټل، جومات او څو موخیز تالار لري، او د عامه او خصوصي مشارکت په توګه د داوطلبۍ لپاره چمتو شوی.',
    ),
    client: t3('Ministry of Mines and Petroleum', 'وزارت معادن و پترولیم', 'د کانونو او پټرولیم وزارت'),
    location: t3('Balkh Province, Afghanistan', 'ولایت بلخ، افغانستان', 'بلخ ولایت، افغانستان'),
    scope: t3(
      'Design proposal and development planning for a mixed-use project on a 40,000 m² plot with a gross floor area of 240,000 m², including a shopping mall, residential towers, commercial towers, a hotel, a masjid and a multipurpose hall.',
      'پیشنهاد دیزاین و پلان‌گذاری انکشافی برای یک پروژه چندمنظوره بر روی زمینی به مساحت ۴۰٬۰۰۰ متر مربع و مساحت مجموعی ۲۴۰٬۰۰۰ متر مربع، شامل مرکز خرید، برج‌های رهایشی، برج‌های تجارتی، هوتل، مسجد و تالار چندمنظوره.',
      'د ۴۰٬۰۰۰ مربع مترو په ځمکه د ۲۴۰٬۰۰۰ مربع مترو ټولیزې ساحې لرونکې څو موخیزې پروژې لپاره د ډیزاین وړاندیز او پراختیايي پلان جوړونه، چې د پېرودنې مرکز، استوګنیز برجونه، سوداګریز برجونه، هوټل، جومات او څو موخیز تالار پکې شامل دي.',
    ),
    purpose: t3(
      'Prepared for tender as a public–private partnership (PPP), attracting private investment under government oversight.',
      'برای داوطلبی به شکل مشارکت عامه و خصوصی (PPP) آماده شده تا سرمایه‌گذاری خصوصی را تحت نظارت حکومت جلب کند.',
      'د عامه او خصوصي مشارکت (PPP) په توګه د داوطلبۍ لپاره چمتو شوې، څو د حکومت تر نظارت لاندې خصوصي پانګونه جلب کړي.',
    ),
    achievements: [
      t3(
        'Produced a complete masterplan integrating residential, commercial, hospitality and community uses.',
        'یک ماسترپلان کامل که کاربردهای رهایشی، تجارتی، هوتلداری و اجتماعی را یکجا می‌کند، تهیه شد.',
        'یو بشپړ ماسټرپلان چې استوګنیز، سوداګریز، هوټلداري او ټولنیز کارونه یوځای کوي، چمتو شو.',
      ),
      t3(
        'Designed PPP-compatible strategies for financial feasibility and investor appeal.',
        'ستراتیژی‌های سازگار با PPP برای امکان‌پذیری مالی و جذابیت برای سرمایه‌گذاران طرح شد.',
        'د مالي امکان او پانګوالو د جلب لپاره له PPP سره سمې ستراتیژۍ طرح شوې.',
      ),
      t3(
        'Positioned as a landmark project to stimulate urban growth in Balkh Province.',
        'به عنوان یک پروژه شاخص برای تحریک رشد شهری در ولایت بلخ مطرح شد.',
        'په بلخ ولایت کې د ښاري ودې د هڅولو لپاره د یوې نښه‌یي پروژې په توګه وړاندې شوه.',
      ),
    ],
    keyFacts: [
      { label: t3('Plot area', 'مساحت زمین', 'د ځمکې مساحت'), value: t3('40,000 m²', '۴۰٬۰۰۰ متر مربع', '۴۰٬۰۰۰ مربع متره') },
      {
        label: t3('Gross floor area', 'مساحت مجموعی', 'ټولیزه ساحه'),
        value: t3('240,000 m²', '۲۴۰٬۰۰۰ متر مربع', '۲۴۰٬۰۰۰ مربع متره'),
      },
      {
        label: t3('Delivery model', 'مدل تطبیق', 'د تطبیق ماډل'),
        value: t3('Public–private partnership', 'مشارکت عامه و خصوصی', 'عامه او خصوصي مشارکت'),
      },
    ],
  },
]
