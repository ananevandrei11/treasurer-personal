import sharp from 'sharp'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { buildConfig } from 'payload'
import path from 'path'
import { fileURLToPath } from 'url'
import { MediaCollections } from '@/modules/admin/collections/Media'
import { UsersCollections } from '@/modules/admin/collections/Users'
import { PageCollections } from '@/modules/admin/collections/Page'
import { PostCollections } from './collections/Post'
import { CategoryCollections } from './collections/Category'
import { TagCollections } from './collections/Tags'

const dirname = path.dirname(fileURLToPath(import.meta.url))
export default buildConfig({
  // If you'd like to use Rich Text, pass your editor here
  editor: lexicalEditor(),

  // Define and configure your collections in this array
  collections: [
    UsersCollections,
    MediaCollections,
    PageCollections,
    PostCollections,
    CategoryCollections,
    TagCollections,
  ],

  // Your Payload secret - should be a complex and secure string, unguessable
  secret: process.env.PAYLOAD_SECRET || '',
  db: postgresAdapter({
    // Postgres-specific arguments go here.
    // `pool` is required.
    pool: {
      connectionString: process.env.DATABASE_PAYLOAD_URI,
    },
    migrationDir: path.resolve(dirname, './migrations'),
  }),
  // If you want to resize images, crop, set focal point, etc.
  // make sure to install it and pass it to the config.
  // This is optional - if you don't need to do these things,
  // you don't need it!
  sharp,
  admin: {
    importMap: {
      importMapFile: path.resolve(dirname, '../../app/(payload)/admin/importMap.ts'),
    },
    livePreview: {
      url: ({ data }) => `http://localhost:3000/${data.slug}`,
      collections: ['pages'],
    },
  },
  typescript: {
    autoGenerate: true,
    outputFile: path.resolve(dirname, './payload-types.ts'),
  },
})
