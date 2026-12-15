import type { CollectionConfig } from 'payload'
import { anyone, isAdminOrEditor } from '@/access/roles'

export const teamUnits = ['leadership', 'pmu', 'operations', 'transportation', 'building'] as const

export const TeamMembers: CollectionConfig = {
  slug: 'team-members',
  labels: { singular: 'Team member', plural: 'Team members' },
  admin: { useAsTitle: 'name', group: 'Content', defaultColumns: ['name', 'role', 'unit', 'showOnSite'] },
  access: { read: anyone, create: isAdminOrEditor, update: isAdminOrEditor, delete: isAdminOrEditor },
  defaultSort: 'order',
  fields: [
    { name: 'name', type: 'text', required: true, localized: true },
    { name: 'role', type: 'text', required: true, localized: true },
    {
      name: 'unit',
      type: 'select',
      required: true,
      options: [
        { label: 'Leadership', value: 'leadership' },
        { label: 'Project Management Unit', value: 'pmu' },
        { label: 'Operations Support Unit', value: 'operations' },
        { label: 'Transportation Department', value: 'transportation' },
        { label: 'Building Department', value: 'building' },
      ],
    },
    { name: 'qualification', type: 'text', localized: true },
    { name: 'experienceYears', type: 'number', min: 0 },
    { name: 'photo', type: 'upload', relationTo: 'media' },
    { name: 'bio', type: 'textarea', localized: true },
    { name: 'showOnSite', type: 'checkbox', defaultValue: true, admin: { position: 'sidebar' } },
    { name: 'order', type: 'number', defaultValue: 0, admin: { position: 'sidebar' } },
  ],
}
