import { notFound } from 'next/navigation'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { CmsImage } from '@/components/CmsImage'
import { RichText } from '@/components/RichText'
import { Container } from '@/components/ui/Container'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { buildMetadata } from '@/lib/seo'
import { formatDate } from '@/lib/format'
import { getArticleBySlug } from '@/lib/queries'

export default async function ArticlePage({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale, slug } = await params
  setRequestLocale(locale)
  const [t, article] = await Promise.all([getTranslations(), getArticleBySlug(slug, locale)])
  if (!article) notFound()

  return (
    <article>
      <Container className="max-w-4xl py-14 md:py-20">
        <Link href="/news" className="text-sm text-muted hover:text-brand">
          {t('common.backTo', { page: t('nav.news') })}
        </Link>
        <time className="mt-10 block text-sm text-muted" dateTime={article.publishedAt}>
          {formatDate(article.publishedAt, locale)}
        </time>
        <h1 className="mt-3 text-headline font-semibold">{article.title}</h1>
        {article.excerpt ? <p className="mt-6 text-xl text-muted">{article.excerpt}</p> : null}
      </Container>
      {article.cover && typeof article.cover === 'object' ? (
        <Container>
          <CmsImage media={article.cover} placeholderLabel="" priority className="aspect-[21/9]" />
        </Container>
      ) : null}
      <Container className="max-w-4xl py-14">
        <RichText data={article.body} />
      </Container>
    </article>
  )
}

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale, slug } = await params
  const doc = await getArticleBySlug(slug, locale)
  if (!doc) return {}
  return buildMetadata({
    locale,
    path: `/news/${slug}`,
    title: doc.title,
    description: doc.excerpt,
    image: doc.cover && typeof doc.cover === 'object' ? doc.cover.url : null,
  })
}
