import type { CollectionConfig } from 'payload'
import { anyone, isAdmin } from '@/access/roles'

export const Offices: CollectionConfig = {
  slug: 'offices',
  admin: { useAsTitle: 'name', group: 'Settings', defaultColumns: ['name', 'country', 'website'] },
  access: { read: anyone, create: isAdmin, update: isAdmin, delete: isAdmin },
  defaultSort: 'order',
  fields: [
    { name: 'name', type: 'text', required: true, localized: true },
    {
      type: 'row',
      fields: [
        { name: 'city', type: 'text', localized: true },
        { name: 'country', type: 'text', required: true, localized: true },
      ],
    },
    { name: 'address', type: 'textarea', localized: true },
    {
      type: 'row',
      fields: [
        { name: 'phone', type: 'text' },
        { name: 'email', type: 'email' },
      ],
    },
    { name: 'website', type: 'text', admin: { description: 'Full address, e.g. https://gharnata.com' } },
    { name: 'isHeadquarters', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar' } },
    { name: 'isThisOffice', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar' } },
    { name: 'order', type: 'number', defaultValue: 0, admin: { position: 'sidebar' } },
  ],
}
