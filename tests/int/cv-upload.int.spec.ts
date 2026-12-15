import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { getTestPayload } from './helpers'

describe('CV uploads', () => {
  it('stores a small PDF CV', async () => {
    const payload = await getTestPayload()
    const data = readFileSync(new URL('../fixtures/cv.pdf', import.meta.url))
    try {
      const doc = await payload.create({
        collection: 'cvs',
        data: {},
        file: { data, mimetype: 'application/pdf', name: 'cv.pdf', size: data.length },
        overrideAccess: true,
      })
      expect(doc.mimeType).toBe('application/pdf')
    } catch (e) {
      console.log(JSON.stringify((e as { data?: unknown }).data))
      throw e
    }
  })
})

describe('CV uploads that are not real PDFs', () => {
  it('are rejected by the upload validation', async () => {
    const payload = await getTestPayload()
    const data = Buffer.from('%PDF-1.4 not really a pdf')
    await expect(
      payload.create({
        collection: 'cvs',
        data: {},
        file: { data, mimetype: 'application/pdf', name: 'cv.pdf', size: data.length },
        overrideAccess: true,
      }),
    ).rejects.toMatchObject({ status: 400 })
  })
})
