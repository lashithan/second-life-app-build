import type { Metadata } from 'next'
import Link from 'next/link'
import { Boxes, FolderKanban, Leaf, Plus, ScanSearch } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { DataCard, SectionCard } from '@/components/shared/data-card'
import { PageHeader } from '@/components/shared/page-header'
import { EmptyState } from '@/components/shared/states'
import { requireUser } from '@/lib/auth'

export const metadata: Metadata = { title: 'Dashboard' }

export default async function DashboardPage() {
  const session = await requireUser()
  const firstName = session.profile?.full_name?.split(' ')[0]

  return (
    <>
      <PageHeader
        eyebrow="Workspace"
        title={firstName ? `Good to see you, ${firstName}` : 'Dashboard'}
        description="A summary of materials assessed, recovered and listed across your projects."
        actions={
          <Button render={<Link href="/app/assessments" />} nativeButton={false} size="lg">
            <Plus data-icon="inline-start" />
            New assessment
          </Button>
        }
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <DataCard label="Active projects" value="0" icon={FolderKanban} hint="Sites currently in progress" />
        <DataCard label="Assessments" value="0" icon={ScanSearch} hint="Completed this month" />
        <DataCard label="Items in inventory" value="0" icon={Boxes} hint="Recovered and available" />
        <DataCard label="Est. carbon saved" value="0 t" icon={Leaf} hint="CO₂e avoided through reuse" />
      </div>
      <SectionCard title="Recent activity" description="Assessments and recoveries from your team">
        <EmptyState
          icon={ScanSearch}
          title="No activity yet"
          description="Start your first assessment to see recovery activity here."
          className="border-0 bg-transparent"
        />
      </SectionCard>
    </>
  )
}
