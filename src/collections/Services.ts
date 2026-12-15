import type { CollectionConfig } from 'payload'
import { anyone, isAdminOrEditor } from '@/access/roles'
import { slugField } from '@/fields/slug'

export const Services: CollectionConfig = {
  slug: 'services',
  admin: { useAsTitle: 'title', group: 'Content', defaultColumns: ['title', 'kind', 'order'] },
  access: { read: anyone, create: isAdminOrEditor, update: isAdminOrEditor, delete: isAdminOrEditor },
  defaultSort: 'order',
  fields: [
    { name: 'title', type: 'text', required: true, localized: true },
    slugField(),
    {
      name: 'kind',
      type: 'select',
      defaultValue: 'expertise',
      options: [
        { label: 'Area of expertise', value: 'expertise' },
        { label: 'Engineering discipline', value: 'discipline' },
      ],
      admin: { position: 'sidebar' },
    },
    { name: 'summary', type: 'textarea', localized: true },
    { name: 'body', type: 'richText', localized: true },
    {
      name: 'highlights',
      type: 'array',
      fields: [{ name: 'text', type: 'text', localized: true, required: true }],
    },
    {
      name: 'icon',
      type: 'select',
      admin: { position: 'sidebar', description: 'Line drawing shown with the service.' },
      options: [
        'masterplan', 'hospital', 'interior', 'heritage', 'exhibition', 'rail', 'bridge', 'mep',
        'survey', 'soil', 'cost', 'management', 'environment',
      ].map((v) => ({ label: v, value: v })),
    },
    { name: 'image', type: 'upload', relationTo: 'media' },
    { name: 'order', type: 'number', defaultValue: 0, admin: { position: 'sidebar' } },
  ],
}
