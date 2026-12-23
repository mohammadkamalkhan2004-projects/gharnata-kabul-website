'use client'

import { Children, useEffect, useRef, useState, type ReactNode } from 'react'
import { useTranslations } from 'next-intl'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/cn'

const INTERVAL_MS = 6000

/**
 * Home page photo slider. Each child is one slide (already rendered image).
 * Crossfades, advances on its own unless paused or the visitor prefers reduced motion,
 * and can be moved with the arrows, the slide markers, or a swipe on touch screens.
 */
export function HeroSlider({ children, className }: { children: ReactNode; className?: string }) {
  const t = useTranslations('home')
  const slides = Children.toArray(children)
  const total = slides.length
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchStart = useRef<number | null>(null)

  const go = (i: number) => setIndex(((i % total) + total) % total)

  // Restarts after every change, so a manual move gets a full interval before the next one.
  useEffect(() => {
    if (total < 2 || paused) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setTimeout(() => setIndex((i) => (i + 1) % total), INTERVAL_MS)
    return () => clearTimeout(id)
  }, [index, total, paused])

  const onTouchEnd = (x: number) => {
    if (touchStart.current === null) return
    const dx = x - touchStart.current
    touchStart.current = null
    if (Math.abs(dx) < 40) return
    // In right-to-left languages the next photo comes from the left.
    const rtl = document.documentElement.dir === 'rtl'
    go(index + ((dx < 0) !== rtl ? 1 : -1))
  }

  return (
    <section
      aria-roledescription="carousel"
      aria-label={t('sliderLabel')}
      className={cn('relative', className)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        className="relative aspect-[4/3] overflow-hidden bg-stone lg:aspect-square"
        onTouchStart={(e) => (touchStart.current = e.touches[0]?.clientX ?? null)}
        onTouchEnd={(e) => onTouchEnd(e.changedTouches[0]?.clientX ?? 0)}
      >
        {slides.map((slide, i) => (
          <div
            key={i}
            data-slide={i}
            data-active={i === index}
            role="group"
            aria-roledescription="slide"
            aria-label={t('slideOf', { n: i + 1, total })}
            aria-hidden={i !== index}
            className={cn(
              'absolute inset-0 transition-opacity duration-700 ease-out motion-reduce:transition-none',
              i === index ? 'opacity-100' : 'pointer-events-none opacity-0',
            )}
          >
            {slide}
          </div>
        ))}
      </div>

      {total > 1 ? (
        <div className="mt-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-1">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => go(i)}
                aria-label={t('slideOf', { n: i + 1, total })}
                aria-current={i === index ? 'true' : undefined}
                className="group grid h-11 w-10 place-items-center"
              >
                <span
                  className={cn(
                    'block h-0.5 w-7 transition-colors',
                    i === index ? 'bg-brand' : 'bg-line group-hover:bg-muted',
                  )}
                />
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label={t('previousSlide')}
              className="grid size-11 place-items-center rounded-[2px] border border-line hover:border-ink"
            >
              <ChevronLeft className="size-5 rtl:rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label={t('nextSlide')}
              className="grid size-11 place-items-center rounded-[2px] border border-line hover:border-ink"
            >
              <ChevronRight className="size-5 rtl:rotate-180" />
            </button>
          </div>
        </div>
      ) : null}
    </section>
  )
}
