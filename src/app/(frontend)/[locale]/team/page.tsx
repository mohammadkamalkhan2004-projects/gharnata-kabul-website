import { getTranslations, setRequestLocale } from 'next-intl/server'
import { PageHeader } from '@/components/sections/PageHeader'
import { Container } from '@/components/ui/Container'
import type { Locale } from '@/i18n/routing'
import { buildMetadata } from '@/lib/seo'
import { formatNumber, initials } from '@/lib/format'
import { getTeam } from '@/lib/queries'
import type { TeamMember } from '@/payload-types'
import { CmsImage } from '@/components/CmsImage'
import { GirihPattern } from '@/components/art/GirihPattern'

const UNITS = ['leadership', 'pmu', 'operations', 'transportation', 'building'] as const

export default async function TeamPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const [t, team] = await Promise.all([getTranslations(), getTeam(locale)])

  return (
    <>
      <PageHeader title={t('team.title')} intro={t('team.intro')} />
      <Container className="space-y-20 py-16 md:py-24">
        {UNITS.map((unit) => {
          const members = team.filter((m) => m.unit === unit)
          if (!members.length) return null
          return (
            <section key={unit} aria-labelledby={`unit-${unit}`}>
              <h2 id={`unit-${unit}`} className="border-b border-ink pb-4 text-2xl font-semibold">
                {t(`team.${unit}`)}
              </h2>
              <ul
                className={
                  unit === 'leadership'
                    ? 'mt-10 grid gap-10 md:grid-cols-2'
                    : 'mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4'
                }
              >
                {members.map((m) => (
                  <Member key={m.id} member={m} large={unit === 'leadership'} locale={locale} t={t} />
                ))}
              </ul>
            </section>
          )
        })}
      </Container>
    </>
  )
}

function Member({
  member,
  large,
  locale,
  t,
}: {
  member: TeamMember
  large: boolean
  locale: Locale
  t: Awaited<ReturnType<typeof getTranslations>>
}) {
  const hasPhoto = member.photo && typeof member.photo === 'object' && member.photo.url
  return (
    <li className={large ? 'grid grid-cols-5 gap-6' : ''}>
      {hasPhoto ? (
        <CmsImage
          media={member.photo}
          placeholderLabel=""
          alt={member.name}
          sizes="25vw"
          className={large ? 'col-span-2 aspect-[4/5]' : 'aspect-[4/5]'}
        />
      ) : (
        <div
          aria-hidden="true"
          className={`relative isolate grid place-items-center overflow-hidden bg-stone text-brand ${large ? 'col-span-2 aspect-[4/5]' : 'aspect-[4/5]'}`}
        >
          <GirihPattern className="absolute inset-0 -z-10" strokeOpacity={0.16} tile={70} />
          <span className="figure-num text-4xl font-semibold">{initials(member.name)}</span>
        </div>
      )}
      <div className={large ? 'col-span-3 self-end' : 'mt-4'}>
        <h3 className={large ? 'text-2xl font-semibold' : 'text-lg font-semibold'}>{member.name}</h3>
        <p className="mt-1 text-brand">{member.role}</p>
        {member.qualification ? <p className="mt-2 text-sm text-muted">{member.qualification}</p> : null}
        {member.experienceYears ? (
          <p className="text-sm text-muted">
            {t('common.yearsExperience', { years: formatNumber(member.experienceYears, locale) })}
          </p>
        ) : null}
        {large && member.bio ? <p className="mt-4 text-muted">{member.bio}</p> : null}
      </div>
    </li>
  )
}

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale })
  return buildMetadata({ locale, path: '/team', title: t('team.title'), description: t('team.intro') })
}
