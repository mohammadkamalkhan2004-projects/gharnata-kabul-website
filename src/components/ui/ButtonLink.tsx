import type { ComponentProps } from 'react'
import { Link } from '@/i18n/navigation'
import { cn } from '@/lib/cn'

type Variant = 'primary' | 'secondary' | 'inverse' | 'text'

export const buttonStyles: Record<Variant, string> = {
  primary:
    'bg-brand text-paper hover:bg-brand-dark px-6 py-3.5 rounded-[2px] font-medium transition-colors',
  secondary:
    'border border-ink/80 text-ink hover:bg-ink hover:text-paper px-6 py-3.5 rounded-[2px] font-medium transition-colors',
  inverse:
    'bg-paper text-brand-dark hover:bg-white px-6 py-3.5 rounded-[2px] font-medium transition-colors',
  text: 'text-brand underline decoration-brand/30 underline-offset-[6px] hover:decoration-brand font-medium',
}

export function ButtonLink({
  variant = 'primary',
  className,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link className={cn('inline-flex items-center gap-2', buttonStyles[variant], className)} {...props} />
}
