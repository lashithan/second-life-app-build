import type { Metadata } from 'next'
import { ModulePlaceholder } from '@/components/shared/module-placeholder'

export const metadata: Metadata = { title: 'My listings' }

export default function Page() {
  return (
    <ModulePlaceholder
      eyebrow="Marketplace"
      title="My listings"
      feature="Marketplace listings"
      description="Publish recovered stock to buyers and manage pricing and availability."
    />
  )
}
