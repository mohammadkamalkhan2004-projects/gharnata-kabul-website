import type { GlobalConfig } from 'payload'
import { anyone, isAdmin } from '@/access/roles'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site settings',
  admin: { group: 'Settings' },
  access: { read: anyone, update: isAdmin },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Contact',
          fields: [
            { name: 'phone', type: 'text' },
            { name: 'email', type: 'email' },
            { name: 'address', type: 'textarea', localized: true },
            {
              type: 'row',
              fields: [
                { name: 'latitude', type: 'number', defaultValue: 34.5281 },
                { name: 'longitude', type: 'number', defaultValue: 69.1723 },
              ],
            },
          ],
        },
        {
          label: 'Notifications',
          fields: [
            {
              name: 'inquiryEmails',
              type: 'text',
              admin: { description: 'Who receives new proposal requests. Separate several addresses with commas.' },
            },
            {
              name: 'applicationEmails',
              type: 'text',
              admin: { description: 'Who receives new job applications. Separate with commas.' },
            },
          ],
        },
        {
          label: 'Brand',
          fields: [
            { name: 'logo', type: 'upload', relationTo: 'media', admin: { description: 'Leave empty to show the text wordmark.' } },
            {
              name: 'companyProfile',
              type: 'upload',
              relationTo: 'media',
              admin: { description: 'PDF offered on the website as “Download company profile”.' },
            },
          ],
        },
        {
          label: 'Key figures',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'foundedYear', type: 'number', defaultValue: 2011 },
                { name: 'officeCount', type: 'number', defaultValue: 6 },
                { name: 'kabulYear', type: 'number', defaultValue: 2023 },
                { name: 'specialistCount', type: 'number', defaultValue: 25 },
              ],
            },
          ],
        },
        {
          label: 'Social',
          fields: [
            { name: 'linkedin', type: 'text' },
            { name: 'facebook', type: 'text' },
            { name: 'x', type: 'text', label: 'X (Twitter)' },
            { name: 'youtube', type: 'text' },
          ],
        },
      ],
    },
  ],
}
