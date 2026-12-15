import { rt, t3 } from '../i18n'

export const services = [
  // Areas of expertise
  {
    slug: 'architecture-and-urban-planning',
    kind: 'expertise',
    icon: 'masterplan',
    title: t3('Architecture and urban planning', 'معماری و پلان‌گذاری شهری', 'معماري او ښاري پلان جوړونه'),
    summary: t3(
      'From district masterplans to large mixed-use developments, designed around the people who will use them.',
      'از ماسترپلان نواحی شهری تا پروژه‌های بزرگ چندمنظوره، با محوریت مردمی که از آن استفاده می‌کنند.',
      'د ښاري سیمو له ماسټرپلانونو څخه تر لویو څو موخیزو پروژو پورې، د هغو خلکو په پام کې نیولو سره چې کاروي یې.',
    ),
    body: rt(
      [
        'We plan new districts and design buildings of every scale, from a single masjid to a 240,000 m² mixed-use development. Each scheme starts with the site, the climate and the community, and is developed with the client at every stage.',
      ],
      [
        'ما نواحی جدید شهری را پلان‌گذاری و تعمیرات را در هر اندازه دیزاین می‌کنیم؛ از یک مسجد تا یک پروژه چندمنظوره ۲۴۰٬۰۰۰ متر مربعی. هر طرح با ساحه، اقلیم و جامعه آغاز می‌شود و در هر مرحله همراه با کارفرما انکشاف می‌یابد.',
      ],
      [
        'موږ نوې ښاري سیمې پلانوو او په هره کچه ودانۍ ډیزاینوو؛ له یوه جومات څخه تر ۲۴۰٬۰۰۰ مربع متره څو موخیزې پروژې پورې. هر طرح له ساحې، اقلیم او ټولنې پیلېږي او په هر پړاو کې له کارفرما سره یوځای پراختیا مومي.',
      ],
    ),
    highlights: [
      t3('Urban and district masterplans', 'ماسترپلان‌های شهری و ناحیه‌ای', 'ښاري او سیمه‌ییز ماسټرپلانونه'),
      t3('Mixed-use and commercial developments', 'پروژه‌های چندمنظوره و تجارتی', 'څو موخیزې او سوداګریزې پروژې'),
      t3('Residential complexes', 'مجتمع‌های رهایشی', 'استوګنیز کمپلکسونه'),
    ],
  },
  {
    slug: 'educational-and-medical-facilities',
    kind: 'expertise',
    icon: 'hospital',
    title: t3('Educational and medical facilities', 'تسهیلات آموزشی و صحی', 'تعلیمي او روغتیايي اسانتیاوې'),
    summary: t3(
      'Hospitals, universities and schools planned around patients, students and staff.',
      'شفاخانه‌ها، پوهنتون‌ها و مکاتب که با در نظر داشت بیماران، محصلان و کارمندان پلان‌گذاری می‌شوند.',
      'روغتونونه، پوهنتونونه او ښوونځي چې د ناروغانو، محصلینو او کارکوونکو په پام کې نیولو سره پلان کېږي.',
    ),
    body: rt(
      [
        'We prepare proposals, cost estimates and designs for healthcare and education buildings, including the 1,000-bed teaching hospital for Wardak University. Our documents follow international benchmarks so ministries can present them to donors with confidence.',
      ],
      [
        'ما برای تعمیرات صحی و آموزشی پیشنهادنامه، برآورد مصارف و دیزاین تهیه می‌کنیم، از جمله شفاخانه آموزشی ۱۰۰۰ بستری پوهنتون وردک. اسناد ما مطابق به معیارهای بین‌المللی است تا وزارت‌ها بتوانند با اطمینان آن را به تمویل‌کنندگان ارائه کنند.',
      ],
      [
        'موږ د روغتیايي او تعلیمي ودانیو لپاره وړاندیزونه، د لګښت اټکلونه او ډیزاینونه چمتو کوو، په شمول د وردګ پوهنتون د ۱۰۰۰ بستریز تدریسي روغتون. زموږ اسناد د نړیوالو معیارونو سره سم دي څو وزارتونه یې په ډاډ سره تمویلوونکو ته وړاندې کړي.',
      ],
    ),
    highlights: [
      t3('Teaching hospitals and clinics', 'شفاخانه‌های آموزشی و کلینیک‌ها', 'تدریسي روغتونونه او کلینیکونه'),
      t3('Universities and schools', 'پوهنتون‌ها و مکاتب', 'پوهنتونونه او ښوونځي'),
      t3('Donor-ready proposals and cost estimates', 'پیشنهادنامه‌ها و برآوردهای آماده برای تمویل‌کنندگان', 'تمویلوونکو ته چمتو وړاندیزونه او د لګښت اټکلونه'),
    ],
  },
  {
    slug: 'interior-design-and-hospitality',
    kind: 'expertise',
    icon: 'interior',
    title: t3('Interior design and hospitality', 'دیزاین داخلی و هوتلداری', 'داخلي ډیزاین او هوټلداري'),
    summary: t3(
      'Contemporary interiors for homes, hotels and offices, finished to international standards.',
      'دیزاین داخلی عصری برای منازل، هوتل‌ها و دفاتر، مطابق به معیارهای بین‌المللی.',
      'د کورونو، هوټلونو او دفترونو لپاره عصري داخلي ډیزاین، د نړیوالو معیارونو سره سم.',
    ),
    body: rt(
      [
        'Our interior designers work alongside the architects from the first sketch, so that spaces, materials, lighting and furniture are planned together rather than added at the end.',
      ],
      [
        'دیزاینران داخلی ما از نخستین طرح همراه با معماران کار می‌کنند تا فضاها، مواد، روشنی و فرنیچر یکجا پلان‌گذاری شوند، نه اینکه در پایان اضافه گردند.',
      ],
      [
        'زموږ داخلي ډیزاینران له لومړي طرح څخه له معمارانو سره یوځای کار کوي، څو ځایونه، مواد، رڼا او فرنیچر یوځای پلان شي، نه دا چې په پای کې ور زیات شي.',
      ],
    ),
    highlights: [
      t3('Hotels and hospitality', 'هوتل‌ها و هوتلداری', 'هوټلونه او هوټلداري'),
      t3('Corporate offices', 'دفاتر اداری', 'اداري دفترونه'),
      t3('Residential interiors', 'دیزاین داخلی منازل', 'د کورونو داخلي ډیزاین'),
    ],
  },
  {
    slug: 'heritage-and-renovation',
    kind: 'expertise',
    icon: 'heritage',
    title: t3('Heritage and renovation', 'میراث فرهنگی و بازسازی', 'فرهنګي میراث او بیارغونه'),
    summary: t3(
      'Preserving historic buildings and cultural assets while making them fit for modern use.',
      'حفظ تعمیرات تاریخی و دارایی‌های فرهنگی و آماده‌سازی آن‌ها برای استفاده امروزی.',
      'د تاریخي ودانیو او فرهنګي شتمنیو ساتنه او د نن ورځې کارونې لپاره یې چمتو کول.',
    ),
    body: rt(
      [
        'Afghanistan’s historic buildings carry its identity. We survey, document and restore them, and adapt them for new uses with modern structure and services, while respecting traditional materials and craft.',
      ],
      [
        'تعمیرات تاریخی افغانستان هویت آن را با خود دارند. ما آن‌ها را سروی، مستندسازی و ترمیم می‌کنیم و با حفظ مواد و هنرهای سنتی، با ساختار و تأسیسات عصری برای کاربردهای جدید آماده می‌سازیم.',
      ],
      [
        'د افغانستان تاریخي ودانۍ د هغه هویت ساتي. موږ یې سروې، مستند او ترمیموو، او د دودیزو موادو او هنرونو په درناوي، د عصري جوړښت او تاسیساتو سره د نویو کارونو لپاره چمتو کوو.',
      ],
    ),
    highlights: [
      t3('Condition surveys and documentation', 'سروی وضعیت و مستندسازی', 'د حالت سروې او مستندول'),
      t3('Restoration and adaptive reuse', 'ترمیم و استفاده مجدد', 'ترمیم او بیا کارونه'),
      t3('Traditional Afghan architecture', 'معماری سنتی افغانی', 'دودیزه افغاني معماري'),
    ],
  },
  {
    slug: 'exhibition-design-and-brand-communication',
    kind: 'expertise',
    icon: 'exhibition',
    title: t3('Exhibition design and brand communication', 'دیزاین نمایشگاه و ارتباطات برند', 'د نندارتون ډیزاین او برانډ اړیکې'),
    summary: t3(
      'Pavilions, exhibition stands and visitor spaces that express a client’s identity.',
      'غرفه‌ها، نمایشگاه‌ها و فضاهای بازدیدکنندگان که هویت کارفرما را بیان می‌کنند.',
      'غرفې، نندارتونونه او د لیدونکو ځایونه چې د کارفرما هویت څرګندوي.',
    ),
    body: rt(
      [
        'We design exhibition environments and branded spaces for ministries, companies and events, combining architecture, graphics and visitor flow into one clear message.',
      ],
      [
        'ما برای وزارت‌ها، شرکت‌ها و رویدادها محیط‌های نمایشگاهی و فضاهای برندشده دیزاین می‌کنیم و معماری، گرافیک و مسیر بازدیدکنندگان را در یک پیام روشن یکجا می‌سازیم.',
      ],
      [
        'موږ د وزارتونو، شرکتونو او پېښو لپاره د نندارتون چاپېریالونه او برانډ لرونکي ځایونه ډیزاینوو، او معماري، ګرافیک او د لیدونکو لاره په یوه روښانه پیغام کې یوځای کوو.',
      ],
    ),
    highlights: [
      t3('Exhibition stands and pavilions', 'غرفه‌ها و پاویلیون‌های نمایشگاهی', 'د نندارتون غرفې او پاویلیونونه'),
      t3('Visitor centres', 'مراکز بازدیدکنندگان', 'د لیدونکو مرکزونه'),
      t3('Wayfinding and signage', 'رهنمایی و تابلوها', 'لارښوونه او لوحې'),
    ],
  },
  // Engineering disciplines
  {
    slug: 'transportation-engineering',
    kind: 'discipline',
    icon: 'rail',
    title: t3('Roads and railways', 'سرک‌ها و خطوط آهن', 'سړکونه او د اورګاډي پټلۍ'),
    summary: t3(
      'Geometric design, pavement design and management of road and railway projects.',
      'دیزاین هندسی، دیزاین قشر سرک و مدیریت پروژه‌های سرک و خط آهن.',
      'هندسي ډیزاین، د سړک د پوښ ډیزاین او د سړک او اورګاډي پروژو مدیریت.',
    ),
    highlights: [
      t3('Railway alignment and design', 'مسیر و دیزاین خط آهن', 'د اورګاډي مسیر او ډیزاین'),
      t3('Road geometry and pavement', 'هندسه و قشر سرک', 'د سړک هندسه او پوښ'),
      t3('Drainage and hydraulics', 'زهکشی و هایدرولیک', 'زهکشي او هایدرولیک'),
    ],
  },
  {
    slug: 'structural-and-bridge-engineering',
    kind: 'discipline',
    icon: 'bridge',
    title: t3('Structures and bridges', 'ساختار و پل‌ها', 'جوړښتونه او پلونه'),
    summary: t3(
      'Structural design of buildings, bridges and civil works, checked for seismic safety.',
      'دیزاین ساختاری تعمیرات، پل‌ها و کارهای ملکی با در نظر داشت مصئونیت در برابر زلزله.',
      'د ودانیو، پلونو او ملکي کارونو جوړښتي ډیزاین د زلزلې پر وړاندې د خوندیتوب په پام کې نیولو سره.',
    ),
    highlights: [
      t3('Seismic design', 'دیزاین ضد زلزله', 'د زلزلې ضد ډیزاین'),
      t3('Bridges and culverts', 'پل‌ها و پلچک‌ها', 'پلونه او پلچکونه'),
      t3('High-rise structures', 'ساختارهای بلندمنزل', 'لوړ پوړیز جوړښتونه'),
    ],
  },
  {
    slug: 'building-services-mep',
    kind: 'discipline',
    icon: 'mep',
    title: t3('Building services (MEP)', 'تأسیسات میخانیکی، برقی و نلدوانی', 'میخانیکي، برېښنايي او نلدواني تاسیسات'),
    summary: t3(
      'Mechanical, electrical and plumbing design, including renewable energy systems.',
      'دیزاین تأسیسات میخانیکی، برقی و نلدوانی، شامل سیستم‌های انرژی قابل تجدید.',
      'د میخانیکي، برېښنايي او نلدوانۍ تاسیساتو ډیزاین، د بیا رغېدونکې انرژۍ سیستمونو په شمول.',
    ),
    highlights: [
      t3('Heating, cooling and ventilation', 'گرمایش، سرمایش و تهویه', 'تودوخه، یخوالی او هوا جریان'),
      t3('Power, lighting and solar', 'برق، روشنی و انرژی آفتابی', 'برېښنا، رڼا او لمریزه انرژي'),
      t3('Water supply and sanitation', 'آبرسانی و حفظ‌الصحه', 'اوبه رسونه او حفظ الصحه'),
    ],
  },
  {
    slug: 'surveying-and-geospatial',
    kind: 'discipline',
    icon: 'survey',
    title: t3('Surveying and geospatial data', 'سروی و معلومات جغرافیایی', 'سروې او جغرافیايي معلومات'),
    summary: t3(
      'Site surveys using DGPS, drones and LiDAR, by a team with more than 20 years of field experience.',
      'سروی ساحه با استفاده از DGPS، درون و LiDAR توسط تیمی با بیش از ۲۰ سال تجربه ساحوی.',
      'د DGPS، ډرون او LiDAR په کارولو سره د ساحې سروې، د داسې ټیم له خوا چې له ۲۰ کلونو زیاته ساحوي تجربه لري.',
    ),
    highlights: [
      t3('Topographic surveys', 'سروی توپوگرافی', 'توپوګرافیک سروې'),
      t3('Drone and LiDAR mapping', 'نقشه‌برداری با درون و LiDAR', 'د ډرون او LiDAR نقشه اخیستنه'),
      t3('Setting-out on site', 'پیاده کردن نقشه در ساحه', 'په ساحه کې د نقشې پلي کول'),
    ],
  },
  {
    slug: 'geotechnical-engineering',
    kind: 'discipline',
    icon: 'soil',
    title: t3('Geotechnical engineering', 'انجنیری جیوتخنیک', 'جیوتخنیکي انجنیري'),
    summary: t3(
      'Soil and ground investigations that tell the design team what the site can carry.',
      'بررسی خاک و زمین که به تیم دیزاین نشان می‌دهد ساحه چه باری را تحمل می‌کند.',
      'د خاورې او ځمکې څېړنې چې د ډیزاین ټیم ته ښيي ساحه څومره بار زغملی شي.',
    ),
    highlights: [
      t3('Boreholes and soil testing', 'برمه‌کاری و آزمایش خاک', 'برمه کاري او د خاورې ازموینه'),
      t3('Foundation recommendations', 'پیشنهادات تهداب', 'د بنسټ وړاندیزونه'),
      t3('Slope and ground stability', 'ثبات دامنه و زمین', 'د غونډۍ او ځمکې ثبات'),
    ],
  },
  {
    slug: 'cost-estimation-and-quantity-surveying',
    kind: 'discipline',
    icon: 'cost',
    title: t3('Cost estimation and quantity surveying', 'برآورد مصارف و احجام کار', 'د لګښت اټکل او د کار حجم'),
    summary: t3(
      'Bills of quantities, budgets and financial analysis that hold up in front of donors and investors.',
      'احجام کار، بودجه‌ها و تحلیل مالی قابل اعتماد برای تمویل‌کنندگان و سرمایه‌گذاران.',
      'د کار حجمونه، بودیجې او مالي تحلیل چې تمویلوونکي او پانګوال پرې باور کولای شي.',
    ),
    highlights: [
      t3('Bills of quantities', 'جدول احجام کار', 'د کار د حجم جدول'),
      t3('Budget frameworks for donors', 'چارچوب بودجه برای تمویل‌کنندگان', 'د تمویلوونکو لپاره بودیجوي چوکاټ'),
      t3('Feasibility and PPP analysis', 'تحلیل امکان‌سنجی و PPP', 'د امکان سنجۍ او PPP تحلیل'),
    ],
  },
  {
    slug: 'project-management-and-quality-control',
    kind: 'discipline',
    icon: 'management',
    title: t3('Project management and quality control', 'مدیریت پروژه و کنترول کیفیت', 'د پروژې مدیریت او د کیفیت کنټرول'),
    summary: t3(
      'Planning, scheduling, contracts, QA/QC and site supervision through to handover.',
      'پلان‌گذاری، تقسیم اوقات، قراردادها، کنترول کیفیت و نظارت ساحوی تا تحویل‌دهی.',
      'پلان جوړونه، مهال وېش، قراردادونه، د کیفیت کنټرول او ساحوي نظارت تر سپارلو پورې.',
    ),
    highlights: [
      t3('Schedules and progress reporting', 'تقسیم اوقات و گزارش پیشرفت', 'مهال وېش او د پرمختګ راپور'),
      t3('Contract and claims management', 'مدیریت قرارداد و ادعاها', 'د قرارداد او ادعاوو مدیریت'),
      t3('Inspections and audits', 'بازرسی‌ها و تفتیش', 'معاینې او پلټنې'),
    ],
  },
  {
    slug: 'environmental-and-social-safeguards',
    kind: 'discipline',
    icon: 'environment',
    title: t3('Environmental and social safeguards', 'تدابیر محیطی و اجتماعی', 'چاپېریالي او ټولنیز تدابیر'),
    summary: t3(
      'Impact assessments and monitoring that meet the requirements of international lenders.',
      'ارزیابی اثرات و نظارت مطابق به شرایط تمویل‌کنندگان بین‌المللی.',
      'د اغېزو ارزونه او څارنه د نړیوالو تمویلوونکو د شرایطو سره سم.',
    ),
    highlights: [
      t3('Environmental and social impact assessment', 'ارزیابی اثرات محیطی و اجتماعی', 'چاپېریالي او ټولنیزو اغېزو ارزونه'),
      t3('Health and safety on site', 'صحت و مصئونیت در ساحه', 'په ساحه کې روغتیا او خوندیتوب'),
      t3('Mitigation monitoring', 'نظارت بر اقدامات کاهشی', 'د کمولو د اقداماتو څارنه'),
    ],
  },
]
