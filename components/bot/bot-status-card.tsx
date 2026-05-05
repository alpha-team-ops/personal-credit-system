'use client'

import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { Zap, Activity, Clock, ShieldCheck } from 'lucide-react'
import { TYPOGRAPHY, COLORS, ICON_SIZES, getCardClasses } from '@/lib/design-tokens'

interface BotStatusCardProps {
  isActive?: boolean;
  currentMode?: string;
  totalRemindersSent?: number;
  lastActivityAt?: Date;
}

export function BotStatusCard({
  isActive = true,
  currentMode = 'FRIENDLY',
  totalRemindersSent = 12,
  lastActivityAt = new Date(),
}: BotStatusCardProps) {
  const getModeStyles = (mode: string) => {
    const styles: Record<string, string> = {
      'FRIENDLY': 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
      'REMINDER': 'bg-blue-500/10 text-blue-500 border-blue-500/20',
      'STRICT': 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
      'AGGRESSIVE': 'bg-orange-500/10 text-orange-500 border-orange-500/20',
      'RECOVERY': 'bg-red-500/10 text-red-500 border-red-500/20',
    }
    return styles[mode] || 'bg-slate-500/10 text-slate-500 border-slate-500/20'
  }

  const timeAgo = () => {
    const now = new Date()
    const diff = now.getTime() - lastActivityAt.getTime()
    const minutes = Math.floor(diff / 60000)
    const hours = Math.floor(diff / 3600000)
    const days = Math.floor(diff / 86400000)

    if (minutes < 1) return 'Just now'
    if (minutes < 60) return `${minutes}m ago`
    if (hours < 24) return `${hours}h ago`
    return `${days}d ago`
  }

  return (
    <div className={cn(
      getCardClasses('light'),
      "p-6 sm:p-10 backdrop-blur-md transition-all duration-300 relative overflow-hidden"
    )}>
      {/* Background patterns */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 blur-3xl rounded-full -mr-32 -mt-32" />
      
      <div className="relative z-10 space-y-10 sm:space-y-14">
        {/* Status Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-10 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-6 sm:gap-8">
            <div className={cn(
              "flex h-14 w-14 sm:h-20 sm:w-20 items-center justify-center rounded-2xl sm:rounded-3xl shadow-inner transition-all duration-500 flex-shrink-0",
              isActive ? "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20" : "bg-slate-500/10 text-slate-500 border border-slate-500/20"
            )}>
              <Activity className={cn(`h-7 w-7 sm:h-10 sm:w-10`, isActive && "animate-pulse")} />
            </div>
            <div className="min-w-0">
              <p className={`${TYPOGRAPHY.label} mb-2`}>System Operational Status</p>
              <div className="flex items-center gap-3">
                <span className={cn(
                  "h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full flex-shrink-0",
                  isActive ? "bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.6)]" : "bg-slate-500"
                )} />
                <p className={`${TYPOGRAPHY.h2} leading-none truncate`}>
                  {isActive ? 'Active & Live' : 'System Standby'}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-start lg:items-end">
            <p className={`${TYPOGRAPHY.label} mb-4`}>Current Escalation Matrix</p>
            <Badge className={cn(
              getModeStyles(currentMode),
              "text-sm sm:text-lg px-6 sm:px-8 py-2.5 sm:py-3 rounded-2xl font-black uppercase tracking-tight shadow-md"
            )}>
              <Zap className={cn(ICON_SIZES.md, "mr-3")} />
              {currentMode} Mode
            </Badge>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-10">
          <div className="p-8 rounded-3xl bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 transition-all hover:border-emerald-500/30 hover:shadow-xl hover:shadow-emerald-500/5">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-500">
                <Zap className={ICON_SIZES.md} />
              </div>
              <p className={`${TYPOGRAPHY.label}`}>Reminders Sent</p>
            </div>
            <p className="text-4xl sm:text-5xl font-black text-emerald-500 tabular-nums leading-none tracking-tighter break-words">{totalRemindersSent}</p>
          </div>

          <div className="p-8 rounded-3xl bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 transition-all hover:border-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/5">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-500">
                <Clock className={ICON_SIZES.md} />
              </div>
              <p className={`${TYPOGRAPHY.label}`}>Pulse Status</p>
            </div>
            <p className="text-xl sm:text-2xl font-black text-slate-900 dark:text-slate-100 leading-none break-words">{timeAgo()}</p>
          </div>

          <div className="p-8 rounded-3xl bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 transition-all hover:border-blue-500/30 hover:shadow-xl hover:shadow-blue-500/5 sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-2 rounded-lg bg-blue-500/10 text-blue-500">
                <ShieldCheck className={ICON_SIZES.md} />
              </div>
              <p className={`${TYPOGRAPHY.label}`}>System Health</p>
            </div>
            <p className="text-xl sm:text-2xl font-black text-slate-900 dark:text-slate-100 leading-none break-words">Nominal</p>
          </div>
        </div>

        {/* Info Box */}
        <div className="bg-indigo-500/5 dark:bg-indigo-500/10 border border-indigo-500/10 dark:border-indigo-500/20 rounded-3xl p-8 sm:p-10">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-2 h-6 bg-indigo-500 rounded-full" />
            <p className="text-[10px] font-black text-indigo-500 uppercase tracking-widest">System Intelligence Narrative</p>
          </div>
          <p className="text-base font-bold text-slate-600 dark:text-slate-400 leading-relaxed italic">
            &quot;The bot collector autonomously manages payment lifecycles across WhatsApp, SMS, and Email. Communication intensity scales dynamically based on repayment behavior and approaching deadlines.&quot;
          </p>
        </div>
      </div>
    </div>
  )
}
