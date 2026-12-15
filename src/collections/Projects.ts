import type { CollectionConfig } from 'payload'
import { isAdminOrEditor, publishedOrAuthenticated } from '@/access/roles'
import { slugField } from '@/fields/slug'
import { provinceOptions } from '@/lib/provinces'

export const Projects: CollectionConfig = {
  slug: 'projects',
  admin: {
    useAsTitle: 'title',
    group: 'Content',
    defaultColumns: ['title', 'province', 'projectStatus', 'featured', '_status'],
  },
  access: {
    read: publishedOrAuthenticated,
    create: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdminOrEditor,
  },
  versions: { drafts: true, maxPerDoc: 20 },
  defaultSort: 'order',
  fields: [
    { name: 'title', type: 'text', required: true, localized: true },
    slugField(),
    { name: 'summary', type: 'textarea', localized: true },
    {
      type: 'row',
      fields: [
        { name: 'client', type: 'text', localized: true },
        { name: 'location', type: 'text', localized: true },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'province', type: 'select', options: provinceOptions },
        {
          name: 'projectStatus',
          type: 'select',
          defaultValue: 'completed',
          options: [
            { label: 'Completed', value: 'completed' },
            { label: 'Ongoing', value: 'ongoing' },
            { label: 'Proposal and planning', value: 'proposal' },
          ],
        },
        { name: 'year', type: 'text' },
      ],
    },
    { name: 'sectors', type: 'relationship', relationTo: 'sectors', hasMany: true },
    { name: 'scope', type: 'textarea', localized: true },
    { name: 'purpose', type: 'textarea', localized: true },
    {
      name: 'achievements',
      type: 'array',
      fields: [{ name: 'text', type: 'textarea', localized: true, required: true }],
    },
    {
      name: 'keyFacts',
      type: 'array',
      admin: { description: 'Short figures such as plot area, beds or length.' },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'label', type: 'text', localized: true, required: true },
            { name: 'value', type: 'text', localized: true, required: true },
          ],
        },
      ],
    },
    { name: 'coverImage', type: 'upload', relationTo: 'media' },
    { name: 'gallery', type: 'upload', relationTo: 'media', hasMany: true },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar', description: 'Show on the home page.' },
    },
    { name: 'order', type: 'number', defaultValue: 0, admin: { position: 'sidebar' } },
  ],
}
