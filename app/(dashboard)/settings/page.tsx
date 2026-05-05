'use client'

import { useState } from 'react'
import { useAuth } from '@/lib/auth-context'
import { ProfileSection } from '@/components/settings/profile-section'
import { SecurityForm } from '@/components/settings/security-form'
import { BotPreferencesSection } from '@/components/settings/bot-preferences-section'
import { BillingPreferencesSection } from '@/components/settings/billing-preferences-section'
import { CreditPoolSection } from '@/components/settings/credit-pool-section'
import { DataPrivacySection } from '@/components/settings/data-privacy-section'
import { NotificationsSection } from '@/components/settings/notifications-section'
import { cn } from '@/lib/utils'
import {
  User,
  Lock,
  Bot,
  Receipt,
  Wallet,
  Shield,
  Bell,
  LogOut,
  ChevronRight,
  Layers,
  Settings
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'

type Tab =
  | 'profile'
  | 'security'
  | 'bot'
  | 'billing'
  | 'creditpool'
  | 'notifications'
  | 'privacy'

const NAV_SECTIONS = [
  {
    group: 'Account',
    items: [
      { id: 'profile' as Tab, label: 'Profile', icon: User, desc: 'Name, email, credit score' },
      { id: 'security' as Tab, label: 'Security', icon: Lock, desc: 'Password, 2FA, sessions' },
    ]
  },
  {
    group: 'System',
    items: [
      { id: 'bot' as Tab, label: 'Bot Preferences', icon: Bot, desc: 'Mode, channels, quiet hours' },
      { id: 'billing' as Tab, label: 'Billing Preferences', icon: Receipt, desc: 'Cut-off, due date, auto-pay' },
      { id: 'creditpool' as Tab, label: 'Credit Pool', icon: Wallet, desc: 'Pool target, top-up source' },
    ]
  },
  {
    group: 'Preferences',
    items: [
      { id: 'notifications' as Tab, label: 'Notifications', icon: Bell, desc: 'Push, email, SMS matrix' },
      { id: 'privacy' as Tab, label: 'Data & Privacy', icon: Shield, desc: 'Export, delete, security' },
    ]
  },
]

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<Tab>('profile')
  const { user, logout } = useAuth()
  const router = useRouter()

  const activeItem = NAV_SECTIONS.flatMap(s => s.items).find(i => i.id === activeTab)

  const handleLogout = () => {
    logout()
    router.push('/auth/login')
  }

  return (
    <div className="space-y-8 pb-24 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 dark:text-slate-100 tracking-tighter uppercase">Settings</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 font-bold text-sm uppercase tracking-wider">Configure your account, billing, and preferences</p>
        </div>
        <Button
          onClick={handleLogout}
          variant="outline"
          className="self-start md:self-auto h-12 rounded-xl border-red-500/20 text-red-500 hover:bg-red-500/10 font-black text-[10px] uppercase tracking-widest"
        >
          <LogOut className="w-4 h-4 mr-2" />
          Sign Out
        </Button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8 items-start">
        {/* Sidebar Nav */}
        <div className="xl:col-span-1 space-y-6 sticky top-6">
          {/* User Card */}
          <div className="rounded-[2rem] p-6 bg-slate-900 border border-slate-800 text-white">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white shadow-lg">
                <User className="h-6 w-6" />
              </div>
              <div className="min-w-0">
                <p className="font-black text-sm tracking-tight truncate">{user?.fullName || 'User Account'}</p>
                <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest truncate">{user?.email}</p>
              </div>
            </div>
            <div className="h-px bg-slate-800 mb-4" />
            <div className="flex items-center justify-between">
              <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Credit Score</p>
              <p className="text-lg font-black text-emerald-400">742</p>
            </div>
          </div>

          {/* Nav Groups */}
          <div className="space-y-1">
            {NAV_SECTIONS.map(section => (
              <div key={section.group} className="space-y-1">
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] px-4 pt-4 pb-1">{section.group}</p>
                {section.items.map(item => {
                  const Icon = item.icon
                  const isActive = activeTab === item.id
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      className={cn(
                        "w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-200 text-left group",
                        isActive
                          ? "bg-blue-500 text-white shadow-lg shadow-blue-500/20"
                          : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50"
                      )}
                    >
                      <div className={cn(
                        "h-8 w-8 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors",
                        isActive ? "bg-white/20" : "bg-slate-100 dark:bg-slate-800 group-hover:bg-slate-200 dark:group-hover:bg-slate-700"
                      )}>
                        <Icon className={cn("h-4 w-4", isActive ? "text-white" : "text-slate-500")} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={cn("text-[10px] font-black uppercase tracking-widest truncate", isActive ? "text-white" : "text-slate-900 dark:text-slate-100")}>{item.label}</p>
                        <p className={cn("text-[8px] font-bold uppercase tracking-widest truncate", isActive ? "text-white/60" : "text-slate-400")}>{item.desc}</p>
                      </div>
                      <ChevronRight className={cn("h-3 w-3 flex-shrink-0 transition-transform", isActive ? "text-white/60 translate-x-0.5" : "text-slate-300 dark:text-slate-600")} />
                    </button>
                  )
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Content Panel */}
        <div className="xl:col-span-3">
          <div className={cn(
            "rounded-[2.5rem] p-8 md:p-10 backdrop-blur-md border transition-all duration-300",
            "bg-white dark:bg-slate-900/40 border-slate-100 dark:border-slate-800"
          )}>
            {/* Section Header */}
            {activeItem && (
              <div className="flex items-center gap-4 mb-10 pb-8 border-b border-slate-100 dark:border-slate-800">
                <div className="h-12 w-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-500">
                  <activeItem.icon className="h-6 w-6" />
                </div>
                <div>
                  <h2 className="text-xl font-black text-slate-900 dark:text-slate-100 uppercase tracking-tight">{activeItem.label}</h2>
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{activeItem.desc}</p>
                </div>
              </div>
            )}

            {/* Dynamic Content */}
            <div className="animate-in fade-in duration-300">
              {activeTab === 'profile' && <ProfileSection />}
              {activeTab === 'security' && <SecurityForm />}
              {activeTab === 'bot' && <BotPreferencesSection />}
              {activeTab === 'billing' && <BillingPreferencesSection />}
              {activeTab === 'creditpool' && <CreditPoolSection />}
              {activeTab === 'notifications' && <NotificationsSection />}
              {activeTab === 'privacy' && <DataPrivacySection />}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
