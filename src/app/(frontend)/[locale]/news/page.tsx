import { getTranslations, setRequestLocale } from 'next-intl/server'
import { CmsImage } from '@/components/CmsImage'
import { PageHeader } from '@/components/sections/PageHeader'
import { Container } from '@/components/ui/Container'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { buildMetadata } from '@/lib/seo'
import { formatDate, formatNumber } from '@/lib/format'
import { getNews } from '@/lib/queries'

export default async function NewsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: Locale }>
  searchParams: Promise<{ page?: string }>
}) {
  const { locale } = await params
  const page = Math.max(1, Number.parseInt((await searchParams).page ?? '1', 10) || 1)
  setRequestLocale(locale)
  const [t, news] = await Promise.all([getTranslations(), getNews({ locale, page })])

  return (
    <>
      <PageHeader title={t('news.title')} intro={t('news.intro')} />
      <Container className="py-16 md:py-24">
        {news.docs.length ? (
          <ul className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {news.docs.map((n) => (
              <li key={n.id}>
                <Link href={`/news/${n.slug}`} className="group block">
                  <CmsImage media={n.cover} placeholderLabel={t('common.photoPending')} sizes="33vw" className="aspect-[3/2]" />
                  <time className="mt-5 block text-sm text-muted" dateTime={n.publishedAt}>
                    {formatDate(n.publishedAt, locale)}
                  </time>
                  <h2 className="mt-2 text-xl font-semibold group-hover:text-brand">{n.title}</h2>
                  {n.excerpt ? <p className="mt-2 line-clamp-3 text-muted">{n.excerpt}</p> : null}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-lg text-muted">{t('news.empty')}</p>
        )}
        {news.totalPages > 1 ? (
          <nav className="mt-16 flex items-center justify-between border-t border-line pt-6 text-sm">
            {news.hasPrevPage ? (
              <Link href={{ pathname: '/news', query: { page: page - 1 } }} className="text-brand underline">
                {t('common.previous')}
              </Link>
            ) : (
              <span />
            )}
            <span className="text-muted">
              {t('common.pageOf', { page: formatNumber(page, locale), total: formatNumber(news.totalPages, locale) })}
            </span>
            {news.hasNextPage ? (
              <Link href={{ pathname: '/news', query: { page: page + 1 } }} className="text-brand underline">
                {t('common.next')}
              </Link>
            ) : (
              <span />
            )}
          </nav>
        ) : null}
      </Container>
    </>
  )
}

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale })
  return buildMetadata({ locale, path: '/news', title: t('news.title'), description: t('news.intro') })
}
