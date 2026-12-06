import { cache } from 'react'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export type Profile = {
  id: string
  full_name: string | null
  company: string | null
  job_title: string | null
  role: 'member' | 'admin'
}

export type SessionContext = {
  user: { id: string; email: string }
  profile: Profile | null
}

export const getSession = cache(async (): Promise<SessionContext | null> => {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return null

  const { data: profile } = await supabase
    .from('profiles')
    .select('id, full_name, company, job_title, role')
    .eq('id', user.id)
    .maybeSingle()

  return { user: { id: user.id, email: user.email ?? '' }, profile: (profile as Profile) ?? null }
})

export async function requireUser() {
  const session = await getSession()
  if (!session) redirect('/login')
  return session
}

export async function requireAdmin() {
  const session = await requireUser()
  if (session.profile?.role !== 'admin') redirect('/app/dashboard')
  return session
}
