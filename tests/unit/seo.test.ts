import { describe, expect, it } from 'vitest'
import { buildMetadata, organizationJsonLd } from '@/lib/seo'

const SITE = 'https://gharnata.example'

describe('buildMetadata', () => {
  it('sets the canonical URL and language alternates for a Dari page', () => {
    const m = buildMetadata({ locale: 'fa', path: '/projects', title: 'پروژه‌ها', description: 'd', siteUrl: SITE })
    expect(m.alternates?.canonical).toBe(`${SITE}/fa/projects`)
    expect(m.alternates?.languages).toEqual({
      en: `${SITE}/en/projects`,
      fa: `${SITE}/fa/projects`,
      ps: `${SITE}/ps/projects`,
      'x-default': `${SITE}/en/projects`,
    })
  })

  it('treats the home page path as the locale root', () => {
    const m = buildMetadata({ locale: 'en', path: '/', title: 'Home', description: 'd', siteUrl: SITE })
    expect(m.alternates?.canonical).toBe(`${SITE}/en`)
  })

  it('fills Open Graph with the locale and title', () => {
    const m = buildMetadata({ locale: 'ps', path: '/about', title: 'زموږ په اړه', description: 'd', siteUrl: SITE })
    expect(m.openGraph).toMatchObject({ locale: 'ps_AF', title: 'زموږ په اړه', url: `${SITE}/ps/about` })
  })
})

describe('organizationJsonLd', () => {
  it('describes the Kabul office as part of GCE', () => {
    const ld = organizationJsonLd({ siteUrl: SITE, name: 'Gharnata', email: 'info@x.af' })
    expect(ld['@type']).toBe('Organization')
    expect(ld.parentOrganization).toMatchObject({ name: 'Gharnata Consultant Engineers' })
    expect(ld.address).toMatchObject({ addressLocality: 'Kabul', addressCountry: 'AF' })
  })
})
