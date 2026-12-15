import { getTranslations } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import type { Project, Sector } from '@/payload-types'
import { provinceName } from '@/lib/provinces'
import { CmsImage } from '../CmsImage'

/** Projects listed like a drawing register: one ruled row per project. */
export async function ProjectRegister({ projects, locale }: { projects: Project[]; locale: Locale }) {
  const t = await getTranslations()
  return (
    <ul className="border-t border-ink" data-testid="project-register">
      {projects.map((p) => {
        const sectors = (p.sectors ?? []).filter((s): s is Sector => typeof s === 'object')
        return (
          <li key={p.id} className="border-b border-line">
            <Link
              href={`/projects/${p.slug}`}
              className="group grid gap-5 py-6 md:grid-cols-12 md:items-center md:gap-8"
            >
              <CmsImage
                media={p.coverImage}
                placeholderLabel={t('common.photoPending')}
                sizes="(min-width: 768px) 20vw, 100vw"
                className="aspect-[4/3] md:col-span-3"
              />
              <div className="md:col-span-5">
                <h3 className="text-2xl font-semibold transition-colors group-hover:text-brand">{p.title}</h3>
                {p.summary ? <p className="mt-2 line-clamp-2 text-muted">{p.summary}</p> : null}
              </div>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm md:col-span-4">
                <div>
                  <dt className="text-muted">{t('common.client')}</dt>
                  <dd>{p.client}</dd>
                </div>
                <div>
                  <dt className="text-muted">{t('common.province')}</dt>
                  <dd>{provinceName(p.province, locale)}</dd>
                </div>
                <div>
                  <dt className="text-muted">{t('common.sector')}</dt>
                  <dd>{sectors.map((s) => s.name).join(locale === 'en' ? ', ' : '، ')}</dd>
                </div>
                <div>
                  <dt className="text-muted">{t('common.status')}</dt>
                  <dd>{p.projectStatus ? t(`status.${p.projectStatus}`) : ''}</dd>
                </div>
              </dl>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
