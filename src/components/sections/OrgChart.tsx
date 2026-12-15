import { getTranslations } from 'next-intl/server'
import { cn } from '@/lib/cn'

/** The matrix organisation from the company profile, drawn with plain HTML so it translates and mirrors. */
export async function OrgChart({ className }: { className?: string }) {
  const t = await getTranslations('about')
  const units = [
    { title: t('unitPmu'), text: t('unitPmuText') },
    { title: t('unitOps'), text: t('unitOpsText') },
    { title: t('unitTech'), text: t('unitTechText'), tech: true },
  ]
  return (
    <div className={cn('relative', className)} data-testid="org-chart">
      <div className="mx-auto flex max-w-md flex-col items-center">
        <div className="w-full border border-brand bg-brand px-6 py-4 text-center text-paper">
          <p className="text-lg font-semibold">{t('ceo')}</p>
        </div>
        <div className="h-6 w-px bg-ink/40" />
        <div className="w-4/5 border border-ink/40 bg-paper px-6 py-3 text-center">{t('ceoAssistant')}</div>
        <div className="h-8 w-px bg-ink/40" />
      </div>
      <div className="relative grid gap-6 border-t border-ink/40 pt-8 md:grid-cols-3">
        {units.map((u) => (
          <div
            key={u.title}
            className={cn('relative border bg-paper p-6', u.tech ? 'border-brand' : 'border-line')}
          >
            <span className="absolute -top-8 start-1/2 hidden h-8 w-px bg-ink/40 md:block" />
            <h3 className="text-lg font-semibold">{u.title}</h3>
            <p className="mt-2 text-sm text-muted">{u.text}</p>
          </div>
        ))}
      </div>
      <p className="mt-6 border-s-2 border-brand ps-4 text-sm text-muted">{t('matrixNote')}</p>
    </div>
  )
}
