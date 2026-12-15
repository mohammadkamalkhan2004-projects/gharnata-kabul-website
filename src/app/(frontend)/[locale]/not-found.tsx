import { getTranslations } from 'next-intl/server'
import { GirihPattern } from '@/components/art/GirihPattern'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { Container } from '@/components/ui/Container'

export default async function NotFound() {
  const t = await getTranslations('notFound')
  return (
    <section className="relative isolate overflow-hidden">
      <GirihPattern className="absolute inset-0 -z-10 text-brand" strokeOpacity={0.1} tile={120} />
      <Container className="py-32">
        <p className="figure-num text-7xl font-semibold text-brand">404</p>
        <h1 className="mt-6 text-headline font-semibold">{t('title')}</h1>
        <p className="mt-4 max-w-xl text-lg text-muted">{t('text')}</p>
        <ButtonLink href="/" className="mt-10">
          {t('back')}
        </ButtonLink>
      </Container>
    </section>
  )
}
