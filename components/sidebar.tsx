'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuth } from '@/lib/auth-context'
import {
  CreditCard,
  LayoutDashboard,
  Settings,
  ChevronRight,
  Wallet,
  FileText,
  Bot,
  ArrowLeftRight,
  Check,
  TrendingUp,
  TrendingDown,
  Repeat,
  Target,
  PieChart,
  BarChart,
  History,
} from 'lucide-react'
import { cn, formatRupiah } from '@/lib/utils'
import { useState, useEffect } from 'react'

interface NavItem {
  href: string
  label: string
  icon: React.ComponentType<{ className?: string }>
  badge?: number | string
}

const navSections = [
  {
    title: 'MAIN',
    items: [
      { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { href: '/accounts', label: 'Accounts', icon: Wallet, badge: 'accountCount' },
      { href: '/transactions', label: 'Transactions', icon: ArrowLeftRight, badge: 'unbilledCount' },
      { href: '/bills', label: 'Bills', icon: FileText, badge: 'overdueCount' },
      { href: '/installments', label: 'Installments', icon: Repeat },
    ]
  },
  {
    title: 'PLANNING',
    items: [
      { href: '/budget', label: 'Budget', icon: TrendingUp },
      { href: '/goals', label: 'Goals', icon: Target },
    ]
  },
  {
    title: 'INSIGHTS',
    items: [
      { href: '/analytics', label: 'Analytics', icon: PieChart },
      { href: '/reports', label: 'Reports', icon: BarChart },
    ]
  },
  {
    title: 'SYSTEM',
    items: [
      { href: '/bot', label: 'Bot Collector', icon: Bot, badge: 'botMode' },
      { href: '/activity', label: 'Activity Log', icon: History },
      { href: '/settings', label: 'Settings', icon: Settings },
    ]
  }
]

export function Sidebar({ isCollapsed, setIsCollapsed }: { isCollapsed: boolean, setIsCollapsed: (val: boolean) => void }) {
  const pathname = usePathname()
  const { user } = useAuth()
  const [mounted, setMounted] = useState(false)

  // Mock data for badges - in real app, this would come from API/context
  const accountCount = 5
  const unbilledCount = 3
  const overdueCount = 1
  const botMode = 'FRIENDLY'


  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 h-screen flex-col transition-all duration-500 ease-out z-50 hidden md:flex',
        'backdrop-blur-xl border-r',
        'bg-slate-900/60 border-slate-800/80',
        'dark:bg-slate-950/60 dark:border-white/5',
        'light:bg-white/70 light:border-slate-200/80',
        isCollapsed ? 'w-20 cursor-pointer group/sidebar' : 'w-64'
      )}
      onClick={() => isCollapsed && setIsCollapsed(false)}
    >
      {/* Header */}
      <div className={cn(
        "h-20 flex items-center border-b border-slate-200/50 dark:border-white/5 transition-all duration-300 flex-shrink-0 px-4",
        isCollapsed ? "justify-center" : "justify-between"
      )}>
        <div className={cn("flex items-center gap-3 transition-all duration-300", isCollapsed ? "scale-110" : "")}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <CreditCard className="w-6 h-6 text-white" />
          </div>
          {!isCollapsed && (
            <div className="animate-in fade-in slide-in-from-left-2 duration-300">
              <h1 className="text-sm font-black text-slate-900 dark:text-slate-100 tracking-tight">CreditSys</h1>
              <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Dashboard</p>
            </div>
          )}
        </div>

        {/* Simple Toggle Arrow - Inside Sidebar */}
        {!isCollapsed && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsCollapsed(true);
            }}
            className="text-slate-500 hover:text-emerald-400 transition-colors p-1"
            title="Collapse Sidebar"
          >
            <ChevronRight className="w-5 h-5 rotate-180" />
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-6 overflow-y-auto custom-scrollbar">
        {navSections.map((section, idx) => (
          <div key={idx} className="space-y-2">
            {!isCollapsed && (
              <p className="px-4 text-[10px] font-bold text-slate-500 dark:text-slate-500 uppercase tracking-[0.2em] mb-3 opacity-60">
                {section.title}
              </p>
            )}
            <div className="space-y-1">
              {section.items.map((item) => {
                const Icon = item.icon
                const active = pathname.startsWith(item.href)
                
                // Get badge value from mock or props
                let badgeValue: any = null
                if (item.badge === 'accountCount') badgeValue = accountCount
                if (item.badge === 'unbilledCount') badgeValue = unbilledCount
                if (item.badge === 'overdueCount') badgeValue = overdueCount
                if (item.badge === 'botMode') badgeValue = botMode

                const getBadgeColor = (val: number | string) => {
                  if (typeof val === 'string') {
                    return val === 'FRIENDLY' 
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
                      : 'bg-red-500/20 text-red-400 border border-red-500/30'
                  }
                  return val > 0 
                    ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' 
                    : 'hidden'
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    title={isCollapsed ? item.label : ""}
                    className={cn(
                      'flex items-center rounded-2xl transition-all duration-300 ease-out',
                      'relative group overflow-hidden',
                      isCollapsed ? "justify-center w-12 h-12 mx-auto" : "gap-3 px-4 py-3.5",
                      active
                        ? 'bg-emerald-500/10 text-emerald-500 dark:text-emerald-400 shadow-[inset_0_0_20px_rgba(16,185,129,0.05)] border border-emerald-500/20 dark:border-emerald-500/20'
                        : cn(
                            'text-slate-500 dark:text-slate-400 border border-transparent',
                            'dark:hover:bg-white/5 dark:hover:text-slate-200',
                            'light:hover:bg-slate-500/5 light:hover:text-slate-900'
                          ),
                      !isCollapsed && 'hover:translate-x-1 active:scale-98'
                    )}
                  >
                    {/* Active Indicator Bar - Sleeker with Glow */}
                    {active && (
                      <div className={cn(
                        "absolute top-1/2 -translate-y-1/2 bg-emerald-500 rounded-full",
                        "shadow-[0_0_15px_rgba(16,185,129,0.8),0_0_30px_rgba(16,185,129,0.4)]",
                        isCollapsed ? "left-0 w-1.5 h-10" : "left-0 w-1.5 h-6"
                      )} />
                    )}
                    <Icon className={cn(
                      'w-5 h-5 flex-shrink-0 transition-all duration-300',
                      active ? 'text-emerald-500 dark:text-emerald-400 drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'text-slate-400 dark:text-slate-500'
                    )} />
                    {!isCollapsed && (
                      <>
                        <span className={cn(
                          'text-sm font-semibold flex-1 tracking-tight',
                          active ? 'text-emerald-500 dark:text-emerald-400 font-bold' : 'text-slate-600 dark:text-slate-400 dark:group-hover:text-slate-200 light:group-hover:text-slate-900'
                        )}>
                          {item.label}
                        </span>
                        {badgeValue && (
                          <span className={cn(
                            'px-2 py-0.5 rounded-lg text-[10px] font-bold transition-all duration-300',
                            getBadgeColor(badgeValue)
                          )}>
                            {badgeValue}
                          </span>
                        )}
                      </>
                    )}
                  </Link>
                )
              })}
            </div>
            {idx < navSections.length - 1 && !isCollapsed && (
              <div className="mx-4 mt-4 h-px bg-gradient-to-r from-transparent via-slate-200 dark:via-slate-800 to-transparent" />
            )}
          </div>
        ))}
      </nav>
    </aside>
  )
}
