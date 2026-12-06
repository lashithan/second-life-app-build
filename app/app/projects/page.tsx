import type { Metadata } from 'next'
import { ModulePlaceholder } from '@/components/shared/module-placeholder'

export const metadata: Metadata = { title: 'Projects' }

export default function Page() {
  return (
    <ModulePlaceholder
      eyebrow="Workspace"
      title="Projects"
      feature="Project management"
      description="Organise assessments and recovered materials by site, client and programme."
    />
  )
}
