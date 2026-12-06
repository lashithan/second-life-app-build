'use client'

import { useActionState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { updateProfile, type ProfileState } from '@/app/actions/profile'
import type { Profile } from '@/lib/auth'

export function ProfileForm({ profile, email }: { profile: Profile | null; email: string }) {
  const [state, action, pending] = useActionState<ProfileState, FormData>(updateProfile, null)

  return (
    <form action={action} className="flex max-w-lg flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" value={email} disabled readOnly className="h-10" />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="fullName">Full name</Label>
        <Input id="fullName" name="fullName" defaultValue={profile?.full_name ?? ''} maxLength={120} className="h-10" />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="company">Company</Label>
        <Input id="company" name="company" defaultValue={profile?.company ?? ''} maxLength={120} className="h-10" />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="jobTitle">Job title</Label>
        <Input id="jobTitle" name="jobTitle" defaultValue={profile?.job_title ?? ''} maxLength={120} className="h-10" />
      </div>
      {state ? (
        <p role="status" className={state.ok ? 'text-sm text-brand' : 'text-sm text-destructive'}>
          {state.message}
        </p>
      ) : null}
      <Button type="submit" size="lg" className="h-10 w-fit" disabled={pending}>
        {pending ? 'Saving...' : 'Save changes'}
      </Button>
    </form>
  )
}
