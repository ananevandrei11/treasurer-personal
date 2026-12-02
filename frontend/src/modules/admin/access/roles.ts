import type { Access } from 'payload'
import type { User } from '../payload-types'

export const publishedOrLoggedIn: Access = ({ req: { user } }) => {
  if (user) return true

  return { _status: { equals: 'published' } }
}

export const isRole = (user: User | null, role: User['role']) => {
  if (!user) return false
  if (user.role === role) return true
  return false
}
export const isViewer: Access = ({ req: { user } }) => isRole(user, 'viewer')
export const isEditor: Access = ({ req: { user } }) => isRole(user, 'editor')
export const isSuperAdmin: Access = ({ req: { user } }) => isRole(user, 'super-admin')
export const isCanChange: Access = ({ req: { user } }) => {
  if (!user || user.role === 'viewer') return false
  if (user.role === 'editor' || user.role === 'super-admin') return true
  return { author: { equals: user.id } }
}
