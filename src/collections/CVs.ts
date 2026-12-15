import type { CollectionConfig } from 'payload'
import { isAdmin, isAdminOrHR, nobody } from '@/access/roles'

export const CV_MAX_BYTES = 5 * 1024 * 1024
export const CV_MIME_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
]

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
