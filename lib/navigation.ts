import {
  BarChart3,
  Boxes,
  ClipboardCheck,
  FileBarChart,
  FolderKanban,
  Inbox,
  LayoutDashboard,
  ScanSearch,
  Settings,
  ShieldCheck,
  Store,
  Tag,
  Users,
  type LucideIcon,
} from 'lucide-react'

export type NavItem = {
  title: string
  href: string
  icon: LucideIcon
  description?: string
}

export type NavGroup = {
  label: string
  items: NavItem[]
}

export const appNavigation: NavGroup[] = [
  {
    label: 'Workspace',
    items: [
      { title: 'Dashboard', href: '/app/dashboard', icon: LayoutDashboard, description: 'Overview of your recovery activity' },
      { title: 'Assessments', href: '/app/assessments', icon: ScanSearch, description: 'AI material assessments' },
      { title: 'Projects', href: '/app/projects', icon: FolderKanban, description: 'Sites and demolition projects' },
      { title: 'Inventory', href: '/app/inventory', icon: Boxes, description: 'Recovered materials on hand' },
    ],
  },
  {
    label: 'Marketplace',
    items: [
      { title: 'My listings', href: '/app/my-listings', icon: Tag, description: 'Materials you have listed' },
      { title: 'Requests', href: '/app/requests', icon: Inbox, description: 'Buyer requests and enquiries' },
    ],
  },
  {
    label: 'Insights',
    items: [
      { title: 'Reports', href: '/app/reports', icon: FileBarChart, description: 'Diversion and carbon reports' },
      { title: 'Settings', href: '/app/settings', icon: Settings, description: 'Profile and account' },
    ],
  },
]

export const adminNavigation: NavGroup[] = [
  {
    label: 'Administration',
    items: [
      { title: 'Overview', href: '/admin', icon: ShieldCheck, description: 'Platform health at a glance' },
      { title: 'Assessments', href: '/admin/assessments', icon: ScanSearch, description: 'Review AI assessments' },
      { title: 'Inspections', href: '/admin/inspections', icon: ClipboardCheck, description: 'Schedule on-site inspections' },
      { title: 'Listings', href: '/admin/listings', icon: Store, description: 'Moderate marketplace listings' },
      { title: 'Users', href: '/admin/users', icon: Users, description: 'Manage accounts and roles' },
      { title: 'Analytics', href: '/admin/analytics', icon: BarChart3, description: 'Platform-wide metrics' },
    ],
  },
]

export const publicNavigation = [
  { title: 'How it works', href: '/how-it-works' },
  { title: 'Marketplace', href: '/marketplace' },
  { title: 'About', href: '/about' },
]

export function isActivePath(pathname: string, href: string) {
  if (href === '/admin') return pathname === '/admin'
  return pathname === href || pathname.startsWith(`${href}/`)
}
