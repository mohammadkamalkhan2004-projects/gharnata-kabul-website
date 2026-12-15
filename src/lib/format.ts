import { intlLocale, type Locale } from '@/i18n/routing'

export function formatNumber(value: number, locale: Locale): string {
  return new Intl.NumberFormat(intlLocale[locale], { useGrouping: value >= 10000 }).format(value)
}

export function formatDate(iso: string | null | undefined, locale: Locale): string {
  if (!iso) return ''
  return new Intl.DateTimeFormat(intlLocale[locale], { dateStyle: 'long', timeZone: 'Asia/Kabul' }).format(new Date(iso))
}

export function initials(name: string): string {
  const parts = name
    .replace(/^(انجنیر|Engineer|Eng\.)\s+/u, '')
    .split(/\s+/)
    .filter(Boolean)
  return parts
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
}
