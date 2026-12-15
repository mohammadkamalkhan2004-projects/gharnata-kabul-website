import type { CollectionConfig } from 'payload'
import { isAdmin, nobody } from '@/access/roles'

export const ProfileDownloads: CollectionConfig = {
  slug: 'profile-downloads',
  labels: { singular: 'Profile download', plural: 'Profile downloads' },
  admin: { useAsTitle: 'organisation', group: 'Inbox', defaultColumns: ['organisation', 'name', 'email', 'createdAt'] },
  access: { read: isAdmin, create: nobody, update: nobody, delete: isAdmin },
  defaultSort: '-createdAt',
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'organisation', type: 'text', required: true },
    { name: 'email', type: 'email', required: true },
    { name: 'locale', type: 'text' },
  ],
}
