import { Suspense } from 'react'
import { getTranslations } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { getSiteSettings } from '@/lib/queries'
import { Container } from '../ui/Container'
import { ButtonLink } from '../ui/ButtonLink'
import { LanguageSwitcher } from './LanguageSwitcher'
import { MobileNav } from './MobileNav'
import { NavLinks } from './NavLinks'
import { Wordmark } from './Wordmark'

export async function Header({ locale }: { locale: Locale }) {
  const [t, tm, settings] = await Promise.all([getTranslations('nav'), getTranslations('meta'), getSiteSettings(locale)])
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur supports-[backdrop-filter]:bg-paper/85">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        {tm('skipToContent')}
      </a>
      <Container className="flex h-[72px] items-center justify-between gap-6">
        <Link href="/" aria-label={tm('siteName')} className="shrink-0">
          <Wordmark logo={settings.logo} subline="Afghanistan" />
        </Link>
        <nav aria-label={t('mainNavigation')} className="hidden lg:block">
          <NavLinks className="flex items-center gap-7 text-[0.95rem]" />
        </nav>
        <div className="hidden items-center gap-4 lg:flex">
          <Suspense>
            <LanguageSwitcher />
          </Suspense>
          <ButtonLink href="/contact" className="px-4 py-2.5 text-sm">
            {t('requestProposal')}
          </ButtonLink>
        </div>
        <Suspense>
          <MobileNav />
        </Suspense>
      </Container>
    </header>
  )
}
