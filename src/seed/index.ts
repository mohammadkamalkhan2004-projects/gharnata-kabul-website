import type { CollectionSlug, Payload } from 'payload'
import { pick, type SeedLocale } from './i18n'
import { projects } from './data/projects'
import { sectors } from './data/sectors'
import { services } from './data/services'
import { team } from './data/team'
import { about, news, offices, privacy, sampleJob } from './data/site'

const TRANSLATED: SeedLocale[] = ['fa', 'ps']

/** Content collections that the seed owns. Users and submissions are never touched. */
const OWNED: CollectionSlug[] = ['projects', 'services', 'sectors', 'team-members', 'news', 'jobs', 'offices']

type Doc = { id: number | string } & Record<string, unknown>

/** Copy the row ids of array fields from the English document, so translations land on the same rows. */
function withRowIds(data: Record<string, unknown>, enDoc: Doc): Record<string, unknown> {
  const out: Record<string, unknown> = { ...data }
  for (const [key, value] of Object.entries(data)) {
    const enRows = enDoc[key]
    if (Array.isArray(value) && Array.isArray(enRows) && value.every((v) => v && typeof v === 'object')) {
      out[key] = value.map((row, i) => ({ ...(row as object), id: (enRows[i] as { id?: string })?.id }))
    }
  }
  return out
}

const TEXT_ROW_FIELDS = ['achievements', 'highlights', 'requirements']

/** Seed data lists translated strings directly; the collections store them as `{ text }` rows. */
function toRows(item: object): object {
  const out: Record<string, unknown> = { ...item }
  for (const key of TEXT_ROW_FIELDS) {
    const v = out[key]
    if (Array.isArray(v)) out[key] = v.map((text) => ({ text }))
  }
  return out
}

async function createLocalized(
  payload: Payload,
  collection: CollectionSlug,
  item: object,
  extra: Record<string, unknown> = {},
): Promise<Doc> {
  item = toRows(item)
  const en = { ...(pick(item, 'en') as Record<string, unknown>), ...extra }
  const doc = (await payload.create({
    collection,
    locale: 'en',
    data: en as never,
    overrideAccess: true,
    context: { disableRevalidate: true },
  })) as unknown as Doc
  for (const locale of TRANSLATED) {
    const data = withRowIds({ ...(pick(item, locale) as Record<string, unknown>), ...extra }, doc)
    await payload.update({ collection, id: doc.id, locale, data: data as never, overrideAccess: true })
  }
  return doc
}

async function updateGlobalLocalized(payload: Payload, slug: 'about-page' | 'privacy-page', item: object) {
  for (const locale of ['en', 'fa', 'ps'] as const) {
    await payload.updateGlobal({ slug, locale, data: pick(item, locale) as never, overrideAccess: true })
  }
}

export async function seed(payload: Payload): Promise<void> {
  payload.logger.info('Seeding content…')

  for (const collection of OWNED) {
    await payload.delete({ collection, where: { id: { exists: true } }, overrideAccess: true })
  }

  const sectorIds = new Map<string, Doc['id']>()
  for (const [i, s] of sectors.entries()) {
    const doc = await createLocalized(payload, 'sectors', { name: s.name }, { slug: s.slug, order: i + 1 })
    sectorIds.set(s.slug, doc.id)
  }

  for (const [i, s] of services.entries()) {
    await createLocalized(payload, 'services', s, { order: i + 1 })
  }

  const projectIds = new Map<string, Doc['id']>()
  for (const p of projects) {
    const { sectors: sectorSlugs, ...rest } = p
    const doc = await createLocalized(payload, 'projects', rest, {
      sectors: sectorSlugs.map((slug) => sectorIds.get(slug)).filter(Boolean),
      _status: 'published',
    })
    projectIds.set(p.slug, doc.id)
  }

  for (const [i, member] of team.entries()) {
    const clean = Object.fromEntries(Object.entries(member).filter(([, v]) => v != null))
    await createLocalized(payload, 'team-members', clean, { order: i + 1, showOnSite: true })
  }

  for (const office of offices) await createLocalized(payload, 'offices', office)
  for (const article of news) await createLocalized(payload, 'news', article, { _status: 'published' })
  await createLocalized(payload, 'jobs', sampleJob, { slug: 'structural-engineer-sample' })

  await updateGlobalLocalized(payload, 'about-page', about)
  await updateGlobalLocalized(payload, 'privacy-page', { body: privacy })

  await payload.updateGlobal({
    slug: 'home-page',
    data: {
      featuredProjects: ['wardak-university-teaching-hospital', 'torghondy-shindand-railway', 'balkh-mixed-use-development']
        .map((slug) => projectIds.get(slug))
        .filter(Boolean) as number[],
    },
    overrideAccess: true,
  })

  const settings = await payload.findGlobal({ slug: 'site-settings', overrideAccess: true })
  const adminEmail = process.env.SEED_ADMIN_EMAIL
  for (const locale of ['en', 'fa', 'ps'] as const) {
    await payload.updateGlobal({
      slug: 'site-settings',
      locale,
      overrideAccess: true,
      data: {
        address: { en: 'Kabul, Afghanistan', fa: 'کابل، افغانستان', ps: 'کابل، افغانستان' }[locale],
        ...(locale === 'en'
          ? {
              foundedYear: 2011,
              officeCount: offices.length,
              kabulYear: 2023,
              specialistCount: team.length,
              inquiryEmails: settings.inquiryEmails || adminEmail || '',
              applicationEmails: settings.applicationEmails || adminEmail || '',
            }
          : {}),
      },
    })
  }

  if (adminEmail && process.env.SEED_ADMIN_PASSWORD) {
    const existing = await payload.find({ collection: 'users', where: { email: { equals: adminEmail } }, limit: 1 })
    if (existing.totalDocs === 0) {
      await payload.create({
        collection: 'users',
        data: { email: adminEmail, password: process.env.SEED_ADMIN_PASSWORD, name: 'Administrator', role: 'admin' },
        overrideAccess: true,
      })
      payload.logger.info(`Created admin user ${adminEmail}`)
    }
  }

  payload.logger.info('Seed complete.')
}
