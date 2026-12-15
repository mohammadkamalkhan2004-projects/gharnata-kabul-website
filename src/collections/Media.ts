import type { CollectionConfig } from 'payload'
import { anyone, isAdminOrEditor } from '@/access/roles'

export const Media: CollectionConfig = {
  slug: 'media',
  admin: { group: 'Content', description: 'Photos, renders and documents used on the website.' },
  access: { read: anyone, create: isAdminOrEditor, update: isAdminOrEditor, delete: isAdminOrEditor },
  fields: [
    {
      name: 'alt',
      type: 'text',
      localized: true,
      admin: { description: 'Describe the image for visitors who cannot see it.' },
    },
    { name: 'caption', type: 'text', localized: true },
  ],
  upload: {
    staticDir: 'uploads/media',
    mimeTypes: ['image/*', 'application/pdf'],
    focalPoint: true,
    imageSizes: [
      { name: 'thumb', width: 480, height: 360, position: 'centre' },
      { name: 'card', width: 960, height: 720, position: 'centre' },
      { name: 'wide', width: 1920, height: undefined },
    ],
    adminThumbnail: 'thumb',
  },
}
