import Link from 'next/link'
import { ErrorState } from '@/components/shared/states'
import { Button } from '@/components/ui/button'

export default function AuthErrorPage() {
  return (
    <main id="main" className="mx-auto flex min-h-dvh max-w-md flex-col justify-center gap-4 px-6">
      <ErrorState
        title="We couldn't verify that link"
        description="The confirmation link may have expired or already been used. Try logging in, or sign up again."
      />
      <Button render={<Link href="/login" />} nativeButton={false} size="lg">
        Go to log in
      </Button>
    </main>
  )
}
