'use client'

import { useActionState } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { submitInquiry, type FormState } from '@/lib/forms/actions'
import { organisationTypes } from '@/lib/forms/schemas'
import { Field, FormError, Honeypot, inputProps, SubmitButton, Success, Turnstile } from './fields'

const initial: FormState = { status: 'idle' }
const typeLabel = { ministry: 'orgMinistry', ngo: 'orgNgo', developer: 'orgDeveloper', other: 'orgOther' } as const

export function InquiryForm({ sectors }: { sectors: string[] }) {
  const t = useTranslations('forms')
  const locale = useLocale()
  const [state, action] = useActionState(submitInquiry, initial)

  if (state.status === 'success') {
    return <Success title={t('inquirySuccessTitle')} text={t('inquirySuccessText')} />
  }
  const e = state.errors ?? {}
  const v = state.values ?? {}

  return (
    <form action={action} noValidate className="relative mt-8 grid gap-6 sm:grid-cols-2" key={JSON.stringify(v)}>
      <input type="hidden" name="locale" value={locale} />
      <Honeypot />
      <Field name="name" label={t('name')} error={e.name} required>
        <input {...inputProps('name', e.name)} autoComplete="name" required defaultValue={v.name} />
      </Field>
      <Field name="organisation" label={t('organisation')} error={e.organisation} required>
        <input {...inputProps('organisation', e.organisation)} autoComplete="organization" required defaultValue={v.organisation} />
      </Field>
      <Field name="email" label={t('email')} error={e.email} required>
        <input {...inputProps('email', e.email)} type="email" dir="ltr" autoComplete="email" required defaultValue={v.email} />
      </Field>
      <Field name="phone" label={t('phone')} error={e.phone}>
        <input {...inputProps('phone', e.phone)} type="tel" dir="ltr" autoComplete="tel" defaultValue={v.phone} />
      </Field>
      <Field name="organisationType" label={t('organisationType')} error={e.organisationType}>
        <select {...inputProps('organisationType', e.organisationType)} defaultValue={v.organisationType ?? ''}>
          <option value="">{t('selectOption')}</option>
          {organisationTypes.map((o) => (
            <option key={o} value={o}>
              {t(typeLabel[o])}
            </option>
          ))}
        </select>
      </Field>
      <Field name="sector" label={t('sector')} error={e.sector}>
        <select {...inputProps('sector', e.sector)} defaultValue={v.sector ?? ''}>
          <option value="">{t('selectOption')}</option>
          {sectors.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </Field>
      <div className="sm:col-span-2">
        <Field name="message" label={t('message')} error={e.message} required>
          <textarea {...inputProps('message', e.message)} rows={6} required defaultValue={v.message} />
        </Field>
      </div>
      <div className="space-y-5 sm:col-span-2">
        <Turnstile />
        <FormError error={state.formError} />
        <SubmitButton label={t('submitInquiry')} />
        <p className="text-sm text-muted">
          <Link href="/privacy" className="underline underline-offset-4">
            {t('privacyNote')}
          </Link>
        </p>
      </div>
    </form>
  )
}
