'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useSession, signOut } from 'next-auth/react'
import { useState, useEffect } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  X,
  Moon,
  Sun,
  CalendarDays,
  CreditCard,
  Sparkles,
  Users,
  User,
  TrendingUp,
  Calendar,
  Inbox,
  Settings,
  LogOut,
  FileText,
  ShieldCheck,
} from 'lucide-react'

type Badge = { kind: 'live' } | null

interface NavItemDef {
  href: string
  label: string
  icon: React.ComponentType<{ className?: string }>
  badge?: Badge
  exact?: boolean
}

const NAV_CONTROL_PLANE: NavItemDef[] = [
  { href: '/stripe-demo', label: 'Live Stripe Demo', icon: Sparkles, badge: { kind: 'live' } },
  { href: '/booked', label: 'Booked Agent', icon: CalendarDays, badge: { kind: 'live' } },
  { href: '/billing', label: 'Outcome Billing', icon: CreditCard, badge: { kind: 'live' } },
  { href: '/pitch', label: 'Pitch & ROI Deck', icon: FileText },
]

const NAV_PIPELINE: NavItemDef[] = [
  { href: '/leads', label: 'Prospect Lists', icon: Users, exact: true },
  { href: '/contacts', label: 'Contacts', icon: User },
  { href: '/pipeline', label: 'CRM Deals', icon: TrendingUp },
  { href: '/bookings', label: 'Verified Meetings', icon: Calendar },
  { href: '/inbox', label: 'Inbox & Replies', icon: Inbox },
]

function BadgeLabel({ badge, collapsed }: { badge: Badge; collapsed: boolean }) {
  if (!badge || collapsed) return null
  return (
    <span className="rounded-full text-[10px] px-1.5 py-0.5 bg-emerald-50 text-emerald-700 font-semibold leading-none border border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-400 dark:border-emerald-800/50">
      Live
    </span>
  )
}

function NavItem({
  href,
  label,
  icon: Icon,
  badge = null,
  exact = false,
  collapsed,
}: NavItemDef & { collapsed: boolean }) {
  const pathname = usePathname()
  const isActive = exact
    ? pathname === href
    : pathname === href || pathname.startsWith(href + '/')

  return (
    <Link
      href={href}
      title={collapsed ? label : undefined}
      className={`flex items-center gap-2.5 px-3 rounded-lg text-sm transition-all h-9 relative ${
        collapsed ? 'justify-center px-0' : ''
      } ${
        isActive
          ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300 font-semibold'
          : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800/60 hover:text-gray-900 dark:hover:text-gray-100 font-medium'
      }`}
    >
      {isActive && (
        <span className="absolute left-0 top-1.5 bottom-1.5 w-1 bg-emerald-500 rounded-r" />
      )}
      <Icon className="w-4 h-4 flex-shrink-0" />
      {!collapsed && (
        <>
          <span className="flex-1 truncate">{label}</span>
          <BadgeLabel badge={badge} collapsed={collapsed} />
        </>
      )}
    </Link>
  )
}

function DarkModeToggle({ collapsed }: { collapsed: boolean }) {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    setDark(document.documentElement.classList.contains('dark'))
  }, [])

  function toggle() {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
    localStorage.setItem('theme', next ? 'dark' : 'light')
  }

  return (
    <button
      onClick={toggle}
      title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`w-full flex items-center gap-2.5 px-3 h-9 rounded-lg text-sm font-medium text-gray-500 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100 transition-colors cursor-pointer ${
        collapsed ? 'justify-center px-0' : ''
      }`}
    >
      {dark ? <Sun className="w-4 h-4 flex-shrink-0" /> : <Moon className="w-4 h-4 flex-shrink-0" />}
      {!collapsed && <span>{dark ? 'Light mode' : 'Dark mode'}</span>}
    </button>
  )
}

