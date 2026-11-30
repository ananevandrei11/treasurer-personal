import { getPayload } from 'payload'
import { headers as getHeaders } from 'next/headers'
import React from 'react'

import config from '@payload-config'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { notFound } from 'next/navigation'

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
  const category = typeof postDocs.category === 'object' ? postDocs.category : null
  console.log(postDocs)

  return (
    <div className="">
      <h1 className="text-2xl font-extrabold tracking-tight">{postDocs.title}</h1>
      <h2>{category?.title}</h2>
      {postDocs.content && <RichText data={postDocs.content} />}
    </div>
  )
}
