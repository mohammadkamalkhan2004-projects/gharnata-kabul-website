import type { MetadataRoute } from 'next'
import { routing } from '@/i18n/routing'
import { getPayloadClient } from '@/lib/payload'
import { localizedUrl, siteUrl } from '@/lib/seo'

export const dynamic = 'force-dynamic'

const STATIC = ['/', '/about', '/services', '/projects', '/team', '/careers', '/news', '/contact', '/privacy']

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl()
  const payload = await getPayloadClient()
  const opts = { limit: 1000, depth: 0, overrideAccess: false, select: { slug: true, updatedAt: true } } as const
  const [projects, services, news, jobs] = await Promise.all([
    payload.find({ collection: 'projects', ...opts }),
    payload.find({ collection: 'services', ...opts }),
    payload.find({ collection: 'news', ...opts }),
    payload.find({ collection: 'jobs', ...opts, where: { open: { equals: true } } }),
  ])

  const paths: { path: string; lastModified?: string }[] = [
    ...STATIC.map((path) => ({ path })),
    ...projects.docs.map((d) => ({ path: `/projects/${d.slug}`, lastModified: d.updatedAt })),
    ...services.docs.map((d) => ({ path: `/services/${d.slug}`, lastModified: d.updatedAt })),
    ...news.docs.map((d) => ({ path: `/news/${d.slug}`, lastModified: d.updatedAt })),
    ...jobs.docs.map((d) => ({ path: `/careers/${d.slug}`, lastModified: d.updatedAt })),
  ]

  return paths.flatMap(({ path, lastModified }) =>
    routing.locales.map((locale) => ({
      url: localizedUrl(base, locale, path),
      lastModified,
      alternates: {
        languages: Object.fromEntries(routing.locales.map((l) => [l, localizedUrl(base, l, path)])),
      },
    })),
  )
}
