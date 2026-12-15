import { defineRouting } from 'next-intl/routing'

export const locales = ['en', 'fa', 'ps'] as const
export type Locale = (typeof locales)[number]

export const routing = defineRouting({
  locales: [...locales],
  defaultLocale: 'en',
  localePrefix: 'always',
})

const RTL_LOCALES: ReadonlySet<Locale> = new Set(['fa', 'ps'])

export function isRtl(locale: Locale): boolean {
  return RTL_LOCALES.has(locale)
}

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value)
}

/** BCP-47 tag used for Intl formatting (dates, numbers). */
export const intlLocale: Record<Locale, string> = { en: 'en-GB', fa: 'fa-AF', ps: 'ps-AF' }

export const localeNames: Record<Locale, string> = { en: 'English', fa: 'دری', ps: 'پښتو' }
