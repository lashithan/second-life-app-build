import type { Metadata } from 'next'
import { ModulePlaceholder } from '@/components/shared/module-placeholder'

export const metadata: Metadata = { title: 'Reports' }

export default function Page() {
  return (
    <ModulePlaceholder
      eyebrow="Insights"
      title="Reports"
      feature="Reporting"
      description="Export diversion rates, recovered tonnage and estimated carbon savings per project."
    />
  )
}
