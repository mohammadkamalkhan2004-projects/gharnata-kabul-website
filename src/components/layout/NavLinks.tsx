'use client'

import { useTranslations } from 'next-intl'
import { Link, usePathname } from '@/i18n/navigation'
import { cn } from '@/lib/cn'
import { navItems } from './navItems'

export function NavLinks({ className, onNavigate }: { className?: string; onNavigate?: () => void }) {
  const t = useTranslations('nav')
  const pathname = usePathname()
  return (
    <ul className={className}>
      {navItems.map((item) => {
        const active = pathname === item.href || pathname.startsWith(`${item.href}/`)
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'relative block py-2 transition-colors hover:text-brand',
                active && 'text-brand after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:bg-brand',
              )}
            >
              {t(item.key)}
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
