import { AppShell } from '@/components/layout/app-shell'
import { requireUser } from '@/lib/auth'
import { appNavigation } from '@/lib/navigation'

export default async function WorkspaceLayout({ children }: { children: React.ReactNode }) {
  const session = await requireUser()
  const isAdmin = session.profile?.role === 'admin'
  return (
    <AppShell
      groups={appNavigation}
      homeHref="/app/dashboard"
      session={session}
      switchLink={isAdmin ? { href: '/admin', label: 'Admin console' } : undefined}
    >
      {children}
    </AppShell>
  )
}
