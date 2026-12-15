import { beforeAll, describe, expect, it } from 'vitest'
import type { Payload } from 'payload'
import { seed } from '@/seed'
import { getTestPayload } from './helpers'

let payload: Payload

beforeAll(async () => {
  payload = await getTestPayload()
  await seed(payload)
})

describe('seed', () => {
  it('creates the five profile projects', async () => {
    const { totalDocs } = await payload.count({ collection: 'projects' })
    expect(totalDocs).toBe(5)
  })

  it('creates the areas of expertise and engineering disciplines', async () => {
    const { totalDocs } = await payload.count({ collection: 'services' })
    expect(totalDocs).toBeGreaterThanOrEqual(9)
  })

  it('creates the six GCE offices with Doha as headquarters and Kabul as this office', async () => {
    const { docs } = await payload.find({ collection: 'offices', locale: 'en', limit: 20 })
    expect(docs).toHaveLength(6)
    expect(docs.find((o) => o.isHeadquarters)?.city).toBe('Doha')
    expect(docs.find((o) => o.isThisOffice)?.city).toBe('Kabul')
    expect(docs.map((o) => o.country).sort()).toEqual(
      ['Afghanistan', 'Canada', 'Germany', 'Qatar', 'Spain', 'Türkiye'],
    )
  })

  it('includes the founder in the team', async () => {
    const { docs } = await payload.find({
      collection: 'team-members',
      where: { name: { equals: 'Wahidullah Halimi' } },
      locale: 'en',
    })
    expect(docs).toHaveLength(1)
    expect(docs[0].unit).toBe('leadership')
  })

  it('stores real Dari and Pashto translations', async () => {
    const { docs } = await payload.find({
      collection: 'projects',
      where: { slug: { equals: 'wardak-university-teaching-hospital' } },
      locale: 'all',
    })
    const title = docs[0].title as unknown as Record<string, string>
    expect(title.en).toContain('Wardak')
    expect(title.fa).toMatch(/[؀-ۿ]/)
    expect(title.ps).toMatch(/[؀-ۿ]/)
    expect(title.fa).not.toBe(title.ps)
  })

  it('translates array items such as key achievements', async () => {
    const { docs } = await payload.find({
      collection: 'projects',
      where: { slug: { equals: 'wardak-university-teaching-hospital' } },
      locale: 'ps',
    })
    expect(docs[0].achievements?.[0]?.text).toMatch(/[؀-ۿ]/)
  })

  it('can run twice without duplicating content', async () => {
    await seed(payload)
    const { totalDocs } = await payload.count({ collection: 'projects' })
    expect(totalDocs).toBe(5)
  })
})
