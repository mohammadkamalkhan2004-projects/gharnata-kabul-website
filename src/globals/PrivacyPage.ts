import type { GlobalConfig } from 'payload'
import { anyone, isAdmin } from '@/access/roles'

export const PrivacyPage: GlobalConfig = {
  slug: 'privacy-page',
  label: 'Privacy policy',
  admin: { group: 'Pages' },
  access: { read: anyone, update: isAdmin },
  fields: [{ name: 'body', type: 'richText', localized: true }],
}
