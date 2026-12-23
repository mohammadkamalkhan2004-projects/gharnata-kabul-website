import { getTranslations, setRequestLocale } from 'next-intl/server'
import { PageHeader } from '@/components/sections/PageHeader'
import { ProjectRegister } from '@/components/sections/ProjectRegister'
import { isStaticPreview } from '@/lib/preview'
import { ProvinceFilter } from '@/components/sections/ProvinceFilter'
import { Container } from '@/components/ui/Container'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { buildMetadata } from '@/lib/seo'
import { cn } from '@/lib/cn'
import { provinceName } from '@/lib/provinces'
import { getProjects, getSectors } from '@/lib/queries'

export default async function ProjectsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: Locale }>
  searchParams: Promise<{ sector?: string; province?: string }>
}) {
  const { locale } = await params
  const { sector, province } = await searchParams
  setRequestLocale(locale)

  const [t, sectors, all, projects] = await Promise.all([
    getTranslations(),
    getSectors(locale),
    getProjects({ locale }),
    getProjects({ locale, sector, province }),
  ])

  const usedSectorIds = new Set(all.flatMap((p) => (p.sectors ?? []).map((s) => (typeof s === 'object' ? s.id : s))))
  const sectorOptions = sectors.filter((s) => usedSectorIds.has(s.id))
  const provinceOptions = [...new Set(all.map((p) => p.province).filter(Boolean) as string[])].map((value) => ({
    value,
    label: provinceName(value, locale),
  }))

  const chip = (active: boolean) =>
    cn(
      'rounded-[2px] border px-3.5 py-1.5 text-sm transition-colors',
      active ? 'border-ink bg-ink text-paper' : 'border-line hover:border-ink',
    )

  return (
    <>
      <PageHeader title={t('projects.title')} intro={t('projects.intro')} />
      <Container className="py-12 md:py-16">
        {/* Filters need the server; the static preview shows every project instead. */}
        {!isStaticPreview && (
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <nav aria-label={t('common.sector')} className="flex flex-wrap gap-2">
            <Link href={{ pathname: '/projects', query: province ? { province } : {} }} className={chip(!sector)}>
              {t('common.allSectors')}
            </Link>
            {sectorOptions.map((s) => (
              <Link
                key={s.id}
                href={{ pathname: '/projects', query: { sector: s.slug, ...(province ? { province } : {}) } }}
                className={chip(sector === s.slug)}
                aria-current={sector === s.slug ? 'true' : undefined}
              >
                {s.name}
              </Link>
            ))}
          </nav>
          <ProvinceFilter
            label={t('common.province')}
            allLabel={t('common.allProvinces')}
            options={provinceOptions}
            value={province}
            sector={sector}
          />
        </div>
        )}
        <p className="mt-10 text-sm text-muted" aria-live="polite">
          {t('projects.count', { count: projects.length })}
        </p>
        <div className="mt-4">
          {projects.length ? (
            <ProjectRegister projects={projects} locale={locale} />
          ) : (
            <div className="border-t border-ink py-16">
              <p className="text-lg">{t('common.noResults')}</p>
              <Link href="/projects" className="mt-4 inline-block text-brand underline underline-offset-4">
                {t('common.clearFilters')}
              </Link>
            </div>
          )}
        </div>
      </Container>
    </>
  )
}

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale })
  return buildMetadata({ locale, path: '/projects', title: t('projects.title'), description: t('projects.intro') })
}
