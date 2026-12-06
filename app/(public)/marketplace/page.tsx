import type { Metadata } from 'next'
import Link from 'next/link'
import { Store } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { MarketingHero } from '@/components/marketing/marketing-hero'
import { EmptyState } from '@/components/shared/states'

export const metadata: Metadata = { title: 'Marketplace' }

export default function MarketplacePage() {
  return (
    <>
      <MarketingHero
        eyebrow="Marketplace"
        title="Reclaimed construction materials, ready for reuse"
        description="Browse recovered timber, steel, masonry and fixtures listed by contractors on Second Life."
      />
      <section className="mx-auto max-w-6xl px-4 pb-20 md:px-6">
        <EmptyState
          icon={Store}
          title="No public listings yet"
          description="The marketplace opens once contractors begin publishing recovered stock. Create an account to be among the first sellers."
          action={
            <Button render={<Link href="/signup" />} nativeButton={false} size="lg">
              Create an account
            </Button>
          }
        />
      </section>
    </>
  )
}
