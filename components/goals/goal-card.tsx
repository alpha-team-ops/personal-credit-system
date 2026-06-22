'use client'

import { cn, formatRupiah } from '@/lib/utils'
import { 
  ChevronRight, 
  Zap, 
  Clock,
  TrendingUp,
  CheckCircle2,
  Settings
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { typography, COLORS, ICON_SIZES, getCardClasses, COLOR_SCHEMES } from '@/lib/design-tokens'

interface GoalCardProps {
  id: string
  name: string
  targetAmount: number
  currentSaved: number
  monthlyAllocation: number
  icon: React.ElementType
  deadline?: Date | null
  color: string
}

export function GoalCard({
  id, name, targetAmount, currentSaved, monthlyAllocation, icon: Icon, deadline, color
}: GoalCardProps) {
  const progress = Math.min(100, (currentSaved / targetAmount) * 100)
  const remaining = targetAmount - currentSaved
  const monthsToGoal = monthlyAllocation > 0 ? Math.ceil(remaining / monthlyAllocation) : null
  const isComplete = progress >= 100

  const targetDate = monthsToGoal
    ? new Date(Date.now() + monthsToGoal * 30 * 24 * 60 * 60 * 1000)
    : null

  return (
    <div className={cn(
      getCardClasses('light'),
      "p-8 relative overflow-hidden group",
      "hover:shadow-xl"
    )}>
      {/* Accent Glow */}
      <div className={cn(
        "absolute -right-8 -top-8 w-40 h-40 rounded-full blur-[60px] opacity-10 group-hover:opacity-20 transition-opacity",
        color
      )} />

      <div className="relative z-10 flex flex-col h-full">
        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className={cn(
              "h-14 w-14 rounded-2xl flex items-center justify-center shadow-lg",
              color.replace('bg-', 'bg-').replace('/10', '/20'),
              "text-white"
            )}>
              <Icon className={`${ICON_SIZES.xl}`} />
            </div>
            <div>
              <h3 className={typography.h4}>{name}</h3>
              <p className={`${typography.labelSmall} ${COLORS.textTertiary}`}>
                Target: {formatRupiah(targetAmount)}
              </p>
            </div>
          </div>
          {isComplete ? (
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
              <CheckCircle2 className={ICON_SIZES.xs} />
              <span className="text-[8px] font-black uppercase tracking-widest">Completed</span>
            </div>
          ) : (
            <Button variant="ghost" size="icon" className="h-9 w-9 rounded-xl text-slate-400 hover:text-blue-500">
              <Settings className={ICON_SIZES.md} />
            </Button>
          )}
        </div>

        {/* Amount Display */}
        <div className="space-y-4 mb-8">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Saved</p>
              <p className="text-3xl font-black text-slate-900 dark:text-slate-100 tabular-nums tracking-tighter">
                {formatRupiah(currentSaved)}
              </p>
            </div>
            <div className="text-right">
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Progress</p>
              <p className={cn(
                "text-3xl font-black tabular-nums",
                progress >= 75 ? "text-emerald-500" : progress >= 40 ? "text-amber-500" : "text-blue-500"
              )}>
                {progress.toFixed(0)}%
              </p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="relative h-4 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden border border-slate-200/50 dark:border-slate-700/50">
            <div
              className={cn(
                "h-full rounded-full transition-all duration-1000 ease-out relative overflow-hidden",
                progress >= 75 ? "bg-gradient-to-r from-emerald-500 to-emerald-400" :
                progress >= 40 ? "bg-gradient-to-r from-amber-500 to-amber-400" :
                "bg-gradient-to-r from-blue-500 to-blue-400"
              )}
              style={{ width: `${progress}%` }}
            >
              {/* Shimmer effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-[shimmer_2s_infinite] group-hover:animate-[shimmer_1s_infinite]" />
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Remaining</p>
            <p className="text-sm font-black text-red-500 tabular-nums">{formatRupiah(remaining)}</p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Monthly</p>
            <p className="text-sm font-black text-emerald-500 tabular-nums">+{formatRupiah(monthlyAllocation)}</p>
          </div>
        </div>

        {/* Timeline Projection */}
        {monthsToGoal && !isComplete && (
          <div className="mt-auto pt-6 border-t border-slate-50 dark:border-slate-800/50 flex items-center gap-3">
            <div className="h-8 w-8 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500 flex-shrink-0">
              <Clock className="h-4 w-4" />
            </div>
            <div className="flex-1">
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Estimated Completion</p>
              <p className="text-xs font-black text-slate-900 dark:text-slate-100">
                In <span className="text-blue-500">{monthsToGoal} months</span>
                {targetDate && (
                  <span className="text-slate-500 ml-1">
                    ({targetDate.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })})
                  </span>
                )}
              </p>
            </div>
            <ChevronRight className="h-4 w-4 text-slate-400" />
          </div>
        )}
      </div>
    </div>
  )
}
