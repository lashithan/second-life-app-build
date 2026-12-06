import type { Metadata } from 'next'
import { CtaBand } from '@/components/marketing/cta-band'
import { MarketingHero } from '@/components/marketing/marketing-hero'

export const metadata: Metadata = { title: 'About' }

const principles = [
  {
    title: 'Evidence over guesswork',
    body: 'Every recovery decision should be backed by a recorded assessment: what the material is, its condition and where it can go next.',
  },
  {
    title: 'Built for site conditions',
    body: 'Fast to use on a phone, with gloves on, in poor light. Office reporting comes from the same data, not a second system.',
  },
  {
    title: 'Reuse before recycling',
    body: 'Recycling is better than landfill, but direct reuse keeps the most value and embodied carbon in circulation.',
  },
]

export default function AboutPage() {
  return (
    <>
      <MarketingHero
        eyebrow="About"
        title="Construction throws away materials that still have decades of life in them."
        description="Second Life exists to make recovery the default. We give site teams a practical way to identify reusable materials and a market to send them to."
      />
      <section className="mx-auto max-w-6xl px-4 pb-8 md:px-6">
        <ul className="grid gap-6 md:grid-cols-3">
          {principles.map((p) => (
            <li key={p.title} className="flex flex-col gap-2 rounded-xl border bg-card p-6">
              <h2 className="text-base font-semibold">{p.title}</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">{p.body}</p>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand />
    </>
  )
}
