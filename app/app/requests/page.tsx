import type { Metadata } from 'next'
import { ModulePlaceholder } from '@/components/shared/module-placeholder'

export const metadata: Metadata = { title: 'Requests' }

export default function Page() {
  return (
    <ModulePlaceholder
      eyebrow="Marketplace"
      title="Requests"
      feature="Buyer requests"
      description="Respond to enquiries and material requests from buyers."
    />
  )
}
