import { t3 } from '../i18n'

type Unit = 'leadership' | 'pmu' | 'operations' | 'transportation' | 'building'

const BSC_CIVIL = t3('BSc Civil Engineering', 'لیسانس انجنیری ملکی', 'د ملکي انجنیرۍ لیسانس')
const MASTERS = t3('Master’s degree', 'ماستری', 'ماسټري')

function m(
  unit: Unit,
  name: ReturnType<typeof t3>,
  role: ReturnType<typeof t3>,
  qualification: ReturnType<typeof t3> | null,
  experienceYears: number | null,
  bio?: ReturnType<typeof t3>,
) {
  return { unit, name, role, qualification, experienceYears, bio }
}

export const team = [
  m(
    'leadership',
    t3('Wahidullah Halimi', 'انجنیر وحیدالله حلیمی', 'انجنیر وحیدالله حلیمي'),
    t3('Founder and Chief Executive Officer', 'مؤسس و رئیس اجرائیه', 'بنسټ ایښودونکی او اجرائیوي رئیس'),
    t3('Master’s in Design Management', 'ماستری در مدیریت دیزاین', 'د ډیزاین مدیریت ماسټري'),
    30,
    t3(
      'Architect and founder of Gharnata Consultant Engineers. Provides strategic direction and final approval on major projects.',
      'معمار و مؤسس شرکت انجنیران مشاور غرناطه. رهنمایی ستراتیژیک و تأیید نهایی پروژه‌های بزرگ را به عهده دارد.',
      'معمار او د غرناطې مشاور انجنیرانو بنسټ ایښودونکی. د لویو پروژو ستراتیژیک لارښوونه او وروستی تایید پر غاړه لري.',
    ),
  ),
  m(
    'leadership',
    t3('Abdul Ali Halimi', 'انجنیر عبدالعلی حلیمی', 'انجنیر عبدالعلي حلیمي'),
    t3('CEO Assistant', 'معاون رئیس اجرائیه', 'د اجرائیوي رئیس مرستیال'),
    null,
    null,
    t3(
      'Links the CEO with every unit of the office to keep decisions moving.',
      'رابط میان رئیس اجرائیه و تمام واحدهای دفتر برای پیشبرد سریع تصمیم‌ها.',
      'د اجرائیوي رئیس او د دفتر د ټولو واحدونو ترمنځ اړیکه، څو پرېکړې ژر پلي شي.',
    ),
  ),
  m(
    'pmu',
    t3('Ahmad Naweed Ahmadzai', 'احمد نوید احمدزی', 'احمد نوید احمدزی'),
    t3('Head of Project Management Unit', 'رئیس واحد مدیریت پروژه', 'د پروژې مدیریت واحد مشر'),
    t3('MBA, PMP candidate', 'ماستری مدیریت تجارت (MBA)، نامزد PMP', 'د سوداګرۍ مدیریت ماسټري (MBA)، د PMP کاندید'),
    11,
  ),
  m(
    'pmu',
    t3('Rahimullah Asifi', 'انجنیر رحیم‌الله آصفی', 'انجنیر رحیم الله آصفي'),
    t3('QA/QC Manager', 'مدیر کنترول کیفیت', 'د کیفیت کنټرول مدیر'),
    t3('Master’s in Transportation Engineering', 'ماستری انجنیری ترانسپورت', 'د ټرانسپورټ انجنیرۍ ماسټري'),
    7,
  ),
  m(
    'pmu',
    t3('Allah Mohammad Khairkhwa', 'انجنیر الله محمد خیرخواه', 'انجنیر الله محمد خیرخواه'),
    t3('Contract Manager', 'مدیر قراردادها', 'د قراردادونو مدیر'),
    t3('Master’s in Hydraulics', 'ماستری هایدرولیک', 'د هایدرولیک ماسټري'),
    15,
  ),
  m(
    'pmu',
    t3('Aq Muhammad Rasooli', 'انجنیر آق محمد رسولی', 'انجنیر آق محمد رسولي'),
    t3('Surveyor', 'سروی‌کننده', 'سروې کوونکی'),
    t3('DGPS, drone and LiDAR specialist', 'متخصص DGPS، درون و LiDAR', 'د DGPS، ډرون او LiDAR متخصص'),
    20,
  ),
  m(
    'pmu',
    t3('Rahmatullah Muhammadi', 'انجنیر رحمت‌الله محمدی', 'انجنیر رحمت الله محمدي'),
    t3('Geologist and Geotechnical Engineer', 'زمین‌شناس و انجنیر جیوتخنیک', 'ځمکپوه او جیوتخنیک انجنیر'),
    null,
    15,
  ),
  m(
    'pmu',
    t3('Abdullah Hofyani', 'عبدالله هوفیانی', 'عبدالله هوفیاني'),
    t3('Environmental and Social Specialist', 'متخصص امور محیطی و اجتماعی', 'د چاپېریالي او ټولنیزو چارو متخصص'),
    t3(
      'Bachelor’s in Transportation and Construction Engineering',
      'لیسانس انجنیری ترانسپورت و ساختمان',
      'د ټرانسپورټ او ساختمان انجنیرۍ لیسانس',
    ),
    8,
  ),
  m(
    'pmu',
    t3('Hasibullah Stanikzai', 'حسیب‌الله ستانکزی', 'حسیب الله ستانکزی'),
    t3('Market, Economic and Financial Analyst', 'تحلیلگر بازار، اقتصاد و مالی', 'د بازار، اقتصاد او مالي چارو شنونکی'),
    t3('Bachelor’s in Accounting', 'لیسانس حسابداری', 'د محاسبې لیسانس'),
    7,
  ),
  m(
    'operations',
    t3('Muhammad Zubair Baseer', 'محمد زبیر بصیر', 'محمد زبیر بصیر'),
    t3('Admin and HR Manager', 'مدیر اداری و منابع بشری', 'د ادارې او بشري سرچینو مدیر'),
    null,
    null,
  ),
  m(
    'operations',
    t3('Ihsanullah Ahmadzai', 'احسان‌الله احمدزی', 'احسان الله احمدزی'),
    t3('Finance Manager', 'مدیر مالی', 'مالي مدیر'),
    null,
    null,
  ),
  m(
    'operations',
    t3('Hasibullah Milad', 'حسیب‌الله میلاد', 'حسیب الله میلاد'),
    t3('IT Administrator', 'مسئول تکنالوژی معلوماتی', 'د معلوماتي ټکنالوژۍ مسؤل'),
    null,
    null,
  ),
  m(
    'transportation',
    t3('Gul Ahmad Hushang', 'انجنیر گل احمد هوشنگ', 'انجنیر ګل احمد هوشنګ'),
    t3('Geometric Design Engineer', 'انجنیر دیزاین هندسی', 'د هندسي ډیزاین انجنیر'),
    MASTERS,
    10,
  ),
  m(
    'transportation',
    t3('Fraidoun Sarwari', 'انجنیر فریدون سروری', 'انجنیر فریدون سروري'),
    t3('Pavement Design Engineer', 'انجنیر دیزاین قشر سرک', 'د سړک د پوښ ډیزاین انجنیر'),
    BSC_CIVIL,
    13,
  ),
  m(
    'transportation',
    t3('Jawed Stanikzai', 'انجنیر جاوید ستانکزی', 'انجنیر جاوید ستانکزی'),
    t3('Structural Engineer', 'انجنیر ساختار', 'د جوړښت انجنیر'),
    BSC_CIVIL,
    12,
  ),
  m(
    'transportation',
    t3('Ghulam Ghous Sultani', 'انجنیر غلام غوث سلطانی', 'انجنیر غلام غوث سلطاني'),
    t3('Bridge Engineer', 'انجنیر پل', 'د پل انجنیر'),
    BSC_CIVIL,
    11,
  ),
  m(
    'building',
    t3('Aashoqullah Faryad', 'انجنیر عاشق‌الله فریاد', 'انجنیر عاشق الله فریاد'),
    t3('Architect', 'معمار', 'معمار'),
    MASTERS,
    25,
  ),
  m(
    'building',
    t3('Ahmad Wahid Gardezi', 'انجنیر احمد وحید گردیزی', 'انجنیر احمد وحید ګردېزي'),
    t3('Structural Engineer', 'انجنیر ساختار', 'د جوړښت انجنیر'),
    BSC_CIVIL,
    19,
  ),
  m(
    'building',
    t3('Ahmad Muslim Rujhan', 'انجنیر احمد مسلم رجحان', 'انجنیر احمد مسلم رجحان'),
    t3('Mechanical Engineer', 'انجنیر میخانیک', 'میخانیک انجنیر'),
    MASTERS,
    16,
  ),
  m(
    'building',
    t3('Tahir Bawary', 'انجنیر طاهر باوری', 'انجنیر طاهر باوري'),
    t3('Electrical Engineer', 'انجنیر برق', 'د برېښنا انجنیر'),
    t3('BSc Electrical Engineering', 'لیسانس انجنیری برق', 'د برېښنا انجنیرۍ لیسانس'),
    14,
  ),
  m(
    'building',
    t3('Qudratullah Ibrahimi', 'انجنیر قدرت‌الله ابراهیمی', 'انجنیر قدرت الله ابراهیمي'),
    t3('Quantity Surveyor and Cost Estimator', 'متخصص احجام کار و برآورد مصارف', 'د کار حجم او د لګښت اټکل متخصص'),
    BSC_CIVIL,
    6,
  ),
  m(
    'building',
    t3('Abdul Rahim Fazli', 'انجنیر عبدالرحیم فضلی', 'انجنیر عبدالرحیم فضلي'),
    t3('Safety Engineer and HSE Officer', 'انجنیر مصئونیت و مسئول صحت و ایمنی', 'د خوندیتوب انجنیر او د روغتیا او خوندیتوب مسؤل'),
    BSC_CIVIL,
    10,
  ),
  m(
    'building',
    t3('Ahmad Nabi Ahmadzai', 'انجنیر احمد نبی احمدزی', 'انجنیر احمد نبي احمدزی'),
    t3('CAD and BIM Technician', 'تکنیشن CAD و BIM', 'د CAD او BIM تخنیکر'),
    BSC_CIVIL,
    6,
  ),
]
