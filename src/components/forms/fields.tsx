'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { useFormStatus } from 'react-dom'
import { useTranslations } from 'next-intl'
import { isStaticPreview } from '@/lib/preview'
import { cn } from '@/lib/cn'
import { HONEYPOT_FIELD } from '@/lib/forms/guard'
import { buttonStyles } from '../ui/ButtonLink'

const control =
  'mt-2 block w-full rounded-[2px] border border-line bg-surface px-4 py-3 text-base text-ink transition-colors placeholder:text-muted/70 focus:border-ink focus:outline-none aria-[invalid=true]:border-brand'

export function Field({
  name,
  label,
  error,
  required,
  hint,
  children,
}: {
  name: string
  label: string
  error?: string
  required?: boolean
  hint?: string
  children?: ReactNode
}) {
  const t = useTranslations()
  return (
    <div>
      <label htmlFor={name} className="text-sm font-medium">
        {label}
        {required ? (
          <span aria-hidden="true" className="text-brand">
            {' '}*
          </span>
        ) : null}
      </label>
      {children}
      {hint && !error ? (
        <p id={`${name}-hint`} className="mt-1.5 text-sm text-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${name}-error`} className="mt-1.5 text-sm text-brand" role="alert">
          {t(error)}
        </p>
      ) : null}
    </div>
  )
}

export function inputProps(name: string, error?: string, hint?: boolean) {
  return {
    id: name,
    name,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? `${name}-error` : hint ? `${name}-hint` : undefined,
    className: control,
  } as const
}

/** Hidden field for bots; people never see or fill it. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -start-[9999px] h-px w-px overflow-hidden">
      <label>
        Website
        <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  )
}

export function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus()
  const t = useTranslations('forms')
  if (isStaticPreview) {
    return (
      <div className="space-y-3">
        <p className="border-s-2 border-brand bg-brand-soft px-4 py-3 text-sm text-brand-dark" data-testid="preview-notice">
          {t('previewNotice')}
        </p>
        <button type="button" disabled className={cn(buttonStyles.primary, 'disabled:opacity-60')}>
          {label}
        </button>
      </div>
    )
  }
  return (
    <button type="submit" disabled={pending} className={cn(buttonStyles.primary, 'disabled:opacity-60')}>
      {pending ? t('sending') : label}
    </button>
  )
}

export function FormError({ error }: { error?: string }) {
  const t = useTranslations()
  if (!error) return null
  return (
    <p role="alert" className="border-s-2 border-brand bg-brand-soft px-4 py-3 text-sm text-brand-dark">
      {t(error)}
    </p>
  )
}

export function Success({ title, text }: { title: string; text: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => ref.current?.focus(), [])
  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="status"
      data-testid="form-success"
      className="mt-6 border border-ink bg-surface p-8 outline-none"
    >
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="mt-2 text-muted">{text}</p>
    </div>
  )
}

/** Cloudflare Turnstile widget, rendered only when a site key is configured. */
export function Turnstile() {
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY
  useEffect(() => {
    if (!siteKey || document.getElementById('cf-turnstile-script')) return
    const s = document.createElement('script')
    s.id = 'cf-turnstile-script'
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js'
    s.async = true
    document.head.appendChild(s)
  }, [siteKey])
  if (!siteKey) return null
  return <div className="cf-turnstile" data-sitekey={siteKey} />
}
