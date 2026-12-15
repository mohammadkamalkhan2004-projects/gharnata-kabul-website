'use client'

import { useLocale, useTranslations } from 'next-intl'
import { useSearchParams } from 'next/navigation'
import { Link, usePathname } from '@/i18n/navigation'
import { localeNames, routing, type Locale } from '@/i18n/routing'
import { cn } from '@/lib/cn'

export function LanguageSwitcher({ className, inverse = false }: { className?: string; inverse?: boolean }) {
  const pathname = usePathname()
  const search = useSearchParams()
  const current = useLocale() as Locale
  const t = useTranslations('nav')
  const query = Object.fromEntries(search.entries())

  return (
    <nav aria-label={t('language')} className={cn('flex items-center gap-1 text-sm', className)}>
      {routing.locales.map((locale) => {
        const active = locale === current
        return (
          <Link
            key={locale}
            href={{ pathname, query }}
            locale={locale}
            hrefLang={locale}
            lang={locale}
            aria-current={active ? 'true' : undefined}
            data-locale={locale}
            className={cn(
              'rounded-[2px] px-2.5 py-1.5 transition-colors',
              locale !== 'en' && 'font-arabic',
              active
                ? inverse
                  ? 'bg-paper text-brand-dark'
                  : 'bg-ink text-paper'
                : inverse
                  ? 'text-paper/80 hover:text-paper'
                  : 'text-muted hover:text-ink',
            )}
            style={locale !== 'en' ? { fontFamily: 'var(--font-vazirmatn)' } : undefined}
          >
            {localeNames[locale]}
          </Link>
        )
      })}
    </nav>
  )
}
