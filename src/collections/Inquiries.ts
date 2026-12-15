import type { CollectionConfig } from 'payload'
import { isAdmin, nobody } from '@/access/roles'

export const organisationTypes = ['ministry', 'ngo', 'developer', 'other'] as const

export const Inquiries: CollectionConfig = {
  slug: 'inquiries',
  labels: { singular: 'Proposal request', plural: 'Proposal requests' },
  admin: {
    useAsTitle: 'organisation',
    group: 'Inbox',
    defaultColumns: ['organisation', 'name', 'organisationType', 'status', 'createdAt'],
  },
  access: { read: isAdmin, create: nobody, update: isAdmin, delete: isAdmin },
  defaultSort: '-createdAt',
  fields: [
    {
      name: 'status',
      type: 'select',
      defaultValue: 'new',
      options: [
        { label: 'New', value: 'new' },
        { label: 'In progress', value: 'inProgress' },
        { label: 'Closed', value: 'closed' },
      ],
      admin: { position: 'sidebar' },
    },
    { name: 'notes', type: 'textarea', admin: { position: 'sidebar', description: 'Internal notes' } },
    { name: 'name', type: 'text', required: true },
    { name: 'organisation', type: 'text', required: true },
    {
      name: 'organisationType',
      type: 'select',
      options: [
        { label: 'Government ministry or agency', value: 'ministry' },
        { label: 'Donor, NGO or international organisation', value: 'ngo' },
        { label: 'Private developer or company', value: 'developer' },
        { label: 'Other', value: 'other' },
      ],
    },
    { name: 'email', type: 'email', required: true },
    { name: 'phone', type: 'text' },
    { name: 'sector', type: 'text' },
    { name: 'message', type: 'textarea', required: true },
    { name: 'locale', type: 'text', admin: { readOnly: true } },
  ],
}
