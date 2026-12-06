import { cn } from '@/lib/utils'

export type StatusTone = 'neutral' | 'success' | 'warning' | 'danger' | 'info' | 'brand'

const toneStyles: Record<StatusTone, string> = {
  neutral: 'bg-muted text-muted-foreground',
  success: 'bg-success/10 text-success',
  warning: 'bg-warning/10 text-warning',
  danger: 'bg-destructive/10 text-destructive',
  info: 'bg-secondary text-secondary-foreground',
  brand: 'bg-accent/40 text-accent-foreground',
}

const statusToneMap: Record<string, StatusTone> = {
  draft: 'neutral',
  pending: 'warning',
  in_review: 'warning',
  analysing: 'info',
  completed: 'success',
  approved: 'success',
  available: 'success',
  listed: 'brand',
  reserved: 'warning',
  sold: 'neutral',
  rejected: 'danger',
  failed: 'danger',
  admin: 'brand',
  member: 'neutral',
  soon: 'info',
}

type StatusBadgeProps = {
  status: string
  label?: string
  tone?: StatusTone
  className?: string
}

export function StatusBadge({ status, label, tone, className }: StatusBadgeProps) {
  const resolved = tone ?? statusToneMap[status] ?? 'neutral'
  const text = label ?? status.replace(/_/g, ' ')
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium capitalize',
        toneStyles[resolved],
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
      {text}
    </span>
  )
}
