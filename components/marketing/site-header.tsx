'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Logo } from '@/components/brand/logo'
import { isActivePath, publicNavigation } from '@/lib/navigation'
import { cn } from '@/lib/utils'

export function SiteHeader({ isSignedIn }: { isSignedIn: boolean }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 md:px-6">
        <Logo />
        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {publicNavigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActivePath(pathname, item.href) ? 'page' : undefined}
              className={cn(
                'rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground',
                isActivePath(pathname, item.href) && 'text-foreground',
              )}
            >
              {item.title}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          {isSignedIn ? (
            <Button render={<Link href="/app/dashboard" />} nativeButton={false} size="lg">
              Open workspace
            </Button>
          ) : (
            <>
              <Button render={<Link href="/login" />} nativeButton={false} variant="ghost" size="lg">
                Log in
              </Button>
              <Button render={<Link href="/signup" />} nativeButton={false} size="lg">
                Get started
              </Button>
            </>
          )}
        </div>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger render={<Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu" />}>
            <Menu className="size-5" />
          </SheetTrigger>
          <SheetContent side="right" className="w-72">
            <SheetHeader>
              <SheetTitle>Menu</SheetTitle>
            </SheetHeader>
            <nav aria-label="Mobile" className="flex flex-col gap-1 px-4">
              {publicNavigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-md px-3 py-2.5 text-sm font-medium hover:bg-muted"
                >
                  {item.title}
                </Link>
              ))}
            </nav>
            <div className="flex flex-col gap-2 px-4">
              {isSignedIn ? (
                <Button render={<Link href="/app/dashboard" />} nativeButton={false} size="lg">
                  Open workspace
                </Button>
              ) : (
                <>
                  <Button render={<Link href="/signup" />} nativeButton={false} size="lg">
                    Get started
                  </Button>
                  <Button render={<Link href="/login" />} nativeButton={false} variant="outline" size="lg">
                    Log in
                  </Button>
                </>
              )}
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
