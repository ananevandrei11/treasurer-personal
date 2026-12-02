import { getPayload } from 'payload'
import config from '@payload-config'

export default async function DebugPage() {
  const payload = await getPayload({ config })
  const result = await payload.find({ collection: 'posts', limit: 5 })
  return <pre>{JSON.stringify(result, null, 2)}</pre>
}
