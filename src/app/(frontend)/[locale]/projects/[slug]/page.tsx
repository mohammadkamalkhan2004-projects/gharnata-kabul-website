import { notFound } from 'next/navigation'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { CmsImage } from '@/components/CmsImage'
import { CallToAction } from '@/components/sections/CallToAction'
import { ProjectRegister } from '@/components/sections/ProjectRegister'
import { Container } from '@/components/ui/Container'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { buildMetadata } from '@/lib/seo'
import { provinceName } from '@/lib/provinces'
import { getProjectBySlug, getProjects } from '@/lib/queries'
import type { Media, Sector } from '@/payload-types'

export default async function ProjectPage({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale, slug } = await params
  setRequestLocale(locale)
  const [t, project] = await Promise.all([getTranslations(), getProjectBySlug(slug, locale)])
  if (!project) notFound()

  const sectors = (project.sectors ?? []).filter((s): s is Sector => typeof s === 'object')
  const gallery = (project.gallery ?? []).filter((m): m is Media => typeof m === 'object')
  const sep = locale === 'en' ? ', ' : '، '
  const related = (await getProjects({ locale, sector: sectors[0]?.slug ?? undefined }))
    .filter((p) => p.id !== project.id)
    .slice(0, 3)

  const facts: { label: string; value?: string | null }[] = [
    { label: t('common.client'), value: project.client },
    { label: t('common.location'), value: project.location || provinceName(project.province, locale) },
    { label: t('common.sector'), value: sectors.map((s) => s.name).join(sep) },
    { label: t('common.status'), value: project.projectStatus ? t(`status.${project.projectStatus}`) : null },
    ...(project.keyFacts ?? []).map((f) => ({ label: f.label, value: f.value })),
  ].filter((f) => f.value)

  return (
    <>
      <section className="border-b border-line">
        <Container className="pt-12 pb-14 md:pt-16">
          <Link href="/projects" className="text-sm text-muted hover:text-brand">
            {t('common.backTo', { page: t('nav.projects') })}
          </Link>
          <h1 className="mt-8 max-w-5xl text-display font-semibold">{project.title}</h1>
          {project.summary ? <p className="mt-6 max-w-3xl text-xl text-muted">{project.summary}</p> : null}
        </Container>
      </section>

      <Container className="grid gap-12 py-14 lg:grid-cols-12">
        <CmsImage
          media={project.coverImage}
          placeholderLabel={t('common.photoPending')}
          priority
          sizes="(min-width: 1024px) 66vw, 100vw"
          className="aspect-[3/2] lg:col-span-8"
        />
        {/* Title block, as on a construction drawing */}
        <aside aria-label={t('common.keyFacts')} className="self-start border border-ink lg:col-span-4">
          <h2 className="border-b border-ink bg-ink px-5 py-3 text-sm font-semibold text-paper">{t('common.keyFacts')}</h2>
          <dl className="divide-y divide-line">
            {facts.map((f, i) => (
              <div key={i} className="grid grid-cols-5 gap-4 px-5 py-3.5">
                <dt className="col-span-2 text-sm text-muted">{f.label}</dt>
                <dd className="col-span-3 font-medium">{f.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </Container>

      <Container className="grid gap-12 pb-20 lg:grid-cols-12">
        <div className="space-y-12 lg:col-span-8">
          {project.scope ? (
            <section>
              <h2 className="text-2xl font-semibold">{t('common.scope')}</h2>
              <p className="mt-4 max-w-[68ch] text-lg leading-relaxed">{project.scope}</p>
            </section>
          ) : null}
          {project.purpose ? (
            <section>
              <h2 className="text-2xl font-semibold">{t('common.purpose')}</h2>
              <p className="mt-4 max-w-[68ch] text-lg leading-relaxed">{project.purpose}</p>
            </section>
          ) : null}
          {project.achievements?.length ? (
            <section>
              <h2 className="text-2xl font-semibold">{t('common.keyAchievements')}</h2>
              <ul className="mt-6 divide-y divide-line border-y border-line">
                {project.achievements.map((a) => (
                  <li key={a.id} className="flex gap-4 py-4 text-lg">
                    <span aria-hidden="true" className="mt-3 size-2 shrink-0 rotate-45 bg-brand" />
                    {a.text}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      </Container>

      {gallery.length ? (
        <section className="border-t border-line py-16">
          <Container>
            <h2 className="text-2xl font-semibold">{t('common.gallery')}</h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {gallery.map((m) => (
                <li key={m.id}>
                  <CmsImage media={m} placeholderLabel={t('common.photoPending')} sizes="33vw" className="aspect-[4/3]" />
                  {m.caption ? <p className="mt-2 text-sm text-muted">{m.caption}</p> : null}
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      {related.length ? (
        <section className="border-t border-line bg-surface py-16">
          <Container>
            <h2 className="text-2xl font-semibold">{t('common.relatedProjects')}</h2>
            <div className="mt-8">
              <ProjectRegister projects={related} locale={locale} />
            </div>
          </Container>
        </section>
      ) : null}

      <CallToAction title={t('home.ctaTitle')} text={t('home.ctaText')} button={t('home.ctaButton')} />
    </>
  )
}

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale, slug } = await params
  const doc = await getProjectBySlug(slug, locale)
  if (!doc) return {}
  return buildMetadata({
    locale,
    path: `/projects/${slug}`,
    title: doc.title,
    description: doc.summary,
    image: doc.coverImage && typeof doc.coverImage === 'object' ? doc.coverImage.url : null,
  })
}
