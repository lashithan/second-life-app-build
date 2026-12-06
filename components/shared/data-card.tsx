import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type DataCardProps = {
  label: string
  value: ReactNode
  hint?: string
  icon?: LucideIcon
  className?: string
}

export function DataCard({ label, value, hint, icon: Icon, className }: DataCardProps) {
  return (
    <div className={cn('flex flex-col gap-3 rounded-xl border bg-card p-5', className)}>
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
        {Icon ? (
          <span className="flex size-8 items-center justify-center rounded-lg bg-secondary text-brand" aria-hidden="true">
            <Icon className="size-4" />
          </span>
        ) : null}
      </div>
      <p className="text-2xl font-semibold tracking-tight tabular-nums">{value}</p>
      {hint ? <p className="text-xs leading-relaxed text-muted-foreground">{hint}</p> : null}
    </div>
  )
}

export function SectionCard({
  title,
  description,
  action,
  children,
  className,
}: {
  title: string
  description?: string
  action?: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <section className={cn('flex flex-col rounded-xl border bg-card', className)}>
      <header className="flex items-start justify-between gap-4 border-b px-5 py-4">
        <div className="flex flex-col gap-0.5">
          <h2 className="text-sm font-semibold">{title}</h2>
          {description ? <p className="text-sm text-muted-foreground">{description}</p> : null}
        </div>
        {action}
      </header>
      <div className="p-5">{children}</div>
    </section>
  )
}
