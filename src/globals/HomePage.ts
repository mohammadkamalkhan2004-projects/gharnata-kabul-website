import type { GlobalConfig } from 'payload'
import { anyone, isAdminOrEditor } from '@/access/roles'

export const HomePage: GlobalConfig = {
  slug: 'home-page',
  label: 'Home page',
  admin: { group: 'Pages' },
  access: { read: anyone, update: isAdminOrEditor },
  fields: [
    {
      name: 'heroTitle',
      type: 'text',
      localized: true,
      admin: { description: 'Leave empty to use the default headline.' },
    },
    { name: 'heroText', type: 'textarea', localized: true },
    { name: 'heroImage', type: 'upload', relationTo: 'media' },
    {
      name: 'featuredProjects',
      type: 'relationship',
      relationTo: 'projects',
      hasMany: true,
      admin: { description: 'Projects shown on the home page, in this order. Empty = projects marked “featured”.' },
    },
  ],
}
