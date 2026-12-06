import Image from 'next/image'
import { Logo } from '@/components/brand/logo'

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <main id="main" className="flex flex-col px-6 py-8 md:px-12">
        <Logo />
        <div className="flex flex-1 items-center justify-center py-10">
          <div className="w-full max-w-sm">{children}</div>
        </div>
      </main>
      <aside className="relative hidden overflow-hidden bg-primary lg:block">
        <Image
          src="/images/hero-materials.png"
          alt=""
          fill
          sizes="50vw"
          className="object-cover opacity-60"
        />
        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 bg-primary/85 p-10 text-primary-foreground">
          <p className="text-lg font-semibold text-balance">
            Every beam, brick and door you recover is one less thing manufactured new.
          </p>
          <p className="text-sm text-primary-foreground/70">Second Life material recovery platform</p>
        </div>
      </aside>
    </div>
  )
}
