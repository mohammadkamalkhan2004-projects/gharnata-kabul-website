import type { ReactNode } from 'react'
import { GirihPattern } from '../art/GirihPattern'
import { Container } from '../ui/Container'

export function PageHeader({ title, intro, children }: { title: string; intro?: string | null; children?: ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden border-b border-line">
      <div className="absolute inset-y-0 end-0 -z-10 hidden w-[38%] text-brand md:block">
        <GirihPattern strokeOpacity={0.16} tile={110} />
      </div>
      <Container className="py-16 md:py-24">
        <h1 className="max-w-4xl text-display font-semibold">{title}</h1>
        {intro ? <p className="mt-6 max-w-2xl text-xl text-muted">{intro}</p> : null}
        {children}
      </Container>
    </section>
  )
}
