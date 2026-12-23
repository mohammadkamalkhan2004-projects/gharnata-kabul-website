import type { Metadata } from 'next'
import { routing, type Locale } from '@/i18n/routing'

/** Public address of the site: NEXT_PUBLIC_SITE_URL, else the Vercel production address, else localhost. */
export const siteUrl = (): string => {
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL
  return (process.env.NEXT_PUBLIC_SITE_URL || (vercel ? `https://${vercel}` : 'http://localhost:3000')).replace(/\/$/, '')
}

/** Demo / preview deployments set SITE_NOINDEX=true so search engines stay out. */
export const isNoIndex = (): boolean => process.env.SITE_NOINDEX === 'true'

const ogLocale: Record<Locale, string> = { en: 'en_GB', fa: 'fa_AF', ps: 'ps_AF' }

export function localizedUrl(base: string, locale: Locale, path: string): string {
  const clean = path === '/' ? '' : path.startsWith('/') ? path : `/${path}`
  return `${base}/${locale}${clean}`
}

export function buildMetadata({
  locale,
  path,
  title,
  description,
  image,
  siteUrl: base = siteUrl(),
}: {
  locale: Locale
  path: string
  title: string
  description?: string | null
  image?: string | null
  siteUrl?: string
}): Metadata {
  const languages = Object.fromEntries(routing.locales.map((l) => [l, localizedUrl(base, l, path)]))
  const url = localizedUrl(base, locale, path)
  return {
    title,
    description: description ?? undefined,
    alternates: { canonical: url, languages: { ...languages, 'x-default': localizedUrl(base, 'en', path) } },
    openGraph: {
      type: 'website',
      url,
      title,
      description: description ?? undefined,
      locale: ogLocale[locale],
      siteName: 'Gharnata Afghanistan',
      ...(image ? { images: [{ url: image }] } : {}),
    },
    twitter: { card: image ? 'summary_large_image' : 'summary', title, description: description ?? undefined },
  }
}

export function organizationJsonLd({
  siteUrl: base,
  name,
  email,
  phone,
}: {
  siteUrl: string
  name: string
  email?: string | null
  phone?: string | null
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name,
    url: `${base}/en`,
    logo: `${base}/icon.svg`,
    foundingDate: '2023',
    ...(email ? { email } : {}),
    ...(phone ? { telephone: phone } : {}),
    address: { '@type': 'PostalAddress', addressLocality: 'Kabul', addressCountry: 'AF' },
    parentOrganization: { '@type': 'Organization', name: 'Gharnata Consultant Engineers', foundingDate: '2011' },
    knowsLanguage: ['en', 'fa', 'ps'],
  }
}
