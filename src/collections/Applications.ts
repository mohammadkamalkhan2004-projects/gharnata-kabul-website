import type { CollectionConfig } from 'payload'
import { isAdminOrHR, nobody } from '@/access/roles'

export const Applications: CollectionConfig = {
  slug: 'applications',
  admin: {
    useAsTitle: 'name',
    group: 'Inbox',
    defaultColumns: ['name', 'positionTitle', 'status', 'createdAt'],
  },
  access: { read: isAdminOrHR, create: nobody, update: isAdminOrHR, delete: isAdminOrHR },
  defaultSort: '-createdAt',
  fields: [
    {
      name: 'status',
      type: 'select',
      defaultValue: 'new',
      options: [
        { label: 'New', value: 'new' },
        { label: 'Shortlisted', value: 'shortlisted' },
        { label: 'Rejected', value: 'rejected' },
        { label: 'Hired', value: 'hired' },
      ],
      admin: { position: 'sidebar' },
    },
    { name: 'notes', type: 'textarea', admin: { position: 'sidebar', description: 'Internal notes' } },
    { name: 'name', type: 'text', required: true },
    { name: 'email', type: 'email', required: true },
    { name: 'phone', type: 'text' },
    { name: 'job', type: 'relationship', relationTo: 'jobs' },
    { name: 'positionTitle', type: 'text', admin: { description: 'Position as shown to the applicant' } },
    { name: 'coverNote', type: 'textarea' },
    { name: 'cv', type: 'upload', relationTo: 'cvs', required: true },
    { name: 'locale', type: 'text', admin: { readOnly: true } },
  ],
}
