export function MarketingHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description: string
}) {
  return (
    <section className="mx-auto flex max-w-6xl flex-col gap-4 px-4 pt-14 pb-12 md:px-6 md:pt-20">
      <p className="text-xs font-medium uppercase tracking-wider text-brand">{eyebrow}</p>
      <h1 className="max-w-3xl text-3xl font-semibold tracking-tight text-balance md:text-5xl">{title}</h1>
      <p className="max-w-2xl text-base leading-relaxed text-muted-foreground text-pretty md:text-lg">{description}</p>
    </section>
  )
}
