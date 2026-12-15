export const CV_MAX_BYTES = 5 * 1024 * 1024
export const CV_TYPES: Record<string, string> = {
  pdf: 'application/pdf',
  doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
}
export const CV_MIME_TYPES = Object.values(CV_TYPES)

/** Name of the hidden field that people never see and bots fill in. */
export const HONEYPOT_FIELD = 'website'

export function isHoneypotFilled(formData: FormData): boolean {
  const v = formData.get(HONEYPOT_FIELD)
  return typeof v === 'string' && v.trim().length > 0
}

export type CvCheck = 'ok' | 'missing' | 'type' | 'size'

export function validateCv(file: File | null | undefined): CvCheck {
  if (!file || file.size === 0 || !file.name) return 'missing'
  const ext = file.name.split('.').pop()?.toLowerCase() ?? ''
  if (!CV_TYPES[ext] || CV_TYPES[ext] !== file.type) return 'type'
  if (file.size > CV_MAX_BYTES) return 'size'
  return 'ok'
}

/** Verifies a Cloudflare Turnstile token. Disabled (always passes) when no secret is configured. */
export async function verifyTurnstile(token: string | null, ip?: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY
  if (!secret) return true
  if (!token) return false
  const body = new URLSearchParams({ secret, response: token, ...(ip ? { remoteip: ip } : {}) })
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body })
    const json = (await res.json()) as { success?: boolean }
    return Boolean(json.success)
  } catch {
    return false
  }
}
