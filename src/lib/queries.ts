import 'server-only'
import { cache } from 'react'
import type { Where } from 'payload'
import type { Locale } from '@/i18n/routing'
import { getPayloadClient } from './payload'

const common = (locale: Locale) => ({ locale, fallbackLocale: 'en' as const, overrideAccess: false })

export const getSiteSettings = cache(async (locale: Locale) => {
  const payload = await getPayloadClient()
  return payload.findGlobal({ slug: 'site-settings', depth: 1, ...common(locale) })
})

export const getHomePage = cache(async (locale: Locale) => {
  const payload = await getPayloadClient()
  return payload.findGlobal({ slug: 'home-page', depth: 2, ...common(locale) })
})

export const getAboutPage = cache(async (locale: Locale) => {
  const payload = await getPayloadClient()
  return payload.findGlobal({ slug: 'about-page', depth: 1, ...common(locale) })
})

export const getPrivacyPage = cache(async (locale: Locale) => {
  const payload = await getPayloadClient()
  return payload.findGlobal({ slug: 'privacy-page', ...common(locale) })
})

export const getOffices = cache(async (locale: Locale) => {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({ collection: 'offices', limit: 50, sort: 'order', ...common(locale) })
  return docs
})

export const getSectors = cache(async (locale: Locale) => {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({ collection: 'sectors', limit: 100, sort: 'order', ...common(locale) })
  return docs
})

export async function getProjects({
  locale,
  sector,
  province,
  featured,
  limit = 100,
}: {
  locale: Locale
  sector?: string
  province?: string
  featured?: boolean
  limit?: number
}) {
  const payload = await getPayloadClient()
  const and: Where[] = []
  if (province) and.push({ province: { equals: province } })
  if (featured) and.push({ featured: { equals: true } })
  if (sector) {
    const s = await payload.find({ collection: 'sectors', where: { slug: { equals: sector } }, limit: 1, depth: 0 })
    if (!s.docs[0]) return []
    and.push({ sectors: { contains: s.docs[0].id } })
  }
  const { docs } = await payload.find({
    collection: 'projects',
    where: and.length ? { and } : undefined,
    sort: 'order',
    limit,
    depth: 1,
    ...common(locale),
  })
  return docs
}

export const getProjectBySlug = cache(async (slug: string, locale: Locale) => {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'projects',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 1,
    ...common(locale),
  })
  return docs[0] ?? null
})

export const getServices = cache(async (locale: Locale) => {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({ collection: 'services', limit: 100, sort: 'order', depth: 1, ...common(locale) })
  return docs
})

export const getServiceBySlug = cache(async (slug: string, locale: Locale) => {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'services',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 1,
    ...common(locale),
  })
  return docs[0] ?? null
})

export const getTeam = cache(async (locale: Locale) => {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'team-members',
    where: { showOnSite: { equals: true } },
    limit: 200,
    sort: 'order',
    depth: 1,
    ...common(locale),
  })
  return docs
})

export const getOpenJobs = cache(async (locale: Locale) => {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'jobs',
    where: { open: { equals: true } },
    limit: 100,
    ...common(locale),
  })
  return docs
})

export const getJobBySlug = cache(async (slug: string, locale: Locale) => {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'jobs',
    where: { and: [{ slug: { equals: slug } }, { open: { equals: true } }] },
    limit: 1,
    ...common(locale),
  })
  return docs[0] ?? null
})

export const NEWS_PAGE_SIZE = 9

export async function getNews({ locale, page = 1, limit = NEWS_PAGE_SIZE }: { locale: Locale; page?: number; limit?: number }) {
  const payload = await getPayloadClient()
  return payload.find({ collection: 'news', sort: '-publishedAt', page, limit, depth: 1, ...common(locale) })
}

export const getArticleBySlug = cache(async (slug: string, locale: Locale) => {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'news',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 1,
    ...common(locale),
  })
  return docs[0] ?? null
})
