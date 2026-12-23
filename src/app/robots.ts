import type { MetadataRoute } from 'next'
import { isNoIndex, siteUrl } from '@/lib/seo'

export default function robots(): MetadataRoute.Robots {
  if (isNoIndex()) return { rules: [{ userAgent: '*', disallow: '/' }] }
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/admin', '/api'] }],
    sitemap: `${siteUrl()}/sitemap.xml`,
  }
}
