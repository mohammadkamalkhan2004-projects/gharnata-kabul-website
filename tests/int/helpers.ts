import { getPayload, type Payload } from 'payload'
import config from '@/payload.config'
import type { User } from '@/payload-types'

let cached: Payload | null = null

export async function getTestPayload(): Promise<Payload> {
  if (!cached) cached = await getPayload({ config: await config })
  return cached
}

export async function makeUser(payload: Payload, role: User['role']): Promise<User> {
  const email = `${role}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}@test.local`
  return payload.create({
    collection: 'users',
    data: { email, password: 'Test-password-1', name: role, role },
  })
}
