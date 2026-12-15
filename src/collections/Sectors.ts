import type { CollectionConfig } from 'payload'
import { anyone, isAdminOrEditor } from '@/access/roles'
import { slugField } from '@/fields/slug'

export const Sectors: CollectionConfig = {
  slug: 'sectors',
  admin: { useAsTitle: 'name', group: 'Content', defaultColumns: ['name', 'slug'] },
  access: { read: anyone, create: isAdminOrEditor, update: isAdminOrEditor, delete: isAdminOrEditor },
  defaultSort: 'order',
  fields: [
    { name: 'name', type: 'text', required: true, localized: true },
    slugField('name'),
    { name: 'order', type: 'number', defaultValue: 0, admin: { position: 'sidebar' } },
  ],
}
