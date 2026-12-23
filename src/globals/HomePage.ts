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
    {
      name: 'heroImages',
      label: 'Hero slider photos',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
      maxRows: 5,
      admin: {
        description:
          'Two or three wide photos (landscape, at least 1600 px wide) shown as a slider at the top of the home page. Empty = the geometric drawing.',
      },
    },
    // Earlier single hero photo; kept so existing databases update cleanly. Shown first in the slider if set.
    { name: 'heroImage', type: 'upload', relationTo: 'media', admin: { hidden: true } },
    {
      name: 'featuredProjects',
      type: 'relationship',
      relationTo: 'projects',
      hasMany: true,
      admin: { description: 'Projects shown on the home page, in this order. Empty = projects marked “featured”.' },
    },
  ],
}
