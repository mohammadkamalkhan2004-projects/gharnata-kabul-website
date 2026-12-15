import { getTranslations, setRequestLocale } from 'next-intl/server'
import { CmsImage } from '@/components/CmsImage'
import { RichText } from '@/components/RichText'
import { CallToAction } from '@/components/sections/CallToAction'
import { OrgChart } from '@/components/sections/OrgChart'
import { PageHeader } from '@/components/sections/PageHeader'
import { Container } from '@/components/ui/Container'
import type { Locale } from '@/i18n/routing'
import { buildMetadata } from '@/lib/seo'
import { getAboutPage } from '@/lib/queries'
import { ProfileDownload } from '@/components/forms/ProfileDownload'

export default async function AboutPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const [t, about] = await Promise.all([getTranslations(), getAboutPage(locale)])

  const sections = [
    { title: t('about.storyTitle'), body: about.story },
    { title: t('about.expansionTitle'), body: about.expansion },
    { title: t('about.approachTitle'), body: about.approach },
    { title: t('about.sustainabilityTitle'), body: about.sustainability },
  ].filter((s) => s.body)

  return (
    <>
      <PageHeader title={t('about.title')} intro={t('about.intro')}>
        <div className="mt-10">
          <ProfileDownload />
        </div>
      </PageHeader>
      <Container className="py-16 md:py-24">
        <CmsImage media={about.image} placeholderLabel={t('common.photoPending')} className="aspect-[21/9] w-full" />
        <div className="mt-16 divide-y divide-line border-y border-line">
          {sections.map((s) => (
            <section key={s.title} className="grid gap-6 py-12 lg:grid-cols-12">
              <h2 className="text-2xl font-semibold lg:col-span-4">{s.title}</h2>
              <div className="lg:col-span-8">
                <RichText data={s.body} />
              </div>
            </section>
          ))}
        </div>
      </Container>
      <section className="border-t border-line bg-surface py-20 md:py-28">
        <Container>
          <div className="max-w-2xl">
            <h2 className="text-headline font-semibold">{t('about.structureTitle')}</h2>
            <p className="mt-4 text-lg text-muted">{t('about.structureText')}</p>
          </div>
          <OrgChart className="mt-14" />
        </Container>
      </section>
      <CallToAction title={t('home.ctaTitle')} text={t('home.ctaText')} button={t('home.ctaButton')} />
    </>
  )
}

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale })
  return buildMetadata({ locale, path: '/about', title: t('about.title'), description: t('about.intro') })
}
