import { octagram, polygon, toPoints } from './geometry'

/**
 * The hero's signature: an eight-pointed star set out like a technical drawing —
 * construction circles, axes and setting-out lines drawn in on page load.
 */
export function HeroDrawing({ className }: { className?: string }) {
  const C = 300
  const outer = octagram(C, C, 230)
  const inner = octagram(C, C, 130, 22.5)
  const octagon = polygon(C, C, 175, 8, 22.5)
  let i = 0
  const n = () => ({ pathLength: 1, style: { ['--i' as string]: i++ } })
  const rays = Array.from({ length: 16 }, (_, k) => polygon(C, C, 270, 16)[k])

  return (
    <svg
      viewBox="0 0 600 600"
      className={className}
      role="img"
      aria-label="Eight-pointed star drawn as a technical drawing"
    >
      <g className="draw-in" fill="none" stroke="currentColor" vectorEffect="non-scaling-stroke">
        <circle cx={C} cy={C} r={270} strokeWidth={0.75} strokeOpacity={0.35} strokeDasharray="4 6" {...n()} />
        <line x1={C} y1={10} x2={C} y2={590} strokeWidth={0.6} strokeOpacity={0.35} {...n()} />
        <line x1={10} y1={C} x2={590} y2={C} strokeWidth={0.6} strokeOpacity={0.35} {...n()} />
        {rays.map(([x, y], k) => (
          <line key={`ray-${k}`} x1={C} y1={C} x2={x} y2={y} strokeWidth={0.5} strokeOpacity={0.18} {...n()} />
        ))}
        {outer.map((sq, k) => (
          <polygon key={`o-${k}`} points={toPoints(sq)} strokeWidth={1.6} {...n()} />
        ))}
        <polygon points={toPoints(octagon)} strokeWidth={0.9} strokeOpacity={0.6} {...n()} />
        {inner.map((sq, k) => (
          <polygon key={`i-${k}`} points={toPoints(sq)} strokeWidth={1.2} {...n()} />
        ))}
        <circle cx={C} cy={C} r={58} strokeWidth={0.9} {...n()} />
        <circle cx={C} cy={C} r={4} strokeWidth={1.2} {...n()} />
      </g>
      <g fill="currentColor" fillOpacity={0.55} fontSize={11} fontFamily="var(--font-archivo)" style={{ fontStretch: '100%' }}>
        <line x1={30} y1={575} x2={570} y2={575} stroke="currentColor" strokeOpacity={0.35} strokeWidth={0.6} />
        <line x1={30} y1={569} x2={30} y2={581} stroke="currentColor" strokeOpacity={0.35} strokeWidth={0.6} />
        <line x1={570} y1={569} x2={570} y2={581} stroke="currentColor" strokeOpacity={0.35} strokeWidth={0.6} />
        <text x={300} y={594} textAnchor="middle" direction="ltr">
          Ø 540
        </text>
      </g>
    </svg>
  )
}
