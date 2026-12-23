import Image from 'next/image'
import { imageSrc } from '@/lib/imageSrc'
import type { Media } from '@/payload-types'
import { octagram, toPoints } from '../art/geometry'

export function StarMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round">
        {octagram(20, 20, 17).map((sq, i) => (
          <polygon key={i} points={toPoints(sq)} />
        ))}
        <circle cx="20" cy="20" r="5.5" />
      </g>
    </svg>
  )
}

/** Text wordmark used until the client uploads a logo in Site settings. */
export function Wordmark({ logo, subline, inverse = false }: { logo?: Media | number | null; subline: string; inverse?: boolean }) {
  if (logo && typeof logo === 'object' && logo.url) {
    return (
      <Image src={imageSrc(logo.url)} alt="Gharnata" width={logo.width ?? 160} height={logo.height ?? 48} className="h-10 w-auto" />
    )
  }
  return (
    <span className="flex items-center gap-3" dir="ltr">
      <StarMark className={inverse ? 'size-9 text-paper' : 'size-9 text-brand'} />
      <span className="flex flex-col leading-none">
        <span className="text-[1.35rem] font-semibold tracking-[0.08em]" style={{ fontStretch: '125%' }}>
          GHARNATA
        </span>
        <span className={inverse ? 'mt-1 text-[0.7rem] text-paper/70' : 'mt-1 text-[0.7rem] text-muted'}>{subline}</span>
      </span>
    </span>
  )
}
