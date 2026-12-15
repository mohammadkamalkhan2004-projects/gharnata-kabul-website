import { describe, expect, it } from 'vitest'
import { clientIpFrom } from '@/lib/forms/ip'

describe('clientIpFrom', () => {
  it('uses the address the nearest proxy appended, not one the visitor wrote', () => {
    const h = new Headers({ 'x-forwarded-for': '1.1.1.1, 203.0.113.7' })
    expect(clientIpFrom(h)).toBe('203.0.113.7')
  })
  it('prefers x-real-ip set by the reverse proxy', () => {
    const h = new Headers({ 'x-forwarded-for': '1.1.1.1', 'x-real-ip': '198.51.100.2' })
    expect(clientIpFrom(h)).toBe('198.51.100.2')
  })
  it('falls back to a single shared key without proxy headers', () => {
    expect(clientIpFrom(new Headers())).toBe('local')
  })
})
