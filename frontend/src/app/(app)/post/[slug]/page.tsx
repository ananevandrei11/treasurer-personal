import { getPayload } from 'payload'
import { headers as getHeaders } from 'next/headers'
import React from 'react'

import config from '@payload-config'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { notFound } from 'next/navigation'
import { isPopulatedObject } from '@/modules/admin/lib'
import { isPopulatedArray } from '@/modules/admin/lib/isPopulated'
import { Badge } from '@/shared/ui/badge'

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug
  if (!slug) {
    notFound()
  }
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })
  const { user } = await payload.auth({ headers: await getHeaders() })

  const post = await payload.find({
    collection: 'posts',
    overrideAccess: false,
    limit: 1,
    user,
    draft: Boolean(user),
    where: {
      slug: { equals: slug },
    },
  })
  if (!post || !post.docs[0]) {
    notFound()
  }

  const postDocs = post.docs[0]
  const category = isPopulatedObject(postDocs.category) ? postDocs.category : null
  const author = isPopulatedObject(postDocs.author) ? postDocs.author : null
  const tags = isPopulatedArray(postDocs.tags) ? postDocs.tags : []

  return (
    <div className="">
      <h1 className="text-2xl font-extrabold tracking-tight">{postDocs.title}</h1>
      <h2>{category?.title}</h2>
      {author && <p>{author.email}</p>}
      {postDocs.content && <RichText data={postDocs.content} />}
      {tags?.map((i) => (
        <Badge key={i.id} variant="outline" colortype="pink">
          {i.title}
        </Badge>
      ))}
    </div>
  )
}
