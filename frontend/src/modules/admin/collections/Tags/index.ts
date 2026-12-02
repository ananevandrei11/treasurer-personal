import type { CollectionConfig } from 'payload'

export const TagCollections: CollectionConfig = {
  slug: 'tags',
  access: {
    read: () => true,
  },
  admin: { useAsTitle: 'title' },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'posts', type: 'join', collection: 'posts', on: 'tags' },
    { name: 'pages', type: 'join', collection: 'pages', on: 'tags' },
  ],
}
