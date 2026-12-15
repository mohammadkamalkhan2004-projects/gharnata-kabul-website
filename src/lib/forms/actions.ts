'use server'

import { headers } from 'next/headers'
import { getTranslations } from 'next-intl/server'
import { isLocale, type Locale } from '@/i18n/routing'
import { formatFields, recipients, sendSafely } from '@/lib/email'
import { getPayloadClient } from '@/lib/payload'
import { isHoneypotFilled, validateCv, verifyTurnstile } from './guard'
import { rateLimit } from './rateLimit'
import { applicationSchema, inquirySchema, parseForm, profileSchema, type FieldErrors } from './schemas'

export type FormState = {
  status: 'idle' | 'success' | 'error'
  errors?: FieldErrors
  formError?: string
  fileUrl?: string | null
  /** Text the visitor typed, echoed back so a failed submission keeps their input. */
  values?: Record<string, string>
}

function echo(formData: FormData): Record<string, string> {
  const out: Record<string, string> = {}
  for (const [k, v] of formData.entries()) {
    if (typeof v === 'string' && !k.startsWith('$') && k !== 'website' && k !== 'cf-turnstile-response') out[k] = v
  }
  return out
}

async function clientIp(): Promise<string> {
  const h = await headers()
  return h.get('x-forwarded-for')?.split(',')[0]?.trim() || h.get('x-real-ip') || 'local'
}

function localeOf(formData: FormData): Locale {
  const l = String(formData.get('locale') ?? 'en')
  return isLocale(l) ? l : 'en'
}

/** Shared spam / abuse checks. Returns an error state, or null when the submission may continue. */
async function screen(formData: FormData, bucket: string): Promise<FormState | null> {
  if (isHoneypotFilled(formData)) return { status: 'error', formError: 'errors.rejected' }
  const ip = await clientIp()
  const token = formData.get('cf-turnstile-response')
  if (!(await verifyTurnstile(typeof token === 'string' ? token : null, ip))) {
    return { status: 'error', formError: 'errors.rejected' }
  }
  if (!rateLimit(`${bucket}:${ip}`)) return { status: 'error', formError: 'errors.rateLimited' }
  return null
}

export async function submitInquiry(_prev: FormState, formData: FormData): Promise<FormState> {
  const blocked = await screen(formData, 'inquiry')
  if (blocked) return { ...blocked, values: echo(formData) }
  const parsed = parseForm(inquirySchema, formData)
  if (!parsed.ok) return { status: 'error', errors: parsed.errors, values: echo(formData) }

  const locale = localeOf(formData)
  try {
    const payload = await getPayloadClient()
    const doc = await payload.create({
      collection: 'inquiries',
      data: { ...parsed.data, locale },
      overrideAccess: true,
    })
    const settings = await payload.findGlobal({ slug: 'site-settings' })
    const t = await getTranslations({ locale, namespace: 'emails' })
    await sendSafely(payload, {
      to: recipients(settings.inquiryEmails),
      replyTo: parsed.data.email,
      subject: `New proposal request: ${parsed.data.organisation}`,
      text: `${formatFields({ ...parsed.data, language: locale })}\n\nOpen in admin: ${process.env.NEXT_PUBLIC_SITE_URL ?? ''}/admin/collections/inquiries/${doc.id}`,
    })
    await sendSafely(payload, {
      to: parsed.data.email,
      subject: t('inquirySubject'),
      text: t('inquiryBody', {
        name: parsed.data.name,
        organisation: parsed.data.organisation,
        message: parsed.data.message,
      }),
    })
    return { status: 'success' }
  } catch (err) {
    console.error('submitInquiry failed', err)
    return { status: 'error', formError: 'errors.server', values: echo(formData) }
  }
}

