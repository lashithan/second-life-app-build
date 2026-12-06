import Link from 'next/link'
import { Logo } from '@/components/brand/logo'
import { publicNavigation } from '@/lib/navigation'

export function SiteFooter() {
  return (
    <footer className="border-t bg-card">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 md:flex-row md:items-start md:justify-between md:px-6">
        <div className="flex max-w-xs flex-col gap-3">
          <Logo />
          <p className="text-sm leading-relaxed text-muted-foreground">
            Giving construction materials a second life through assessment, recovery and reuse.
          </p>
        </div>
        <div className="flex gap-16">
          <nav aria-label="Footer" className="flex flex-col gap-2">
            <p className="text-sm font-semibold">Platform</p>
            {publicNavigation.map((item) => (
              <Link key={item.href} href={item.href} className="text-sm text-muted-foreground hover:text-foreground">
                {item.title}
              </Link>
            ))}
          </nav>
          <nav aria-label="Account" className="flex flex-col gap-2">
            <p className="text-sm font-semibold">Account</p>
            <Link href="/login" className="text-sm text-muted-foreground hover:text-foreground">Log in</Link>
            <Link href="/signup" className="text-sm text-muted-foreground hover:text-foreground">Create account</Link>
          </nav>
        </div>
      </div>
      <div className="border-t">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-muted-foreground md:px-6">
          {'© '}
          {new Date().getFullYear()} Second Life. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
