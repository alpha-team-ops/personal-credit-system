'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  LayoutDashboard, 
  Wallet, 
  ArrowLeftRight, 
  FileText, 
  Bot,
  Menu,
  X,
  Repeat,
  Target,
  PieChart,
  BarChart,
  History,
  Settings,
  TrendingUp,
  CreditCard
} from 'lucide-react'
import { cn } from '@/lib/utils'

const navSections = [
  {
    title: 'MAIN',
    items: [
      { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { href: '/accounts', label: 'Accounts', icon: Wallet },
      { href: '/transactions', label: 'Transactions', icon: ArrowLeftRight },
      { href: '/bills', label: 'Bills', icon: FileText },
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
      { href: '/bot', label: 'Bot Collector', icon: Bot },
      { href: '/activity', label: 'Activity Log', icon: History },
      { href: '/settings', label: 'Settings', icon: Settings },
    ]
  }
]

const bottomBarItems = [
  { href: '/dashboard', label: 'Home', icon: LayoutDashboard },
  { href: '/accounts', label: 'Accounts', icon: Wallet },
  { href: '/transactions', label: 'Trans', icon: ArrowLeftRight },
  { href: '/bills', label: 'Bills', icon: FileText },
]

export function MobileNav() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      {/* Drawer Menu Overlay */}
      <div className={cn(
        "fixed inset-0 z-[60] md:hidden transition-all duration-500",
        menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      )}>
        <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-md" onClick={() => setMenuOpen(false)} />
        
        <div className={cn(
          "absolute right-0 top-0 bottom-0 w-[85%] max-w-sm bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-2xl transition-transform duration-500 ease-out flex flex-col",
          menuOpen ? "translate-x-0" : "translate-x-full"
        )}>
          {/* Drawer Header */}
          <div className="p-6 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-white" />
              </div>
              <span className="font-black text-slate-100 uppercase tracking-tight">Menu</span>
            </div>
            <button onClick={() => setMenuOpen(false)} className="p-2 rounded-xl bg-slate-800 text-slate-400">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar pb-24">
            {navSections.map((section) => (
              <div key={section.title} className="space-y-3">
                <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] px-2">{section.title}</h3>
                <div className="grid grid-cols-1 gap-1">
                  {section.items.map((item) => {
                    const Icon = item.icon
                    const active = pathname === item.href
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className={cn(
                          "flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-300",
                          active ? "bg-emerald-500/10 text-emerald-400" : "text-slate-400 hover:bg-slate-800/50"
                        )}
                      >
                        <Icon className={cn("w-5 h-5", active ? "text-emerald-400" : "text-slate-500")} />
                        <span className="text-sm font-bold tracking-tight">{item.label}</span>
                      </Link>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden pb-safe">
        <div className={cn(
          "flex items-center justify-around h-16 px-2 border-t backdrop-blur-xl transition-all duration-300",
          "bg-slate-900/90 dark:bg-slate-900/90 dark:border-slate-800",
          " "
        )}>
          {bottomBarItems.map((item) => {
            const Icon = item.icon
            const active = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href))

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center justify-center gap-1 flex-1 h-full relative transition-all duration-300",
                  active ? "text-emerald-500" : "text-slate-500 dark:text-slate-500 light:text-slate-400"
                )}
              >
                {active && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-1 bg-emerald-500 rounded-b-full shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                )}
                <Icon className={cn(
                  "w-5 h-5 transition-transform duration-300",
                  active ? "scale-110" : "scale-100"
                )} />
                <span className="text-[10px] font-black uppercase tracking-widest">
                  {item.label}
                </span>
              </Link>
            )
          })}
          
          {/* Menu Toggle Button */}
          <button
            onClick={() => setMenuOpen(true)}
            className={cn(
              "flex flex-col items-center justify-center gap-1 flex-1 h-full relative transition-all duration-300",
              menuOpen ? "text-emerald-500" : "text-slate-500 dark:text-slate-500 light:text-slate-400"
            )}
          >
            <Menu className="w-5 h-5" />
            <span className="text-[10px] font-black uppercase tracking-widest">Menu</span>
          </button>
        </div>
      </nav>
    </>
  )
}
