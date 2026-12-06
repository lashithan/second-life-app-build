import type { Metadata } from 'next'
import { ModulePlaceholder } from '@/components/shared/module-placeholder'

export const metadata: Metadata = { title: 'Assessments' }

export default function Page() {
  return (
    <ModulePlaceholder
      eyebrow="Workspace"
      title="Assessments"
      feature="AI assessment"
      description="Upload site photos and let Second Life identify material type, condition and the best reuse pathway."
    />
  )
}
