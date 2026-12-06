import type { Metadata } from 'next'
import { SectionCard } from '@/components/shared/data-card'
import { PageHeader } from '@/components/shared/page-header'
import { ProfileForm } from '@/components/settings/profile-form'
import { requireUser } from '@/lib/auth'

export const metadata: Metadata = { title: 'Settings' }

export default async function SettingsPage() {
  const session = await requireUser()
  return (
    <>
      <PageHeader eyebrow="Account" title="Settings" description="Manage your profile and how you appear to your team." />
      <SectionCard title="Profile" description="This information is shown on assessments and listings you create.">
        <ProfileForm profile={session.profile} email={session.user.email} />
      </SectionCard>
    </>
  )
}
