import { AppShell } from '@/components/layout/app-shell'
import { requireAdmin } from '@/lib/auth'
import { adminNavigation } from '@/lib/navigation'

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await requireAdmin()
  return (
    <AppShell
      groups={adminNavigation}
      homeHref="/admin"
      session={session}
      switchLink={{ href: '/app/dashboard', label: 'Back to workspace' }}
    >
      {children}
    </AppShell>
  )
}
