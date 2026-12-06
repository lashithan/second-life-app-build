'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeftRight, Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Logo } from '@/components/brand/logo'
import { SidebarNav } from '@/components/layout/sidebar-nav'
import type { NavGroup } from '@/lib/navigation'

type MobileNavProps = {
  groups: NavGroup[]
  homeHref: string
  switchLink?: { href: string; label: string }
}

export function MobileNav({ groups, homeHref, switchLink }: MobileNavProps) {
  const [open, setOpen] = useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={<Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open navigation" />}
      >
        <Menu className="size-5" />
      </SheetTrigger>
      <SheetContent side="left" className="w-72 gap-0 border-sidebar-border bg-sidebar p-0 text-sidebar-foreground">
        <SheetHeader className="h-16 justify-center px-5">
          <SheetTitle className="sr-only">Navigation</SheetTitle>
          <Logo href={homeHref} tone="inverse" />
        </SheetHeader>
        <div className="flex-1 overflow-y-auto px-3 py-4">
          <SidebarNav groups={groups} onNavigate={() => setOpen(false)} />
        </div>
        {switchLink ? (
          <div className="border-t border-sidebar-border p-3">
            <Link
              href={switchLink.href}
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground"
            >
              <ArrowLeftRight className="size-4" aria-hidden="true" />
              {switchLink.label}
            </Link>
          </div>
        ) : null}
      </SheetContent>
    </Sheet>
  )
}
