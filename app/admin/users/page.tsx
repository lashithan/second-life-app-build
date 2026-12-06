import type { Metadata } from 'next'
import { Users } from 'lucide-react'
import { DataTable } from '@/components/shared/data-table'
import { PageHeader } from '@/components/shared/page-header'
import { StatusBadge } from '@/components/shared/status-badge'
import { EmptyState } from '@/components/shared/states'
import { createClient } from '@/lib/supabase/server'

export const metadata: Metadata = { title: 'Users' }

type Row = {
  id: string
  full_name: string | null
  company: string | null
  role: 'member' | 'admin'
  created_at: string
}

export default async function AdminUsersPage() {
  const supabase = await createClient()
  const { data } = await supabase
    .from('profiles')
    .select('id, full_name, company, role, created_at')
    .order('created_at', { ascending: false })
    .limit(100)
  const rows = (data ?? []) as Row[]

  return (
    <>
      <PageHeader eyebrow="Administration" title="Users" description="Accounts registered on Second Life." />
      <DataTable<Row>
        caption="Registered users"
        rows={rows}
        getRowKey={(r) => r.id}
        empty={<EmptyState icon={Users} title="No users yet" className="border-0" />}
        columns={[
          { key: 'name', header: 'Name', cell: (r) => <span className="font-medium">{r.full_name ?? 'Unnamed'}</span> },
          { key: 'company', header: 'Company', cell: (r) => r.company ?? '—' },
          {
            key: 'role',
            header: 'Role',
            cell: (r) => <StatusBadge status={r.role} label={r.role === 'admin' ? 'Admin' : 'Member'} tone={r.role === 'admin' ? 'brand' : 'neutral'} />,
          },
          {
            key: 'joined',
            header: 'Joined',
            cell: (r) => new Date(r.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
          },
        ]}
      />
    </>
  )
}
