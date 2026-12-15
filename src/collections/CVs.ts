import type { CollectionConfig } from 'payload'
import { isAdmin, isAdminOrHR, nobody } from '@/access/roles'
import { CV_MIME_TYPES } from '@/lib/forms/guard'



/** Private uploads: CV files attached to job applications. Never public. */
export const CVs: CollectionConfig = {
  slug: 'cvs',
  labels: { singular: 'CV', plural: 'CVs' },
  admin: { group: 'Inbox', hidden: ({ user }) => (user as { role?: string } | null)?.role === 'editor' },
  access: { read: isAdminOrHR, create: nobody, update: nobody, delete: isAdmin },
  fields: [],
  upload: {
    staticDir: 'uploads/cvs',
    mimeTypes: CV_MIME_TYPES,
    filesRequiredOnCreate: true,
  },
}