export default function Sidebar({
  mobileOpen = false,
  onClose,
}: {
  mobileOpen?: boolean
  onClose?: () => void
}) {
  const { data: session } = useSession()
  const [collapsed, setCollapsed] = useState(false)
  const [plan, setPlan] = useState<string>('pro')

  useEffect(() => {
    const stored = localStorage.getItem('booked_sidebar_collapsed')
    if (stored === 'true') setCollapsed(true)
  }, [])

  function handleSetCollapsed(next: boolean) {
    setCollapsed(next)
    localStorage.setItem('booked_sidebar_collapsed', String(next))
  }

  useEffect(() => {
    if (!session?.user) return
    fetch('/api/billing/balance')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.plan) setPlan(d.plan)
      })
      .catch(() => {})
  }, [session?.user])

  const userEmail = session?.user?.email ?? ''
  const userName = session?.user?.name || userEmail.split('@')[0] || 'Judge Sandbox'
  const userInitials = userName.slice(0, 2).toUpperCase()

  return (
    <aside
      data-sidebar-root
      className={`flex flex-col bg-white dark:bg-gray-950 border-r border-gray-200 dark:border-gray-800 h-screen flex-shrink-0
        fixed inset-y-0 left-0 z-50 transition-transform duration-200
        md:static md:z-auto md:translate-x-0 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'} ${
        collapsed ? 'w-[252px] md:w-16' : 'w-[252px]'
      }`}
    >
      {/* ── Booked Brand Header ── */}
      {collapsed ? (
        <div className="flex flex-col items-center gap-2 px-2 py-3 border-b border-gray-100 dark:border-gray-800">
          <Link
            href="/"
            className="w-8 h-8 rounded-lg flex items-center justify-center bg-gradient-to-br from-emerald-500 to-indigo-600 text-white font-extrabold text-sm shadow-xs"
          >
            B
          </Link>
          <button
            onClick={() => handleSetCollapsed(false)}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 p-1 rounded cursor-pointer"
            title="Expand"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="flex items-center justify-between px-4 py-4 border-b border-gray-100 dark:border-gray-800">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center bg-gradient-to-br from-emerald-500 to-indigo-600 text-white font-extrabold text-sm shadow-xs">
              B
            </div>
            <div className="leading-tight">
              <div className="text-base font-extrabold text-gray-900 dark:text-white tracking-tight">
                Booked
              </div>
              <div className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                Outcome-Based AI Agent
              </div>
            </div>
          </Link>
          <button
            onClick={() => handleSetCollapsed(true)}
            className="hidden md:block text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 p-1 rounded cursor-pointer"
            title="Collapse"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={onClose}
            className="md:hidden text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 p-1 rounded"
            title="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* ── Focused Booked Navigation ── */}
      <nav data-sidebar-nav className="flex-1 px-2.5 py-3 overflow-y-auto space-y-4">
        <div>
          {!collapsed && (
            <div className="px-3 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-gray-400">
              Stripe Control Plane
            </div>
          )}
          <div className="space-y-0.5">
            {NAV_CONTROL_PLANE.map((item) => (
              <NavItem key={item.href} {...item} collapsed={collapsed} />
            ))}
          </div>
        </div>

        <div>
          {!collapsed && (
            <div className="px-3 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-gray-400">
              Outcomes &amp; Revenue
            </div>
          )}
          <div className="space-y-0.5">
            {NAV_PIPELINE.map((item) => (
              <NavItem key={item.href} {...item} collapsed={collapsed} />
            ))}
          </div>
        </div>

        <div className="pt-3 border-t border-gray-100 dark:border-gray-800 space-y-0.5">
          <DarkModeToggle collapsed={collapsed} />
          <NavItem href="/settings" label="Settings" icon={Settings} exact collapsed={collapsed} />
        </div>
      </nav>

      {/* ── Footer ── */}
      <div className="px-3 py-3 border-t border-gray-100 dark:border-gray-800 space-y-2">
        {!collapsed && (
          <div className="flex items-center justify-between gap-2 px-1">
            <Link
              href="/billing"
              className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/50 capitalize"
            >
              <ShieldCheck className="w-3 h-3" />
              {userEmail ? `${plan} plan` : 'Stripe Sandbox'}
            </Link>
            <Link
              href="/billing"
              className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              Credits →
            </Link>
          </div>
        )}

        {userEmail ? (
          collapsed ? (
            <div className="flex justify-center">
              <div className="w-8 h-8 bg-emerald-100 dark:bg-emerald-900 rounded-full flex items-center justify-center text-xs font-bold text-emerald-700 dark:text-emerald-200">
                {userInitials}
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-emerald-100 dark:bg-emerald-900 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold text-emerald-700 dark:text-emerald-200">
                {userInitials}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-gray-900 dark:text-gray-100 truncate">
                  {userName}
                </p>
                <p className="text-[10px] text-gray-500 truncate">{userEmail}</p>
              </div>
              <button
                onClick={() => signOut({ callbackUrl: '/' })}
                title="Sign out"
                className="flex-shrink-0 text-gray-400 hover:text-red-500 transition-colors p-1 rounded cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          )
        ) : !collapsed ? (
          <div className="px-1 text-[11px] text-gray-500 dark:text-gray-400">
            Zero-login hackathon judge mode
          </div>
        ) : null}
      </div>
    </aside>
  )
}
