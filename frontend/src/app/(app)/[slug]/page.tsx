import { getPayload } from 'payload'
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
  const page = await payload.find({
    collection: 'pages',
    limit: 1,
    where: {
      slug: { equals: slug },
    },
  })
  if (!page || !page.docs[0]) {
    notFound()
  }

  const pageDocs = page.docs[0]

  return (
    <div className="">
      <h1 className="text-2xl font-extrabold tracking-tight">{pageDocs.title}</h1>
      {pageDocs.content && <RichText data={pageDocs.content} />}
    </div>
  )
}