export async function submitApplication(_prev: FormState, formData: FormData): Promise<FormState> {
  const blocked = await screen(formData, 'application')
  if (blocked) return { ...blocked, values: echo(formData) }

  const parsed = parseForm(applicationSchema, formData)
  const file = formData.get('cv')
  const cv = file instanceof File ? file : null
  const cvCheck = validateCv(cv)
  const errors: FieldErrors = parsed.ok ? {} : { ...parsed.errors }
  if (cvCheck !== 'ok') errors.cv = { missing: 'errors.cvRequired', type: 'errors.cvType', size: 'errors.cvSize' }[cvCheck]
  if (!parsed.ok || Object.keys(errors).length) return { status: 'error', errors, values: echo(formData) }

  const locale = localeOf(formData)
  try {
    const payload = await getPayloadClient()
    const t = await getTranslations({ locale, namespace: 'emails' })

    let job: { id: number; title: string } | null = null
    if (parsed.data.jobId) {
      const found = await payload
        .findByID({ collection: 'jobs', id: parsed.data.jobId, locale, depth: 0 })
        .catch(() => null)
      if (found?.open) job = { id: found.id, title: found.title }
    }
    const positionTitle = job?.title ?? t('openApplication')

    let upload: { id: number }
    try {
      upload = await payload.create({
        collection: 'cvs',
        data: {},
        file: {
          data: Buffer.from(await cv!.arrayBuffer()),
          mimetype: cv!.type,
          name: cv!.name.replace(/[^\w.\-]+/g, '_'),
          size: cv!.size,
        },
        overrideAccess: true,
      })
    } catch (err) {
      // Payload inspects the file's contents; a damaged or disguised file is the visitor's to fix.
      if ((err as { status?: number }).status === 400) {
        return { status: 'error', errors: { cv: 'errors.cvType' }, values: echo(formData) }
      }
      throw err
    }
    const doc = await payload.create({
      collection: 'applications',
      data: {
        name: parsed.data.name,
        email: parsed.data.email,
        phone: parsed.data.phone,
        coverNote: parsed.data.coverNote,
        job: job?.id,
        positionTitle,
        cv: upload.id,
        locale,
      },
      overrideAccess: true,
    })

    const settings = await payload.findGlobal({ slug: 'site-settings' })
    await sendSafely(payload, {
      to: recipients(settings.applicationEmails),
      replyTo: parsed.data.email,
      subject: `New job application: ${positionTitle} — ${parsed.data.name}`,
      text: `${formatFields({ position: positionTitle, name: parsed.data.name, email: parsed.data.email, phone: parsed.data.phone, coverNote: parsed.data.coverNote })}\n\nOpen in admin: ${process.env.NEXT_PUBLIC_SITE_URL ?? ''}/admin/collections/applications/${doc.id}`,
    })
    await sendSafely(payload, {
      to: parsed.data.email,
      subject: t('applicationSubject'),
      text: t('applicationBody', { name: parsed.data.name, position: positionTitle }),
    })
    return { status: 'success' }
  } catch (err) {
    console.error('submitApplication failed', err)
    return { status: 'error', formError: 'errors.server', values: echo(formData) }
  }
}

export async function requestProfile(_prev: FormState, formData: FormData): Promise<FormState> {
  const blocked = await screen(formData, 'profile')
  if (blocked) return { ...blocked, values: echo(formData) }
  const parsed = parseForm(profileSchema, formData)
  if (!parsed.ok) return { status: 'error', errors: parsed.errors, values: echo(formData) }

  try {
    const payload = await getPayloadClient()
    await payload.create({
      collection: 'profile-downloads',
      data: { ...parsed.data, locale: localeOf(formData) },
      overrideAccess: true,
    })
    const settings = await payload.findGlobal({ slug: 'site-settings', depth: 1 })
    const file = settings.companyProfile
    const fileUrl = file && typeof file === 'object' ? (file.url ?? null) : null
    return { status: 'success', fileUrl }
  } catch (err) {
    console.error('requestProfile failed', err)
    return { status: 'error', formError: 'errors.server', values: echo(formData) }
  }
}
