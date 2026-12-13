'use client'

import Link from 'next/link'
import { Menu, Search, ShieldCheck, Sparkles } from 'lucide-react'

interface TopBarProps {
  activePath: string
  onMenuClick?: () => void
  onSearchClick?: () => void
}

const TABS = [
  { label: 'Live Stripe Demo', href: '/stripe-demo' },
  { label: 'Booked Agent', href: '/booked' },
  { label: 'Outcome Billing', href: '/billing' },
  { label: 'Pitch & ROI Calculator', href: '/pitch' },
]

export default function TopBar({ activePath, onMenuClick, onSearchClick }: TopBarProps) {
  return (
    <header className="h-11 w-full max-w-full flex items-center gap-1.5 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 px-2 sm:px-4 flex-shrink-0 sticky top-0 z-20">
      <button
        onClick={onMenuClick}
        className="md:hidden flex-shrink-0 flex items-center justify-center min-h-[36px] min-w-[36px] p-1.5 -ml-0.5 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        title="Open menu"
        aria-label="Open menu"
      >
        <Menu className="w-5 h-5" />
      </button>

      <nav className="flex items-center gap-0.5 sm:gap-1 flex-1 min-w-0 overflow-x-auto no-scrollbar">
        {TABS.map((tab) => {
          const isActive = activePath === tab.href || activePath.startsWith(tab.href + '/')
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`relative flex flex-shrink-0 whitespace-nowrap items-center gap-1.5 px-2.5 sm:px-3 h-11 text-xs sm:text-sm font-medium transition-colors border-b-2 ${
                isActive
                  ? 'text-emerald-700 dark:text-emerald-400 border-emerald-600 dark:border-emerald-400 font-semibold'
                  : 'text-gray-600 dark:text-gray-400 border-transparent hover:text-gray-900 dark:hover:text-gray-100'
              }`}
            >
              {tab.label}
            </Link>
          )
        })}
      </nav>

      {onSearchClick && (
        <button
          onClick={onSearchClick}
          className="hidden sm:flex items-center justify-center gap-2 min-h-[32px] px-2.5 py-1 rounded-lg text-xs text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-900 hover:bg-gray-100 dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-700 transition-colors flex-shrink-0 cursor-pointer"
          title="Quick jump (Ctrl+K / Cmd+K)"
        >
          <Search className="w-3.5 h-3.5" />
          <span className="hidden lg:inline">Quick jump</span>
          <kbd className="hidden lg:inline-block text-[10px] font-mono text-gray-400 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded px-1">
            ⌘K
          </kbd>
        </button>
      )}

      <span className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
        <ShieldCheck className="w-3.5 h-3.5" />
        $0/seat · Pay Per Verified Outcome
      </span>

      <Link
        href="/stripe-demo"
        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white transition"
      >
        <Sparkles className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">Demo Hub</span>
      </Link>
    </header>
  )
}
