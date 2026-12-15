import { beforeAll, describe, expect, it } from 'vitest'
import type { Payload } from 'payload'
import { getTestPayload } from './helpers'

let payload: Payload

beforeAll(async () => {
  payload = await getTestPayload()
})

describe('content localization', () => {
  it('falls back to English when a Dari translation is missing', async () => {
    const project = await payload.create({
      collection: 'projects',
      locale: 'en',
      data: { title: 'Fallback test project', summary: 'English summary', _status: 'published' },
    })
    const fa = await payload.findByID({
      collection: 'projects',
      id: project.id,
      locale: 'fa',
      fallbackLocale: 'en',
    })
    expect(fa.title).toBe('Fallback test project')
    expect(fa.summary).toBe('English summary')
  })

  it('returns the Pashto text when it exists', async () => {
    const project = await payload.create({
      collection: 'projects',
      locale: 'en',
      data: { title: 'Pashto test project', _status: 'published' },
    })
    await payload.update({
      collection: 'projects',
      id: project.id,
      locale: 'ps',
      data: { title: 'د ازمېښت پروژه' },
    })
    const ps = await payload.findByID({ collection: 'projects', id: project.id, locale: 'ps' })
    const en = await payload.findByID({ collection: 'projects', id: project.id, locale: 'en' })
    expect(ps.title).toBe('د ازمېښت پروژه')
    expect(en.title).toBe('Pashto test project')
  })

  it('generates a URL slug from the English title', async () => {
    const project = await payload.create({
      collection: 'projects',
      locale: 'en',
      data: { title: 'Railway Design & Management', _status: 'published' },
    })
    expect(project.slug).toMatch(/^railway-design-management(-\d+)?$/)
  })
})
