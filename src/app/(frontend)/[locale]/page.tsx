import { getTranslations, setRequestLocale } from 'next-intl/server'

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations('home')
  return (
    <main className="mx-auto max-w-(--container-page) px-6 py-24">
      <h1 className="text-display font-semibold">{t('heroTitle')}</h1>
    </main>
  )
}
