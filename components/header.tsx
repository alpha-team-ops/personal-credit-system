'use client'

import { useAuth } from '@/lib/auth-context'
import { usePathname, useRouter } from 'next/navigation'
import { Search, Bell, HelpCircle, Sun, Moon, Monitor, LogOut, User, Settings, TrendingUp, TrendingDown } from 'lucide-react'
import { useState, useEffect } from 'react'
import { cn, formatRupiah } from '@/lib/utils'
import { useTheme } from '@/lib/theme-context'

const breadcrumbMap: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/accounts': 'Accounts',
  '/transactions': 'Transactions',
  '/bills': 'Bills',
  '/bot': 'Bot Collector',
  '/settings': 'Settings',
}

export function Header({ isSidebarCollapsed }: { isSidebarCollapsed?: boolean }) {
  const { user, logout } = useAuth()
  const pathname = usePathname()
  const router = useRouter()
  const [searchOpen, setSearchOpen] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleLogout = () => {
    logout()
    router.push('/auth/login')
    setUserMenuOpen(false)
  }

  const pageTitle = breadcrumbMap[pathname] || 'Dashboard'

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-40 h-20 border-b transition-all duration-300',
        'bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 backdrop-blur-md',
        'dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 dark:border-slate-700/50',
        'light:from-white light:via-slate-50 light:to-white ',
        isSidebarCollapsed ? 'md:pl-20' : 'md:pl-64',
        'pl-0'
      )}
    >
      <div className="h-full flex items-center justify-between px-6 md:px-8">
        {/* Left side - Title */}
        <div className="flex items-center">
          <span className="font-bold text-slate-200 dark:text-slate-200 light:text-slate-900 text-xl tracking-tight">
            {pageTitle}
          </span>
        </div>

        {/* Right side - Actions */}
        <div className="flex items-center gap-3 md:gap-6">
          {/* Search Bar */}
          <div className="hidden lg:flex relative">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-emerald-500 transition-colors" />
              <input
                type="text"
                placeholder="Search transactions, bills..."
                className={cn(
                  'w-64 xl:w-80 pl-10 pr-4 py-2 rounded-xl text-sm transition-all duration-300',
                  'bg-slate-800/40 dark:bg-slate-800/40 light:bg-slate-100',
                  'border border-slate-200 dark:border-slate-700/50',
                  'text-slate-200 dark:text-slate-200 light:text-slate-900',
                  'placeholder-slate-500',
                  'focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 focus:w-80 xl:focus:w-96'
                )}
                onFocus={() => setSearchOpen(true)}
                onBlur={() => setSearchOpen(false)}
              />
            </div>
          </div>

          <div className="flex items-center gap-1 md:gap-2">
            {/* Theme Toggle */}
            {mounted ? (
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className={cn(
                  'p-2 rounded-lg transition-all',
                  'hover:bg-slate-700/50 dark:hover:bg-slate-700/50 light:hover:bg-slate-200',
                  'text-slate-400 dark:text-slate-400 light:text-slate-600',
                  'hover:text-slate-200 dark:hover:text-slate-200 light:hover:text-slate-900'
                )}
                title={theme === 'dark' ? "Switch to Light Mode" : "Switch to Dark Mode"}
              >
                {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            ) : (
              <div className="w-9 h-9" />
            )}

          {/* Notification Bell */}
          <div className="relative">
            <button
              className={cn(
                'relative p-2 rounded-lg transition-all',
                'hover:bg-slate-700/50 dark:hover:bg-slate-700/50 light:hover:bg-slate-200',
                'text-slate-400 dark:text-slate-400 light:text-slate-600',
                'hover:text-slate-200 dark:hover:text-slate-200 light:hover:text-slate-900'
              )}
              onClick={() => setNotifOpen(!notifOpen)}
              title="Notifications"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            </button>

            {/* Notification Dropdown */}
            {notifOpen && (
              <div className="absolute right-0 top-full mt-2 w-96 rounded-lg shadow-xl border border-slate-200 dark:border-slate-700/50 bg-slate-900/95 dark:bg-slate-900/95 light:bg-white/95 backdrop-blur-md p-4 z-50">
                <h3 className="font-semibold text-slate-200 dark:text-slate-200 light:text-slate-900 mb-3 text-sm">Notifications</h3>
                <div className="space-y-3 max-h-72 overflow-y-auto">
                  <div className="p-3 rounded-lg bg-blue-500/10 dark:bg-blue-500/10 light:bg-blue-50 border border-blue-500/20 dark:border-blue-500/20 light:border-blue-200 transition-colors">
                    <p className="text-sm text-slate-200 dark:text-slate-200 light:text-slate-900 font-medium">Bill Due Tomorrow</p>
                    <p className="text-xs text-slate-400 dark:text-slate-400 light:text-slate-600 mt-1">Your credit card bill is due on 5 May 2026</p>
                  </div>
                  <div className="p-3 rounded-lg bg-yellow-500/10 dark:bg-yellow-500/10 light:bg-yellow-50 border border-yellow-500/20 dark:border-yellow-500/20 light:border-yellow-200 transition-colors">
                    <p className="text-sm text-slate-200 dark:text-slate-200 light:text-slate-900 font-medium">High Utilization Alert</p>
                    <p className="text-xs text-slate-400 dark:text-slate-400 light:text-slate-600 mt-1">You&apos;re using 75% of your credit limit</p>
                  </div>
                  <div className="p-3 rounded-lg bg-emerald-500/10 dark:bg-emerald-500/10 light:bg-emerald-50 border border-emerald-500/20 dark:border-emerald-500/20 light:border-emerald-200 transition-colors">
                    <p className="text-sm text-slate-200 dark:text-slate-200 light:text-slate-900 font-medium">Payment Successful</p>
                    <p className="text-xs text-slate-400 dark:text-slate-400 light:text-slate-600 mt-1">Your payment of Rp 1,000,000 has been processed</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Help */}
          <button
            className={cn(
              'p-2 rounded-lg transition-all',
              'hover:bg-slate-700/50 dark:hover:bg-slate-700/50 light:hover:bg-slate-200',
              'text-slate-400 dark:text-slate-400 light:text-slate-600',
              'hover:text-slate-200 dark:hover:text-slate-200 light:hover:text-slate-900'
            )}
            title="Help"
          >
            <HelpCircle className="w-5 h-5" />
          </button>
        </div>

        {/* User Avatar & Dropdown */}
        <div className="flex items-center gap-3 pl-4 border-l border-slate-200 dark:border-slate-700/50 relative">
            <div className="hidden sm:flex flex-col items-end">
              <p className="text-sm font-semibold text-slate-200 dark:text-slate-200 light:text-slate-900">
                {user?.fullName || 'User'}
              </p>
              <p className="text-xs text-slate-400 dark:text-slate-400 light:text-slate-600">
                {user?.email || 'user@example.com'}
              </p>
            </div>
            <button
              onClick={() => setUserMenuOpen(!userMenuOpen)}
              className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white font-semibold text-sm flex-shrink-0 hover:shadow-lg hover:shadow-emerald-500/50 transition-all"
            >
              {user?.fullName?.[0]?.toUpperCase() || 'U'}
            </button>

            {/* User Menu Dropdown with Rich Profile Card */}
            {userMenuOpen && (
              <div className="absolute right-0 top-full mt-3 w-80 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.3)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-slate-200 dark:border-slate-700/50 bg-white/90 dark:bg-slate-900/90 backdrop-blur-2xl z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-300 origin-top-right">
                {/* Header Background Pattern */}
                <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-br from-emerald-500/10 dark:from-emerald-500/20 via-transparent to-transparent z-0" />
                
                <div className="relative z-10">
                  {/* Header Profile Section */}
                  <div className="p-6 pb-4">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="relative">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white font-black text-2xl shadow-xl shadow-emerald-500/40 border border-emerald-300/30 transform hover:scale-105 transition-transform duration-300">
                          {user?.fullName?.[0]?.toUpperCase() || 'U'}
                        </div>
                        <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-lg bg-white dark:bg-slate-900 flex items-center justify-center border-2 border-slate-100 dark:border-slate-800 shadow-lg">
                          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-black text-slate-900 dark:text-white truncate tracking-tight">
                          {user?.fullName || 'John Doe'}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 truncate mb-2">
                          {user?.email || 'user@example.com'}
                        </p>
                        <div className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          <span className="text-[10px] text-emerald-500 dark:text-emerald-400 font-black uppercase tracking-widest">
                            Score: 720
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700/30">
                      <div className="space-y-1">
                        <div className="flex items-center gap-1.5 opacity-60">
                          <TrendingUp className="w-3 h-3 text-emerald-500 dark:text-emerald-400" />
                          <p className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-widest">Assets</p>
                        </div>
                        <p className="text-sm font-black text-emerald-500 dark:text-emerald-400 tabular-nums">
                          {formatRupiah(user?.totalAssets || 0)}
                        </p>
                      </div>
                      <div className="space-y-1 text-right">
                        <div className="flex items-center justify-end gap-1.5 opacity-60">
                          <p className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-widest">Debt</p>
                          <TrendingDown className="w-3 h-3 text-red-500 dark:text-red-400" />
                        </div>
                        <p className="text-sm font-black text-red-500 dark:text-red-400 tabular-nums">
                          {formatRupiah(user?.totalDebt || 0)}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Financial Health Quick Look */}
                  <div className="px-6 py-2">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Financial Health</span>
                      <span className="text-[10px] font-bold text-emerald-500 dark:text-emerald-400">Good</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 w-[72%] rounded-full shadow-[0_0_10px_rgba(16,185,129,0.2)]" />
                    </div>
                  </div>

                  {/* Actions Section */}
                  <div className="p-4 pt-4 space-y-1">
                    <button className="w-full group flex items-center gap-3 px-4 py-3 text-sm font-bold text-slate-600 dark:text-slate-300 hover:bg-emerald-500/10 hover:text-emerald-500 dark:hover:text-emerald-400 rounded-2xl transition-all duration-300">
                      <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-white transition-all">
                        <User className="w-4 h-4" />
                      </div>
                      My Profile
                    </button>
                    <button className="w-full group flex items-center gap-3 px-4 py-3 text-sm font-bold text-slate-600 dark:text-slate-300 hover:bg-emerald-500/10 hover:text-emerald-500 dark:hover:text-emerald-400 rounded-2xl transition-all duration-300">
                      <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-white transition-all">
                        <Settings className="w-4 h-4" />
                      </div>
                      Account Settings
                    </button>
                    
                    <div className="h-px bg-gradient-to-r from-transparent via-slate-200 dark:via-slate-700/50 to-transparent my-2" />
                    
                    <button 
                      onClick={handleLogout}
                      className="w-full group flex items-center gap-3 px-4 py-3 text-sm font-bold text-red-500 dark:text-red-400 hover:bg-red-500/10 rounded-2xl transition-all duration-300"
                    >
                      <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800/50 flex items-center justify-center group-hover:bg-red-500 group-hover:text-white transition-all">
                        <LogOut className="w-4 h-4" />
                      </div>
                      Sign Out
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
