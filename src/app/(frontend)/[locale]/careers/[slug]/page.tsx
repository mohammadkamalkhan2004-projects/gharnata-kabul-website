import { notFound } from 'next/navigation'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { RichText } from '@/components/RichText'
import { Container } from '@/components/ui/Container'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { buildMetadata } from '@/lib/seo'
import { formatDate } from '@/lib/format'
import { getJobBySlug } from '@/lib/queries'
import { ApplicationSection } from '@/components/forms/ApplicationSection'

export default async function JobPage({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale, slug } = await params
  setRequestLocale(locale)
  const [t, job] = await Promise.all([getTranslations(), getJobBySlug(slug, locale)])
  if (!job) notFound()

  const facts = [
    { label: t('careers.department'), value: job.department },
    { label: t('common.location'), value: job.location },
    { label: t('careers.type'), value: job.employmentType ? t(`careers.types.${job.employmentType}`) : null },
    { label: t('careers.deadline'), value: job.deadline ? formatDate(job.deadline, locale) : null },
  ].filter((f) => f.value)

  return (
    <>
      <section className="border-b border-line">
        <Container className="py-14 md:py-20">
          <Link href="/careers" className="text-sm text-muted hover:text-brand">
            {t('common.backTo', { page: t('nav.careers') })}
          </Link>
          <h1 className="mt-8 max-w-4xl text-display font-semibold">{job.title}</h1>
          {job.summary ? <p className="mt-6 max-w-2xl text-xl text-muted">{job.summary}</p> : null}
          <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-4">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="text-sm text-muted">{f.label}</dt>
                <dd className="font-medium">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>
      <Container className="grid gap-16 py-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          {job.description ? <RichText data={job.description} /> : null}
          {job.requirements?.length ? (
            <section className="mt-12">
              <h2 className="text-2xl font-semibold">{t('careers.requirements')}</h2>
              <ul className="mt-6 divide-y divide-line border-y border-line">
                {job.requirements.map((r) => (
                  <li key={r.id} className="flex gap-4 py-3.5">
                    <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rotate-45 bg-brand" />
                    {r.text}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
        <section className="lg:col-span-5" aria-labelledby="apply">
          <h2 id="apply" className="text-2xl font-semibold">
            {t('careers.applyTitle')}
          </h2>
          <ApplicationSection locale={locale} job={{ id: job.id, title: job.title }} />
        </section>
      </Container>
    </>
  )
}

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale, slug } = await params
  const doc = await getJobBySlug(slug, locale)
  if (!doc) return {}
  return buildMetadata({
    locale,
    path: `/careers/${slug}`,
    title: doc.title,
    description: doc.summary,
    image: null,
  })
}
