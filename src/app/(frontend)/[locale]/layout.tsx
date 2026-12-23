import type { ReactNode } from 'react'
import { notFound } from 'next/navigation'
import { Archivo, Vazirmatn } from 'next/font/google'
import { NextIntlClientProvider, hasLocale } from 'next-intl'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import type { Metadata, Viewport } from 'next'
import { siteUrl, isNoIndex } from '@/lib/seo'
import { basePath, isStaticPreview } from '@/lib/preview'
import { PreviewBanner } from '@/components/layout/PreviewBanner'
import { routing, isRtl, type Locale } from '@/i18n/routing'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import '../globals.css'

const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-archivo',
  display: 'swap',
})

const vazirmatn = Vazirmatn({
  subsets: ['arabic', 'latin'],
  variable: '--font-vazirmatn',
  display: 'swap',
})

export const dynamic = 'force-dynamic'

export const viewport: Viewport = { themeColor: '#7a1f2b' }

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale: hasLocale(routing.locales, locale) ? locale : 'en', namespace: 'meta' })
  return {
    metadataBase: new URL(siteUrl()),
    title: { default: t('siteName'), template: `%s | ${t('shortName')}` },
    description: t('description'),
    applicationName: t('shortName'),
    icons: { icon: `${basePath}/icon.svg` },
    ...(isNoIndex() ? { robots: { index: false, follow: false } } : {}),
  }
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)

  return (
    <html
      lang={locale}
      dir={isRtl(locale as Locale) ? 'rtl' : 'ltr'}
      className={`${archivo.variable} ${vazirmatn.variable}`}
    >
      <body>
        <NextIntlClientProvider>
          {isStaticPreview && <PreviewBanner />}
          <Header locale={locale as Locale} />
          <main id="main">{children}</main>
          <Footer locale={locale as Locale} />
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
