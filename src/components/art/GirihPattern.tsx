import { useId } from 'react'
import { octagram, toPoints } from './geometry'

const TILE = 96
const R = 20
const D = Math.round(R * Math.SQRT1_2 * 100) / 100

/**
 * Repeating lattice of eight-pointed stars — a nod to Gharnata (Granada) and Afghan
 * geometric craft. Purely decorative.
 */
export function GirihPattern({
  className,
  strokeOpacity = 0.18,
  tile = TILE,
}: {
  className?: string
  strokeOpacity?: number
  tile?: number
}) {
  const id = useId().replace(/:/g, '')
  const stars: [number, number][] = [
    [0, 0],
    [TILE, 0],
    [0, TILE],
    [TILE, TILE],
    [TILE / 2, TILE / 2],
  ]
  const c = TILE / 2
  const links: [number, number, number, number][] = [
    [c - D, c - D, D, D],
    [c + D, c - D, TILE - D, D],
    [c - D, c + D, D, TILE - D],
    [c + D, c + D, TILE - D, TILE - D],
  ]
  return (
    <svg aria-hidden="true" className={className} width="100%" height="100%">
      <defs>
        <pattern
          id={id}
          width={tile}
          height={tile}
          patternUnits="userSpaceOnUse"
          viewBox={`0 0 ${TILE} ${TILE}`}
        >
          <g fill="none" stroke="currentColor" strokeOpacity={strokeOpacity} strokeWidth="1">
            {stars.map(([x, y]) =>
              octagram(x, y, R).map((sq, i) => <polygon key={`${x}-${y}-${i}`} points={toPoints(sq)} />),
            )}
            {links.map(([x1, y1, x2, y2], i) => (
              <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />
            ))}
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}
