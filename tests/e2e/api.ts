import { request, type APIRequestContext } from '@playwright/test'
import 'dotenv/config'

const baseURL = process.env.E2E_BASE_URL || 'http://localhost:3000'

/** Payload REST client logged in as the seeded admin. */
export async function adminApi(): Promise<APIRequestContext> {
  const ctx = await request.newContext({ baseURL })
  const res = await ctx.post('/api/users/login', {
    data: { email: process.env.SEED_ADMIN_EMAIL, password: process.env.SEED_ADMIN_PASSWORD },
  })
  if (!res.ok()) throw new Error(`Admin login failed: ${res.status()}`)
  const { token } = (await res.json()) as { token: string }
  await ctx.dispose()
  return request.newContext({ baseURL, extraHTTPHeaders: { Authorization: `JWT ${token}` } })
}

export async function findByEmail(api: APIRequestContext, collection: string, email: string) {
  const res = await api.get(`/api/${collection}?where[email][equals]=${encodeURIComponent(email)}&depth=1`)
  return ((await res.json()) as { docs: Record<string, unknown>[] }).docs
}
