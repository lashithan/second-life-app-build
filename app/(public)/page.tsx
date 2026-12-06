import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Boxes, ScanSearch, Store } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CtaBand } from '@/components/marketing/cta-band'

const pillars = [
  {
    icon: ScanSearch,
    title: 'Assess',
    body: 'Photograph materials on site. AI identifies the material type, condition and likely reuse pathway.',
  },
  {
    icon: Boxes,
    title: 'Recover',
    body: 'Record what was salvaged against each project, with quantities, grade and storage location.',
  },
  {
    icon: Store,
    title: 'Reconnect',
    body: 'List recovered stock and match it with buyers looking for reclaimed timber, steel, brick and fixtures.',
  },
]

export default function HomePage() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl gap-10 px-4 pt-12 pb-16 md:px-6 md:pt-20 lg:grid-cols-2 lg:items-center">
        <div className="flex flex-col gap-6">
          <p className="w-fit rounded-full border bg-card px-3 py-1 text-xs font-medium text-brand">
            Material recovery for the built environment
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-balance md:text-5xl">
            Know what&apos;s worth saving before it reaches the skip.
          </h1>
          <p className="max-w-lg text-base leading-relaxed text-muted-foreground text-pretty md:text-lg">
            Second Life helps contractors and site teams assess reusable construction materials, estimate their
            recovery potential and move them to buyers who need them.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button render={<Link href="/signup" />} nativeButton={false} size="lg" className="h-11 px-5">
              Start assessing
              <ArrowRight data-icon="inline-end" />
            </Button>
            <Button
              render={<Link href="/how-it-works" />}
              nativeButton={false}
              variant="outline"
              size="lg"
              className="h-11 px-5"
            >
              See how it works
            </Button>
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border bg-card">
          <Image
            src="/images/hero-materials.png"
            alt="Salvaged timber beams, brick pallets and steel sections sorted in a materials yard"
            fill
            priority
            sizes="(min-width: 1024px) 560px, 100vw"
            className="object-cover"
          />
        </div>
      </section>

      <section aria-labelledby="pillars-heading" className="border-y bg-card">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-16 md:px-6">
          <div className="flex max-w-2xl flex-col gap-2">
            <h2 id="pillars-heading" className="text-2xl font-semibold tracking-tight text-balance md:text-3xl">
              One workflow from site walk to resale
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              Replace clipboards and spreadsheets with a single record of every material you assess and recover.
            </p>
          </div>
          <ul className="grid gap-6 md:grid-cols-3">
            {pillars.map((p) => (
              <li key={p.title} className="flex flex-col gap-3 rounded-xl border bg-background p-6">
                <span className="flex size-10 items-center justify-center rounded-lg bg-primary text-accent" aria-hidden="true">
                  <p.icon className="size-5" />
                </span>
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
