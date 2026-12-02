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
      name: 'content'
    },
    slugField({
      useAsSlug: 'slugSource'
    }),
  ],
}
