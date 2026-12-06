import Link from 'next/link'
import { ArrowLeftRight } from 'lucide-react'
import { Logo } from '@/components/brand/logo'
import { SidebarNav } from '@/components/layout/sidebar-nav'
import type { NavGroup } from '@/lib/navigation'

type AppSidebarProps = {
  groups: NavGroup[]
  homeHref: string
  switchLink?: { href: string; label: string }
}

export function AppSidebar({ groups, homeHref, switchLink }: AppSidebarProps) {
  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar lg:flex">
      <div className="sticky top-0 flex h-dvh flex-col">
        <div className="flex h-16 items-center px-5">
          <Logo href={homeHref} tone="inverse" />
        </div>
        <div className="flex-1 overflow-y-auto px-3 py-4">
          <SidebarNav groups={groups} />
        </div>
        {switchLink ? (
          <div className="border-t border-sidebar-border p-3">
            <Link
              href={switchLink.href}
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-sidebar-foreground transition-colors hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground"
            >
              <ArrowLeftRight className="size-4" aria-hidden="true" />
              {switchLink.label}
            </Link>
          </div>
        ) : null}
      </div>
    </aside>
  )
}
