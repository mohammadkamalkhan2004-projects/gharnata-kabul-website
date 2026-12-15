import { getTranslations, setRequestLocale } from 'next-intl/server'
import { PageHeader } from '@/components/sections/PageHeader'
import { Container } from '@/components/ui/Container'
import type { Locale } from '@/i18n/routing'
import { buildMetadata } from '@/lib/seo'
import { getSectors, getSiteSettings } from '@/lib/queries'
import { InquiryForm } from '@/components/forms/InquiryForm'
import { ProfileDownload } from '@/components/forms/ProfileDownload'

export default async function ContactPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const [t, settings, sectors] = await Promise.all([getTranslations(), getSiteSettings(locale), getSectors(locale)])
  const lat = settings.latitude ?? 34.5281
  const lng = settings.longitude ?? 69.1723
  const d = 0.012
  const map = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - d}%2C${lat - d}%2C${lng + d}%2C${lat + d}&layer=mapnik&marker=${lat}%2C${lng}`

  return (
    <>
      <PageHeader title={t('contact.title')} intro={t('contact.intro')} />
      <Container className="grid gap-16 py-16 md:py-24 lg:grid-cols-12">
        <section className="lg:col-span-7" aria-labelledby="inquiry">
          <h2 id="inquiry" className="text-2xl font-semibold">
            {t('contact.formTitle')}
          </h2>
          <InquiryForm sectors={sectors.map((s) => s.name)} />
        </section>
        <aside className="space-y-10 lg:col-span-5">
          <div className="border border-ink">
            <h2 className="bg-ink px-5 py-3 text-sm font-semibold text-paper">{t('contact.officeTitle')}</h2>
            <dl className="divide-y divide-line">
              {settings.address ? (
                <div className="px-5 py-4">
                  <dt className="text-sm text-muted">{t('common.address')}</dt>
                  <dd className="mt-1 whitespace-pre-line">{settings.address}</dd>
                </div>
              ) : null}
              {settings.phone ? (
                <div className="px-5 py-4">
                  <dt className="text-sm text-muted">{t('common.phone')}</dt>
                  <dd className="mt-1">
                    <a href={`tel:${settings.phone.replace(/\s/g, '')}`} dir="ltr" className="hover:text-brand">
                      {settings.phone}
                    </a>
                  </dd>
                </div>
              ) : null}
              {settings.email ? (
                <div className="px-5 py-4">
                  <dt className="text-sm text-muted">{t('common.email')}</dt>
                  <dd className="mt-1">
                    <a href={`mailto:${settings.email}`} className="hover:text-brand">
                      {settings.email}
                    </a>
                  </dd>
                </div>
              ) : null}
              <div className="px-5 py-4">
                <dd>{t('contact.hours')}</dd>
              </div>
            </dl>
          </div>
          <ProfileDownload />
          <iframe
            title={t('contact.mapTitle')}
            src={map}
            loading="lazy"
            className="aspect-square w-full border border-line grayscale-[60%]"
          />
        </aside>
      </Container>
    </>
  )
}

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale })
  return buildMetadata({ locale, path: '/contact', title: t('contact.title'), description: t('contact.intro') })
}
