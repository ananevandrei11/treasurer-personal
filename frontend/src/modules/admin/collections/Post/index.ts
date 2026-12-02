import { slugField, type CollectionConfig } from 'payload'
import { isCanChange } from '../../access'

export const PostCollections: CollectionConfig = {
  slug: 'posts',
  access: {
    read: () => true,
    create: isCanChange,
    update: isCanChange,
    delete: isCanChange,
  },
  admin: { useAsTitle: 'title' },
  versions: { drafts: true },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'slugSource', type: 'text', required: true, unique: true },
    { name: 'content', type: 'richText' },
    { name: 'category', type: 'relationship', relationTo: 'categories' },
    { name: 'tags', type: 'relationship', relationTo: 'tags', hasMany: true },
    { name: 'author', type: 'relationship', relationTo: 'users' },
    slugField({
      useAsSlug: 'slugSource',
    }),
  ],
}
