import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function CtaBand() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
      <div className="flex flex-col gap-6 rounded-2xl bg-primary px-6 py-10 text-primary-foreground md:flex-row md:items-center md:justify-between md:px-10">
        <div className="flex max-w-xl flex-col gap-2">
          <h2 className="text-2xl font-semibold tracking-tight text-balance">Bring your next strip-out onto Second Life</h2>
          <p className="leading-relaxed text-primary-foreground/75">
            Create a free workspace for your team and start recording recoverable materials today.
          </p>
        </div>
        <Button
          render={<Link href="/signup" />}
          nativeButton={false}
          size="lg"
          className="h-11 bg-accent px-5 text-accent-foreground hover:bg-accent/90"
        >
          Create workspace
          <ArrowRight data-icon="inline-end" />
        </Button>
      </div>
    </section>
  )
}
