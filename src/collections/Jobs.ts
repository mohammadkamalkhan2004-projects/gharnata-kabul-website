import type { CollectionConfig } from 'payload'
import { anyone, hasRole } from '@/access/roles'
import { slugField } from '@/fields/slug'

const staff = hasRole('admin', 'hr')

export const Jobs: CollectionConfig = {
  slug: 'jobs',
  admin: { useAsTitle: 'title', group: 'Careers', defaultColumns: ['title', 'department', 'open', 'deadline'] },
  access: { read: anyone, create: staff, update: staff, delete: staff },
  defaultSort: '-createdAt',
  fields: [
    { name: 'title', type: 'text', required: true, localized: true },
    slugField(),
    {
      type: 'row',
      fields: [
        { name: 'department', type: 'text', localized: true },
        { name: 'location', type: 'text', localized: true },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'employmentType',
          type: 'select',
          defaultValue: 'fullTime',
          options: [
            { label: 'Full-time', value: 'fullTime' },
            { label: 'Part-time', value: 'partTime' },
            { label: 'Contract', value: 'contract' },
            { label: 'Internship', value: 'internship' },
          ],
        },
        { name: 'deadline', type: 'date', admin: { date: { pickerAppearance: 'dayOnly' } } },
      ],
    },
    { name: 'summary', type: 'textarea', localized: true },
    { name: 'description', type: 'richText', localized: true },
    {
      name: 'requirements',
      type: 'array',
      fields: [{ name: 'text', type: 'text', localized: true, required: true }],
    },
    {
      name: 'open',
      type: 'checkbox',
      defaultValue: true,
      admin: { position: 'sidebar', description: 'Untick to hide the position and stop applications.' },
    },
  ],
}
