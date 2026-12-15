import { rt, t3 } from '../i18n'

export const offices = [
  {
    order: 1,
    isHeadquarters: true,
    name: t3('GCE Headquarters, Doha', 'دفتر مرکزی GCE، دوحه', 'د GCE مرکزي دفتر، دوحه'),
    city: t3('Doha', 'دوحه', 'دوحه'),
    country: t3('Qatar', 'قطر', 'قطر'),
  },
  {
    order: 2,
    name: t3('GCE Türkiye', 'GCE ترکیه', 'GCE ترکیه'),
    city: t3('', '', ''),
    country: t3('Türkiye', 'ترکیه', 'ترکیه'),
  },
  {
    order: 3,
    name: t3('GCE Spain', 'GCE اسپانیا', 'GCE هسپانیه'),
    city: t3('', '', ''),
    country: t3('Spain', 'اسپانیا', 'هسپانیه'),
  },
  {
    order: 4,
    name: t3('GCE Germany', 'GCE آلمان', 'GCE آلمان'),
    city: t3('', '', ''),
    country: t3('Germany', 'آلمان', 'آلمان'),
  },
  {
    order: 5,
    name: t3('GCE Canada', 'GCE کانادا', 'GCE کاناډا'),
    city: t3('', '', ''),
    country: t3('Canada', 'کانادا', 'کاناډا'),
  },
  {
    order: 6,
    isThisOffice: true,
    name: t3(
      'Gharnata Construction and Engineering Consulting, Kabul',
      'شرکت ساختمانی و مشورتی انجنیری غرناطه، کابل',
      'د غرناطې ساختماني او انجنیري مشورتي شرکت، کابل',
    ),
    city: t3('Kabul', 'کابل', 'کابل'),
    country: t3('Afghanistan', 'افغانستان', 'افغانستان'),
    address: t3('Kabul, Afghanistan', 'کابل، افغانستان', 'کابل، افغانستان'),
  },
]

