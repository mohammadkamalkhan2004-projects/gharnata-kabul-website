import { getTranslations, setRequestLocale } from 'next-intl/server'
import { RichText } from '@/components/RichText'
import { Container } from '@/components/ui/Container'
import type { Locale } from '@/i18n/routing'
import { buildMetadata } from '@/lib/seo'
import { getPrivacyPage } from '@/lib/queries'

export default async function PrivacyPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const [t, privacy] = await Promise.all([getTranslations(), getPrivacyPage(locale)])
  return (
    <Container className="max-w-4xl py-16 md:py-24">
      <h1 className="text-headline font-semibold">{t('footer.privacy')}</h1>
      <RichText data={privacy.body} className="mt-10" />
    </Container>
  )
}

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale })
  return buildMetadata({ locale, path: '/privacy', title: t('footer.privacy'), description: t('meta.description') })
}
