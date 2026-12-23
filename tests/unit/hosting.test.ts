import { afterEach, describe, expect, it, vi } from 'vitest'
import robots from '@/app/robots'
import { isNoIndex, siteUrl } from '@/lib/seo'

afterEach(() => vi.unstubAllEnvs())

describe('siteUrl', () => {
  it('uses NEXT_PUBLIC_SITE_URL when it is set', () => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://gharnata.af/')
    vi.stubEnv('VERCEL_PROJECT_PRODUCTION_URL', 'gharnata-kabul.vercel.app')
    expect(siteUrl()).toBe('https://gharnata.af')
  })
  it('uses the Vercel production address when no site URL is set', () => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', '')
    vi.stubEnv('VERCEL_PROJECT_PRODUCTION_URL', 'gharnata-kabul.vercel.app')
    expect(siteUrl()).toBe('https://gharnata-kabul.vercel.app')
  })
  it('falls back to localhost', () => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', '')
    vi.stubEnv('VERCEL_PROJECT_PRODUCTION_URL', '')
    expect(siteUrl()).toBe('http://localhost:3000')
  })
})

describe('demo mode (SITE_NOINDEX)', () => {
  it('keeps search engines out of the whole site', () => {
    vi.stubEnv('SITE_NOINDEX', 'true')
    expect(isNoIndex()).toBe(true)
    expect(robots().rules).toEqual([{ userAgent: '*', disallow: '/' }])
  })
  it('lets search engines in by default', () => {
    vi.stubEnv('SITE_NOINDEX', '')
    expect(isNoIndex()).toBe(false)
    expect(robots().rules).toEqual([{ userAgent: '*', allow: '/', disallow: ['/admin', '/api'] }])
  })
})