export const news = [
  {
    publishedAt: '2023-06-01T08:00:00.000Z',
    title: t3(
      'Gharnata opens its Afghanistan office in Kabul',
      'غرناطه دفتر افغانستان خود را در کابل افتتاح کرد',
      'غرناطې په کابل کې خپل د افغانستان دفتر پرانیست',
    ),
    excerpt: t3(
      'Gharnata Consultant Engineers has established a permanent office in Kabul to bring international design expertise together with local engineering insight.',
      'شرکت انجنیران مشاور غرناطه یک دفتر دایمی در کابل ایجاد کرد تا تخصص بین‌المللی دیزاین را با شناخت محلی انجنیری یکجا سازد.',
      'د غرناطې مشاور انجنیرانو په کابل کې یو دایمي دفتر جوړ کړ، څو نړیواله ډیزاین تجربه له ځایي انجنیري پوهې سره یوځای کړي.',
    ),
    body: rt(
      [
        'Recognising Afghanistan’s strategic importance and the growing demand for high-quality infrastructure, Gharnata Consultant Engineers (GCE) formally established its Afghanistan office in 2023.',
        'The Kabul office brings together a multidisciplinary team of architects, engineers and specialists, supported by GCE’s studios in Doha, Türkiye, Spain, Germany and Canada.',
      ],
      [
        'شرکت انجنیران مشاور غرناطه (GCE) با درک اهمیت ستراتیژیک افغانستان و تقاضای رو به افزایش برای زیربناهای باکیفیت، در سال ۲۰۲۳ دفتر افغانستان خود را به شکل رسمی تأسیس کرد.',
        'دفتر کابل یک تیم چندرشته‌ای از معماران، انجنیران و متخصصان را گرد هم آورده و از حمایت ستودیوهای GCE در دوحه، ترکیه، اسپانیا، آلمان و کانادا برخوردار است.',
      ],
      [
        'د غرناطې مشاور انجنیرانو (GCE) د افغانستان د ستراتیژیک اهمیت او د لوړ کیفیت لرونکو زېربناوو د مخ په زیاتېدونکې غوښتنې په پام کې نیولو سره، په ۲۰۲۳ کال کې خپل د افغانستان دفتر په رسمي ډول جوړ کړ.',
        'د کابل دفتر د معمارانو، انجنیرانو او متخصصینو یو څو مسلکي ټیم راټول کړی او په دوحه، ترکیه، هسپانیه، آلمان او کاناډا کې د GCE له سټوډیوګانو ملاتړ ترلاسه کوي.',
      ],
    ),
  },
  {
    publishedAt: '2026-11-20T08:00:00.000Z',
    title: t3(
      'Balkh mixed-use masterplan prepared for PPP tender',
      'ماسترپلان پروژه چندمنظوره بلخ برای داوطلبی PPP آماده شد',
      'د بلخ د څو موخیزې پروژې ماسټرپلان د PPP داوطلبۍ لپاره چمتو شو',
    ),
    excerpt: t3(
      'Our design proposal for a 240,000 m² development in Balkh Province combines retail, housing, offices, a hotel and a masjid.',
      'پیشنهاد دیزاین ما برای یک پروژه ۲۴۰٬۰۰۰ متر مربعی در ولایت بلخ، تجارت، رهایش، دفاتر، هوتل و مسجد را یکجا می‌کند.',
      'په بلخ ولایت کې د ۲۴۰٬۰۰۰ مربع مترو پروژې لپاره زموږ د ډیزاین وړاندیز سوداګري، استوګنه، دفترونه، هوټل او جومات یوځای کوي.',
    ),
    body: rt(
      [
        'For the Ministry of Mines and Petroleum, the Kabul office prepared the design proposal and development plan for a mixed-use project on a 40,000 m² plot in Balkh Province.',
        'The masterplan is structured to be tendered as a public–private partnership, giving private investors a clear and financially feasible opportunity under government oversight.',
      ],
      [
        'دفتر کابل برای وزارت معادن و پترولیم، پیشنهاد دیزاین و پلان انکشافی یک پروژه چندمنظوره را بر روی زمینی به مساحت ۴۰٬۰۰۰ متر مربع در ولایت بلخ تهیه کرد.',
        'این ماسترپلان طوری ترتیب شده که به شکل مشارکت عامه و خصوصی به داوطلبی سپرده شود و برای سرمایه‌گذاران خصوصی فرصتی روشن و از نظر مالی ممکن را تحت نظارت حکومت فراهم سازد.',
      ],
      [
        'د کابل دفتر د کانونو او پټرولیم وزارت لپاره په بلخ ولایت کې د ۴۰٬۰۰۰ مربع مترو په ځمکه د یوې څو موخیزې پروژې د ډیزاین وړاندیز او پراختیايي پلان چمتو کړ.',
        'دا ماسټرپلان داسې ترتیب شوی چې د عامه او خصوصي مشارکت په توګه داوطلبۍ ته وړاندې شي، او خصوصي پانګوالو ته د حکومت تر نظارت لاندې روښانه او له مالي پلوه ممکن فرصت برابر کړي.',
      ],
    ),
  },
]

export const sampleJob = {
  open: false,
  employmentType: 'fullTime',
  title: t3('Structural Engineer', 'انجنیر ساختار', 'د جوړښت انجنیر'),
  department: t3('Building Department', 'دیپارتمنت ساختمان', 'د ودانیو دیپارټمنټ'),
  location: t3('Kabul', 'کابل', 'کابل'),
  summary: t3(
    'Sample position: edit or delete it in the admin, and tick “Open” to publish it.',
    'بست نمونه: آن را در بخش مدیریت ویرایش یا حذف کنید و برای نشر، گزینه «باز» را انتخاب کنید.',
    'نمونه بست: په اداري برخه کې یې سم یا ړنګ کړئ، او د خپرولو لپاره «پرانیستی» وټاکئ.',
  ),
  requirements: [
    t3('Bachelor’s degree in civil engineering', 'لیسانس انجنیری ملکی', 'د ملکي انجنیرۍ لیسانس'),
    t3('At least 5 years of structural design experience', 'حداقل ۵ سال تجربه در دیزاین ساختاری', 'لږ تر لږه ۵ کاله د جوړښتي ډیزاین تجربه'),
    t3('Good English, Dari and Pashto', 'تسلط به زبان‌های انگلیسی، دری و پشتو', 'په انګلیسي، دري او پښتو ژبو ښه پوهه'),
  ],
}

