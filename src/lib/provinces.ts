/** Afghan provinces (plus two non-geographic options) with names in en / fa (Dari) / ps (Pashto). */
export const provinces = {
  nationwide: { en: 'Nationwide', fa: 'سراسری', ps: 'په ټول هېواد کې' },
  multiple: { en: 'Multiple provinces', fa: 'چندین ولایت', ps: 'څو ولایتونه' },
  badakhshan: { en: 'Badakhshan', fa: 'بدخشان', ps: 'بدخشان' },
  badghis: { en: 'Badghis', fa: 'بادغیس', ps: 'بادغیس' },
  baghlan: { en: 'Baghlan', fa: 'بغلان', ps: 'بغلان' },
  balkh: { en: 'Balkh', fa: 'بلخ', ps: 'بلخ' },
  bamyan: { en: 'Bamyan', fa: 'بامیان', ps: 'بامیان' },
  daykundi: { en: 'Daykundi', fa: 'دایکندی', ps: 'دایکنډي' },
  farah: { en: 'Farah', fa: 'فراه', ps: 'فراه' },
  faryab: { en: 'Faryab', fa: 'فاریاب', ps: 'فاریاب' },
  ghazni: { en: 'Ghazni', fa: 'غزنی', ps: 'غزني' },
  ghor: { en: 'Ghor', fa: 'غور', ps: 'غور' },
  helmand: { en: 'Helmand', fa: 'هلمند', ps: 'هلمند' },
  herat: { en: 'Herat', fa: 'هرات', ps: 'هرات' },
  jowzjan: { en: 'Jowzjan', fa: 'جوزجان', ps: 'جوزجان' },
  kabul: { en: 'Kabul', fa: 'کابل', ps: 'کابل' },
  kandahar: { en: 'Kandahar', fa: 'کندهار', ps: 'کندهار' },
  kapisa: { en: 'Kapisa', fa: 'کاپیسا', ps: 'کاپیسا' },
  khost: { en: 'Khost', fa: 'خوست', ps: 'خوست' },
  kunar: { en: 'Kunar', fa: 'کنر', ps: 'کونړ' },
  kunduz: { en: 'Kunduz', fa: 'کندز', ps: 'کندز' },
  laghman: { en: 'Laghman', fa: 'لغمان', ps: 'لغمان' },
  logar: { en: 'Logar', fa: 'لوگر', ps: 'لوګر' },
  nangarhar: { en: 'Nangarhar', fa: 'ننگرهار', ps: 'ننګرهار' },
  nimroz: { en: 'Nimroz', fa: 'نیمروز', ps: 'نیمروز' },
  nuristan: { en: 'Nuristan', fa: 'نورستان', ps: 'نورستان' },
  paktia: { en: 'Paktia', fa: 'پکتیا', ps: 'پکتیا' },
  paktika: { en: 'Paktika', fa: 'پکتیکا', ps: 'پکتیکا' },
  panjshir: { en: 'Panjshir', fa: 'پنجشیر', ps: 'پنجشیر' },
  parwan: { en: 'Parwan', fa: 'پروان', ps: 'پروان' },
  samangan: { en: 'Samangan', fa: 'سمنگان', ps: 'سمنګان' },
  sarepul: { en: 'Sar-e Pul', fa: 'سرپل', ps: 'سرپل' },
  takhar: { en: 'Takhar', fa: 'تخار', ps: 'تخار' },
  uruzgan: { en: 'Uruzgan', fa: 'ارزگان', ps: 'ارزګان' },
  wardak: { en: 'Wardak', fa: 'میدان وردک', ps: 'میدان وردګ' },
  zabul: { en: 'Zabul', fa: 'زابل', ps: 'زابل' },
} as const

export type ProvinceKey = keyof typeof provinces

export const provinceOptions = Object.entries(provinces).map(([value, label]) => ({
  value,
  label: { en: label.en, fa: label.fa },
}))

export function provinceName(key: string | null | undefined, locale: 'en' | 'fa' | 'ps'): string {
  if (!key || !(key in provinces)) return ''
  return provinces[key as ProvinceKey][locale]
}
