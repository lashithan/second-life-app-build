import type { Metadata } from 'next'
import { ModulePlaceholder } from '@/components/shared/module-placeholder'

export const metadata: Metadata = { title: 'Analytics' }

export default function Page() {
  return (
    <ModulePlaceholder
      eyebrow="Administration"
      title="Analytics"
      feature="Platform analytics"
      description="Platform-wide recovery, marketplace and user activity metrics."
    />
  )
}
