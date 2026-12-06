'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'

export type ProfileState = { ok: boolean; message: string } | null

function clean(value: FormDataEntryValue | null) {
  const text = String(value ?? '').trim().slice(0, 120)
  return text.length ? text : null
}

export async function updateProfile(_prev: ProfileState, formData: FormData): Promise<ProfileState> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return { ok: false, message: 'You need to be signed in.' }

  const { error } = await supabase
    .from('profiles')
    .update({
      full_name: clean(formData.get('fullName')),
      company: clean(formData.get('company')),
      job_title: clean(formData.get('jobTitle')),
      updated_at: new Date().toISOString(),
    })
    .eq('id', user.id)

  if (error) return { ok: false, message: 'We could not save your profile. Please try again.' }
  revalidatePath('/app', 'layout')
  return { ok: true, message: 'Profile updated.' }
}
