'use client'

import { useEffect, useState } from 'react'
import { useTranslations } from 'next-intl'
import { Menu, X } from 'lucide-react'
import { usePathname } from '@/i18n/navigation'
import { ButtonLink } from '../ui/ButtonLink'
import { LanguageSwitcher } from './LanguageSwitcher'
import { NavLinks } from './NavLinks'

export function MobileNav() {
  const t = useTranslations('nav')
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? t('closeMenu') : t('openMenu')}
        className="grid size-11 place-items-center rounded-[2px] hover:bg-stone"
      >
        {open ? <X className="size-6" /> : <Menu className="size-6" />}
      </button>
      {open ? (
        <div id="mobile-menu" className="fixed inset-x-0 top-[72px] bottom-0 z-40 overflow-y-auto bg-paper px-5 pb-10">
          <NavLinks className="divide-y divide-line border-b border-line text-2xl" onNavigate={() => setOpen(false)} />
          <LanguageSwitcher className="mt-8" />
          <ButtonLink href="/contact" className="mt-8 w-full justify-center">
            {t('requestProposal')}
          </ButtonLink>
        </div>
      ) : null}
    </div>
  )
}
