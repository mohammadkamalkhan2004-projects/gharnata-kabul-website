import { beforeEach, describe, expect, it } from 'vitest'
import { applicationSchema, inquirySchema, parseForm, profileSchema } from '@/lib/forms/schemas'
import { rateLimit, resetRateLimits } from '@/lib/forms/rateLimit'
import { isHoneypotFilled, validateCv } from '@/lib/forms/guard'

function fd(entries: Record<string, string>): FormData {
  const f = new FormData()
  for (const [k, v] of Object.entries(entries)) f.set(k, v)
  return f
}

const validInquiry = {
  name: 'Amina Rahimi',
  organisation: 'Ministry of Public Health',
  organisationType: 'ministry',
  email: 'amina@example.org',
  message: 'We plan a 200-bed hospital in Kandahar.',
}

describe('inquiry validation', () => {
  it('accepts a complete inquiry', () => {
    const r = parseForm(inquirySchema, fd(validInquiry))
    expect(r.ok).toBe(true)
  })

  it('reports an invalid email with a translatable key', () => {
    const r = parseForm(inquirySchema, fd({ ...validInquiry, email: 'not-an-email' }))
    expect(r.ok).toBe(false)
    if (!r.ok) expect(r.errors.email).toBe('errors.email')
  })

  it('reports missing required fields', () => {
    const r = parseForm(inquirySchema, fd({ ...validInquiry, name: '   ', message: '' }))
    expect(r.ok).toBe(false)
    if (!r.ok) {
      expect(r.errors.name).toBe('errors.required')
      expect(r.errors.message).toBe('errors.required')
    }
  })

  it('rejects an unknown organisation type', () => {
    const r = parseForm(inquirySchema, fd({ ...validInquiry, organisationType: 'hacker' }))
    expect(r.ok).toBe(false)
  })

  it('rejects an over-long message', () => {
    const r = parseForm(inquirySchema, fd({ ...validInquiry, message: 'x'.repeat(5001) }))
    expect(r.ok).toBe(false)
    if (!r.ok) expect(r.errors.message).toBe('errors.tooLong')
  })
})

describe('application and profile validation', () => {
  it('accepts an application without a job (open application)', () => {
    const r = parseForm(applicationSchema, fd({ name: 'Karim', email: 'k@example.com' }))
    expect(r.ok).toBe(true)
  })

  it('requires organisation for a profile download', () => {
    const r = parseForm(profileSchema, fd({ name: 'Sara', email: 's@example.com', organisation: '' }))
    expect(r.ok).toBe(false)
    if (!r.ok) expect(r.errors.organisation).toBe('errors.required')
  })
})

describe('honeypot', () => {
  it('flags a submission with the hidden field filled', () => {
    expect(isHoneypotFilled(fd({ website: 'http://spam.example' }))).toBe(true)
    expect(isHoneypotFilled(fd({ website: '' }))).toBe(false)
    expect(isHoneypotFilled(fd({}))).toBe(false)
  })
})

describe('rate limiting', () => {
  beforeEach(() => resetRateLimits())

  it('allows five submissions a minute and blocks the sixth', () => {
    const now = 1_000_000
    for (let i = 0; i < 5; i++) expect(rateLimit('ip-1', 5, 60_000, now + i)).toBe(true)
    expect(rateLimit('ip-1', 5, 60_000, now + 10)).toBe(false)
  })

  it('counts each visitor separately and forgets after the window', () => {
    const now = 2_000_000
    for (let i = 0; i < 5; i++) rateLimit('ip-2', 5, 60_000, now)
    expect(rateLimit('ip-3', 5, 60_000, now)).toBe(true)
    expect(rateLimit('ip-2', 5, 60_000, now + 60_001)).toBe(true)
  })
})

describe('CV validation', () => {
  const file = (name: string, type: string, bytes: number) => new File([new Uint8Array(bytes)], name, { type })

  it('accepts a 1 MB PDF', () => {
    expect(validateCv(file('cv.pdf', 'application/pdf', 1024 * 1024))).toBe('ok')
  })
  it('accepts a DOCX', () => {
    expect(
      validateCv(file('cv.docx', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 2048)),
    ).toBe('ok')
  })
  it('rejects an executable', () => {
    expect(validateCv(file('cv.exe', 'application/x-msdownload', 1024))).toBe('type')
  })
  it('rejects a PDF-named file with the wrong type', () => {
    expect(validateCv(file('cv.pdf', 'text/html', 1024))).toBe('type')
  })
  it('rejects a 6 MB PDF', () => {
    expect(validateCv(file('cv.pdf', 'application/pdf', 6 * 1024 * 1024))).toBe('size')
  })
  it('reports a missing file', () => {
    expect(validateCv(null)).toBe('missing')
    expect(validateCv(file('', 'application/octet-stream', 0))).toBe('missing')
  })
})
