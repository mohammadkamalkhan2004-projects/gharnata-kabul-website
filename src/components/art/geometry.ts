/** Geometry for the eight-pointed star (khatam) used across the site. */
export type Pt = [number, number]

export function polygon(cx: number, cy: number, r: number, sides: number, rotationDeg = 0): Pt[] {
  return Array.from({ length: sides }, (_, i) => {
    const a = ((rotationDeg + (360 / sides) * i) * Math.PI) / 180
    return [round(cx + r * Math.cos(a)), round(cy + r * Math.sin(a))]
  })
}

/** Eight-pointed star drawn as two overlapping squares. Returns the two squares. */
export function octagram(cx: number, cy: number, r: number, rotationDeg = 0): [Pt[], Pt[]] {
  return [polygon(cx, cy, r, 4, rotationDeg), polygon(cx, cy, r, 4, rotationDeg + 45)]
}

export const toPoints = (pts: Pt[]): string => pts.map((p) => p.join(',')).join(' ')

function round(n: number): number {
  return Math.round(n * 100) / 100
}
