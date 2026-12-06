import type { ReactNode } from 'react'
import { AppSidebar } from '@/components/layout/app-sidebar'
import { MobileNav } from '@/components/layout/mobile-nav'
import { NotificationMenu } from '@/components/layout/notification-menu'
import { SearchCommand } from '@/components/layout/search-command'
import { UserMenu } from '@/components/layout/user-menu'
import type { NavGroup } from '@/lib/navigation'
import type { SessionContext } from '@/lib/auth'

type AppShellProps = {
  groups: NavGroup[]
  homeHref: string
  session: SessionContext
  switchLink?: { href: string; label: string }
  children: ReactNode
}

export function AppShell({ groups, homeHref, session, switchLink, children }: AppShellProps) {
  return (
    <div className="flex min-h-dvh">
      <AppSidebar groups={groups} homeHref={homeHref} switchLink={switchLink} />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b bg-card/90 px-4 backdrop-blur md:px-6">
          <MobileNav groups={groups} homeHref={homeHref} switchLink={switchLink} />
          <div className="flex flex-1 items-center">
            <SearchCommand groups={groups} />
          </div>
          <div className="flex items-center gap-1">
            <NotificationMenu />
            <UserMenu
              name={session.profile?.full_name ?? null}
              email={session.user.email}
              isAdmin={session.profile?.role === 'admin'}
            />
          </div>
        </header>
        <main id="main" className="flex-1 px-4 py-6 md:px-8 md:py-8">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">{children}</div>
        </main>
      </div>
    </div>
  )
}
