import { slugField, type CollectionConfig } from 'payload'
import { publishedOrLoggedIn } from '../../access'

export const PostCollections: CollectionConfig = {
  slug: 'posts',
  access: {
    read: publishedOrLoggedIn,
  },
  admin: { useAsTitle: 'title' },
  versions: { drafts: true },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'slugSource', type: 'text', required: true, unique: true },
    { name: 'content', type: 'richText' },
    { name: 'category', type: 'relationship', relationTo: 'categories' },
    slugField({
      useAsSlug: 'slugSource',
    }),
  ],
}
