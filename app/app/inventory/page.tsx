import type { Metadata } from 'next'
import { ModulePlaceholder } from '@/components/shared/module-placeholder'

export const metadata: Metadata = { title: 'Inventory' }

export default function Page() {
  return (
    <ModulePlaceholder
      eyebrow="Workspace"
      title="Inventory"
      feature="Inventory tracking"
      description="Track recovered materials with quantities, grade, photos and storage location."
    />
  )
}
