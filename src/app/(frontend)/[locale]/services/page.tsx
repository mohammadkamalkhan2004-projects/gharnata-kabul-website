import { getTranslations, setRequestLocale } from 'next-intl/server'
import { ServiceIcon } from '@/components/ServiceIcon'
import { CallToAction } from '@/components/sections/CallToAction'
import { PageHeader } from '@/components/sections/PageHeader'
import { Container } from '@/components/ui/Container'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { buildMetadata } from '@/lib/seo'
import { getServices } from '@/lib/queries'

export default async function ServicesPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const [t, services] = await Promise.all([getTranslations(), getServices(locale)])
  const groups = [services.filter((s) => s.kind === 'expertise'), services.filter((s) => s.kind !== 'expertise')]

  return (
    <>
      <PageHeader title={t('services.title')} intro={t('services.intro')} />
      <Container className="space-y-20 py-16 md:py-24">
        {groups.map((group, gi) => (
          <ul key={gi} className="grid gap-px border border-line bg-line md:grid-cols-2">
            {group.map((s) => (
              <li key={s.id} className="bg-paper">
                <Link href={`/services/${s.slug}`} className="group flex h-full gap-6 p-8 hover:bg-surface">
                  <ServiceIcon name={s.icon} className="size-10 shrink-0 text-brand" />
                  <div>
                    <h2 className="text-xl font-semibold group-hover:text-brand">{s.title}</h2>
                    <p className="mt-2 text-muted">{s.summary}</p>
                    {s.highlights?.length ? (
                      <ul className="mt-4 space-y-1 text-sm">
                        {s.highlights.map((h) => (
                          <li key={h.id} className="flex gap-2">
                            <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rotate-45 bg-brand" />
                            {h.text}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        ))}
      </Container>
      <CallToAction title={t('home.ctaTitle')} text={t('home.ctaText')} button={t('home.ctaButton')} />
    </>
  )
}

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale })
  return buildMetadata({ locale, path: '/services', title: t('services.title'), description: t('services.intro') })
}
