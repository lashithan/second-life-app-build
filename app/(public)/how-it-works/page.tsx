import type { Metadata } from 'next'
import { Camera, ClipboardList, PackageCheck, Handshake } from 'lucide-react'
import { CtaBand } from '@/components/marketing/cta-band'
import { MarketingHero } from '@/components/marketing/marketing-hero'

export const metadata: Metadata = { title: 'How it works' }

const steps = [
  {
    icon: Camera,
    title: 'Capture materials on site',
    body: 'Create an assessment for a project and upload photos of doors, timber, steel, brick, fixtures or fittings.',
  },
  {
    icon: ClipboardList,
    title: 'Review the AI assessment',
    body: 'Second Life suggests material type, condition grade, estimated quantity and the most suitable reuse pathway. You confirm or adjust.',
  },
  {
    icon: PackageCheck,
    title: 'Record recovered inventory',
    body: 'Once materials are salvaged, log them into inventory with quantities, location and photos so nothing is lost between site and yard.',
  },
  {
    icon: Handshake,
    title: 'List and connect with buyers',
    body: 'Publish recovered stock to the marketplace and respond to buyer requests from one place.',
  },
]

export default function HowItWorksPage() {
  return (
    <>
      <MarketingHero
        eyebrow="How it works"
        title="From site walk to second use in four steps"
        description="Second Life follows the way recovery actually happens on a project, so your team doesn't have to change how it works."
      />
      <section className="mx-auto max-w-6xl px-4 pb-8 md:px-6">
        <ol className="flex flex-col gap-4">
          {steps.map((step, index) => (
            <li key={step.title} className="flex flex-col gap-4 rounded-xl border bg-card p-6 sm:flex-row sm:items-start">
              <div className="flex items-center gap-3 sm:w-48 sm:shrink-0">
                <span className="flex size-10 items-center justify-center rounded-lg bg-primary text-accent" aria-hidden="true">
                  <step.icon className="size-5" />
                </span>
                <span className="text-sm font-medium text-muted-foreground">Step {index + 1}</span>
              </div>
              <div className="flex flex-col gap-1">
                <h2 className="text-lg font-semibold">{step.title}</h2>
                <p className="text-sm leading-relaxed text-muted-foreground">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <CtaBand />
    </>
  )
}
