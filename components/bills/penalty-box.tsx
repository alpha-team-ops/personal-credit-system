'use client'

import { cn, formatRupiah, daysBetween } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { AlertTriangle, Lock } from 'lucide-react'

interface PenaltyBoxProps {
  dueDate: Date;
  dailyPenalty?: number;
  isFrozen?: boolean;
  frozenReason?: string;
}

export function PenaltyBox({
  dueDate,
  dailyPenalty = 50000,
  isFrozen = true,
  frozenReason = 'Account locked due to payment overdue',
}: PenaltyBoxProps) {
  const today = new Date()
  const daysOverdue = daysBetween(dueDate, today)
  const totalDenda = daysOverdue * dailyPenalty

  if (daysOverdue <= 0) {
    return null
  }

  return (
    <div className={cn(
      "rounded-2xl p-4 md:p-8 transition-all duration-300 relative overflow-hidden border-2",
      "bg-red-500/10 dark:bg-red-950/40 border-red-500/30 dark:border-red-700/60",
      "animate-pulse"
    )}>
      <div className="flex flex-col sm:flex-row items-start gap-5 relative z-10">
        <div className="p-3 rounded-xl bg-red-500 text-white shadow-lg shadow-red-500/30 shrink-0">
          <AlertTriangle className="h-6 w-6" />
        </div>

        <div className="flex-1 min-w-0 w-full">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <h3 className="text-xl font-black text-red-600 dark:text-red-100 uppercase tracking-tight">
              Penalty & Overdue Notice
            </h3>
            {isFrozen && (
              <Badge className="bg-red-600 text-white px-3 py-1 font-black text-[10px] uppercase tracking-widest flex items-center gap-1.5 shadow-lg shadow-red-600/20">
                <Lock className="h-3 w-3" />
                FROZEN
              </Badge>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <div className="bg-white/50 dark:bg-slate-800/40 p-4 rounded-xl border border-red-500/10">
              <p className="text-[10px] font-black text-red-500/70 uppercase tracking-widest mb-2">Days Overdue</p>
              <div className="flex items-baseline gap-2">
                <p className="text-3xl font-black text-red-600 dark:text-red-100 tabular-nums">{daysOverdue}</p>
                <p className="text-xs font-bold text-red-500/60 uppercase">days</p>
              </div>
            </div>

            <div className="bg-white/50 dark:bg-slate-800/40 p-4 rounded-xl border border-red-500/10">
              <p className="text-[10px] font-black text-red-500/70 uppercase tracking-widest mb-2">Daily Penalty</p>
              <div className="flex items-baseline gap-2">
                <p className="text-xl md:text-2xl font-black text-red-600 dark:text-red-100 tabular-nums">{formatRupiah(dailyPenalty)}</p>
                <p className="text-[10px] font-bold text-red-500/60 uppercase">/ day</p>
              </div>
            </div>
          </div>

          <div className="bg-red-600 p-5 rounded-2xl shadow-xl shadow-red-600/20 mb-6 group transition-transform hover:scale-[1.01]">
            <p className="text-[10px] font-black text-white/70 uppercase tracking-widest mb-2">Total Accumulated Penalty</p>
            <p className="text-2xl md:text-4xl font-black text-white tabular-nums tracking-tighter">
              {formatRupiah(totalDenda)}
            </p>
            <p className="text-[10px] font-bold text-white/60 mt-3 flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-white/40" />
              Calculated as {daysOverdue} days × {formatRupiah(dailyPenalty)}
            </p>
          </div>

          {isFrozen && frozenReason && (
            <div className="bg-white/30 dark:bg-slate-900/40 p-5 rounded-2xl border border-red-500/10">
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Account Status</p>
              <p className="text-sm font-bold text-slate-700 dark:text-slate-200 leading-relaxed">{frozenReason}</p>
              <div className="mt-4 pt-4 border-t border-red-500/10">
                <p className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                  Payment of outstanding bill and penalties is required to restore access.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
