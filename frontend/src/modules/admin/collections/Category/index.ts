import type { CollectionConfig } from 'payload'

export const CategoryCollections: CollectionConfig = {
  slug: 'categories',
  access: {
    read: () => true,
  },
  admin: { useAsTitle: 'title' },
  versions: { drafts: true },
  fields: [{ name: 'title', type: 'text', required: true }],
}
