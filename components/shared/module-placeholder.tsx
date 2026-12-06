import { PageHeader } from '@/components/shared/page-header'
import { ComingSoon } from '@/components/shared/states'

export function ModulePlaceholder({
  eyebrow,
  title,
  description,
  feature,
}: {
  eyebrow: string
  title: string
  description: string
  feature: string
}) {
  return (
    <>
      <PageHeader eyebrow={eyebrow} title={title} description={description} />
      <ComingSoon feature={feature} description={description} />
    </>
  )
}
