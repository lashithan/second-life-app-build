import type { Metadata } from 'next'
import { ModulePlaceholder } from '@/components/shared/module-placeholder'

export const metadata: Metadata = { title: 'Inspections' }

export default function Page() {
  return (
    <ModulePlaceholder
      eyebrow="Administration"
      title="Inspections"
      feature="Inspection scheduling"
      description="Schedule and track on-site inspections for high-value recoveries."
    />
  )
}
