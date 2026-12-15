'use client'

import { useActionState, useRef } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { Download, X } from 'lucide-react'
import { requestProfile, type FormState } from '@/lib/forms/actions'
import { cn } from '@/lib/cn'
import { buttonStyles } from '../ui/ButtonLink'
import { Field, FormError, Honeypot, inputProps, SubmitButton, Turnstile } from './fields'

const initial: FormState = { status: 'idle' }

/** "Download company profile" button that asks who is downloading, then reveals the PDF link. */
export function ProfileDownload({ variant = 'secondary' }: { variant?: 'secondary' | 'inverse' }) {
  const t = useTranslations()
  const locale = useLocale()
  const dialog = useRef<HTMLDialogElement>(null)
  const [state, action] = useActionState(requestProfile, initial)
  const e = state.errors ?? {}
  const v = state.values ?? {}

  return (
    <>
      <button type="button" onClick={() => dialog.current?.showModal()} className={cn(buttonStyles[variant], 'inline-flex items-center gap-2')}>
        <Download aria-hidden="true" className="size-4" />
        {t('common.downloadProfile')}
      </button>
      <dialog
        ref={dialog}
        aria-labelledby="profile-title"
        className="m-auto w-[min(32rem,calc(100vw-2rem))] bg-paper p-0 text-ink backdrop:bg-ink/60"
      >
        <div className="relative p-8">
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            aria-label={t('forms.close')}
            className="absolute end-4 top-4 grid size-10 place-items-center hover:bg-stone"
          >
            <X className="size-5" />
          </button>
          <h2 id="profile-title" className="pe-10 text-2xl font-semibold">
            {t('forms.profileTitle')}
          </h2>
          {state.status === 'success' ? (
            <div className="mt-6" role="status" data-testid="profile-success">
              {state.fileUrl ? (
                <>
                  <p>{t('forms.profileReady')}</p>
                  <a href={state.fileUrl} target="_blank" rel="noopener" className={cn(buttonStyles.primary, 'mt-6 inline-flex items-center gap-2')}>
                    <Download aria-hidden="true" className="size-4" />
                    {t('forms.profileOpen')}
                  </a>
                </>
              ) : (
                <p>{t('forms.profileUnavailable')}</p>
              )}
            </div>
          ) : (
            <form action={action} noValidate className="relative mt-6 space-y-5" key={JSON.stringify(v)}>
              <p className="text-muted">{t('forms.profileText')}</p>
              <input type="hidden" name="locale" value={locale} />
              <Honeypot />
              <Field name="p-name" label={t('forms.name')} error={e.name} required>
                <input {...inputProps('p-name', e.name)} name="name" autoComplete="name" defaultValue={v.name} />
              </Field>
              <Field name="p-organisation" label={t('forms.organisation')} error={e.organisation} required>
                <input {...inputProps('p-organisation', e.organisation)} name="organisation" autoComplete="organization" defaultValue={v.organisation} />
              </Field>
              <Field name="p-email" label={t('forms.email')} error={e.email} required>
                <input {...inputProps('p-email', e.email)} name="email" type="email" dir="ltr" autoComplete="email" defaultValue={v.email} />
              </Field>
              <Turnstile />
              <FormError error={state.formError} />
              <SubmitButton label={t('forms.submitProfile')} />
            </form>
          )}
        </div>
      </dialog>
    </>
  )
}
