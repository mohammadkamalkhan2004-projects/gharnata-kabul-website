import { notFound } from 'next/navigation'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { CmsImage } from '@/components/CmsImage'
import { RichText } from '@/components/RichText'
import { ServiceIcon } from '@/components/ServiceIcon'
import { CallToAction } from '@/components/sections/CallToAction'
import { Container } from '@/components/ui/Container'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { buildMetadata } from '@/lib/seo'
import { getServiceBySlug, getServices } from '@/lib/queries'

export default async function ServicePage({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale, slug } = await params
  setRequestLocale(locale)
  const [t, service, all] = await Promise.all([getTranslations(), getServiceBySlug(slug, locale), getServices(locale)])
  if (!service) notFound()
  const others = all.filter((s) => s.id !== service.id)

  return (
    <>
      <section className="border-b border-line">
        <Container className="py-16 md:py-24">
          <Link href="/services" className="text-sm text-muted hover:text-brand">
            {t('common.backTo', { page: t('nav.services') })}
          </Link>
          <ServiceIcon name={service.icon} className="mt-10 size-14 text-brand" />
          <h1 className="mt-6 max-w-4xl text-display font-semibold">{service.title}</h1>
          {service.summary ? <p className="mt-6 max-w-2xl text-xl text-muted">{service.summary}</p> : null}
        </Container>
      </section>
      <Container className="grid gap-12 py-16 md:py-24 lg:grid-cols-12">
        <div className="lg:col-span-7">
          {service.body ? <RichText data={service.body} /> : null}
          {service.highlights?.length ? (
            <ul className="mt-10 divide-y divide-line border-y border-line">
              {service.highlights.map((h) => (
                <li key={h.id} className="flex items-center gap-4 py-4 text-lg">
                  <span aria-hidden="true" className="size-2 shrink-0 rotate-45 bg-brand" />
                  {h.text}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <div className="lg:col-span-5">
          <CmsImage media={service.image} placeholderLabel={t('common.photoPending')} className="aspect-[4/5] w-full" />
        </div>
      </Container>
      <section className="border-t border-line bg-surface py-16">
        <Container>
          <h2 className="text-2xl font-semibold">{t('services.otherServices')}</h2>
          <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((s) => (
              <li key={s.id}>
                <Link href={`/services/${s.slug}`} className="flex items-center gap-3 hover:text-brand">
                  <ServiceIcon name={s.icon} className="size-5 shrink-0 text-brand" />
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <CallToAction title={t('home.ctaTitle')} text={t('home.ctaText')} button={t('home.ctaButton')} />
    </>
  )
}

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale, slug } = await params
  const doc = await getServiceBySlug(slug, locale)
  if (!doc) return {}
  return buildMetadata({
    locale,
    path: `/services/${slug}`,
    title: doc.title,
    description: doc.summary,
    image: doc.image && typeof doc.image === 'object' ? doc.image.url : null,
  })
}
