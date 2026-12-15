import { getTranslations } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { getOffices, getSiteSettings } from '@/lib/queries'
import { GirihPattern } from '../art/GirihPattern'
import { Container } from '../ui/Container'
import { navItems } from './navItems'
import { formatNumber } from '@/lib/format'
import { Wordmark } from './Wordmark'

export async function Footer({ locale }: { locale: Locale }) {
  const [t, tn, settings, offices] = await Promise.all([
    getTranslations('footer'),
    getTranslations('nav'),
    getSiteSettings(locale),
    getOffices(locale),
  ])
  const year = formatNumber(new Date().getFullYear(), locale)
  const socials = (['linkedin', 'facebook', 'x', 'youtube'] as const).filter((k) => settings[k])

  return (
    <footer className="relative isolate overflow-hidden bg-brand-dark text-paper">
      <GirihPattern className="absolute inset-0 -z-10 text-paper" strokeOpacity={0.06} tile={120} />
      <Container className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Wordmark logo={null} subline="Afghanistan" inverse />
          <p className="mt-6 max-w-sm text-sm text-paper/75">{t('blurb')}</p>
        </div>
        <div className="lg:col-span-2">
          <h2 className="text-sm font-semibold text-paper/60">{t('explore')}</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:underline">
                  {tn(item.key)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-3">
          <h2 className="text-sm font-semibold text-paper/60">{t('network')}</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {offices.map((o) => (
              <li key={o.id}>
                {o.website ? (
                  <a href={o.website} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    {o.country}
                  </a>
                ) : (
                  <span>{o.country}</span>
                )}
                {o.city ? <span className="text-paper/60"> {o.city}</span> : null}
                {o.isHeadquarters ? <span className="ms-2 text-xs text-paper/60">({t('headquarters')})</span> : null}
                {o.isThisOffice ? <span className="ms-2 text-xs text-paper/60">({t('thisOffice')})</span> : null}
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-3">
          <h2 className="text-sm font-semibold text-paper/60">{t('contact')}</h2>
          <address className="mt-4 space-y-2 text-sm not-italic">
            {settings.address ? <p className="whitespace-pre-line">{settings.address}</p> : null}
            {settings.phone ? (
              <p>
                <a href={`tel:${settings.phone.replace(/\s/g, '')}`} dir="ltr" className="hover:underline">
                  {settings.phone}
                </a>
              </p>
            ) : null}
            {settings.email ? (
              <p>
                <a href={`mailto:${settings.email}`} className="hover:underline">
                  {settings.email}
                </a>
              </p>
            ) : null}
          </address>
          <Link href="/contact" className="mt-4 inline-block text-sm underline underline-offset-4">
            {tn('requestProposal')}
          </Link>
          {socials.length ? (
            <ul className="mt-6 flex flex-wrap gap-4 text-sm">
              {socials.map((k) => (
                <li key={k}>
                  <a href={settings[k] as string} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    {{ linkedin: 'LinkedIn', facebook: 'Facebook', x: 'X', youtube: 'YouTube' }[k]}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </Container>
      <div className="border-t border-paper/15">
        <Container className="flex flex-col gap-3 py-6 text-xs text-paper/60 sm:flex-row sm:justify-between">
          <p>{t('rights', { year })}</p>
          <Link href="/privacy" className="hover:text-paper">
            {t('privacy')}
          </Link>
        </Container>
      </div>
    </footer>
  )
}
