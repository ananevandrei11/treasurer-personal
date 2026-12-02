import { slugField, type CollectionConfig } from 'payload'

export const PageCollections: CollectionConfig = {
  slug: 'pages',
  admin: {
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
    },
    {
      name: 'slugSource',
      type: 'text',
    },
    {
      type: 'richText',
      name: 'content',
    },

    { name: 'tags', type: 'relationship', relationTo: 'tags', hasMany: true },
    slugField({
      useAsSlug: 'slugSource',
    }),
  ],
}
