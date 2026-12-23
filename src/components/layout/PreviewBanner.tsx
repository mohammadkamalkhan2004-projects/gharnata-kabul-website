import { getTranslations } from 'next-intl/server'

/** Thin notice shown only on the static review preview. */
export async function PreviewBanner() {
  const t = await getTranslations('common')
  return (
    <div className="bg-brand-dark px-4 py-2 text-center text-xs text-paper" role="note" data-testid="preview-banner">
      {t('previewBanner')}
    </div>
  )
}
