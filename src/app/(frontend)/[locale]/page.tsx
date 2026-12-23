import { getTranslations, setRequestLocale } from 'next-intl/server'
import { HeroDrawing } from '@/components/art/HeroDrawing'
import { CmsImage } from '@/components/CmsImage'
import { ServiceIcon } from '@/components/ServiceIcon'
import { ProjectRegister } from '@/components/sections/ProjectRegister'
import { CallToAction } from '@/components/sections/CallToAction'
import { HeroSlider } from '@/components/sections/HeroSlider'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { buildMetadata, organizationJsonLd, siteUrl } from '@/lib/seo'
import { formatDate, formatNumber } from '@/lib/format'
import { getHomePage, getNews, getOffices, getProjects, getServices, getSiteSettings } from '@/lib/queries'
import type { Media, Project } from '@/payload-types'

export default async function HomePage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  setRequestLocale(locale)

  const [t, home, settings, services, offices, news] = await Promise.all([
    getTranslations(),
    getHomePage(locale),
    getSiteSettings(locale),
    getServices(locale),
    getOffices(locale),
    getNews({ locale, limit: 3 }),
  ])

  const chosen = (home.featuredProjects ?? []).filter((p): p is Project => typeof p === 'object' && p !== null)
  const featured = chosen.length ? chosen : await getProjects({ locale, featured: true, limit: 4 })
  // Slider photos from the admin; the older single hero photo, if any, comes first.
  const heroSlides = [home.heroImage, ...(home.heroImages ?? [])].filter(
    (m): m is Media => typeof m === 'object' && m !== null && Boolean(m.url),
  )
  const expertise = services.filter((s) => s.kind === 'expertise')
  const disciplines = services.filter((s) => s.kind === 'discipline')

  const figures = [
    { value: settings.foundedYear ?? 2011, label: t('home.figureFounded') },
    { value: settings.officeCount ?? offices.length, label: t('home.figureOffices') },
    { value: settings.kabulYear ?? 2023, label: t('home.figureKabul') },
    { value: settings.specialistCount ?? 25, label: t('home.figureSpecialists') },
  ]

  const jsonLd = organizationJsonLd({
    siteUrl: siteUrl(),
    name: t('meta.siteName'),
    email: settings.email,
    phone: settings.phone,
  })

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      {/* Hero: the eight-pointed star set out as a technical drawing */}
      <section className="relative overflow-hidden border-b border-line">
        {/* Phones: headline → picture → description → buttons. Large screens: text left, picture right. */}
        <Container className="grid gap-y-8 py-12 md:py-20 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-0 lg:py-24">
          <div className="lg:col-span-7 lg:row-start-1 lg:self-end">
            <p className="text-sm text-muted" dir={locale === 'en' ? 'ltr' : 'rtl'}>
              {t('home.coordinates')}
            </p>
            <h1 className="mt-6 text-display font-semibold">{home.heroTitle || t('home.heroTitle')}</h1>
          </div>
          <div data-testid="hero-visual" className="lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:self-center">
            {heroSlides.length ? (
              <HeroSlider>
                {heroSlides.map((media, i) => (
                  <CmsImage
                    key={media.id}
                    media={media}
                    placeholderLabel=""
                    priority={i === 0}
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="h-full w-full"
                  />
                ))}
              </HeroSlider>
            ) : (
              <HeroDrawing className="mx-auto w-full max-w-[300px] text-brand sm:max-w-[380px] lg:max-w-[520px]" />
            )}
          </div>
          <div data-testid="hero-text" className="lg:col-span-7 lg:row-start-2 lg:mt-8">
            <p className="max-w-xl text-xl leading-relaxed text-muted">{home.heroText || t('home.heroText')}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <ButtonLink href="/projects">{t('home.heroPrimary')}</ButtonLink>
              <ButtonLink href="/contact" variant="secondary">
                {t('home.heroSecondary')}
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      {/* Figures, set like a drawing's title block */}
      <section aria-labelledby="figures" className="border-b border-line bg-surface">
        <h2 id="figures" className="sr-only">
          {t('home.figuresTitle')}
        </h2>
        <Container>
          <dl className="grid grid-cols-2 lg:grid-cols-4">
            {figures.map((f, i) => (
              <div
                key={f.label}
                className={`border-line py-8 ${i % 2 === 1 ? 'border-s ps-6' : ''} ${i > 0 ? 'lg:border-s lg:ps-8' : ''} ${i > 1 ? 'border-t lg:border-t-0' : ''}`}
              >
                <dt className="text-sm text-muted">{f.label}</dt>
                <dd className="figure-num mt-2 text-5xl font-semibold text-brand">{formatNumber(f.value, locale)}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Services */}
      <section className="py-20 md:py-28">
        <Container>
          <SectionHeading
            title={t('home.servicesTitle')}
            text={t('home.servicesText')}
            action={
              <ButtonLink href="/services" variant="text">
                {t('common.viewAll')}
              </ButtonLink>
            }
          />
          <div className="mt-14 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {expertise.map((s) => (
              <Link key={s.id} href={`/services/${s.slug}`} className="group bg-paper p-8 transition-colors hover:bg-surface">
                <ServiceIcon name={s.icon} className="size-10 text-brand" />
                <h3 className="mt-6 text-xl font-semibold group-hover:text-brand">{s.title}</h3>
                <p className="mt-3 text-muted">{s.summary}</p>
              </Link>
            ))}
            <div className="bg-brand-soft p-8 sm:col-span-2 lg:col-span-1">
              <ul className="space-y-2.5">
                {disciplines.map((s) => (
                  <li key={s.id}>
                    <Link href={`/services/${s.slug}`} className="flex items-center gap-3 hover:text-brand">
                      <ServiceIcon name={s.icon} className="size-5 shrink-0 text-brand" />
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Selected projects */}
      <section className="border-t border-line bg-surface py-20 md:py-28">
        <Container>
          <SectionHeading
            title={t('home.projectsTitle')}
            text={t('home.projectsText')}
            action={
              <ButtonLink href="/projects" variant="text">
                {t('common.viewAll')}
              </ButtonLink>
            }
          />
          <div className="mt-12">
            <ProjectRegister projects={featured} locale={locale} />
          </div>
        </Container>
      </section>

      {/* Global network */}
      <section className="py-20 md:py-28">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-headline font-semibold">{t('home.networkTitle')}</h2>
            <p className="mt-5 text-lg text-muted">{t('home.networkText')}</p>
          </div>
          <ul className="grid content-start gap-px border border-line bg-line sm:grid-cols-2 lg:col-span-7">
            {offices.map((o) => (
              <li key={o.id} className={o.isThisOffice ? 'bg-brand p-6 text-paper' : 'bg-paper p-6'}>
                <p className="text-xl font-semibold">{o.country}</p>
                <p className={o.isThisOffice ? 'mt-1 text-sm text-paper/80' : 'mt-1 text-sm text-muted'}>
                  {[o.city, o.isHeadquarters ? t('footer.headquarters') : null, o.isThisOffice ? t('footer.thisOffice') : null]
                    .filter(Boolean)
                    .join(locale === 'en' ? ', ' : '، ')}
                </p>
                {o.website && !o.isThisOffice ? (
                  <a
                    href={o.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-block text-sm text-brand underline underline-offset-4"
                  >
                    {t('footer.visitSite')}
                  </a>
                ) : null}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* News */}
      {news.docs.length ? (
        <section className="border-t border-line py-20 md:py-28">
          <Container>
            <SectionHeading
              title={t('home.newsTitle')}
              action={
                <ButtonLink href="/news" variant="text">
                  {t('common.viewAll')}
                </ButtonLink>
              }
            />
            <ul className="mt-12 grid gap-10 md:grid-cols-3">
              {news.docs.map((n) => (
                <li key={n.id}>
                  <Link href={`/news/${n.slug}`} className="group block">
                    <time className="text-sm text-muted" dateTime={n.publishedAt}>
                      {formatDate(n.publishedAt, locale)}
                    </time>
                    <h3 className="mt-2 text-xl font-semibold group-hover:text-brand">{n.title}</h3>
                    {n.excerpt ? <p className="mt-2 line-clamp-3 text-muted">{n.excerpt}</p> : null}
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      <CallToAction
        title={t('home.ctaTitle')}
        text={t('home.ctaText')}
        button={t('home.ctaButton')}
      />
    </>
  )
}

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale })
  return {
    ...buildMetadata({ locale, path: '/', title: t('meta.siteName'), description: t('meta.description') }),
    title: { absolute: `${t('meta.siteName')} | ${t('meta.shortName')}` },
  }
}
