import Link from 'next/link'
import { Recycle } from 'lucide-react'
import { cn } from '@/lib/utils'

type LogoProps = {
  href?: string
  tone?: 'default' | 'inverse'
  className?: string
}

export function Logo({ href = '/', tone = 'default', className }: LogoProps) {
  return (
    <Link
      href={href}
      className={cn('inline-flex items-center gap-2 rounded-md font-semibold tracking-tight', className)}
    >
      <span
        className={cn(
          'flex size-8 items-center justify-center rounded-lg',
          tone === 'inverse' ? 'bg-accent text-accent-foreground' : 'bg-primary text-primary-foreground',
        )}
        aria-hidden="true"
      >
        <Recycle className="size-4" />
      </span>
      <span className={cn('text-base', tone === 'inverse' ? 'text-sidebar-accent-foreground' : 'text-foreground')}>
        Second Life
      </span>
    </Link>
  )
}
