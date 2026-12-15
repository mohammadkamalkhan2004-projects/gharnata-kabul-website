import { beforeAll, describe, expect, it } from 'vitest'
import type { Payload } from 'payload'
import type { User } from '@/payload-types'
import { getTestPayload, makeUser } from './helpers'

let payload: Payload
let editor: User
let hr: User

beforeAll(async () => {
  payload = await getTestPayload()
  editor = await makeUser(payload, 'editor')
  hr = await makeUser(payload, 'hr')
})

describe('access control', () => {
  it('editor cannot read inquiries, applications or CVs', async () => {
    for (const collection of ['inquiries', 'applications', 'cvs'] as const) {
      await expect(
        payload.find({ collection, user: editor, overrideAccess: false }),
      ).rejects.toThrow()
    }
  })

  it('HR can read applications and CVs', async () => {
    await expect(
      payload.find({ collection: 'applications', user: hr, overrideAccess: false }),
    ).resolves.toBeDefined()
    await expect(
      payload.find({ collection: 'cvs', user: hr, overrideAccess: false }),
    ).resolves.toBeDefined()
  })

  it('HR cannot edit projects', async () => {
    const project = await payload.create({
      collection: 'projects',
      data: { title: 'HR guard project', _status: 'published' },
    })
    await expect(
      payload.update({
        collection: 'projects',
        id: project.id,
        data: { title: 'changed' },
        user: hr,
        overrideAccess: false,
      }),
    ).rejects.toThrow()
  })

  it('editor can edit projects but not users', async () => {
    const project = await payload.create({
      collection: 'projects',
      data: { title: 'Editor project', _status: 'published' },
    })
    await expect(
      payload.update({
        collection: 'projects',
        id: project.id,
        data: { title: 'Editor project updated' },
        user: editor,
        overrideAccess: false,
      }),
    ).resolves.toMatchObject({ title: 'Editor project updated' })
    await expect(
      payload.create({
        collection: 'users',
        data: { email: 'x@test.local', password: 'Test-password-1', role: 'admin' },
        user: editor,
        overrideAccess: false,
      }),
    ).rejects.toThrow()
  })

  it('anonymous visitors see published projects but not drafts', async () => {
    const published = await payload.create({
      collection: 'projects',
      data: { title: 'Visible project', _status: 'published' },
    })
    const draft = await payload.create({
      collection: 'projects',
      data: { title: 'Hidden draft', _status: 'draft' },
      draft: true,
    })
    const { docs } = await payload.find({ collection: 'projects', overrideAccess: false, limit: 500 })
    const ids = docs.map((d) => d.id)
    expect(ids).toContain(published.id)
    expect(ids).not.toContain(draft.id)
  })

  it('anonymous visitors cannot read inquiries', async () => {
    await expect(payload.find({ collection: 'inquiries', overrideAccess: false })).rejects.toThrow()
  })
})
