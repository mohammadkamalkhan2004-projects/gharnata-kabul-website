import type { GlobalConfig } from 'payload'
import { anyone, isAdminOrEditor } from '@/access/roles'

export const AboutPage: GlobalConfig = {
  slug: 'about-page',
  label: 'About page',
  admin: { group: 'Pages' },
  access: { read: anyone, update: isAdminOrEditor },
  fields: [
    { name: 'story', type: 'richText', localized: true },
    { name: 'expansion', type: 'richText', localized: true },
    { name: 'approach', type: 'richText', localized: true },
    { name: 'sustainability', type: 'richText', localized: true },
    { name: 'image', type: 'upload', relationTo: 'media' },
  ],
}
