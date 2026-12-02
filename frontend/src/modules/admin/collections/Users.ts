import type { CollectionConfig } from 'payload'
import { isSuperAdmin, isViewer } from '../access'

export const UsersCollections: CollectionConfig = {
  slug: 'users',
  access: {
    read: (req) => !isViewer(req),
    create: isSuperAdmin,
    update: isSuperAdmin,
    delete: isSuperAdmin,
  },
  admin: {
    useAsTitle: 'email',
  },
  auth: true,
  fields: [
    {
      name: 'role',
      type: 'select',
      options: ['editor', 'author', 'viewer', 'super-admin'],
      defaultValue: 'author',
      required: true,
      access: { update: ({ req: { user } }) => user?.role === 'super-admin' },
    },
  ],
}
