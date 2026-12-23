'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useTranslations } from 'next-intl'
import { Menu, X } from 'lucide-react'
import { usePathname } from '@/i18n/navigation'
import { cn } from '@/lib/cn'
import { ButtonLink } from '../ui/ButtonLink'
import { LanguageSwitcher } from './LanguageSwitcher'
import { NavLinks } from './NavLinks'

/**
 * Phone and tablet menu: a side panel that slides in from the start edge (left in English,
 * right in Dari and Pashto) and slides back out when the menu button is tapped again.
 *
 * The panel is rendered into <body>: the header's blur effect (backdrop-filter) would otherwise
 * trap a fixed panel inside the header's own small box, leaving the links invisible on phones.
 */
export function MobileNav() {
  const t = useTranslations('nav')
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [top, setTop] = useState(0)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const pathname = usePathname()

  useEffect(() => setMounted(true), [])
  useEffect(() => setOpen(false), [pathname])

  // The panel starts just below the header, wherever the header is on screen.
  const measure = useCallback(() => {
    const header = buttonRef.current?.closest('header')
    if (header) setTop(Math.max(0, Math.round(header.getBoundingClientRect().bottom)))
  }, [])

  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', measure)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', measure)
    }
  }, [open, measure])

  const toggle = () => {
    if (!open) measure()
    setOpen((v) => !v)
  }

  const panel = (
    <>
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        style={{ top }}
        className={cn(
          'fixed inset-x-0 bottom-0 z-40 bg-ink/40 transition-opacity duration-300 motion-reduce:transition-none lg:hidden',
          open ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
      />
      <div
        id="mobile-menu"
        inert={!open}
        style={{ top }}
        className={cn(
          'fixed bottom-0 start-0 z-40 flex w-[85%] max-w-sm flex-col overflow-y-auto border-e border-line bg-paper px-6 pb-10 pt-2 shadow-2xl',
          'transition-transform duration-300 ease-out motion-reduce:transition-none lg:hidden',
          open ? 'translate-x-0' : 'ltr:-translate-x-full rtl:translate-x-full',
        )}
      >
        <NavLinks className="divide-y divide-line border-b border-line text-xl [&_a]:py-3.5" onNavigate={() => setOpen(false)} />
        <LanguageSwitcher className="mt-8" />
        <ButtonLink href="/contact" className="mt-8 w-full justify-center">
          {t('requestProposal')}
        </ButtonLink>
      </div>
    </>
  )

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? t('closeMenu') : t('openMenu')}
        className="grid size-11 place-items-center rounded-[2px] hover:bg-stone"
      >
        {open ? <X className="size-6" /> : <Menu className="size-6" />}
      </button>
      {mounted ? createPortal(panel, document.body) : null}
    </div>
  )
}
