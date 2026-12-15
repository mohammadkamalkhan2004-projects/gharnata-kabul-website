import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

export function SectionHeading({
  title,
  text,
  action,
  as: Tag = 'h2',
  className,
}: {
  title: string
  text?: string
  action?: ReactNode
  as?: 'h1' | 'h2'
  className?: string
}) {
  return (
    <div className={cn('flex flex-col gap-6 md:flex-row md:items-end md:justify-between', className)}>
      <div className="max-w-2xl">
        <Tag className={cn('font-semibold', Tag === 'h1' ? 'text-display' : 'text-headline')}>{title}</Tag>
        {text ? <p className="mt-4 text-lg text-muted">{text}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  )
}
