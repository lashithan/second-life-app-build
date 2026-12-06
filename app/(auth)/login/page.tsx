import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { LoginForm } from '@/components/auth/login-form'
import { getSession } from '@/lib/auth'

export const metadata: Metadata = { title: 'Log in' }

export default async function LoginPage() {
  if (await getSession()) redirect('/app/dashboard')
  return <LoginForm />
}