export const about = {
  story: rt(
    [
      'Gharnata Consultant Engineers (GCE) is an international planning, architecture, engineering and interior design consultancy founded in 2011 by the architect Wahidullah Halimi.',
      'Starting from its main office in Doha, Qatar, GCE has grown into a recognised reference in the market, with offices in Türkiye, Spain, Germany and Canada. Its work spans government and private projects: urban masterplans, mixed-use developments, hospitality interiors, exhibitions, heritage renovation, and educational and medical facilities.',
    ],
    [
      'شرکت انجنیران مشاور غرناطه (GCE) یک شرکت بین‌المللی پلان‌گذاری، معماری، انجنیری و دیزاین داخلی است که در سال ۲۰۱۱ توسط معمار وحیدالله حلیمی تأسیس شد.',
      'GCE از دفتر مرکزی خود در دوحه، قطر آغاز کرد و به یک مرجع شناخته‌شده در بازار تبدیل شد و اکنون در ترکیه، اسپانیا، آلمان و کانادا دفتر دارد. کارهای آن پروژه‌های دولتی و خصوصی را در بر می‌گیرد: ماسترپلان‌های شهری، پروژه‌های چندمنظوره، دیزاین داخلی هوتل‌ها، نمایشگاه‌ها، بازسازی میراث فرهنگی و تسهیلات آموزشی و صحی.',
    ],
    [
      'د غرناطې مشاور انجنیران (GCE) یو نړیوال پلان جوړونې، معمارۍ، انجنیرۍ او داخلي ډیزاین شرکت دی چې په ۲۰۱۱ کال کې د معمار وحیدالله حلیمي له خوا جوړ شو.',
      'GCE په دوحه، قطر کې له خپل مرکزي دفتر څخه پیل وکړ او په بازار کې یوه پېژندل شوې مرجع شوه، او اوس په ترکیه، هسپانیه، آلمان او کاناډا کې دفترونه لري. د دې کارونه دولتي او خصوصي پروژې رانغاړي: ښاري ماسټرپلانونه، څو موخیزې پروژې، د هوټلونو داخلي ډیزاین، نندارتونونه، د فرهنګي میراث بیارغونه، او تعلیمي او روغتیايي اسانتیاوې.',
    ],
  ),
  expansion: rt(
    [
      'Recognising Afghanistan’s strategic importance and its growing need for world-class infrastructure, GCE established its Afghanistan office in 2023. The Kabul office brings global expertise together with local insight, and has already prepared, designed and managed large multidisciplinary projects in healthcare, transport, housing, commerce and community buildings.',
    ],
    [
      'GCE با درک اهمیت ستراتیژیک افغانستان و نیاز رو به افزایش آن به زیربناهای معیاری، در سال ۲۰۲۳ دفتر افغانستان خود را تأسیس کرد. دفتر کابل تخصص جهانی را با شناخت محلی یکجا می‌سازد و تا کنون پروژه‌های بزرگ چندرشته‌ای را در بخش‌های صحت، ترانسپورت، رهایش، تجارت و تعمیرات اجتماعی آماده، دیزاین و مدیریت کرده است.',
    ],
    [
      'GCE د افغانستان د ستراتیژیک اهمیت او معیاري زېربناوو ته د هغه د مخ په زیاتېدونکې اړتیا په پام کې نیولو سره، په ۲۰۲۳ کال کې خپل د افغانستان دفتر جوړ کړ. د کابل دفتر نړیواله تجربه له ځایي پوهې سره یوځای کوي او تر اوسه یې د روغتیا، ټرانسپورټ، استوګنې، سوداګرۍ او ټولنیزو ودانیو په برخو کې لویې څو مسلکي پروژې چمتو، ډیزاین او مدیریت کړې دي.',
    ],
  ),
  approach: rt(
    [
      'We work hand in hand with our clients to define the design strategy and involve them at every stage. A personal, expert approach to each project, whatever its size or complexity, is how we exceed expectations.',
      'Our matrix organisation assigns project managers from the technical departments. They answer both to their engineering discipline, which protects technical standards, and to the Project Management Unit, which protects schedule, budget and client alignment.',
    ],
    [
      'ما شانه‌به‌شانه با کارفرمایان خود کار می‌کنیم تا ستراتیژی دیزاین را تعیین کنیم و آن‌ها را در هر مرحله سهیم سازیم. برخورد شخصی و تخصصی با هر پروژه، بدون در نظر داشت اندازه و پیچیدگی آن، راز فراتر رفتن ما از توقعات است.',
      'ساختار ماتریسی ما مدیران پروژه را از دیپارتمنت‌های تخنیکی تعیین می‌کند. آن‌ها هم به رشته انجنیری خود که معیارهای تخنیکی را تضمین می‌کند و هم به واحد مدیریت پروژه که زمان، بودجه و رضایت کارفرما را تضمین می‌کند، پاسخگو هستند.',
    ],
    [
      'موږ له خپلو کارفرمایانو سره اوږه په اوږه کار کوو څو د ډیزاین ستراتیژي وټاکو او په هر پړاو کې یې شریک کړو. له هرې پروژې سره شخصي او مسلکي چلند، که هر څومره لویه یا پېچلې وي، له تمې ډېر د ترلاسه کولو زموږ لار ده.',
      'زموږ ماتریسي جوړښت د پروژې مدیران له تخنیکي دیپارټمنټونو ټاکي. هغوی هم خپلې انجنیري څانګې ته چې تخنیکي معیارونه ساتي، او هم د پروژې مدیریت واحد ته چې وخت، بودیجه او د کارفرما رضایت ساتي، ځواب ورکوي.',
    ],
  ),
  sustainability: rt(
    [
      'In line with GCE’s commitment to sustainable, human-centred design, we apply high-performance engineering that supports the Sustainable Development Goals and improves community well-being: efficient building envelopes, renewable energy where it pays back, and designs that respect local climate and culture.',
    ],
    [
      'مطابق به تعهد GCE به دیزاین پایدار و انسان‌محور، ما راه‌حل‌های انجنیری با کارایی بلند را به کار می‌بریم که اهداف انکشاف پایدار را حمایت و رفاه جامعه را بهتر می‌سازد: پوشش مؤثر تعمیرات، انرژی قابل تجدید در جایی که مقرون به صرفه باشد، و دیزاین‌هایی که اقلیم و فرهنگ محلی را احترام می‌کنند.',
    ],
    [
      'د پایښت لرونکي او انسان محوره ډیزاین سره د GCE د ژمنتیا په رڼا کې، موږ لوړ اغېزمن انجنیري حلونه کاروو چې د پایښت لرونکې پراختیا موخې ملاتړ کوي او د ټولنې هوساینه ښه کوي: د ودانیو اغېزمن پوښ، بیا رغېدونکې انرژي هلته چې ګټوره وي، او داسې ډیزاینونه چې ځایي اقلیم او کلتور ته درناوی کوي.',
    ],
  ),
}

