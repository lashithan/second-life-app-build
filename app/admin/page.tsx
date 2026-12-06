import type { Metadata } from 'next'
import { ClipboardCheck, ScanSearch, Store, Users } from 'lucide-react'
import { DataCard, SectionCard } from '@/components/shared/data-card'
import { PageHeader } from '@/components/shared/page-header'
import { EmptyState } from '@/components/shared/states'
import { createClient } from '@/lib/supabase/server'

export const metadata: Metadata = { title: 'Admin overview' }

export default async function AdminOverviewPage() {
  const supabase = await createClient()
  const { count: userCount } = await supabase.from('profiles').select('id', { count: 'exact', head: true })

  return (
    <>
      <PageHeader
        eyebrow="Administration"
        title="Platform overview"
        description="Monitor accounts, assessments awaiting review and marketplace activity."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <DataCard label="Registered users" value={userCount ?? 0} icon={Users} />
        <DataCard label="Assessments to review" value="0" icon={ScanSearch} />
        <DataCard label="Inspections scheduled" value="0" icon={ClipboardCheck} />
        <DataCard label="Listings pending" value="0" icon={Store} />
      </div>
      <SectionCard title="Review queue" description="Items that need an administrator">
        <EmptyState
          icon={ClipboardCheck}
          title="Nothing waiting for review"
          description="Flagged assessments and pending listings will appear here."
          className="border-0 bg-transparent"
        />
      </SectionCard>
    </>
  )
}
