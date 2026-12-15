import type { Access, FieldAccess, PayloadRequest } from 'payload'

export type Role = 'admin' | 'editor' | 'hr'

const roleOf = (req: PayloadRequest): Role | undefined =>
  (req.user as { role?: Role } | null | undefined)?.role

export const hasRole =
  (...roles: Role[]) =>
  ({ req }: { req: PayloadRequest }): boolean => {
    const role = roleOf(req)
    return Boolean(role && roles.includes(role))
  }

export const isAdmin: Access = hasRole('admin')
export const isAdminOrEditor: Access = hasRole('admin', 'editor')
export const isAdminOrHR: Access = hasRole('admin', 'hr')
export const isAuthenticated: Access = ({ req }) => Boolean(req.user)
export const anyone: Access = () => true
export const nobody: Access = () => false

export const isAdminField: FieldAccess = ({ req }) => roleOf(req) === 'admin'

/** Published documents for everyone; drafts only for signed-in staff. */
export const publishedOrAuthenticated: Access = ({ req }) => {
  if (req.user) return true
  return { _status: { equals: 'published' } }
}
