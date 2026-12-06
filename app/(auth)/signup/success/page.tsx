import type { Metadata } from 'next'
import Link from 'next/link'
import { MailCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'

export const metadata: Metadata = { title: 'Check your email' }

export default function SignupSuccessPage() {
  return (
    <div className="flex flex-col gap-5">
      <span className="flex size-11 items-center justify-center rounded-xl bg-secondary text-brand" aria-hidden="true">
        <MailCheck className="size-5" />
      </span>
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tight">Check your email</h1>
        <p className="text-sm leading-relaxed text-muted-foreground">
          We&apos;ve sent you a confirmation link. Open it to activate your account, then log in to your workspace.
        </p>
      </div>
      <Button render={<Link href="/login" />} nativeButton={false} variant="outline" size="lg">
        Back to log in
      </Button>
    </div>
  )
}
