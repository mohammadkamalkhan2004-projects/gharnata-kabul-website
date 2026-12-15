import { GirihPattern } from '../art/GirihPattern'
import { ButtonLink } from '../ui/ButtonLink'
import { Container } from '../ui/Container'

export function CallToAction({ title, text, button }: { title: string; text: string; button: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-brand text-paper">
      <GirihPattern className="absolute inset-0 -z-10 text-paper" strokeOpacity={0.12} tile={120} />
      <Container className="flex flex-col gap-8 py-20 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-headline font-semibold">{title}</h2>
          <p className="mt-4 text-lg text-paper/85">{text}</p>
        </div>
        <ButtonLink href="/contact" variant="inverse" className="shrink-0">
          {button}
        </ButtonLink>
      </Container>
    </section>
  )
}
