'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import { Switch } from '@/components/ui/switch'
import { Button } from '@/components/ui/button'
import { Bell, Mail, Phone, MessageSquare, CreditCard, Receipt, Target, BarChart3, AlertTriangle, Bot } from 'lucide-react'
import { useToast } from '@/lib/toast-context'

interface NotifRow {
  id: string
  label: string
  desc: string
  icon: any
  channels: { push: boolean; email: boolean; sms: boolean }
}

const DEFAULT_NOTIFS: NotifRow[] = [
  { id: 'bill_due', label: 'Bill Due Reminder', desc: 'Before payment due date', icon: Receipt, channels: { push: true, email: true, sms: false } },
  { id: 'bill_overdue', label: 'Overdue Alert', desc: 'When bill becomes overdue', icon: AlertTriangle, channels: { push: true, email: true, sms: true } },
  { id: 'installment', label: 'Installment Reminder', desc: 'Monthly installment due', icon: CreditCard, channels: { push: true, email: false, sms: false } },
  { id: 'budget_warn', label: 'Budget Warning', desc: 'When category exceeds 80%', icon: BarChart3, channels: { push: true, email: false, sms: false } },
  { id: 'goal_progress', label: 'Goal Milestone', desc: 'When goal hits 25%, 50%, 75%', icon: Target, channels: { push: true, email: true, sms: false } },
  { id: 'bot_message', label: 'Bot Collector Messages', desc: 'All bot notifications', icon: Bot, channels: { push: true, email: false, sms: true } },
  { id: 'report_ready', label: 'Report Generated', desc: 'When a report finishes', icon: Receipt, channels: { push: true, email: true, sms: false } },
]

export function NotificationsSection() {
  const { addToast } = useToast()
  const [notifs, setNotifs] = useState<NotifRow[]>(DEFAULT_NOTIFS)
  const [globalPush, setGlobalPush] = useState(true)
  const [globalEmail, setGlobalEmail] = useState(true)
  const [globalSms, setGlobalSms] = useState(false)

  const toggle = (id: string, channel: 'push' | 'email' | 'sms') => {
    setNotifs(prev => prev.map(n =>
      n.id === id ? { ...n, channels: { ...n.channels, [channel]: !n.channels[channel] } } : n
    ))
  }

  const CHANNEL_ICONS = [
    { key: 'push' as const, label: 'Push', icon: Bell, global: globalPush, setGlobal: setGlobalPush },
    { key: 'email' as const, label: 'Email', icon: Mail, global: globalEmail, setGlobal: setGlobalEmail },
    { key: 'sms' as const, label: 'SMS', icon: Phone, global: globalSms, setGlobal: setGlobalSms },
  ]

  return (
    <div className="space-y-10">
      {/* Global Channel Toggles */}
      <div className="space-y-4">
        <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Global Channels</h4>
        <div className="grid grid-cols-3 gap-4">
          {CHANNEL_ICONS.map(ch => {
            const Icon = ch.icon
            return (
              <div key={ch.key} onClick={() => ch.setGlobal(!ch.global)}
                className={cn(
                  "p-5 rounded-2xl border-2 flex flex-col items-center gap-3 cursor-pointer transition-all",
                  ch.global
                    ? "border-blue-500 bg-blue-500/10 text-blue-500"
                    : "border-slate-100 dark:border-slate-800 text-slate-400 hover:border-slate-200 dark:hover:border-slate-700"
                )}
              >
                <Icon className="h-6 w-6" />
                <p className="text-[10px] font-black uppercase tracking-widest">{ch.label}</p>
                <span className={cn("text-[8px] font-black uppercase tracking-widest", ch.global ? "text-blue-500" : "text-slate-400")}>
                  {ch.global ? 'Active' : 'Muted'}
                </span>
              </div>
            )
          })}
        </div>
      </div>

      {/* Per-Notification Matrix */}
      <div className="space-y-4">
        <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Notification Types</h4>

        {/* Header Row */}
        <div className="hidden md:grid md:grid-cols-[1fr_80px_80px_80px] gap-4 px-5 pb-2">
          <span />
          {CHANNEL_ICONS.map(ch => (
            <span key={ch.key} className="text-[9px] font-black text-slate-400 uppercase tracking-widest text-center">{ch.label}</span>
          ))}
        </div>

        {/* Notification Rows */}
        <div className="space-y-3">
          {notifs.map(notif => {
            const Icon = notif.icon
            return (
              <div key={notif.id}
                className="grid grid-cols-1 md:grid-cols-[1fr_80px_80px_80px] gap-4 p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 items-center hover:border-slate-200 dark:hover:border-slate-700 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="h-9 w-9 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-black text-slate-900 dark:text-slate-100 uppercase tracking-tight">{notif.label}</p>
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{notif.desc}</p>
                  </div>
                </div>
                {CHANNEL_ICONS.map(ch => (
                  <div key={ch.key} className="flex flex-row md:flex-col items-center justify-between md:justify-center gap-2">
                    <span className="md:hidden text-[9px] font-black text-slate-400 uppercase tracking-widest">{ch.label}</span>
                    <Switch
                      checked={ch.global && notif.channels[ch.key]}
                      disabled={!ch.global}
                      onCheckedChange={() => toggle(notif.id, ch.key)}
                    />
                  </div>
                ))}
              </div>
            )
          })}
        </div>
      </div>

      <Button
        onClick={() => addToast({ type: 'success', title: 'Notification preferences saved', duration: 3000 })}
        className="h-12 rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-black text-[10px] uppercase tracking-widest px-8 shadow-lg shadow-blue-500/20"
      >
        Save Notification Settings
      </Button>
    </div>
  )
}
