'use client'

import { useActionState } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { submitApplication, type FormState } from '@/lib/forms/actions'
import { Field, FormError, Honeypot, inputProps, SubmitButton, Success, Turnstile } from './fields'

const initial: FormState = { status: 'idle' }

export function ApplicationForm({ job }: { job?: { id: number; title: string } }) {
  const t = useTranslations('forms')
  const locale = useLocale()
  const [state, action] = useActionState(submitApplication, initial)

  if (state.status === 'success') {
    return <Success title={t('applicationSuccessTitle')} text={t('applicationSuccessText')} />
  }
  const e = state.errors ?? {}
  const v = state.values ?? {}

  return (
    <form action={action} noValidate className="relative mt-8 space-y-6" key={JSON.stringify(v)}>
      <input type="hidden" name="locale" value={locale} />
      {job ? <input type="hidden" name="jobId" value={job.id} /> : null}
      <Honeypot />
      {job ? (
        <p className="border-s-2 border-brand ps-4">
          <span className="block text-sm text-muted">{t('position')}</span>
          {job.title}
        </p>
      ) : null}
      <Field name="name" label={t('name')} error={e.name} required>
        <input {...inputProps('name', e.name)} autoComplete="name" required defaultValue={v.name} />
      </Field>
      <Field name="email" label={t('email')} error={e.email} required>
        <input {...inputProps('email', e.email)} type="email" dir="ltr" autoComplete="email" required defaultValue={v.email} />
      </Field>
      <Field name="phone" label={t('phone')} error={e.phone}>
        <input {...inputProps('phone', e.phone)} type="tel" dir="ltr" autoComplete="tel" defaultValue={v.phone} />
      </Field>
      <Field name="cv" label={t('cv')} error={e.cv} hint={t('cvHint')} required>
        <input
          {...inputProps('cv', e.cv, true)}
          type="file"
          accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          required
          className={`${inputProps('cv').className} file:me-4 file:rounded-[2px] file:border-0 file:bg-stone file:px-3 file:py-1.5`}
        />
      </Field>
      <Field name="coverNote" label={t('coverNote')} error={e.coverNote}>
        <textarea {...inputProps('coverNote', e.coverNote)} rows={5} defaultValue={v.coverNote} />
      </Field>
      <Turnstile />
      <FormError error={state.formError} />
      <SubmitButton label={t('submitApplication')} />
    </form>
  )
}
