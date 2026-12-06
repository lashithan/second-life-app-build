import type { Metadata } from 'next'
import { ModulePlaceholder } from '@/components/shared/module-placeholder'

export const metadata: Metadata = { title: 'Assessment review' }

export default function Page() {
  return (
    <ModulePlaceholder
      eyebrow="Administration"
      title="Assessment review"
      feature="Assessment review"
      description="Review AI assessments flagged for low confidence and confirm material grades."
    />
  )
}
