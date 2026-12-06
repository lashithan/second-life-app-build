'use client'

import { Bell, BellOff } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

export function NotificationMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="ghost" size="icon" aria-label="Notifications" />}>
        <Bell className="size-4" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80 p-0">
        <div className="border-b px-4 py-3">
          <p className="text-sm font-semibold">Notifications</p>
        </div>
        <div className="flex flex-col items-center gap-2 px-6 py-8 text-center">
          <BellOff className="size-5 text-muted-foreground" aria-hidden="true" />
          <p className="text-sm font-medium">You&apos;re all caught up</p>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Alerts for completed assessments, buyer requests and inspections will appear here once those modules
            are live.
          </p>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
