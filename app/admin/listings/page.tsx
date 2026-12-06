import type { Metadata } from 'next'
import { ModulePlaceholder } from '@/components/shared/module-placeholder'

export const metadata: Metadata = { title: 'Listing moderation' }

export default function Page() {
  return (
    <ModulePlaceholder
      eyebrow="Administration"
      title="Listing moderation"
      feature="Listing moderation"
      description="Approve, edit or remove marketplace listings before they go live."
    />
  )
}
