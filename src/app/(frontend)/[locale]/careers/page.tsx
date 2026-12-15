import { getTranslations, setRequestLocale } from 'next-intl/server'
import { PageHeader } from '@/components/sections/PageHeader'
import { Container } from '@/components/ui/Container'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { buildMetadata } from '@/lib/seo'
import { formatDate } from '@/lib/format'
import { getOpenJobs } from '@/lib/queries'
import { ApplicationSection } from '@/components/forms/ApplicationSection'

export default async function CareersPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const [t, jobs] = await Promise.all([getTranslations(), getOpenJobs(locale)])

  return (
    <>
      <PageHeader title={t('careers.title')} intro={t('careers.intro')} />
      <Container className="grid gap-16 py-16 md:py-24 lg:grid-cols-12">
        <section className="lg:col-span-7" aria-labelledby="open-positions">
          <h2 id="open-positions" className="border-b border-ink pb-4 text-2xl font-semibold">
            {t('careers.openPositions')}
          </h2>
          {jobs.length ? (
            <ul className="divide-y divide-line">
              {jobs.map((job) => (
                <li key={job.id}>
                  <Link href={`/careers/${job.slug}`} className="group block py-6">
                    <h3 className="text-xl font-semibold group-hover:text-brand">{job.title}</h3>
                    <p className="mt-1 text-muted">
                      {[job.department, job.location, job.employmentType ? t(`careers.types.${job.employmentType}`) : null]
                        .filter(Boolean)
                        .join(locale === 'en' ? ', ' : '، ')}
                    </p>
                    {job.deadline ? (
                      <p className="mt-1 text-sm text-muted">
                        {t('careers.deadline')}: {formatDate(job.deadline, locale)}
                      </p>
                    ) : null}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="py-8 text-lg text-muted">{t('careers.noOpenings')}</p>
          )}
        </section>
        <section className="lg:col-span-5" aria-labelledby="apply">
          <h2 id="apply" className="text-2xl font-semibold">
            {t('careers.applyOpenTitle')}
          </h2>
          <ApplicationSection locale={locale} />
        </section>
      </Container>
    </>
  )
}

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale })
  return buildMetadata({ locale, path: '/careers', title: t('careers.title'), description: t('careers.intro') })
}