export const privacy = rt(
  [
    'Gharnata Construction and Engineering Consulting collects the personal details you send through this website (such as your name, organisation, email address, phone number, messages and CV) only to respond to your request or to consider your job application.',
    'We do not sell or share your details with third parties, except with other offices of Gharnata Consultant Engineers when this is needed to answer your request. Job applications are kept for up to 12 months.',
    'To see, correct or delete the information we hold about you, contact the Kabul office using the details on the contact page.',
  ],
  [
    'شرکت ساختمانی و مشورتی انجنیری غرناطه معلومات شخصی‌ای را که از طریق این ویب‌سایت می‌فرستید (مانند نام، اداره، آدرس ایمیل، شماره تماس، پیام‌ها و سوانح) تنها برای پاسخ به درخواست شما یا بررسی درخواستی کاری شما جمع‌آوری می‌کند.',
    'ما معلومات شما را نمی‌فروشیم و با اشخاص ثالث شریک نمی‌سازیم، مگر با دیگر دفاتر شرکت انجنیران مشاور غرناطه در صورتی که برای پاسخ به درخواست شما لازم باشد. درخواستی‌های کاری تا ۱۲ ماه نگهداری می‌شوند.',
    'برای دیدن، اصلاح یا حذف معلوماتی که از شما نزد ما است، با استفاده از معلومات صفحه تماس با دفتر کابل به تماس شوید.',
  ],
  [
    'د غرناطې ساختماني او انجنیري مشورتي شرکت هغه شخصي معلومات چې تاسو یې د دې ویب پاڼې له لارې لېږئ (لکه نوم، اداره، برېښنالیک پته، د اړیکې شمېره، پیغامونه او سوانح) یوازې ستاسو غوښتنې ته د ځواب یا ستاسو د دندې غوښتنلیک د کتلو لپاره راټولوي.',
    'موږ ستاسو معلومات نه پلورو او له دریمو اړخونو سره یې نه شریکوو، پرته له دې چې ستاسو غوښتنې ته د ځواب لپاره د غرناطې مشاور انجنیرانو له نورو دفترونو سره اړین وي. د دندې غوښتنلیکونه تر ۱۲ میاشتو پورې ساتل کېږي.',
    'د هغو معلوماتو د لیدلو، سمولو یا ړنګولو لپاره چې زموږ سره ستاسو په اړه دي، د اړیکې پاڼې د معلوماتو له لارې د کابل دفتر سره اړیکه ونیسئ.',
  ],
)
