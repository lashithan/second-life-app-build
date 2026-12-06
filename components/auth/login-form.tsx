'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { createClient } from '@/lib/supabase/client'

function messageFor(error: { code?: string; status?: number }) {
  if (error.code === 'email_not_confirmed') return 'Please confirm your email address before logging in.'
  if (error.status === 429 || error.code === 'over_request_rate_limit')
    return 'Too many attempts. Please wait a moment and try again.'
  if (error.code === 'invalid_credentials' || error.status === 400) return 'Invalid email or password.'
  return 'Something went wrong. Please try again.'
}

export function LoginForm() {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setLoading(true)
    setError(null)
    const supabase = createClient()
    const { error } = await supabase.auth.signInWithPassword({
      email: String(form.get('email')),
      password: String(form.get('password')),
    })
    if (error) {
      setError(messageFor(error))
      setLoading(false)
      return
    }
    router.push('/app/dashboard')
    router.refresh()
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">Welcome back</h1>
        <p className="text-sm text-muted-foreground">Log in to your Second Life workspace.</p>
      </div>
      <form onSubmit={onSubmit} className="flex flex-col gap-4" noValidate={false}>
        <div className="flex flex-col gap-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" autoComplete="email" required className="h-10" />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="password">Password</Label>
          <Input id="password" name="password" type="password" autoComplete="current-password" required className="h-10" />
        </div>
        {error ? (
          <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {error}
          </p>
        ) : null}
        <Button type="submit" size="lg" className="h-10" disabled={loading}>
          {loading ? 'Logging in...' : 'Log in'}
        </Button>
      </form>
      <p className="text-sm text-muted-foreground">
        New to Second Life?{' '}
        <Link href="/signup" className="font-medium text-brand underline-offset-4 hover:underline">
          Create an account
        </Link>
      </p>
    </div>
  )
}
